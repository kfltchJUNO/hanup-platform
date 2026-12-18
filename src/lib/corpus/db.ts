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
  CorpusLearnerProfile,
  CorpusAuthMapping,
  CorpusTopic,
  CorpusSubmission,
  CorpusProficiencyBand,
  CorpusSpeakerType,
  CorpusL1EducationLevel,
  CorpusL1MajorField,
  WritingProcessMetrics,
  AnalyticRubricScores,
  SentenceAnnotationItem,
} from '../../types/corpus';
import {
  DEFAULT_CORPUS_TOPICS,
  applyAutoPiiMasking,
} from './constants';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'wooriban1.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'wooriban1',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'wooriban1.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

let firestoreDb: Firestore | null = null;

export function getCorpusDb(): Firestore {
  if (!firestoreDb) {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    firestoreDb = getFirestore(app);
  }
  return firestoreDb;
}

export const CORPUS_COLLECTIONS = {
  AUTH_MAP: 'corpus_auth_map', // auth_uid -> learner_code (물리적 분리 매핑)
  LEARNERS: 'corpus_learners', // learner_code (예: JAP2918vf) -> 익명 배경변인
  TOPICS: 'corpus_topics', // topic_id -> 12대 표준 주제 및 커스텀 주제
  SUBMISSIONS: 'corpus_submissions', // submission_id -> 다중 레이어 코퍼스 문서
} as const;

export function formatCorpusDbError(err: any, actionName: string): string {
  const code = err?.code || '';
  if (
    code === 'permission-denied' ||
    String(err?.message || '').includes('Missing or insufficient permissions')
  ) {
    return `[Cloud Firestore 권한 오류] '${actionName}' 저장에 실패했습니다. Firebase 콘솔의 Firestore Rules에 corpus 전용 컬렉션(corpus_auth_map, corpus_learners, corpus_topics, corpus_submissions) 규칙이 게시되어 있는지 확인해 주세요.`;
  }
  return `[DB 통신 오류] '${actionName}' 처리 중 문제가 발생했습니다 (${err?.message || '알 수 없는 오류'}). 잠시 후 다시 시도해 주세요.`;
}

/**
 * Generates candidate passcode in format: [3-letter Nationality] + [4 digits] + [2 lowercase letters]
 * e.g., JAP2918vf, CHN8402kx
 */
function generateCandidatePasscode(nationalityCode: string): string {
  const prefix = (nationalityCode || 'ETC')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 3)
    .padEnd(3, 'X');
  const digits = String(Math.floor(1000 + Math.random() * 9000));
  const letters = 'abcdefghjkmnpqrstuvwxyz'; // excludes i, l, o for visual clarity
  const c1 = letters[Math.floor(Math.random() * letters.length)];
  const c2 = letters[Math.floor(Math.random() * letters.length)];
  return `${prefix}${digits}${c1}${c2}`;
}

// ============================================================================
// 1. Learner Auth Mapping & Passcode Registration (`corpus_auth_map` & `corpus_learners`)
// ============================================================================

/**
 * Lookup learner profile by Firebase Auth UID (via `corpus_auth_map`)
 */
export async function getCorpusLearnerByAuthUid(
  authUid: string
): Promise<CorpusLearnerProfile | null> {
  if (!authUid) return null;
  const db = getCorpusDb();
  const mapSnap = await getDoc(doc(db, CORPUS_COLLECTIONS.AUTH_MAP, authUid));
  if (!mapSnap.exists()) return null;

  const mapping = mapSnap.data() as CorpusAuthMapping;
  if (!mapping?.learner_code) return null;

  const learnerSnap = await getDoc(
    doc(db, CORPUS_COLLECTIONS.LEARNERS, mapping.learner_code)
  );
  if (!learnerSnap.exists()) return null;
  return learnerSnap.data() as CorpusLearnerProfile;
}

/**
 * Lookup learner profile directly by passcode (e.g. 'JAP2918vf')
 */
