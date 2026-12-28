import { NextRequest, NextResponse } from 'next/server';
import { getHabitAdminDb } from '../../../../../lib/research-habit/firebaseAdmin';
import {
  decryptPii,
  HABIT_ADMIN_COOKIE_NAME,
  verifyAdminPassword,
  verifyAdminSessionCookieValue,
} from '../../../../../lib/research-habit/crypto';
import { RESEARCH_HABIT_CONFIG } from '../../../../../lib/research-habit/constants';
import {
  HabitAiLog,
  HabitDraftSnapshot,
  HabitProcessEvent,
  ResearchHabitParticipant,
  ResearchHabitPII,
  ResearchHabitSession,
} from '../../../../../types/researchHabit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function csvEscape(val: unknown): string {
  if (val === null || val === undefined) return '';
  const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildCsv(headers: string[], rows: unknown[][]): string {
  const headerLine = headers.map(csvEscape).join(',');
  const dataLines = rows.map((row) => row.map(csvEscape).join(','));
  return '\uFEFF' + [headerLine, ...dataLines].join('\r\n');
}

function todayStamp(): string {
  const d = new Date();
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

async function loadAllAnalysisData(includeSubcollections: boolean) {
  const db = getHabitAdminDb();
  const { COLLECTIONS } = RESEARCH_HABIT_CONFIG;

  const [participantsSnap, sessionsSnap] = await Promise.all([
    db.collection(COLLECTIONS.PARTICIPANTS).get(),
    db.collection(COLLECTIONS.SESSIONS).get(),
  ]);

  const participantsMap = new Map<string, ResearchHabitParticipant>();
  participantsSnap.forEach((docSnap) => {
    const p = docSnap.data() as ResearchHabitParticipant;
    participantsMap.set(p.participant_code, p);
  });

  const sessions: ResearchHabitSession[] = [];
  sessionsSnap.forEach((docSnap) => {
    sessions.push(docSnap.data() as ResearchHabitSession);
  });

  // Sort by participant_code numeric seq ascending (S01, S02, ..., S100)
  const codeNum = (code: string) => Number(code.replace(/^S/i, '')) || 0;
  sessions.sort(
    (a, b) =>
      codeNum(a.participant_code) - codeNum(b.participant_code) ||
      a.created_at.localeCompare(b.created_at)
  );

  const aiLogsBySession = new Map<string, HabitAiLog[]>();
  const eventsBySession = new Map<string, HabitProcessEvent[]>();
  const snapshotsBySession = new Map<string, HabitDraftSnapshot[]>();

  if (includeSubcollections) {
    await Promise.all(
      sessions.map(async (s) => {
        const sRef = db.collection(COLLECTIONS.SESSIONS).doc(s.session_id);
        const [aiSnap, chunksSnap, snapshotsSnap] = await Promise.all([
          sRef.collection(COLLECTIONS.SUB_AI_LOGS).orderBy('turn_index', 'asc').get(),
          sRef.collection(COLLECTIONS.SUB_PROCESS_CHUNKS).orderBy('chunk_index', 'asc').get(),
          sRef
            .collection(COLLECTIONS.SUB_DRAFT_SNAPSHOTS)
            .orderBy('snapshot_seq', 'asc')
            .get(),
        ]);

        const aiList: HabitAiLog[] = [];
        aiSnap.forEach((d) => aiList.push(d.data() as HabitAiLog));
        aiLogsBySession.set(s.session_id, aiList);

        const evList: HabitProcessEvent[] = [];
        chunksSnap.forEach((d) => {
          const chunk = d.data() as { events?: HabitProcessEvent[] };
          if (Array.isArray(chunk.events)) {
            evList.push(...chunk.events);
          }
        });
        evList.sort((a, b) => a.t_ms - b.t_ms);
        eventsBySession.set(s.session_id, evList);

        const snapList: HabitDraftSnapshot[] = [];
        snapshotsSnap.forEach((d) => snapList.push(d.data() as HabitDraftSnapshot));
        snapList.sort((a, b) => a.snapshot_seq - b.snapshot_seq || a.t_ms - b.t_ms);
        snapshotsBySession.set(s.session_id, snapList);
      })
    );
  }

  return {
    participants: Array.from(participantsMap.values()).sort(
      (a, b) => codeNum(a.participant_code) - codeNum(b.participant_code)
    ),
    participantsMap,
    sessions,
    aiLogsBySession,
    eventsBySession,
    snapshotsBySession,
  };
}

export async function GET(req: NextRequest) {
  const cookieVal = req.cookies.get(HABIT_ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminSessionCookieValue(cookieVal)) {
    return NextResponse.json(
      { error: '연구자 관리자 인증이 필요합니다.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const url = new URL(req.url);
    const mode = url.searchParams.get('mode');
    const format = url.searchParams.get('format') || 'json';

    // -----------------------------------------------------------------------
    // Single-Participant Full Detail View (Anonymized, No PII)
    // -----------------------------------------------------------------------
    if (mode === 'detail') {
      const sessionId = url.searchParams.get('sessionId')?.trim() || '';
      if (!sessionId) {
        return NextResponse.json(
          { error: 'sessionId 파라미터가 필요합니다.' },
          { status: 400 }
        );
      }

      const db = getHabitAdminDb();
      const { COLLECTIONS } = RESEARCH_HABIT_CONFIG;
      const sRef = db.collection(COLLECTIONS.SESSIONS).doc(sessionId);
      const sSnap = await sRef.get();

      if (!sSnap.exists) {
        return NextResponse.json(
          { error: '해당 세션을 찾을 수 없습니다.' },
          { status: 404 }
        );
      }

      const sessionData = sSnap.data() as ResearchHabitSession;
      const [participantSnap, aiSnap, chunksSnap, snapshotsSnap] = await Promise.all([
        db
          .collection(COLLECTIONS.PARTICIPANTS)
          .doc(sessionData.participant_code)
          .get(),
        sRef.collection(COLLECTIONS.SUB_AI_LOGS).orderBy('turn_index', 'asc').get(),
        sRef.collection(COLLECTIONS.SUB_PROCESS_CHUNKS).orderBy('chunk_index', 'asc').get(),
        sRef
          .collection(COLLECTIONS.SUB_DRAFT_SNAPSHOTS)
          .orderBy('snapshot_seq', 'asc')
          .get(),
      ]);

      const participant = participantSnap.exists
        ? (participantSnap.data() as ResearchHabitParticipant)
        : null;

      const aiLogs: HabitAiLog[] = [];
      aiSnap.forEach((d) => aiLogs.push(d.data() as HabitAiLog));

      const processEvents: HabitProcessEvent[] = [];
      chunksSnap.forEach((d) => {
        const chunk = d.data() as { events?: HabitProcessEvent[] };
        if (Array.isArray(chunk.events)) {
          processEvents.push(...chunk.events);
        }
      });
      processEvents.sort((a, b) => a.t_ms - b.t_ms);

      const draftSnapshots: HabitDraftSnapshot[] = [];
      snapshotsSnap.forEach((d) => draftSnapshots.push(d.data() as HabitDraftSnapshot));
      draftSnapshots.sort((a, b) => a.snapshot_seq - b.snapshot_seq || a.t_ms - b.t_ms);

      return NextResponse.json(
        {
          participant,
          session: sessionData,
          ai_logs: aiLogs,
          process_events: processEvents,
          draft_snapshots: draftSnapshots,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // -----------------------------------------------------------------------
    // Dashboard Stats Preview (Anonymized, No PII)
    // -----------------------------------------------------------------------
    if (mode === 'stats') {
      const { participants, participantsMap, sessions } = await loadAllAnalysisData(false);

      const completedCount = sessions.filter((s) => s.status === 'completed').length;
      const submittedWritingCount = sessions.filter(
        (s) => s.status === 'submitted_writing' || s.status === 'completed'
      ).length;
      const totalAiTurns = sessions.reduce((acc, s) => acc + (s.ai_turn_count || 0), 0);

      const previewRows = sessions.map((s) => {
        const p = participantsMap.get(s.participant_code);
        const rawText = (s.final_text || '').trim();
        const textPreview =
          rawText.length > 140 ? `${rawText.slice(0, 140)}…` : rawText;
        return {
          participant_code: s.participant_code,
          session_id: s.session_id,
          status: s.status,
          nationality: p?.nationality || '',
          native_language: p?.native_language || '',
          topik_level: p?.topik_level || '',
          device_type: p?.device_type || '',
          char_count_with_spaces: s.char_count_with_spaces || 0,
          sentence_count: s.sentence_timings?.length || 0,
          total_elapsed_sec: s.process_summary
            ? Number((s.process_summary.total_elapsed_ms / 1000).toFixed(1))
            : 0,
          active_writing_sec: s.process_summary
            ? Number((s.process_summary.active_writing_ms / 1000).toFixed(1))
            : 0,
          mean_sentence_active_sec: s.process_summary?.mean_sentence_active_sec || 0,
          ai_turn_count: s.ai_turn_count || 0,
          paste_blocked_count: s.process_summary?.paste_blocked_count || 0,
          text_preview: textPreview,
          created_at: s.created_at,
          completed_at: s.completed_at,
        };
      });

      return NextResponse.json(
        {
          summary: {
            total_participants: participants.length,
            total_sessions: sessions.length,
            submitted_writing_count: submittedWritingCount,
            completed_count: completedCount,
            total_ai_turns: totalAiTurns,
          },
          rows: previewRows,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const stamp = todayStamp();

    // -----------------------------------------------------------------------
    // 1. Full Analysis JSON Bundle (No PII)
    // -----------------------------------------------------------------------
    if (format === 'json') {
      const {
        participants,
        sessions,
        aiLogsBySession,
        eventsBySession,
        snapshotsBySession,
      } = await loadAllAnalysisData(true);

      const bundle = {
        exported_at: new Date().toISOString(),
        schema_version: 'research_habit_v1.1',
        pii_included: false,
        participants,
        sessions: sessions.map((s) => ({
          ...s,
          ai_logs: aiLogsBySession.get(s.session_id) || [],
          process_events: eventsBySession.get(s.session_id) || [],
          draft_snapshots: snapshotsBySession.get(s.session_id) || [],
        })),
      };

      return new NextResponse(JSON.stringify(bundle, null, 2), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': `attachment; filename="habit_analysis_bundle_${stamp}.json"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    // -----------------------------------------------------------------------
    // 2. Sessions & Participant Summary CSV (1 row per session)
    // -----------------------------------------------------------------------
    if (format === 'csv_summary') {
      const { participantsMap, sessions } = await loadAllAnalysisData(false);

      const headers = [
        'participant_code',
        'session_id',
        'status',
        'created_at',
        'writing_submitted_at',
        'completed_at',
        'nationality',
        'native_language',
        'bilingual_lang',
        'topik_level',
        'study_duration_months',
        'gender',
        'age_group',
        'device_type',
        'input_method',
        'korean_typing_proficiency',
        'genai_has_experience',
        'genai_frequency',
        'genai_purposes',
        'task_title',
        'char_count_with_spaces',
        'char_count_without_spaces',
        'word_count_eojeol',
        'sentence_count',
        'planning_sec',
        'total_elapsed_sec',
        'active_writing_sec',
        'mean_sentence_elapsed_sec',
        'mean_sentence_active_sec',
        'total_keystrokes',
        'backspace_count',
        'delete_count',
        'pause_count_2s',
        'pause_count_5s',
        'total_pause_sec',
        'max_pause_sec',
        'focus_lost_count',
        'focus_lost_sec',
        'paste_blocked_count',
        'ai_copy_count',
        'ai_copied_chars_total',
        'bulk_delete_count',
        'bulk_deleted_chars',
        'leading_edge_edit_count',
        'non_leading_edge_edit_count',
        'draft_snapshot_count',
        'ai_turn_count',
        'q1_stages_and_purposes',
        'q1_memo',
        'q2_adoption_pattern',
        'q2_reason',
        'q3_no_ai_help',
        'q3_helped_sentence_indices',
        'q3_specific_expressions_memo',
        'q4_self_verification',
        'q4_memo',
        'sentence_timings_sec_list',
        'final_text',
      ];

      const rows = sessions.map((s) => {
        const p = participantsMap.get(s.participant_code);
        const ps = s.process_summary;
        const sr = s.self_report;
        const sentSecList = (s.sentence_timings || [])
          .map((st) => `S${st.sentence_index}:${st.active_sec}s(elapsed:${st.elapsed_sec}s)`)
          .join(' | ');

        return [
          s.participant_code,
          s.session_id,
          s.status,
          s.created_at,
          s.writing_submitted_at || '',
          s.completed_at || '',
          p?.nationality || '',
          p?.native_language || '',
          p?.bilingual_lang || '',
          p?.topik_level || '',
          p?.study_duration_months ?? '',
          p?.gender || '',
          p?.age_group || '',
          p?.device_type || '',
          p?.input_method || '',
          p?.korean_typing_proficiency ?? '',
          p?.genai_writing_experience?.has_experience ?? '',
          p?.genai_writing_experience?.frequency || '',
          (p?.genai_writing_experience?.purposes || []).join('; '),
          s.task_title,
          s.char_count_with_spaces,
          s.char_count_without_spaces,
          s.word_count_eojeol,
          s.sentence_timings?.length || 0,
          ps ? Number((ps.planning_ms / 1000).toFixed(2)) : '',
          ps ? Number((ps.total_elapsed_ms / 1000).toFixed(2)) : '',
          ps ? Number((ps.active_writing_ms / 1000).toFixed(2)) : '',
          ps?.mean_sentence_elapsed_sec ?? '',
          ps?.mean_sentence_active_sec ?? '',
          ps?.total_keystrokes ?? '',
          ps?.backspace_count ?? '',
          ps?.delete_count ?? '',
          ps?.pause_count_2s ?? '',
          ps?.pause_count_5s ?? '',
          ps ? Number((ps.total_pause_ms / 1000).toFixed(2)) : '',
          ps ? Number((ps.max_pause_ms / 1000).toFixed(2)) : '',
          ps?.focus_lost_count ?? '',
          ps ? Number((ps.focus_lost_ms / 1000).toFixed(2)) : '',
          ps?.paste_blocked_count ?? '',
          ps?.ai_copy_count ?? 0,
          ps?.ai_copied_chars_total ?? 0,
          ps?.bulk_delete_count ?? 0,
          ps?.bulk_deleted_chars ?? 0,
          ps?.leading_edge_edit_count ?? '',
          ps?.non_leading_edge_edit_count ?? '',
          s.draft_snapshot_count ?? 0,
          s.ai_turn_count || 0,
          sr ? sr.q1_stages_and_purposes.join('; ') : '',
          sr?.q1_memo || '',
          sr?.q2_adoption_pattern || '',
          sr?.q2_reason || '',
          sr ? sr.q3_no_ai_help : '',
          sr ? sr.q3_helped_sentence_indices.join('; ') : '',
          sr?.q3_specific_expressions_memo || '',
          sr?.q4_self_verification || '',
          sr?.q4_memo || '',
          sentSecList,
          s.final_text || '',
        ];
      });

      const csv = buildCsv(headers, rows);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="habit_sessions_summary_${stamp}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    // -----------------------------------------------------------------------
    // 3. Per-Sentence Writing Time CSV (문장 구분 기호 ., ?, ! 기준 문장별 작성 시간)
    // -----------------------------------------------------------------------
    if (format === 'csv_sentences') {
      const { sessions } = await loadAllAnalysisData(false);

      const headers = [
        'participant_code',
        'session_id',
        'sentence_index',
        'delimiter',
        'char_count_with_spaces',
        'started_at_ms',
        'completed_at_ms',
        'elapsed_sec',
        'active_sec',
        'keystroke_count',
        'delete_count',
        'pause_count_2s',
        'marked_ai_helped_q3',
        'sentence_text',
      ];

      const rows: unknown[][] = [];
      for (const s of sessions) {
        const helpedSet = new Set(s.self_report?.q3_helped_sentence_indices || []);
        for (const st of s.sentence_timings || []) {
          rows.push([
            s.participant_code,
            s.session_id,
            st.sentence_index,
            st.delimiter,
            st.char_count_with_spaces,
            st.started_at_ms,
            st.completed_at_ms,
            st.elapsed_sec,
            st.active_sec,
            st.keystroke_count,
            st.delete_count,
            st.pause_count_2s,
            helpedSet.has(st.sentence_index) ? 'Y' : 'N',
            st.sentence_text,
          ]);
        }
      }

      const csv = buildCsv(headers, rows);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="habit_sentence_timings_${stamp}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    // -----------------------------------------------------------------------
    // 4. AI Prompt & Response Logs CSV (1 row per AI turn)
    // -----------------------------------------------------------------------
    if (format === 'csv_ai_logs') {
      const { sessions, aiLogsBySession } = await loadAllAnalysisData(true);

      const headers = [
        'participant_code',
        'session_id',
        'turn_index',
        'requested_at',
        'responded_at',
        'elapsed_sec_at_request',
        'latency_ms',
        'system_prompt_version',
        'model_requested',
        'model_version',
        'draft_char_count_with_spaces',
        'user_prompt',
        'ai_response_raw',
        'draft_snapshot_at_request',
      ];

      const rows: unknown[][] = [];
      for (const s of sessions) {
        const logs = aiLogsBySession.get(s.session_id) || [];
        for (const log of logs) {
          rows.push([
            log.participant_code,
            log.session_id,
            log.turn_index,
            log.requested_at,
            log.responded_at,
            Number((log.elapsed_ms_at_request / 1000).toFixed(2)),
            log.latency_ms,
            log.system_prompt_version,
            log.model_requested,
            log.model_version,
            log.draft_char_count_with_spaces,
            log.user_prompt,
            log.ai_response_raw,
            log.draft_snapshot_at_request,
          ]);
        }
      }

      const csv = buildCsv(headers, rows);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="habit_ai_logs_${stamp}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    // -----------------------------------------------------------------------
    // 5. Raw Keystroke / Delete / Pause / Sentence Timeline Events CSV
    // -----------------------------------------------------------------------
    if (format === 'csv_process_events') {
      const { sessions, eventsBySession } = await loadAllAnalysisData(true);

      const headers = [
        'participant_code',
        'session_id',
        'event_seq',
        't_ms',
        'active_ms',
        'type',
        'delta',
        'len_with_spaces',
        'sentence_count',
        'cursor_pos',
        'is_leading_edge',
        'copied_len',
        'bulk_deleted_chars',
        'pause_ms',
        'meta',
      ];

      const rows: unknown[][] = [];
      for (const s of sessions) {
        const events = eventsBySession.get(s.session_id) || [];
        events.forEach((ev, idx) => {
          rows.push([
            s.participant_code,
            s.session_id,
            idx + 1,
            ev.t_ms,
            ev.active_ms,
            ev.type,
            ev.delta,
            ev.len_with_spaces,
            ev.sentence_count,
            ev.cursor_pos ?? '',
            ev.is_leading_edge !== undefined ? (ev.is_leading_edge ? 'Y' : 'N') : '',
            ev.copied_len ?? '',
            ev.bulk_deleted_chars ?? '',
            ev.pause_ms ?? '',
            ev.meta || '',
          ]);
        });
      }

      const csv = buildCsv(headers, rows);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="habit_process_events_${stamp}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    // -----------------------------------------------------------------------
    // 6. Intermediate Draft Snapshots CSV (60s / sentence_end / ai_response)
    // -----------------------------------------------------------------------
    if (format === 'csv_draft_snapshots') {
      const { sessions, snapshotsBySession } = await loadAllAnalysisData(true);

      const headers = [
        'participant_code',
        'session_id',
        'snapshot_seq',
        'captured_at',
        't_ms',
        'active_ms',
        'trigger',
        'char_count_with_spaces',
        'sentence_count',
        'meta',
        'text',
      ];

      const rows: unknown[][] = [];
      for (const s of sessions) {
        const snaps = snapshotsBySession.get(s.session_id) || [];
        for (const snap of snaps) {
          rows.push([
            s.participant_code,
            s.session_id,
            snap.snapshot_seq,
            snap.captured_at,
            snap.t_ms,
            snap.active_ms,
            snap.trigger,
            snap.char_count_with_spaces,
            snap.sentence_count,
            snap.meta || '',
            snap.text,
          ]);
        }
      }

      const csv = buildCsv(headers, rows);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="habit_draft_snapshots_${stamp}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    return NextResponse.json(
      { error: '지원하지 않는 다운로드 형식입니다.' },
      { status: 400 }
    );
  } catch (err: any) {
    console.error('[research/admin/export] GET error:', err);
    return NextResponse.json(
      { error: err?.message || '데이터 내보내기 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

/**
 * Separate Double-Gated Confidential PII Mapping Export (Decrypted on-the-fly in memory)
 * Requires BOTH valid admin session cookie AND password re-verification.
 */
export async function POST(req: NextRequest) {
  const cookieVal = req.cookies.get(HABIT_ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminSessionCookieValue(cookieVal)) {
    return NextResponse.json(
      { error: '연구자 관리자 인증이 필요합니다.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const body = await req.json();
    const password = typeof body?.password === 'string' ? body.password : '';
    const check = verifyAdminPassword(password);
    if (!check.ok) {
      return NextResponse.json(
        { error: '가명 매핑표 다운로드 비밀번호 재확인이 일치하지 않습니다.' },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const db = getHabitAdminDb();
    const { COLLECTIONS } = RESEARCH_HABIT_CONFIG;
    const piiSnap = await db.collection(COLLECTIONS.PII).get();

    const list: ResearchHabitPII[] = [];
    piiSnap.forEach((d) => list.push(d.data() as ResearchHabitPII));

    const codeNum = (code: string) => Number(code.replace(/^S/i, '')) || 0;
    list.sort((a, b) => codeNum(a.participant_code) - codeNum(b.participant_code));

    const headers = [
      'participant_code',
      'full_name',
      'student_id',
      'student_id_hmac',
      'consent_version',
      'consent_agreed_at',
      'created_at',
    ];

    const rows = list.map((item) => [
      item.participant_code,
      decryptPii(item.name_enc),
      decryptPii(item.student_id_enc),
      item.student_id_hmac,
      item.consent_version,
      item.consent_agreed_at,
      item.created_at,
    ]);

    const csv = buildCsv(headers, rows);
    const stamp = todayStamp();

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="habit_pii_mapping_CONFIDENTIAL_${stamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (err: any) {
    console.error('[research/admin/export] POST PII error:', err);
    return NextResponse.json(
      { error: err?.message || '가명 매핑표 복호화 내보내기 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

/**
 * Permanently delete a test session (and its subcollections + orphan participant/PII record).
 * Protected by admin session cookie + explicit participant_code confirmation.
 */
export async function DELETE(req: NextRequest) {
  const cookieVal = req.cookies.get(HABIT_ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminSessionCookieValue(cookieVal)) {
    return NextResponse.json(
      { error: '연구자 관리자 인증이 필요합니다.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const body = await req.json();
    const sessionId = typeof body?.session_id === 'string' ? body.session_id.trim() : '';
    const confirmCode =
      typeof body?.confirm_code === 'string' ? body.confirm_code.trim().toUpperCase() : '';

    if (!sessionId || !confirmCode) {
      return NextResponse.json(
        { error: '삭제할 세션 ID와 확인용 연구 코드가 필요합니다.' },
        { status: 400 }
      );
    }

    const db = getHabitAdminDb();
    const { COLLECTIONS } = RESEARCH_HABIT_CONFIG;
    const sessionRef = db.collection(COLLECTIONS.SESSIONS).doc(sessionId);
    const sessionSnap = await sessionRef.get();

    if (!sessionSnap.exists) {
      return NextResponse.json(
        { error: '이미 삭제되었거나 존재하지 않는 세션입니다.' },
        { status: 404 }
      );
    }

    const sessionData = sessionSnap.data() as ResearchHabitSession;
    const participantCode = String(sessionData.participant_code || '').toUpperCase();

    if (participantCode !== confirmCode) {
      return NextResponse.json(
        { error: `입력한 확인 코드(${confirmCode})가 대상 연구 코드(${participantCode})와 일치하지 않습니다.` },
        { status: 400 }
      );
    }

    // 1. Delete all docs in subcollections (`ai_logs`, `process_chunks`, `draft_snapshots`)
    const [aiSnap, chunksSnap, snapshotsSnap] = await Promise.all([
      sessionRef.collection(COLLECTIONS.SUB_AI_LOGS).get(),
      sessionRef.collection(COLLECTIONS.SUB_PROCESS_CHUNKS).get(),
      sessionRef.collection(COLLECTIONS.SUB_DRAFT_SNAPSHOTS).get(),
    ]);

    const refsToDelete: FirebaseFirestore.DocumentReference[] = [];
    aiSnap.forEach((d) => refsToDelete.push(d.ref));
    chunksSnap.forEach((d) => refsToDelete.push(d.ref));
    snapshotsSnap.forEach((d) => refsToDelete.push(d.ref));
    refsToDelete.push(sessionRef);

    // Commit deletes in batches of 400
    for (let i = 0; i < refsToDelete.length; i += 400) {
      const batch = db.batch();
      refsToDelete.slice(i, i + 400).forEach((ref) => batch.delete(ref));
      await batch.commit();
    }

    // 2. If no other sessions remain for this participant_code, remove participant & PII docs too
    const remainingSnap = await db
      .collection(COLLECTIONS.SESSIONS)
      .where('participant_code', '==', sessionData.participant_code)
      .limit(1)
      .get();

    let deletedParticipantDocs = false;
    if (remainingSnap.empty && sessionData.participant_code) {
      const pBatch = db.batch();
      pBatch.delete(
        db.collection(COLLECTIONS.PARTICIPANTS).doc(sessionData.participant_code)
      );
      pBatch.delete(
        db.collection(COLLECTIONS.PII).doc(sessionData.participant_code)
      );
      await pBatch.commit();
      deletedParticipantDocs = true;
    }

    return NextResponse.json(
      {
        success: true,
        deleted_session_id: sessionId,
        deleted_participant_code: sessionData.participant_code,
        deleted_participant_docs: deletedParticipantDocs,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err: any) {
    console.error('[research/admin/export] DELETE error:', err);
    return NextResponse.json(
      { error: err?.message || '테스트 데이터 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
