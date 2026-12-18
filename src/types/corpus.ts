/**
 * Korean Learner Longitudinal/Large-Scale Writing Corpus Module (`corpus`)
 * Isolated Type Definitions (`/corpus` & `/admin/corpus`)
 */

export type CorpusProficiencyBand = 'beginner' | 'intermediate' | 'advanced';

export type CorpusSpeakerType = 'L2_LEARNER' | 'L1_NATIVE';

export type CorpusL1EducationLevel =
  | 'high_school'
  | 'undergraduate'
  | 'graduate'
  | 'bachelor_plus';

export type CorpusL1MajorField =
  | 'humanities_social'
  | 'stem'
  | 'education_korean'
  | 'arts_sports'
  | 'other';

export type CorpusGenreType =
  | 'narrative_experience' // 서사·경험
  | 'description_daily' // 묘사·일상
  | 'explanation_reason' // 설명·이유
  | 'comparison_contrast' // 비교·대조
  | 'reflection_culture' // 경험·성찰
  | 'opinion_pros_cons' // 찬반·의견
  | 'cause_solution' // 원인·해결
  | 'trend_media' // 트렌드·의견
  | 'academic_argument'; // 학술·논증

/**
 * 문장 단위 8대 표준 오류 주석 코드
 */
export type SentenceErrorTagCode =
  | 'ORT' // 철자·띄어쓰기 오류 (Orthography)
  | 'PRT' // 조사 오류 (Particle)
  | 'END' // 어미·시제·문체 오류 (Ending & Tense)
  | 'LEX' // 어휘·연어 선택 오류 (Lexical & Collocation)
  | 'SYN' // 통사·어순·호응 오류 (Syntax)
  | 'HON' // 높임법 오류 (Honorifics)
  | 'DSC' // 담화·접속 오류 (Discourse)
  | 'L1'; // 모국어 간섭·번역투 (L1 Interference)

/**
 * 1. 학습자 메타데이터 (`corpus_learners` 컬렉션)
 * Document ID: learner_code (예: 'JAP2918vf', 'CHN8402kx')
 * 주의: 이메일이나 실명 등 개인식별정보(PII)는 이 컬렉션에 절대 저장하지 않음
 */
export interface CorpusLearnerProfile {
  learner_code: string; // Primary Key: 국적3자리 + 숫자4자리 + 소문자2자리 (예: JAP2918vf, KOR4821ab)
  speaker_type?: CorpusSpeakerType; // 'L2_LEARNER' (기본값) | 'L1_NATIVE' (한국어 모어 화자 비교군)
  is_korean_first_language?: boolean; // L1 모어 화자 확인 체크 (계승어/재외동포 혼입 방지)
  education_level?: CorpusL1EducationLevel; // L1 비교군 통제 변인: 학력/재학 구분
  major_field?: CorpusL1MajorField; // L1 비교군 통제 변인: 전공 계열
  age_group_or_birth: string; // 나이 (만 나이 또는 출생연도)
  nationality_code: string; // 3자리 국가 약어 (JAP, CHN, VNM, KOR 등)
  nationality_label: string; // 국가명 (일본, 중국, 베트남, 대한민국 등)
  native_language: string; // 제1언어(모국어, L1)
  topik_level: number; // 1 ~ 6 (L1 모어 화자는 0 또는 NATIVE로 표기)
  topik_status_label: string; // '1급'~'6급' 또는 L1 모어 화자의 경우 'NATIVE'
  proficiency_band: CorpusProficiencyBand; // 'beginner' (1~2급) | 'intermediate' (3~4급) | 'advanced' (5~6급)
  study_duration_months: number; // 총 한국어 학습 기간(개월, L1은 0)
  residence_region: 'korea' | 'abroad'; // 현재 거주지: 한국 거주 중 vs 해외 거주 중
  learning_context:
    | 'university_institute' // 대학 어학원(어학당)
    | 'undergrad_grad' // 대학 학부 및 대학원
    | 'sejong_institute' // 세종학당
    | 'private_academy' // 사설 학원
    | 'self_study' // 독학
    | 'native_reference'; // L1 한국어 모어 화자 비교군
  learning_purpose:
    | 'academic' // 학문 목적 (대학·대학원 진학)
    | 'employment' // 취업·비즈니스
    | 'hobby' // 취미·교양
    | 'marriage_migration' // 결혼·이주
    | 'native_reference'; // L1 한국어 모어 화자 비교군
  irb_consent_agreed: boolean;
  irb_consent_at: string;
  total_submissions_count: number;
  completed_topic_ids: string[]; // 중복 작성 방지용 완료 주제 ID 목록
  created_at: string;
  updated_at: string;
}

