import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getHabitAdminDb } from '../../../../../lib/research-habit/firebaseAdmin';
import { verifyParticipantSessionToken } from '../../../../../lib/research-habit/crypto';
import {
  HABIT_AI_SYSTEM_PROMPT_V1,
  RESEARCH_HABIT_CONFIG,
} from '../../../../../lib/research-habit/constants';
import { HabitAiLog } from '../../../../../types/researchHabit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MODEL_CANDIDATES = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
  'gemini-3.8-flash',
  'gemini-3.7-flash',
  'gemini-flash-lite-latest',
];

function getGeminiKeys(): string[] {
  const keys: string[] = [];
  const k1 = process.env.GEMINI_KEY_WRITING_1?.trim();
  const k2 = process.env.GEMINI_KEY_WRITING_2?.trim();
  const common = process.env.GEMINI_API_KEY?.trim();
  if (k1) keys.push(k1);
  if (k2 && !keys.includes(k2)) keys.push(k2);
  if (common && !keys.includes(common)) keys.push(common);
  return keys;
}

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('x-habit-session-token');
    const auth = verifyParticipantSessionToken(token);
    if (!auth.valid || !auth.sessionId || !auth.participantCode) {
      return NextResponse.json(
        { error: '유효한 연구 세션 인증 정보가 없습니다. 처음 화면에서 다시 시작해 주세요.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      session_id,
      user_prompt,
      draft_snapshot = '',
      elapsed_ms_at_request = 0,
    } = body || {};

    if (session_id !== auth.sessionId) {
      return NextResponse.json(
        { error: '세션 ID가 일치하지 않습니다.' },
        { status: 403 }
      );
    }

    const cleanedPrompt = typeof user_prompt === 'string' ? user_prompt.trim() : '';
    if (!cleanedPrompt || cleanedPrompt.length > 1500) {
      return NextResponse.json(
        { error: '질문은 1자 이상 1,500자 이하로 입력해 주세요.' },
        { status: 400 }
      );
    }

    const draftText = typeof draft_snapshot === 'string' ? draft_snapshot.slice(0, 5000) : '';

    const db = getHabitAdminDb();
    const { COLLECTIONS, MAX_AI_TURNS, AI_PROMPT_VERSION } = RESEARCH_HABIT_CONFIG;
    const sessionRef = db.collection(COLLECTIONS.SESSIONS).doc(auth.sessionId);
    const sessionSnap = await sessionRef.get();

    if (!sessionSnap.exists) {
      return NextResponse.json(
        { error: '세션 정보를 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    const sessionData = sessionSnap.data() as any;
    if (sessionData.status !== 'writing') {
      return NextResponse.json(
        { error: '이미 글 제출이 완료된 세션입니다.' },
        { status: 400 }
      );
    }

    const currentTurns = Number(sessionData.ai_turn_count || 0);
    const maxTurns = Number(sessionData.max_ai_turns || MAX_AI_TURNS);
    if (currentTurns >= maxTurns) {
      return NextResponse.json(
        { error: `이 세션에서 허용된 최대 AI 질문 횟수(${maxTurns}회)를 모두 사용했습니다.` },
        { status: 429 }
      );
    }

    // Korean-only question guard: if the prompt has no Korean Hangul syllables at all,
    // do not answer and reply strictly with "한국어로 질문해 주세요." (no quota deduction)
    const hasKoreanHangul = /[가-힣]/.test(cleanedPrompt);
    if (!hasKoreanHangul) {
      const nowIso = new Date().toISOString();
      return NextResponse.json({
        success: true,
        blocked_non_korean: true,
        turn_index: currentTurns,
        remaining_turns: Math.max(0, maxTurns - currentTurns),
        ai_response: '한국어로 질문해 주세요.',
        model_version: 'guard_korean_only_v1',
        requested_at: nowIso,
        responded_at: nowIso,
        latency_ms: 0,
      });
    }

    const apiKeys = getGeminiKeys();
    if (apiKeys.length === 0) {
      return NextResponse.json(
        { error: '서버에 Gemini API 키가 설정되어 있지 않습니다.' },
        { status: 500 }
      );
    }

    // Load last 4 AI turns for lightweight conversational continuity
    const prevLogsSnap = await sessionRef
      .collection(COLLECTIONS.SUB_AI_LOGS)
      .orderBy('turn_index', 'desc')
      .limit(4)
      .get();

    const recentTurns: HabitAiLog[] = [];
    prevLogsSnap.forEach((d) => recentTurns.push(d.data() as HabitAiLog));
    recentTurns.reverse();

    const contents: { role: 'user' | 'model'; parts: { text: string }[] }[] = [];
    for (const prev of recentTurns) {
      contents.push({
        role: 'user',
        parts: [{ text: prev.user_prompt }],
      });
      contents.push({
        role: 'model',
        parts: [{ text: prev.ai_response_raw }],
      });
    }

    const currentUserMessage = `[현재 작성 중인 글 스냅샷 (공백 포함 ${draftText.length}자)]
"""
${draftText ? draftText : '(아직 작성된 글 없음)'}
"""

[학습자 질문]
${cleanedPrompt}

※ 위 [현재 작성 중인 글 스냅샷]의 실제 내용을 근거로 구체적인 문장/표현을 짚어 가며, 글 전체를 대신 쓰지 말고 짧은 대안과 이유만 간결하게 답해 주세요.`;

    contents.push({
      role: 'user',
      parts: [{ text: currentUserMessage }],
    });

    const requestedAtIso = new Date().toISOString();
    const startMs = Date.now();

    let aiResponseRaw = '';
    let modelRequested = '';
    let modelVersion = '';
    let lastErrorDetail = '';

    for (const candidateModel of MODEL_CANDIDATES) {
      for (const apiKey of apiKeys) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 18000);

          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${candidateModel}:generateContent?key=${encodeURIComponent(
            apiKey
          )}`;
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: HABIT_AI_SYSTEM_PROMPT_V1 }],
              },
              contents,
              generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 1024,
              },
            }),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (res.ok) {
            const data = await res.json();
            const parts = data?.candidates?.[0]?.content?.parts || [];
            const text = parts
              .map((p: any) => (typeof p?.text === 'string' ? p.text : ''))
              .join('')
              .trim();
            if (text.length > 0) {
              aiResponseRaw = text;
              modelRequested = candidateModel;
              modelVersion = String(data?.modelVersion || candidateModel);
              break;
            }
            lastErrorDetail = `${candidateModel}: empty_response (${data?.candidates?.[0]?.finishReason || 'unknown'})`;
          } else {
            const errJson = await res.json().catch(() => ({}));
            lastErrorDetail = `${candidateModel}: HTTP ${res.status} ${errJson?.error?.message || ''}`.slice(
              0,
              220
            );
            console.warn(`[research/habit/ai] ${lastErrorDetail}`);
          }
        } catch (err: any) {
          lastErrorDetail = `${candidateModel}: ${err?.message || 'network_error'}`;
          console.warn(`[research/habit/ai] Model ${candidateModel} attempt failed`, err);
        }
      }
      if (aiResponseRaw) break;
    }

    if (!aiResponseRaw) {
      console.error('[research/habit/ai] All candidates failed. Last error:', lastErrorDetail);
      return NextResponse.json(
        {
          error:
            'AI 응답이 일시적으로 지연되고 있습니다. 잠시 후 다시 질문해 주세요.',
        },
        { status: 503 }
      );
    }

    const respondedAtIso = new Date().toISOString();
    const latencyMs = Date.now() - startMs;
    const nextTurnIndex = currentTurns + 1;

    const aiLog: HabitAiLog = {
      turn_index: nextTurnIndex,
      session_id: auth.sessionId,
      participant_code: auth.participantCode,
      requested_at: requestedAtIso,
      responded_at: respondedAtIso,
      elapsed_ms_at_request: Math.max(0, Math.round(Number(elapsed_ms_at_request) || 0)),
      latency_ms: latencyMs,
      user_prompt: cleanedPrompt,
      system_prompt_version: AI_PROMPT_VERSION,
      draft_snapshot_at_request: draftText,
      draft_char_count_with_spaces: draftText.length,
      model_requested: modelRequested,
      model_version: modelVersion,
      ai_response_raw: aiResponseRaw,
    };

    const logDocId = `turn_${String(nextTurnIndex).padStart(3, '0')}`;
    const batch = db.batch();
    batch.set(sessionRef.collection(COLLECTIONS.SUB_AI_LOGS).doc(logDocId), aiLog);
    batch.update(sessionRef, {
      ai_turn_count: FieldValue.increment(1),
    });
    await batch.commit();

    return NextResponse.json({
      success: true,
      turn_index: nextTurnIndex,
      remaining_turns: Math.max(0, maxTurns - nextTurnIndex),
      ai_response: aiResponseRaw,
      model_version: modelVersion,
      requested_at: requestedAtIso,
      responded_at: respondedAtIso,
      latency_ms: latencyMs,
    });
  } catch (err: any) {
    console.error('[research/habit/ai] Unexpected error:', err);
    return NextResponse.json(
      { error: err?.message || 'AI 보조 요청 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
