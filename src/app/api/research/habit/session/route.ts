import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getHabitAdminDb } from '../../../../../lib/research-habit/firebaseAdmin';
import { verifyParticipantSessionToken } from '../../../../../lib/research-habit/crypto';
import { RESEARCH_HABIT_CONFIG } from '../../../../../lib/research-habit/constants';
import {
  HabitDraftSnapshot,
  HabitProcessEvent,
  HabitProcessSummary,
  HabitSelfReport,
  HabitSentenceTiming,
} from '../../../../../types/researchHabit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('x-habit-session-token');
    const auth = verifyParticipantSessionToken(token);
    if (!auth.valid || !auth.sessionId || !auth.participantCode) {
      return NextResponse.json(
        { error: '유효한 연구 세션 인증 정보가 없습니다.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { action, session_id } = body || {};

    if (session_id !== auth.sessionId) {
      return NextResponse.json(
        { error: '세션 ID가 일치하지 않습니다.' },
        { status: 403 }
      );
    }

    const db = getHabitAdminDb();
    const { COLLECTIONS } = RESEARCH_HABIT_CONFIG;
    const sessionRef = db.collection(COLLECTIONS.SESSIONS).doc(auth.sessionId);
    const sessionSnap = await sessionRef.get();

    if (!sessionSnap.exists) {
      return NextResponse.json(
        { error: '세션 정보를 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    const nowIso = new Date().toISOString();

    // -----------------------------------------------------------------------
    // Action 1: Flush keystroke/pause/process event chunk (Firestore 1MB safe)
    // -----------------------------------------------------------------------
    if (action === 'flush_chunks') {
      const events: HabitProcessEvent[] = Array.isArray(body.events)
        ? body.events.slice(0, 600)
        : [];
      if (events.length === 0) {
        return NextResponse.json({ success: true, flushed: 0 });
      }

      const chunkIdx = Number(body.chunk_index || 0);
      const chunkDocId = `chunk_${String(chunkIdx).padStart(4, '0')}_${Date.now()}`;

      const batch = db.batch();
      batch.set(
        sessionRef.collection(COLLECTIONS.SUB_PROCESS_CHUNKS).doc(chunkDocId),
        {
          chunk_index: chunkIdx,
          event_count: events.length,
          events,
          saved_at: nowIso,
        }
      );
      batch.update(sessionRef, {
        process_chunk_count: FieldValue.increment(1),
      });
      await batch.commit();

      return NextResponse.json({ success: true, flushed: events.length });
    }

    // -----------------------------------------------------------------------
    // Action 1-B: Save intermediate draft snapshot (`draft_snapshots`)
    // -----------------------------------------------------------------------
    if (action === 'save_snapshot') {
      const snap = body.snapshot as HabitDraftSnapshot | undefined;
      if (!snap || typeof snap.text !== 'string') {
        return NextResponse.json(
          { error: '저장할 스냅샷 데이터가 올바르지 않습니다.' },
          { status: 400 }
        );
      }

      const seq = Math.max(1, Math.round(Number(snap.snapshot_seq) || 1));
      const snapDocId = `snap_${String(seq).padStart(4, '0')}_${Date.now()}`;
      const record: HabitDraftSnapshot = {
        snapshot_seq: seq,
        t_ms: Math.max(0, Math.round(Number(snap.t_ms) || 0)),
        active_ms: Math.max(0, Math.round(Number(snap.active_ms) || 0)),
        trigger:
          snap.trigger === 'sentence_end' || snap.trigger === 'ai_response'
            ? snap.trigger
            : 'interval_60s',
        text: snap.text.slice(0, 8000),
        char_count_with_spaces: snap.text.length,
        sentence_count: Math.max(0, Math.round(Number(snap.sentence_count) || 0)),
        ...(snap.meta ? { meta: String(snap.meta).slice(0, 120) } : {}),
        captured_at: snap.captured_at || nowIso,
      };

      const batch = db.batch();
      batch.set(
        sessionRef.collection(COLLECTIONS.SUB_DRAFT_SNAPSHOTS).doc(snapDocId),
        record
      );
      batch.update(sessionRef, {
        draft_snapshot_count: FieldValue.increment(1),
      });
      await batch.commit();

      return NextResponse.json({ success: true, snapshot_seq: seq });
    }

    // -----------------------------------------------------------------------
    // Action 2: Submit final writing + process summary + sentence timings
    // -----------------------------------------------------------------------
    if (action === 'submit_writing') {
      const finalText = typeof body.final_text === 'string' ? body.final_text : '';
      if (finalText.trim().length < 50) {
        return NextResponse.json(
          { error: '제출할 글이 너무 짧습니다. 최소 50자 이상 작성해 주세요.' },
          { status: 400 }
        );
      }

      const charWithSpaces = finalText.length;
      const charWithoutSpaces = finalText.replace(/\s+/g, '').length;
      const wordCountEojeol = finalText.trim().split(/\s+/).filter(Boolean).length;

      const processSummary: HabitProcessSummary | null = body.process_summary
        ? {
            ...body.process_summary,
            submitted_at: nowIso,
          }
        : null;

      const sentenceTimings: HabitSentenceTiming[] = Array.isArray(body.sentence_timings)
        ? body.sentence_timings.slice(0, 200)
        : [];

      const trailingEvents: HabitProcessEvent[] = Array.isArray(body.trailing_events)
        ? body.trailing_events.slice(0, 600)
        : [];

      const trailingSnapshots: HabitDraftSnapshot[] = Array.isArray(
        body.trailing_snapshots
      )
        ? body.trailing_snapshots.slice(0, 50)
        : [];

      const batch = db.batch();
      if (trailingEvents.length > 0) {
        const chunkDocId = `chunk_final_${Date.now()}`;
        batch.set(
          sessionRef.collection(COLLECTIONS.SUB_PROCESS_CHUNKS).doc(chunkDocId),
          {
            chunk_index: 9999,
            event_count: trailingEvents.length,
            events: trailingEvents,
            saved_at: nowIso,
          }
        );
      }

      if (trailingSnapshots.length > 0) {
        trailingSnapshots.forEach((snap, idx) => {
          const seq = Math.max(1, Math.round(Number(snap.snapshot_seq) || idx + 1));
          const snapDocId = `snap_${String(seq).padStart(4, '0')}_final_${idx}`;
          batch.set(
            sessionRef.collection(COLLECTIONS.SUB_DRAFT_SNAPSHOTS).doc(snapDocId),
            {
              ...snap,
              snapshot_seq: seq,
              text: String(snap.text || '').slice(0, 8000),
              captured_at: snap.captured_at || nowIso,
            }
          );
        });
      }

      batch.update(sessionRef, {
        status: 'submitted_writing',
        final_text: finalText,
        char_count_with_spaces: charWithSpaces,
        char_count_without_spaces: charWithoutSpaces,
        word_count_eojeol: wordCountEojeol,
        process_summary: processSummary,
        sentence_timings: sentenceTimings,
        writing_submitted_at: nowIso,
        ...(trailingEvents.length > 0
          ? { process_chunk_count: FieldValue.increment(1) }
          : {}),
        ...(trailingSnapshots.length > 0
          ? { draft_snapshot_count: FieldValue.increment(trailingSnapshots.length) }
          : {}),
      });

      await batch.commit();

      return NextResponse.json({
        success: true,
        status: 'submitted_writing',
        char_count_with_spaces: charWithSpaces,
        sentence_count: sentenceTimings.length,
      });
    }

    // -----------------------------------------------------------------------
    // Action 3: Submit 4-item bilingual self-report checklist
    // -----------------------------------------------------------------------
    if (action === 'submit_self_report') {
      const sr = body.self_report;
      if (!sr || !Array.isArray(sr.q1_stages_and_purposes) || sr.q1_stages_and_purposes.length === 0) {
        return NextResponse.json(
          { error: '1번 문항(AI 활용 단계와 목적)을 최소 1개 이상 선택해 주세요.' },
          { status: 400 }
        );
      }
      if (!sr.q2_adoption_pattern || !sr.q4_self_verification) {
        return NextResponse.json(
          { error: '2번 및 4번 문항의 선택지를 모두 체크해 주세요.' },
          { status: 400 }
        );
      }

      const selfReport: HabitSelfReport = {
        display_language: sr.display_language || 'en',
        q1_stages_and_purposes: sr.q1_stages_and_purposes.map((v: any) => String(v)),
        q1_memo: String(sr.q1_memo || '').trim().slice(0, 1500),
        q2_adoption_pattern: String(sr.q2_adoption_pattern),
        q2_reason: String(sr.q2_reason || '').trim().slice(0, 1500),
        q3_no_ai_help: Boolean(sr.q3_no_ai_help),
        q3_helped_sentence_indices: Array.isArray(sr.q3_helped_sentence_indices)
          ? sr.q3_helped_sentence_indices
              .map((n: any) => Number(n))
              .filter((n: number) => Number.isFinite(n) && n >= 1)
          : [],
        q3_helped_sentence_texts: Array.isArray(sr.q3_helped_sentence_texts)
          ? sr.q3_helped_sentence_texts.map((s: any) => String(s)).slice(0, 100)
          : [],
        q3_specific_expressions_memo: String(sr.q3_specific_expressions_memo || '')
          .trim()
          .slice(0, 1500),
        q4_self_verification: String(sr.q4_self_verification),
        q4_memo: String(sr.q4_memo || '').trim().slice(0, 1500),
        submitted_at: nowIso,
      };

      await sessionRef.update({
        self_report: selfReport,
        status: 'completed',
        completed_at: nowIso,
      });

      return NextResponse.json({
        success: true,
        status: 'completed',
        completed_at: nowIso,
      });
    }

    return NextResponse.json(
      { error: '지원하지 않는 요청 action입니다.' },
      { status: 400 }
    );
  } catch (err: any) {
    console.error('[research/habit/session] Error:', err);
    return NextResponse.json(
      { error: err?.message || '세션 데이터 저장 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
