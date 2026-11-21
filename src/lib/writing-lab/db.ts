import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  runTransaction,
  Firestore,
} from 'firebase/firestore';
import {
  ResearchParticipantPII,
  ResearchSurvey,
  WritingSession,
  PreSurveyBackgroundInfo,
  SurveyType,
  WritingSessionType,
} from '../../types/writingLab';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'wooriban1.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'wooriban1',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'wooriban1.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

let firestoreInstance: Firestore | null = null;

export function getWritingLabDb(): Firestore {
  if (!firestoreInstance) {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    firestoreInstance = getFirestore(app);
  }
  return firestoreInstance;
}

/**
 * Isolated Collection Names (Strict Namespace Isolation)
 */
export const WRITING_LAB_COLLECTIONS = {
  META: 'research_meta',
  COUNTER_DOC_ID: 'writing_lab_counter',
  PII: 'research_participants_pii',
  SURVEYS: 'research_surveys',
  SESSIONS: 'writing_sessions',
} as const;

/**
 * Formats Firestore error into clear user-facing Korean message (No silent local fallback)
 */
export function formatWritingLabFirestoreError(err: any, actionName: string): string {
  const code = err?.code || '';
  if (code === 'permission-denied' || String(err?.message || '').includes('Missing or insufficient permissions')) {
    return `[Cloud Firestore 권한 오류] '${actionName}' 저장에 실패했습니다. Firebase 콘솔의 Firestore Rules에 writing-lab 전용 컬렉션(research_meta, research_participants_pii, research_surveys, writing_sessions) 권한 규칙이 적용되어 있는지 확인한 후 다시 시도해 주세요.`;
  }
  if (code === 'unavailable' || code === 'deadline-exceeded') {
    return `[네트워크 연결 오류] 서버와 통신이 지연되어 '${actionName}'이(가) 클라우드 DB에 저장되지 않았습니다. 인터넷 연결을 확인한 뒤 다시 [제출] 버튼을 눌러주세요.`;
  }
  return `[DB 저장 실패] '${actionName}' 처리 중 오류가 발생했습니다 (${err?.message || '알 수 없는 오류'}). 잠시 후 다시 시도해 주세요.`;
}

// ============================================================================
// 1. Participant PII & Consent (`research_participants_pii`)
// ============================================================================

/**
 * Look up participant PII record by Firebase Auth user_id
 */