export async function getCorpusLearnerByPasscode(
  passcode: string
): Promise<CorpusLearnerProfile | null> {
  const cleaned = (passcode || '').trim();
  if (!cleaned) return null;
  const db = getCorpusDb();
  const snap = await getDoc(doc(db, CORPUS_COLLECTIONS.LEARNERS, cleaned));
  if (!snap.exists()) return null;
  return snap.data() as CorpusLearnerProfile;
}

/**
 * Sync learner's notification email ONLY into isolated `corpus_auth_map/{authUid}`
 * (Never written to `corpus_learners` or `corpus_submissions`)
 */
export async function syncLearnerNotifyEmail(
  authUid: string,
  notifyEmail: string
): Promise<void> {
  const cleanEmail = (notifyEmail || '').trim();
  if (!authUid || !cleanEmail || !cleanEmail.includes('@')) return;
  try {
    const db = getCorpusDb();
    const mapRef = doc(db, CORPUS_COLLECTIONS.AUTH_MAP, authUid);
    const snap = await getDoc(mapRef);
    if (snap.exists() && snap.data()?.notify_email !== cleanEmail) {
      await updateDoc(mapRef, { notify_email: cleanEmail });
    }
  } catch {
    // Non-blocking background sync
  }
}

/**
 * Researcher-only lookup: find isolated notification email by `learner_code`
 * Used solely when Admin clicks "검수 승인 완료" to trigger student email alert
 */
export async function getLearnerNotifyEmailByCode(
  learnerCode: string
): Promise<string | null> {
  if (!learnerCode) return null;
  try {
    const db = getCorpusDb();
    const q = query(
      collection(db, CORPUS_COLLECTIONS.AUTH_MAP),
      where('learner_code', '==', learnerCode)
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const data = snap.docs[0].data() as CorpusAuthMapping;
    return data?.notify_email || null;
  } catch {
    return null;
  }
}

/**
 * Atomically register a new learner profile with a guaranteed unique passcode (`JAP2918vf`)
 * using Firestore `runTransaction`.
 */
export async function registerCorpusLearnerTransaction(params: {
  authUid: string;
  notifyEmail?: string;
  speakerType?: CorpusSpeakerType;
  isKoreanFirstLanguage?: boolean;
  educationLevel?: CorpusL1EducationLevel;
  majorField?: CorpusL1MajorField;
  ageGroupOrBirth: string;
  nationalityCode: string;
  nationalityLabel: string;
  nativeLanguage: string;
  topikLevel: number;
  topikStatusLabel: string;
  proficiencyBand: CorpusProficiencyBand;
  studyDurationMonths: number;
  residenceRegion: 'korea' | 'abroad';
  learningContext: CorpusLearnerProfile['learning_context'];
  learningPurpose: CorpusLearnerProfile['learning_purpose'];
}): Promise<CorpusLearnerProfile> {
  const {
    authUid,
    notifyEmail,
    speakerType = 'L2_LEARNER',
    isKoreanFirstLanguage,
    educationLevel,
    majorField,
    ageGroupOrBirth,
    nationalityCode,
    nationalityLabel,
    nativeLanguage,
    topikLevel,
    topikStatusLabel,
    proficiencyBand,
    studyDurationMonths,
    residenceRegion,
    learningContext,
    learningPurpose,
  } = params;

  if (!authUid) {
    throw new Error('구글 또는 이메일 로그인이 필요합니다.');
  }

  try {
    // If already registered for this authUid, return existing profile
    const existing = await getCorpusLearnerByAuthUid(authUid);
    if (existing) return existing;

    const db = getCorpusDb();
    const authMapRef = doc(db, CORPUS_COLLECTIONS.AUTH_MAP, authUid);

    const createdProfile = await runTransaction(db, async (tx) => {
      const existingMapSnap = await tx.get(authMapRef);
      if (existingMapSnap.exists()) {
        const existingCode = (existingMapSnap.data() as CorpusAuthMapping).learner_code;
        const existingLearnerSnap = await tx.get(
          doc(db, CORPUS_COLLECTIONS.LEARNERS, existingCode)
        );
        if (existingLearnerSnap.exists()) {
          return existingLearnerSnap.data() as CorpusLearnerProfile;
        }
      }

      // Try up to 5 candidate codes inside transaction to guarantee 100% uniqueness
      let chosenCode = '';
      for (let attempt = 0; attempt < 5; attempt++) {
        const candidate = generateCandidatePasscode(nationalityCode);
        const candidateRef = doc(db, CORPUS_COLLECTIONS.LEARNERS, candidate);
        const candidateSnap = await tx.get(candidateRef);
        if (!candidateSnap.exists()) {
          chosenCode = candidate;
          break;
        }
      }

      if (!chosenCode) {
        throw new Error('고유 패스코드 생성 중 충돌이 발생했습니다. 다시 시도해 주세요.');
      }

      const nowIso = new Date().toISOString();
      const profile: CorpusLearnerProfile = {
        learner_code: chosenCode,
        speaker_type: speakerType,
        ...(speakerType === 'L1_NATIVE'
          ? {
              is_korean_first_language: Boolean(isKoreanFirstLanguage),
              ...(educationLevel ? { education_level: educationLevel } : {}),
              ...(majorField ? { major_field: majorField } : {}),
            }
          : {}),
        age_group_or_birth: ageGroupOrBirth.trim(),
        nationality_code: nationalityCode,
        nationality_label: nationalityLabel,
        native_language: nativeLanguage.trim(),
        topik_level: topikLevel,
        topik_status_label: topikStatusLabel,
        proficiency_band: proficiencyBand,
        study_duration_months: studyDurationMonths,
        residence_region: residenceRegion,
        learning_context: learningContext,
        learning_purpose: learningPurpose,
        irb_consent_agreed: true,
        irb_consent_at: nowIso,
        total_submissions_count: 0,
        completed_topic_ids: [],
        created_at: nowIso,
        updated_at: nowIso,
      };

      const mapping: CorpusAuthMapping = {
        auth_uid: authUid,
        learner_code: chosenCode,
        ...(notifyEmail && notifyEmail.includes('@')
          ? { notify_email: notifyEmail.trim() }
          : {}),
        created_at: nowIso,
      };

      tx.set(doc(db, CORPUS_COLLECTIONS.LEARNERS, chosenCode), profile);
      tx.set(authMapRef, mapping);

      return profile;
    });

    return createdProfile;
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '학습자 익명 패스코드 발급 및 기초정보 등록'));
  }
}