/**
 * 계정 UID ⇄ 익명 학습자 코드 분리 매핑 (`corpus_auth_map` 컬렉션)
 * Document ID: auth_uid (Firebase Auth UID)
 * 주의: notify_email은 오직 검수 완료 알림 발송용으로만 분리 보관하며,
 * corpus_learners / corpus_submissions / CSV 익스포트에는 절대 포함하지 않음
 */
export interface CorpusAuthMapping {
  auth_uid: string;
  learner_code: string;
  notify_email?: string;
  created_at: string;
}

/**
 * 2. 코퍼스 작문 주제 (`corpus_topics` 컬렉션)
 * [2줄 상황/맥락 도입 + 3개 하위 질문 가이드] 표준 구조
 */
export interface CorpusTopic {
  topic_id: string;
  proficiency_band: CorpusProficiencyBand; // 'beginner' | 'intermediate' | 'advanced'
  target_levels_label: string; // '초급 (1~2급)' | '중급 (3~4급)' | '고급 (5~6급)'
  genre: CorpusGenreType;
  genre_label: string; // '[서사·경험]', '[비교·대조]', '[학술·논증]' 등
  title: string;
  context_intro: string; // 2줄 상황/맥락 도입 (해당 급수 어휘·문법 수준에 맞춤)
  guiding_questions: [string, string, string]; // 3개 하위 질문 가이드
  min_chars: number;
  max_chars: number;
  target_quota: number; // 목표 수집 편수 (예: 30)
  current_count: number; // 현재 수집된 편수
  is_active: boolean; // 수동 노출 ON / OFF
  auto_close_on_quota: boolean; // 목표 편수 도달 시 자동 노출 OFF 여부
  created_at: string;
  updated_at: string;
}

/**
 * 제출 시점 주제·지시문 스냅샷 (추후 관리자가 주제를 수정해도 당시 지시문 보존)
 */
export interface CorpusTopicSnapshot {
  topic_id: string;
  proficiency_band: CorpusProficiencyBand;
  genre_label: string;
  title: string;
  context_intro: string;
  guiding_questions: [string, string, string];
  min_chars: number;
  max_chars: number;
}

/**
 * 작성 과정(Process) 6대 행동 지표
 */
export interface WritingProcessMetrics {
  planning_time_sec: number; // 주제를 보고 첫 글자를 치기까지 걸린 초기 계획 시간(초)
  active_writing_sec: number; // 작성창이 맨 앞 활성(hasFocus && visible) 상태일 때 실제 글을 쓴 시간(초)
  focus_lost_count: number; // 다른 창이나 탭을 띄워 포커스를 이탈한 횟수
  focus_lost_duration_sec: number; // 다른 창/탭에 머물렀던 누적 시간(초)
  backspace_count: number; // Backspace / Delete 키를 눌러 자기 수정한 횟수
  paste_blocked_count: number; // 외부 텍스트 복사·붙여넣기를 시도했다가 차단된 횟수
  device_type: 'mobile' | 'desktop';
  reference_used_self_report: 'none' | 'dictionary_only'; // 사전 참고 여부 자가 보고
}

/**
 * 4대 영역 분석적 채점 루브릭 (총 100점 = 각 25점)
 */