export async function getParticipantByUserId(
  userId: string
): Promise<ResearchParticipantPII | null> {
  if (!userId) return null;
  const db = getWritingLabDb();
  const q = query(
    collection(db, WRITING_LAB_COLLECTIONS.PII),
    where('user_id', '==', userId)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return snap.docs[0].data() as ResearchParticipantPII;
}

/**
 * Atomically allocate a new `participant_code` ('P001', 'P002', ...) using Firestore `runTransaction`
 * and save IRB Electronic Consent to `research_participants_pii`.
 */
export async function submitParticipantConsentTransaction(params: {
  userId: string;
  fullName: string;
  email: string;
  contactInfo: string;
}): Promise<ResearchParticipantPII> {
  const { userId, fullName, email, contactInfo } = params;
  if (!userId) {
    throw new Error('로그인된 사용자 식별자(user_id)가 없습니다. 먼저 로그인해 주세요.');
  }

  try {
    // 1. Check if this user already has a participant_code
    const existing = await getParticipantByUserId(userId);
    if (existing) {
      return existing;
    }

    const db = getWritingLabDb();
    const counterRef = doc(
      db,
      WRITING_LAB_COLLECTIONS.META,
      WRITING_LAB_COLLECTIONS.COUNTER_DOC_ID
    );

    // 2. Run atomic transaction to increment counter & create participant record
    const createdRecord = await runTransaction(db, async (transaction) => {
      const counterSnap = await transaction.get(counterRef);
      const currentLastNumber = counterSnap.exists()
        ? Number(counterSnap.data()?.last_number || 0)
        : 0;
      const nextNumber = currentLastNumber + 1;
      const participantCode = `P${String(nextNumber).padStart(3, '0')}`;

      const piiRef = doc(db, WRITING_LAB_COLLECTIONS.PII, participantCode);
      const nowIso = new Date().toISOString();

      const record: ResearchParticipantPII = {
        participant_code: participantCode,
        user_id: userId,
        full_name: fullName.trim(),
        email: email.trim(),
        contact_info: contactInfo.trim(),
        consent_all_agreed: true,
        consent_agreed_at: nowIso,
        reward_sent: false,
        report_sent: false,
      };

      transaction.set(
        counterRef,
        {
          last_number: nextNumber,
          updated_at: nowIso,
        },
        { merge: true }
      );
      transaction.set(piiRef, record);

      return record;
    });

    return createdRecord;
  } catch (err: any) {
    throw new Error(formatWritingLabFirestoreError(err, 'IRB 전자 동의서 제출'));
  }
}

// ============================================================================
// 2. Pre & Post Surveys (`research_surveys`)
// ============================================================================

/**
 * Get surveys for a specific participant_code
 */
export async function getSurveysByParticipantCode(
  participantCode: string
): Promise<{ pre: ResearchSurvey | null; post: ResearchSurvey | null }> {
  const db = getWritingLabDb();
  const q = query(
    collection(db, WRITING_LAB_COLLECTIONS.SURVEYS),
    where('participant_code', '==', participantCode)
  );
  const snap = await getDocs(q);
  let pre: ResearchSurvey | null = null;
  let post: ResearchSurvey | null = null;

  snap.forEach((docSnap) => {
    const data = docSnap.data() as ResearchSurvey;
    if (data.survey_type === 'pre') pre = data;
    if (data.survey_type === 'post') post = data;
  });

  return { pre, post };
}

/**
 * Submit Pre or Post Survey to Cloud Firestore (`research_surveys`)
 * Document ID is deterministic: `${participantCode}_${surveyType}` to prevent duplicate submissions
 */
export async function submitResearchSurvey(params: {
  participantCode: string;
  surveyType: SurveyType;
  backgroundInfo: PreSurveyBackgroundInfo | null;
  likertResponses: Record<string, number>;
  openEndedResponses: Record<string, string> | null;
}): Promise<ResearchSurvey> {
  const {
    participantCode,
    surveyType,
    backgroundInfo,
    likertResponses,
    openEndedResponses,
  } = params;

  try {
    const db = getWritingLabDb();
    const docId = `${participantCode}_${surveyType}`;
    const surveyRef = doc(db, WRITING_LAB_COLLECTIONS.SURVEYS, docId);

    const record: ResearchSurvey = {
      id: docId,
      participant_code: participantCode,
      survey_type: surveyType,
      background_info: surveyType === 'pre' ? backgroundInfo : null,
      likert_responses: likertResponses,
      open_ended_responses: surveyType === 'post' ? openEndedResponses : null,
      submitted_at: new Date().toISOString(),
    };

    await setDoc(surveyRef, record);
    return record;
  } catch (err: any) {
    throw new Error(
      formatWritingLabFirestoreError(
        err,
        surveyType === 'pre' ? '사전 설문 제출' : '사후 설문 제출'
      )
    );
  }
}

// ============================================================================
// 3. Weekly Writing Sessions (`writing_sessions`)
// ============================================================================

/**
 * Deterministic Document ID for a participant's session (`P001_session_1`)
 */
export function getSessionDocId(participantCode: string, sessionOrder: number): string {
  return `${participantCode}_session_${sessionOrder}`;
}

/**
 * Fetch all 5 writing sessions for a participant
 */
export async function getSessionsByParticipantCode(
  participantCode: string
): Promise<WritingSession[]> {
  const db = getWritingLabDb();
  const q = query(
    collection(db, WRITING_LAB_COLLECTIONS.SESSIONS),
    where('participant_code', '==', participantCode)
  );
  const snap = await getDocs(q);
  const list: WritingSession[] = [];
  snap.forEach((d) => list.push(d.data() as WritingSession));
  return list.sort((a, b) => a.session_order - b.session_order);
}

/**
 * Fetch a single session by participantCode and sessionOrder
 */
export async function getWritingSession(
  participantCode: string,
  sessionOrder: number
): Promise<WritingSession | null> {
  const db = getWritingLabDb();
  const docId = getSessionDocId(participantCode, sessionOrder);
  const snap = await getDoc(doc(db, WRITING_LAB_COLLECTIONS.SESSIONS, docId));
  if (!snap.exists()) return null;
  return snap.data() as WritingSession;
}

/**
 * Submit Pre-Test (Session 1) or Post-Test (Session 5) single-draft assessment directly to 'completed'
 */
export async function submitAssessmentSessionToFirestore(params: {
  participantCode: string;
  weekNumber: number;
  sessionOrder: number;
  sessionType: 'pre_test' | 'post_test';
  taskTopic: string;
  draft1Text: string;
  draft1DurationSec: number;
}): Promise<WritingSession> {
  const {
    participantCode,
    weekNumber,
    sessionOrder,
    sessionType,
    taskTopic,
    draft1Text,
    draft1DurationSec,
  } = params;

  try {
    const db = getWritingLabDb();
    const docId = getSessionDocId(participantCode, sessionOrder);
    const nowIso = new Date().toISOString();

    const sessionRecord: WritingSession = {
      id: docId,
      participant_code: participantCode,
      week_number: weekNumber,
      session_order: sessionOrder,
      session_type: sessionType,
      experiment_mode: 'ssci_generic_baseline',
      prompt_version: 'v1.0_zeroshot',
      task_topic: taskTopic,
      draft1_text: draft1Text,
      draft1_char_count: draft1Text.length,
      draft1_duration_sec: draft1DurationSec,
      draft1_submitted_at: nowIso,
      ai_model_used: null,
      ai_temperature: null,
      ai_feedback_text: null,
      ai_feedback_generated_at: null,
      draft2_text: null,
      draft2_char_count: null,
      draft2_duration_sec: 0,
      paste_event_count: 0,
      status: 'completed',
      completed_at: nowIso,
    };

    await setDoc(doc(db, WRITING_LAB_COLLECTIONS.SESSIONS, docId), sessionRecord);
    return sessionRecord;
  } catch (err: any) {
    throw new Error(
      formatWritingLabFirestoreError(
        err,
        sessionType === 'pre_test' ? '1회기 사전평가 제출' : '5회기 사후평가 제출'
      )
    );
  }
}

/**
 * Training Session (Sessions 2~4) Step 1: Lock Draft 1 Snapshot & Save AI Feedback to Firestore
 */
export async function saveTrainingDraft1AndFeedbackToFirestore(params: {
  participantCode: string;
  weekNumber: number;
  sessionOrder: number;
  taskTopic: string;
  draft1Text: string;
  draft1DurationSec: number;
  aiModelUsed: string;
  aiTemperature: number;
  aiFeedbackText: string;
}): Promise<WritingSession> {
  const {
    participantCode,
    weekNumber,
    sessionOrder,
    taskTopic,
    draft1Text,
    draft1DurationSec,
    aiModelUsed,
    aiTemperature,
    aiFeedbackText,
  } = params;

  try {
    const db = getWritingLabDb();
    const docId = getSessionDocId(participantCode, sessionOrder);
    const nowIso = new Date().toISOString();

    const sessionRecord: WritingSession = {
      id: docId,
      participant_code: participantCode,
      week_number: weekNumber,
      session_order: sessionOrder,
      session_type: 'training',
      experiment_mode: 'ssci_generic_baseline',
      prompt_version: 'v1.0_zeroshot',
      task_topic: taskTopic,
      draft1_text: draft1Text,
      draft1_char_count: draft1Text.length,
      draft1_duration_sec: draft1DurationSec,
      draft1_submitted_at: nowIso,
      ai_model_used: aiModelUsed,
      ai_temperature: aiTemperature,
      ai_feedback_text: aiFeedbackText,
      ai_feedback_generated_at: nowIso,
      draft2_text: draft1Text, // Initial seed for Step 2 editor
      draft2_char_count: draft1Text.length,
      draft2_duration_sec: 0,
      paste_event_count: 0,
      status: 'feedback_ready',
      completed_at: null,
    };

    await setDoc(doc(db, WRITING_LAB_COLLECTIONS.SESSIONS, docId), sessionRecord);
    return sessionRecord;
  } catch (err: any) {
    throw new Error(
      formatWritingLabFirestoreError(err, '초안(Draft 1) 및 AI 피드백 스냅샷 저장')
    );
  }
}

/**
 * Training Session (Sessions 2~4) Step 2: Finalize Draft 2 Revision to Firestore
 */
export async function submitTrainingDraft2ToFirestore(params: {
  participantCode: string;
  sessionOrder: number;
  draft2Text: string;
  draft2DurationSec: number;
  pasteEventCount: number;
}): Promise<void> {
  const {
    participantCode,
    sessionOrder,
    draft2Text,
    draft2DurationSec,
    pasteEventCount,
  } = params;

  try {
    const db = getWritingLabDb();
    const docId = getSessionDocId(participantCode, sessionOrder);
    const nowIso = new Date().toISOString();

    await updateDoc(doc(db, WRITING_LAB_COLLECTIONS.SESSIONS, docId), {
      draft2_text: draft2Text,
      draft2_char_count: draft2Text.length,
      draft2_duration_sec: draft2DurationSec,
      paste_event_count: pasteEventCount,
      status: 'completed',
      completed_at: nowIso,
    });
  } catch (err: any) {
    throw new Error(
      formatWritingLabFirestoreError(err, '수정본(Draft 2) 최종 제출')
    );
  }
}

// ============================================================================
// 4. Researcher Admin Queries & Updates (`/admin/writing-lab`)
// ============================================================================

export async function getAllResearchDataForAdmin(): Promise<{
  participants: ResearchParticipantPII[];
  surveys: ResearchSurvey[];
  sessions: WritingSession[];
}> {
  try {
    const db = getWritingLabDb();
    const [piiSnap, surveySnap, sessionSnap] = await Promise.all([
      getDocs(collection(db, WRITING_LAB_COLLECTIONS.PII)),
      getDocs(collection(db, WRITING_LAB_COLLECTIONS.SURVEYS)),
      getDocs(collection(db, WRITING_LAB_COLLECTIONS.SESSIONS)),
    ]);

    const participants: ResearchParticipantPII[] = [];
    piiSnap.forEach((d) => participants.push(d.data() as ResearchParticipantPII));
    participants.sort((a, b) => a.participant_code.localeCompare(b.participant_code));

    const surveys: ResearchSurvey[] = [];
    surveySnap.forEach((d) => surveys.push(d.data() as ResearchSurvey));

    const sessions: WritingSession[] = [];
    sessionSnap.forEach((d) => sessions.push(d.data() as WritingSession));

    return { participants, surveys, sessions };
  } catch (err: any) {
    throw new Error(
      formatWritingLabFirestoreError(err, '연구자 대시보드 전체 데이터 조회')
    );
  }
}

export async function updateParticipantDeliveryFlag(params: {
  participantCode: string;
  field: 'reward_sent' | 'report_sent';
  value: boolean;
}): Promise<void> {
  const { participantCode, field, value } = params;
  try {
    const db = getWritingLabDb();
    await updateDoc(doc(db, WRITING_LAB_COLLECTIONS.PII, participantCode), {
      [field]: value,
    });
  } catch (err: any) {
    throw new Error(
      formatWritingLabFirestoreError(err, '리포트/상품권 발송 상태 업데이트')
    );
  }
}

// ============================================================================
// 5. 30-Second Auto-Save Temp Draft Helpers (Strictly for Editor Auto-Save ONLY)
// ============================================================================

export interface LocalTempDraft {
  text: string;
  durationSec: number;
  pasteCount: number;
  step: 'draft1' | 'draft2';
  savedAt: string;
}

function getTempDraftKey(participantCode: string, sessionOrder: number, step: 'draft1' | 'draft2'): string {
  return `writing_lab_autosave_${participantCode}_s${sessionOrder}_${step}`;
}

export function saveEditorAutoDraft(
  participantCode: string,
  sessionOrder: number,
  step: 'draft1' | 'draft2',
  payload: Omit<LocalTempDraft, 'savedAt' | 'step'>
): void {
  if (typeof window === 'undefined' || !participantCode) return;
  try {
    const data: LocalTempDraft = {
      ...payload,
      step,
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(
      getTempDraftKey(participantCode, sessionOrder, step),
      JSON.stringify(data)
    );
  } catch {
    // Ignore localStorage quota warnings during auto-save
  }
}

export function loadEditorAutoDraft(
  participantCode: string,
  sessionOrder: number,
  step: 'draft1' | 'draft2'
): LocalTempDraft | null {
  if (typeof window === 'undefined' || !participantCode) return null;
  try {
    const raw = window.localStorage.getItem(
      getTempDraftKey(participantCode, sessionOrder, step)
    );
    if (!raw) return null;
    return JSON.parse(raw) as LocalTempDraft;
  } catch {
    return null;
  }
}

export function clearEditorAutoDraft(
  participantCode: string,
  sessionOrder: number,
  step: 'draft1' | 'draft2'
): void {
  if (typeof window === 'undefined' || !participantCode) return;
  try {
    window.localStorage.removeItem(
      getTempDraftKey(participantCode, sessionOrder, step)
    );
  } catch {
    // ignore
  }
}
