import { NextRequest, NextResponse } from 'next/server';

/**
 * ✨ POST /api/ai/check-sentence
 * Hybrid AI Grader for Korean sentence-completion & fill-in-the-blank writing tasks.
 *
 * 1. Fast Exact Match: If student input matches one of `acceptedKeywords`, returns instant 'correct' (0 API cost).
 * 2. AI Semantic & Grammar Evaluation (Gemini 2.5 Flash):
 *    Accepts natural, pragmatically valid Korean answers beyond the fixed keyword list
 *    (e.g., "우리 내일 볼까요?" accepted alongside "만날까요?"), distinguishes 'correct' / 'partial' / 'incorrect',
 *    and returns warm, specific teacher feedback.
 */

interface CheckSentenceRequest {
  situation?: string;
  sentenceBefore?: string;
  sentenceAfter?: string;
  targetTitle?: string;
  acceptedKeywords?: string[];
  correctFeedback?: string;
  hintFeedback?: string;
  studentAnswer?: string;
  lang?: string;
}

interface AiSentenceVerdict {
  verdict: 'correct' | 'partial' | 'incorrect';
  grammarMatched: boolean;
  feedbackKo: string;
  suggestedBetterForm?: string;
}

function getGeminiKeys(): string[] {
  return Array.from(
    new Set(
      [
        process.env.GEMINI_KEY_WRITING_1,
        process.env.GEMINI_KEY_WRITING_2,
        process.env.GEMINI_API_KEY,
      ]
        .map((k) => (k || '').trim())
        .filter(Boolean)
    )
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckSentenceRequest;
    const studentAnswer = String(body?.studentAnswer || '').trim();
    const acceptedKeywords = Array.isArray(body?.acceptedKeywords) ? body.acceptedKeywords : [];
    const situation = String(body?.situation || '').trim();
    const sentenceBefore = String(body?.sentenceBefore || '');
    const sentenceAfter = String(body?.sentenceAfter || '');
    const targetTitle = String(body?.targetTitle || '').trim();
    const defaultCorrectFeedback =
      String(body?.correctFeedback || '').trim() || '정답입니다! 문맥과 목표 문법에 아주 잘 맞습니다.';
    const defaultHintFeedback =
      String(body?.hintFeedback || '').trim() || '문맥과 목표 문법을 다시 한 번 확인해 보세요!';

    if (!studentAnswer) {
      return NextResponse.json(
        {
          success: false,
          error: '괄호 안에 들어갈 한국어 표현을 먼저 입력해 주세요.',
        },
        { status: 400 }
      );
    }

    // 1. Fast Path: exact/keyword match (0ms, 0 API tokens)
    const normalizedInput = studentAnswer.replace(/\s+/g, '').replace(/[.?!~]+$/g, '');
    const exactHit = acceptedKeywords.some((kw) => {
      const normKw = String(kw).replace(/\s+/g, '').replace(/[.?!~]+$/g, '');
      return normKw.length > 0 && (normalizedInput === normKw || normalizedInput.includes(normKw));
    });

    if (exactHit) {
      return NextResponse.json({
        success: true,
        verdict: 'correct',
        source: 'exact_match',
        grammarMatched: true,
        feedbackKo: defaultCorrectFeedback,
        suggestedBetterForm: acceptedKeywords[0] || studentAnswer,
      });
    }

    // 2. Smart AI Evaluation Path (Gemini 2.5 Flash)
    const keys = getGeminiKeys();
    if (keys.length === 0) {
      return NextResponse.json({
        success: true,
        verdict: 'incorrect',
        source: 'fallback_keyword',
        grammarMatched: false,
        feedbackKo: defaultHintFeedback,
        suggestedBetterForm: acceptedKeywords[0] || '',
      });
    }

    const completedSentence = `${sentenceBefore}${studentAnswer}${sentenceAfter}`;
    const prompt = `당신은 다정하고 정확한 한국어교육(TOPIK) 전문 교사입니다.
학습자가 문장 빈칸 완성 문제에 작성한 답안이 **실제 한국어 문맥·화용·목표 문법에 맞는지** 유연하고 공정하게 판정하세요.

[문제 정보]
- 과제 목표: ${targetTitle || '상황에 맞는 자연스러운 한국어 문장 완성'}
- 상황: ${situation || '일상 대화'}
- 원래 문장: ${sentenceBefore}( ______ )${sentenceAfter}
- 모범 정답 예시(참고용일 뿐 유일한 정답이 아님): ${acceptedKeywords.join(', ') || '없음'}
- 학습자가 입력한 답: "${studentAnswer}"
- 완성된 전체 문장: ${completedSentence}

[채점 원칙 — 매우 중요!]
1. 모범 정답 단어와 다르더라도, 실제 한국인이 그 상황에서 자연스럽게 쓰는 표현이고 문법적 오류가 없으며 과제 의도(예: 제안, 이유, 방법, 높임 등)를 충족하면 반드시 "correct"로 인정하세요!
   - 예: "우리 내일 (만날까요)?" 문제에 학습자가 "볼까요", "같이 놀까요", "시간 될까요", "다시 만날까요" 등을 썼다면 완벽한 "correct"입니다!
2. 의미는 통하지만 작은 철자/띄어쓰기/불규칙 활용 오류(예: "맵은", "듣으면서", "만나까요")나 높임말/시제가 약간 어긋난 경우 "partial"로 판정하고 정확한 교정형을 친절히 알려 주세요.
3. 문맥과 전혀 맞지 않거나 목표 문법 제약(예: 명령문 앞에 "-아/어서" 사용)을 명백히 어겼거나 외국어/무의미한 문자열이면 "incorrect"로 판정하고 힌트를 주세요.

반드시 아래 JSON 형식으로만 응답하세요(마크다운 코드블록 없이 순수 JSON):
{
  "verdict": "correct" | "partial" | "incorrect",
  "grammarMatched": true | false,
  "feedbackKo": "한국어 교사의 따뜻하고 구체적인 1~2문장 피드백 (왜 정답인지 또는 어디를 고치면 좋을지 명확히 설명)",
  "suggestedBetterForm": "추천 표현 1~2개 (예: 볼까요 / 만날까요)"
}`;

    for (const apiKey of keys) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          apiKey
        )}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (!res.ok) continue;
        const data = await res.json().catch(() => null);
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleanedJson = rawText
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/```$/i, '')
          .trim();

        const parsed = JSON.parse(cleanedJson) as Partial<AiSentenceVerdict>;
        const verdict: 'correct' | 'partial' | 'incorrect' =
          parsed.verdict === 'correct' || parsed.verdict === 'partial' || parsed.verdict === 'incorrect'
            ? parsed.verdict
            : 'incorrect';

        return NextResponse.json({
          success: true,
          verdict,
          source: 'ai_semantic',
          grammarMatched: Boolean(parsed.grammarMatched),
          feedbackKo:
            (parsed.feedbackKo && parsed.feedbackKo.trim()) ||
            (verdict === 'correct' ? defaultCorrectFeedback : defaultHintFeedback),
          suggestedBetterForm: parsed.suggestedBetterForm || acceptedKeywords[0] || '',
        });
      } catch {
        continue;
      }
    }

    // Fallback if all keys failed
    return NextResponse.json({
      success: true,
      verdict: 'incorrect',
      source: 'fallback_keyword',
      grammarMatched: false,
      feedbackKo: defaultHintFeedback,
      suggestedBetterForm: acceptedKeywords[0] || '',
    });
  } catch (err) {
    console.error('[api/ai/check-sentence] Error:', err);
    return NextResponse.json(
      { success: false, error: 'AI 채점 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }
}