// ============================================================================
// 2. Topics Pool Management (`corpus_topics`)
// ============================================================================

/**
 * Fetch all topics from Firestore; if empty, automatically seed the 12 default topics.
 */
export async function getAllCorpusTopics(): Promise<CorpusTopic[]> {
  try {
    const db = getCorpusDb();
    const snap = await getDocs(collection(db, CORPUS_COLLECTIONS.TOPICS));
    if (snap.empty) {
      await Promise.all(
        DEFAULT_CORPUS_TOPICS.map((t) =>
          setDoc(doc(db, CORPUS_COLLECTIONS.TOPICS, t.topic_id), t)
        )
      );
      return [...DEFAULT_CORPUS_TOPICS];
    }

    const list: CorpusTopic[] = [];
    snap.forEach((d) => list.push(d.data() as CorpusTopic));
    return list.sort((a, b) => a.topic_id.localeCompare(b.topic_id));
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '작문 주제 목록 조회'));
  }
}

/**
 * Scheme C:
 * - L2 학습자: 본인 급수(proficiency_band)에 맞는 활성 주제 중 미작성 주제만 노출 (수집 적은 순 정렬)
 * - L1 한국어 모어 화자 비교군: 중급·고급(intermediate / advanced) 주제를 우선 상단에 배정하고,
 *   동일 참여자가 재시도할 경우 아직 작성하지 않은 다른 급수 주제도 자유롭게 선택 가능하도록 노출!
 */
