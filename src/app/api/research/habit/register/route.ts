import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getHabitAdminDb } from '../../../../../lib/research-habit/firebaseAdmin';
import {
  computeStudentIdHmac,
  encryptPii,
  signParticipantSessionToken,
} from '../../../../../lib/research-habit/crypto';
import {
  mapNativeLanguageToBilingualLang,
  RESEARCH_HABIT_CONFIG,
} from '../../../../../lib/research-habit/constants';
import {
  HabitDeviceType,
  HabitInputMethod,
  HabitTopikLevel,
  ResearchHabitParticipant,
  ResearchHabitPII,
  ResearchHabitSession,
} from '../../../../../types/researchHabit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function formatParticipantCode(seq: number): string {
  return `S${String(seq).padStart(2, '0')}`;
}

function generateSessionId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `HAB-${y}${m}${d}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      consent_agreed,
      full_name,
      student_id,
      nationality,
      native_language,
      topik_level,
      study_duration_months,
      gender,
      age_group,
      device_type,
      input_method,
      korean_typing_proficiency,
      genai_writing_experience,
    } = body || {};

    if (consent_agreed !== true) {
      return NextResponse.json(
        { error: '연구 참여 사전 고지 및 자발적 동의가 필요합니다.' },
        { status: 400 }
      );
    }

    if (!full_name || typeof full_name !== 'string' || full_name.trim().length < 1) {
      return NextResponse.json({ error: '이름을 입력해 주세요.' }, { status: 400 });
    }
    if (!student_id || typeof student_id !== 'string' || student_id.trim().length < 2) {
      return NextResponse.json({ error: '학번을 입력해 주세요.' }, { status: 400 });
    }
    if (!nationality || !native_language || !gender || !age_group) {
      return NextResponse.json(
        { error: '필수 배경 정보(국적, 모국어, 성별, 연령대)를 모두 입력해 주세요.' },
        { status: 400 }
      );
    }

    const validTopik: HabitTopikLevel[] = ['1', '2', '3', '4', '5', '6', 'none'];
    const normalizedTopik: HabitTopikLevel = validTopik.includes(topik_level)
      ? topik_level
      : 'none';

    const validDevice: HabitDeviceType[] = ['pc', 'tablet', 'mobile'];
    const normalizedDevice: HabitDeviceType = validDevice.includes(device_type)
      ? device_type
      : 'pc';

    const validInput: HabitInputMethod[] = [
      'physical_keyboard',
      'touch_keyboard',
      'other',
    ];
    const normalizedInput: HabitInputMethod = validInput.includes(input_method)
      ? input_method
      : 'physical_keyboard';

    const parsedDuration = Math.max(0, Math.min(600, Number(study_duration_months) || 0));
    const parsedTyping = Math.max(1, Math.min(5, Math.round(Number(korean_typing_proficiency) || 3)));

    const bilingualLang = mapNativeLanguageToBilingualLang(String(native_language));

    // Encrypt PII on server before DB write
    const encName = encryptPii(full_name);
    const encStudentId = encryptPii(student_id);
    const studentIdHmac = computeStudentIdHmac(student_id);

    const db = getHabitAdminDb();
    const { COLLECTIONS } = RESEARCH_HABIT_CONFIG;
    const counterRef = db.collection(COLLECTIONS.META).doc(COLLECTIONS.COUNTER_DOC);

    const nowIso = new Date().toISOString();
    const sessionId = generateSessionId();

    const { participantCode } = await db.runTransaction(async (tx) => {
      const counterSnap = await tx.get(counterRef);
      const lastSeq = counterSnap.exists
        ? Number(counterSnap.data()?.last_seq || 0)
        : 0;
      const nextSeq = lastSeq + 1;
      const code = formatParticipantCode(nextSeq);

      const piiRecord: ResearchHabitPII = {
        participant_code: code,
        name_enc: encName.encrypted,
        student_id_enc: encStudentId.encrypted,
        student_id_hmac: studentIdHmac,
        encryption_key_version: encName.keyVersion,
        consent_version: RESEARCH_HABIT_CONFIG.CONSENT_VERSION,
        consent_agreed_at: nowIso,
        created_at: nowIso,
      };

      const participantRecord: ResearchHabitParticipant = {
        participant_code: code,
        nationality: String(nationality).trim(),
        native_language: String(native_language).trim(),
        bilingual_lang: bilingualLang,
        topik_level: normalizedTopik,
        study_duration_months: parsedDuration,
        gender: String(gender).trim(),
        age_group: String(age_group).trim(),
        device_type: normalizedDevice,
        input_method: normalizedInput,
        korean_typing_proficiency: parsedTyping,
        genai_writing_experience: {
          has_experience: Boolean(genai_writing_experience?.has_experience),
          frequency: String(genai_writing_experience?.frequency || '거의 사용하지 않음'),
          purposes: Array.isArray(genai_writing_experience?.purposes)
            ? genai_writing_experience.purposes.map((p: any) => String(p)).slice(0, 10)
            : [],
        },
        consent_version: RESEARCH_HABIT_CONFIG.CONSENT_VERSION,
        created_at: nowIso,
      };

      const sessionRecord: ResearchHabitSession = {
        session_id: sessionId,
        participant_code: code,
        task_id: RESEARCH_HABIT_CONFIG.TASK_ID,
        task_title: RESEARCH_HABIT_CONFIG.TASK_TITLE,
        target_char_range: [
          RESEARCH_HABIT_CONFIG.TARGET_MIN_CHARS,
          RESEARCH_HABIT_CONFIG.TARGET_MAX_CHARS,
        ],
        status: 'writing',
        final_text: '',
        char_count_with_spaces: 0,
        char_count_without_spaces: 0,
        word_count_eojeol: 0,
        process_summary: null,
        sentence_timings: [],
        process_chunk_count: 0,
        ai_turn_count: 0,
        max_ai_turns: RESEARCH_HABIT_CONFIG.MAX_AI_TURNS,
        self_report: null,
        created_at: nowIso,
        writing_submitted_at: null,
        completed_at: null,
      };

      tx.set(
        counterRef,
        {
          last_seq: nextSeq,
          updated_at: nowIso,
        },
        { merge: true }
      );
      tx.set(db.collection(COLLECTIONS.PII).doc(code), piiRecord);
      tx.set(db.collection(COLLECTIONS.PARTICIPANTS).doc(code), participantRecord);
      tx.set(db.collection(COLLECTIONS.SESSIONS).doc(sessionId), sessionRecord);

      return { participantCode: code };
    });

    const sessionToken = signParticipantSessionToken({
      sessionId,
      participantCode,
    });

    return NextResponse.json({
      success: true,
      participant_code: participantCode,
      session_id: sessionId,
      session_token: sessionToken,
      bilingual_lang: bilingualLang,
      max_ai_turns: RESEARCH_HABIT_CONFIG.MAX_AI_TURNS,
    });
  } catch (err: any) {
    console.error('[research/habit/register] Error:', err);
    return NextResponse.json(
      {
        error:
          err?.message ||
          '참여자 코드 발급 및 등록 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      },
      { status: 500 }
    );
  }
}