export interface AnalyticRubricScores {
  content_score: number; // 1. 과제 수행 및 내용 충실도 (0~25)
  organization_score: number; // 2. 담화 구조 및 응집성 (0~25)
  vocab_score: number; // 3. 어휘 사용의 다양성 및 적절성 (0~25)
  grammar_score: number; // 4. 문법 및 표기(철자·띄어쓰기) 정확성 (0~25)
  total_score: number; // 합계 (0~100)
}

/**
 * 문장 단위 오류 주석 및 이중 교정 데이터 (S1, S2, ...)
 */
export interface SentenceAnnotationItem {
  sentence_index: number; // 1, 2, 3...
  original_sentence: string; // 학습자 원문 문장
  minimal_corrected_sentence: string; // 코퍼스 연구용 최소 문법 교정문 (Target Hypothesis)
  natural_upgraded_sentence: string; // 학생 교육용 자연스러운 표현 추천
  error_tags: SentenceErrorTagCode[]; // 8대 오류 태그 다중 선택 (오류 없으면 빈 배열 [])
  explanation_ko: string; // 왜 고쳤는지 학생 눈높이 설명
}

/**
 * 3. 작문 제출 및 다중 레이어 코퍼스 문서 (`corpus_submissions` 컬렉션)
 */
export interface CorpusSubmission {
  submission_id: string; // 고유 작문 난수 코드 (예: 'W-202612-8492')
  learner_code: string; // 익명 학습자 코드 (예: 'JAP2918vf')
  submission_seq: number; // 해당 학습자의 몇 번째 작성 글인지 (1, 2, 3...)

  // 학습자 배경 스냅샷 (통계 분석 및 CSV 추출 속도 최적화)
  learner_snapshot: {
    speaker_type?: CorpusSpeakerType; // 'L2_LEARNER' | 'L1_NATIVE'
    is_korean_first_language?: boolean;
    education_level?: string;
    major_field?: string;
    age_group_or_birth: string;
    nationality_code: string;
    nationality_label: string;
    native_language: string;
    topik_level: number;
    topik_status_label?: string; // 'NATIVE' for L1, or '1급'~'6급'
    proficiency_band: CorpusProficiencyBand;
    study_duration_months: number;
    residence_region: 'korea' | 'abroad';
    learning_context: string;
    learning_purpose: string;
  };

  // 제출 시점 주제 스냅샷
  topic_id: string;
  topic_snapshot: CorpusTopicSnapshot;

  // Layer 1: 학습자 원문 및 비식별화 마스킹 텍스트
  raw_text: string;
  masked_text: string; // [이름], [학교명], [지역명] 비식별화 마스킹 적용본
  char_count: number;
  eojeol_count: number; // 어절 수 (공백 기준 단어 수)
  sentence_count: number;
  hangul_ratio: number; // 한글 음절 비율 (0~1)

  // 작성 과정 6대 지표
  process_metrics: WritingProcessMetrics;

  // Layer 2: AI 1차 자동 점검 결과 (원본 보존 - 추후 AI vs 인간 전문가 비교 연구용)
  ai_model_used: string;
  ai_rubric_scores: AnalyticRubricScores;
  ai_sentences: SentenceAnnotationItem[];
  ai_overall_feedback: string;
  ai_generated_at: string;

  // Layer 3: 관리자(연구자) 최종 검수·주석 결과 (Gold Standard Corpus)
  final_rubric_scores: AnalyticRubricScores;
  final_sentences: SentenceAnnotationItem[];
  final_minimal_corrected_text: string; // 전체 최소 교정문 합본
  final_natural_upgraded_text: string; // 전체 자연스러운 표현 합본
  expert_overall_feedback: string; // 선생님의 종합 격려 및 첨삭 총평

  // 상태 및 타임스탬프
  review_status: 'ai_graded_pending_admin' | 'admin_approved';
  submitted_at: string;
  admin_reviewed_at: string | null;
  learner_viewed_feedback_at: string | null;
  learner_view_count: number;
}