export function filterAvailableTopicsForLearner(
  allTopics: CorpusTopic[],
  learner: CorpusLearnerProfile
): CorpusTopic[] {
  const completedSet = new Set(learner.completed_topic_ids || []);
  const isL1Native = learner.speaker_type === 'L1_NATIVE';

  if (isL1Native) {
    const bandPriority: Record<CorpusProficiencyBand, number> = {
      advanced: 0,
      intermediate: 1,
      beginner: 2,
    };
    return allTopics
      .filter((t) => {
        if (!t.is_active) return false;
        if (completedSet.has(t.topic_id)) return false;
        return true;
      })
      .sort((a, b) => {
        const pDiff = bandPriority[a.proficiency_band] - bandPriority[b.proficiency_band];
        if (pDiff !== 0) return pDiff;
        return a.current_count - b.current_count;
      });
  }

  return allTopics
    .filter((t) => {
      if (t.proficiency_band !== learner.proficiency_band) return false;
      if (!t.is_active) return false;
      if (t.auto_close_on_quota && t.current_count >= t.target_quota) return false;
      if (completedSet.has(t.topic_id)) return false;
      return true;
    })
    .sort((a, b) => a.current_count - b.current_count);
}

/**
 * Create or update a CorpusTopic (Admin)
 */
export async function upsertCorpusTopic(topic: CorpusTopic): Promise<void> {
  try {
    const db = getCorpusDb();
    await setDoc(doc(db, CORPUS_COLLECTIONS.TOPICS, topic.topic_id), {
      ...topic,
      updated_at: new Date().toISOString(),
    });
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '주제 설정 저장'));
  }
}

// ============================================================================
// 3. Corpus Submissions (`corpus_submissions`)
// ============================================================================

/**
 * Atomically submit a new learner essay, update learner's completed_topic_ids,
 * increment topic's current_count, and auto-disable the topic if target_quota is reached!
 */
