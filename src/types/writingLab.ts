/**
 * SSCI Academic Research Module (`writing-lab`) Isolated Type Definitions
 * Corresponds 1-to-1 with `writing_lab_ssci_spec.md` Section 2, 5, 6, 7.
 */

export type SurveyType = 'pre' | 'post';

export type WritingSessionType = 'pre_test' | 'training' | 'post_test';

export type WritingSessionStatus = 'in_progress' | 'feedback_ready' | 'completed';

export type ExperimentMode = 'ssci_generic_baseline' | 'phd_rhetoric_toulmin';

export type PromptVersion = 'v1.0_zeroshot';

/**
 * 1. 개인정보 및 IRB 전자 동의 컬렉션 (`research_participants_pii`)
 * Document ID: participant_code (예: 'P001', 'P002')
 */
export interface ResearchParticipantPII {
  participant_code: string; // Primary Key ('P001', 'P002', ...)
  user_id: string; // Firebase Auth uid
  full_name: string; // 전자 서명 성명
  email: string; // 1:1 진단 리포트(PDF) 발송용 이메일
  contact_info: string; // 2만 원 모바일 상품권 발송용 (전화번호/위챗 ID)
  consent_all_agreed: boolean;
  consent_agreed_at: string; // ISO 8601 TIMESTAMPTZ
  reward_sent: boolean; // 모바일 상품권 발송 여부
  report_sent: boolean; // 전문가 PDF 리포트 발송 여부
}

/**
 * 사전 설문 배경 정보 (`background_info` JSONB)
 */
export interface PreSurveyBackgroundInfo {
  affiliation_type: 'undergrad' | 'language_institute' | 'other';
  affiliation_detail: string; // 학부생 전공명 / 어학당 급수 / 기타 상세
  topik_level: '6급' | '5급' | '4급' | '3급 이하' | '미응시';
  ai_usage_frequency: '전혀 안 씀' | '가끔' | '보통' | '자주';
  ai_usage_purposes: string[]; // 복수 선택: 문법·맞춤법 교정, 어휘·표현 찾기, 아이디어·개요 짜기, 번역, 논리 점검
}

/**
 * 2. 사전·사후 설문 응답 컬렉션 (`research_surveys`)
 */
export interface ResearchSurvey {
  id: string;
  participant_code: string;
  survey_type: SurveyType; // 'pre' | 'post'
  background_info: PreSurveyBackgroundInfo | null; // pre만 기록
  likert_responses: Record<string, number>; // {"PRE-SE1": 4, ...} 또는 {"POST-SE1": 5, ...}
  open_ended_responses: Record<string, string> | null; // post만 기록 ({"OPEN-1": "...", ...})
  submitted_at: string; // ISO 8601 TIMESTAMPTZ
}

/**
 * 3. 주차별 작문 및 AI 피드백 로그 컬렉션 (`writing_sessions`)
 */
export interface WritingSession {
  id: string;
  participant_code: string;
  week_number: number; // 1 ~ 4
  session_order: number; // 1 ~ 5
  session_type: WritingSessionType; // 'pre_test' | 'training' | 'post_test'

  // 확장성 대비 버전 관리 필드
  experiment_mode: ExperimentMode; // default: 'ssci_generic_baseline'
  prompt_version: PromptVersion; // default: 'v1.0_zeroshot'

  // 과제 정보
  task_topic: string;

  // 초안 (Draft 1) 스냅샷 데이터
  draft1_text: string | null;
  draft1_char_count: number | null;
  draft1_duration_sec: number; // 초안 작성 순수 체류 시간(초)
  draft1_submitted_at: string | null;

  // AI 피드백 데이터 (training 회기만 기록, pre_test/post_test는 null)
  ai_model_used: string | null;
  ai_temperature: number | null; // 0.2
  ai_feedback_text: string | null;
  ai_feedback_generated_at: string | null;

  // 수정본 (Draft 2) 데이터 (training 회기만 기록)
  draft2_text: string | null;
  draft2_char_count: number | null;
  draft2_duration_sec: number; // 피드백 수신 후 수정 체류 시간(초)
  paste_event_count: number; // 수정 단계 내 붙여넣기(onPaste) 발생 횟수

  status: WritingSessionStatus; // 'in_progress' | 'feedback_ready' | 'completed'
  completed_at: string | null;
}

/**
 * 5회기 커리큘럼 과제 메타데이터 타입
 */
export interface WritingLabCurriculumTask {
  session_order: number; // 1 ~ 5
  week_number: number; // 1 ~ 4
  week_label: string; // '1주차', '2주차', '3주차', '4주차(초)', '4주차(말)'
  session_type: WritingSessionType;
  uses_ai: boolean;
  task_topic: string;
  instruction: string;
  recommended_chars: [number, number]; // [600, 700]
  min_chars: number; // 300
}

/**
 * 리커트 설문 문항 메타데이터 타입
 */
export interface LikertItemSpec {
  code: string;
  text: string;
  reverseScored?: boolean;
  categoryLabel: string;
}

/**
 * 주관식 설문 문항 메타데이터 타입
 */
export interface OpenEndedItemSpec {
  code: string;
  question: string;
  placeholder: string;
}