export async function submitCorpusEssayTransaction(params: {
  learner: CorpusLearnerProfile;
  topic: CorpusTopic;
  rawText: string;
  eojeolCount: number;
  hangulRatio: number;
  processMetrics: WritingProcessMetrics;
  aiModelUsed: string;
  aiRubricScores: AnalyticRubricScores;
  aiSentences: SentenceAnnotationItem[];
  aiOverallFeedback: string;
}): Promise<{
  submission: CorpusSubmission;
  updatedLearner: CorpusLearnerProfile;
}> {
  const {
    learner,
    topic,
    rawText,
    eojeolCount,
    hangulRatio,
    processMetrics,
    aiModelUsed,
    aiRubricScores,
    aiSentences,
    aiOverallFeedback,
  } = params;

  try {
    const db = getCorpusDb();
    const learnerRef = doc(db, CORPUS_COLLECTIONS.LEARNERS, learner.learner_code);
    const topicRef = doc(db, CORPUS_COLLECTIONS.TOPICS, topic.topic_id);

    const randSuffix = String(Math.floor(100000 + Math.random() * 900000));
    const submissionId = `W-${randSuffix}`;
    const submissionRef = doc(db, CORPUS_COLLECTIONS.SUBMISSIONS, submissionId);

    const result = await runTransaction(db, async (tx) => {
      const [learnerSnap, topicSnap] = await Promise.all([
        tx.get(learnerRef),
        tx.get(topicRef),
      ]);

      const currentLearner = learnerSnap.exists()
        ? (learnerSnap.data() as CorpusLearnerProfile)
        : learner;
      const currentTopic = topicSnap.exists()
        ? (topicSnap.data() as CorpusTopic)
        : topic;

      if ((currentLearner.completed_topic_ids || []).includes(topic.topic_id)) {
        throw new Error('이미 작성하여 제출한 주제입니다. 다른 주제를 선택해 주세요.');
      }

      const nextSeq = (currentLearner.total_submissions_count || 0) + 1;
      const nextCompletedTopics = [
        ...(currentLearner.completed_topic_ids || []),
        topic.topic_id,
      ];

      const isL1Native = currentLearner.speaker_type === 'L1_NATIVE';
      // Only increment L2 target quota counter for L2 learners so L1 reference essays never prematurely close L2 topics
      const nextTopicCount = isL1Native
        ? currentTopic.current_count || 0
        : (currentTopic.current_count || 0) + 1;
      const shouldAutoClose =
        !isL1Native &&
        currentTopic.auto_close_on_quota &&
        nextTopicCount >= currentTopic.target_quota;

      const nowIso = new Date().toISOString();
      const minimalJoined = aiSentences
        .map((s) => s.minimal_corrected_sentence)
        .join(' ');
      const naturalJoined = aiSentences
        .map((s) => s.natural_upgraded_sentence)
        .join(' ');

      const newSubmission: CorpusSubmission = {
        submission_id: submissionId,
        learner_code: currentLearner.learner_code,
        submission_seq: nextSeq,
        learner_snapshot: {
          speaker_type: currentLearner.speaker_type || 'L2_LEARNER',
          ...(isL1Native
            ? {
                is_korean_first_language: Boolean(currentLearner.is_korean_first_language),
                ...(currentLearner.education_level ? { education_level: currentLearner.education_level } : {}),
                ...(currentLearner.major_field ? { major_field: currentLearner.major_field } : {}),
              }
            : {}),
          age_group_or_birth: currentLearner.age_group_or_birth,
          nationality_code: currentLearner.nationality_code,
          nationality_label: currentLearner.nationality_label,
          native_language: currentLearner.native_language,
          topik_level: currentLearner.topik_level,
          topik_status_label: currentLearner.topik_status_label || (isL1Native ? 'NATIVE' : `${currentLearner.topik_level}급`),
          proficiency_band: currentLearner.proficiency_band,
          study_duration_months: currentLearner.study_duration_months,
          residence_region: currentLearner.residence_region,
          learning_context: currentLearner.learning_context,
          learning_purpose: currentLearner.learning_purpose,
        },
        topic_id: currentTopic.topic_id,
        topic_snapshot: {
          topic_id: currentTopic.topic_id,
          proficiency_band: currentTopic.proficiency_band,
          genre_label: currentTopic.genre_label,
          title: currentTopic.title,
          context_intro: currentTopic.context_intro,
          guiding_questions: currentTopic.guiding_questions,
          min_chars: currentTopic.min_chars,
          max_chars: currentTopic.max_chars,
        },
        raw_text: rawText.trim(),
        masked_text: applyAutoPiiMasking(rawText.trim()),
        char_count: rawText.trim().length,
        eojeol_count: eojeolCount,
        sentence_count: aiSentences.length,
        hangul_ratio: hangulRatio,
        process_metrics: processMetrics,
        ai_model_used: aiModelUsed,
        ai_rubric_scores: aiRubricScores,
        ai_sentences: aiSentences,
        ai_overall_feedback: aiOverallFeedback,
        ai_generated_at: nowIso,
        final_rubric_scores: aiRubricScores,
        final_sentences: aiSentences,
        final_minimal_corrected_text: minimalJoined,
        final_natural_upgraded_text: naturalJoined,
        expert_overall_feedback: aiOverallFeedback,
        review_status: 'ai_graded_pending_admin',
        submitted_at: nowIso,
        admin_reviewed_at: null,
        learner_viewed_feedback_at: null,
        learner_view_count: 0,
      };

      const updatedLearnerObj: CorpusLearnerProfile = {
        ...currentLearner,
        total_submissions_count: nextSeq,
        completed_topic_ids: nextCompletedTopics,
        updated_at: nowIso,
      };

      tx.set(submissionRef, newSubmission);
      tx.set(learnerRef, updatedLearnerObj);
      tx.set(topicRef, {
        ...currentTopic,
        current_count: nextTopicCount,
        is_active: shouldAutoClose ? false : currentTopic.is_active,
        updated_at: nowIso,
      });

      return {
        submission: newSubmission,
        updatedLearner: updatedLearnerObj,
      };
    });

    return result;
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '작문 제출 및 말뭉치 저장'));
  }
}

/**
 * Fetch all submissions for a specific learner_code
 */
export async function getSubmissionsByLearnerCode(
  learnerCode: string
): Promise<CorpusSubmission[]> {
  if (!learnerCode) return [];
  try {
    const db = getCorpusDb();
    const q = query(
      collection(db, CORPUS_COLLECTIONS.SUBMISSIONS),
      where('learner_code', '==', learnerCode)
    );
    const snap = await getDocs(q);
    const list: CorpusSubmission[] = [];
    snap.forEach((d) => list.push(d.data() as CorpusSubmission));
    return list.sort((a, b) => b.submission_seq - a.submission_seq);
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '내가 쓴 글 목록 조회'));
  }
}

/**
 * Log when a learner opens and views feedback for a submission
 */
export async function recordLearnerViewedFeedback(
  submissionId: string,
  currentCount: number
): Promise<void> {
  try {
    const db = getCorpusDb();
    await updateDoc(doc(db, CORPUS_COLLECTIONS.SUBMISSIONS, submissionId), {
      learner_viewed_feedback_at: new Date().toISOString(),
      learner_view_count: (currentCount || 0) + 1,
    });
  } catch {
    // non-blocking
  }
}

// ============================================================================
// 4. Researcher Admin Queries & Sentence Annotation Review (`/admin/corpus`)
// ============================================================================

export async function getAllCorpusAdminData(): Promise<{
  learners: CorpusLearnerProfile[];
  topics: CorpusTopic[];
  submissions: CorpusSubmission[];
}> {
  try {
    const db = getCorpusDb();
    const [topics, learnersSnap, submissionsSnap] = await Promise.all([
      getAllCorpusTopics(),
      getDocs(collection(db, CORPUS_COLLECTIONS.LEARNERS)),
      getDocs(collection(db, CORPUS_COLLECTIONS.SUBMISSIONS)),
    ]);

    const learners: CorpusLearnerProfile[] = [];
    learnersSnap.forEach((d) => learners.push(d.data() as CorpusLearnerProfile));
    learners.sort((a, b) => b.created_at.localeCompare(a.created_at));

    const submissions: CorpusSubmission[] = [];
    submissionsSnap.forEach((d) =>
      submissions.push(d.data() as CorpusSubmission)
    );
    submissions.sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));

    return { learners, topics, submissions };
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '코퍼스 관리자 전체 데이터 조회'));
  }
}

/**
 * Save Researcher's Human-in-the-Loop Sentence Error Annotations, Masked Text, & Rubric Scores
 */
export async function saveAdminCorpusReviewToFirestore(params: {
  submissionId: string;
  maskedText: string;
  finalRubricScores: AnalyticRubricScores;
  finalSentences: SentenceAnnotationItem[];
  expertOverallFeedback: string;
}): Promise<void> {
  const {
    submissionId,
    maskedText,
    finalRubricScores,
    finalSentences,
    expertOverallFeedback,
  } = params;

  try {
    const db = getCorpusDb();
    const minimalJoined = finalSentences
      .map((s) => s.minimal_corrected_sentence.trim())
      .join(' ');
    const naturalJoined = finalSentences
      .map((s) => s.natural_upgraded_sentence.trim())
      .join(' ');

    await updateDoc(doc(db, CORPUS_COLLECTIONS.SUBMISSIONS, submissionId), {
      masked_text: maskedText,
      final_rubric_scores: finalRubricScores,
      final_sentences: finalSentences,
      final_minimal_corrected_text: minimalJoined,
      final_natural_upgraded_text: naturalJoined,
      expert_overall_feedback: expertOverallFeedback,
      review_status: 'admin_approved',
      admin_reviewed_at: new Date().toISOString(),
    });
  } catch (err: any) {
    throw new Error(formatCorpusDbError(err, '관리자 검수 및 문장별 오류 주석 저장'));
  }
}
