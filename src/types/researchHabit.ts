/**
 * Korean Writing Process Research Module (`/research/habit`, `/research/admin`)
 * Completely isolated data structures for the "나의 습관" writing process study.
 */

export type HabitBilingualLang = 'zh' | 'vi' | 'ja' | 'en' | 'my' | 'fr';

export type HabitUiLang = 'ko' | HabitBilingualLang;

export type HabitTopikLevel = '1' | '2' | '3' | '4' | '5' | '6' | 'none';

export type HabitDeviceType = 'pc' | 'tablet' | 'mobile';

export type HabitInputMethod = 'physical_keyboard' | 'touch_keyboard' | 'other';

export type HabitSessionStatus = 'writing' | 'submitted_writing' | 'completed';

export type HabitProcessEventType =
  | 'insert'
  | 'delete'
  | 'pause'
  | 'sentence_end'
  | 'paste_blocked'
  | 'blur'
  | 'focus'
  | 'ai_request'
  | 'ai_response'
  | 'ai_copy';

/**
 * 1. 가명처리 PII 분리 컬렉션 (`research_habit_pii/{participant_code}`)
 * - 이름·학번은 서버에서 AES-256-GCM으로 암호화하여 저장
 * - 분석용 데이터 내보내기에는 기본 포함되지 않음
 */
export interface ResearchHabitPII {
  participant_code: string; // 'S01', 'S02', ..., 'S100', ...
  name_enc: string; // AES-256-GCM encrypted
  student_id_enc: string; // AES-256-GCM encrypted
  student_id_hmac: string; // HMAC-SHA256 for duplicate detection (irreversible)
  encryption_key_version: string; // 'v1'
  consent_version: string; // 'habit_irb_v1.0'
  consent_agreed_at: string; // ISO 8601
  created_at: string; // ISO 8601
}

/**
 * 2. 분석용 참여자 배경 정보 (`research_habit_participants/{participant_code}`)
 * - 이름·학번 등 직접 식별 정보 없음
 */
export interface ResearchHabitParticipant {
  participant_code: string; // 'S01', 'S02', ...
  nationality: string;
  native_language: string;
  bilingual_lang: HabitBilingualLang; // 'zh' | 'vi' | 'ja' | 'en'
  topik_level: HabitTopikLevel;
  study_duration_months: number;
  gender: string;
  age_group: string;
  device_type: HabitDeviceType;
  input_method: HabitInputMethod;
  korean_typing_proficiency: number; // 1 ~ 5
  genai_writing_experience: {
    has_experience: boolean;
    frequency: string;
    purposes: string[];
  };
  consent_version: string;
  created_at: string; // ISO 8601
}

/**
 * 3. 작성 과정 타임라인 단일 이벤트 (`research_habit_sessions/{session_id}/process_chunks/{chunk_idx}`)
 */
export interface HabitProcessEvent {
  t_ms: number; // 과제 화면 시작 기준 상대 경과 시간(ms)
  active_ms: number; // 누적 순수 활성 작성 시간(ms)
  type: HabitProcessEventType;
  delta: number; // 글자 수 변화량 (+N / -N / 0)
  len_with_spaces: number; // 이벤트 직후 공백 포함 글자 수
  sentence_count: number; // 이벤트 직후 문장 구분 기호(., ?, !) 기준 문장 수
  cursor_pos?: number; // 에디터 커서 위치 (selectionStart)
  is_leading_edge?: boolean; // 문서 끝(Leading Edge)에서의 입력·수정 여부
  copied_len?: number; // AI 응답 영역 복사 시도 글자 수 (type === 'ai_copy')
  bulk_deleted_chars?: number; // 에디터 선택 영역 일괄 삭제 글자 수 (2자 이상 일괄 삭제 시)
  pause_ms?: number; // 직전 입력 대비 휴지 시간(ms)
  meta?: string; // 부가 정보 (예: key name, delimiter '.', clipboard_len)
}

/**
 * 3-2. 중간 초안 스냅샷 (`research_habit_sessions/{session_id}/draft_snapshots/{snap_id}`)
 * - 변경이 있을 때 60초 간격, sentence_end 직후, ai_response 직후 자동 저장
 */
export type HabitSnapshotTrigger = 'interval_60s' | 'sentence_end' | 'ai_response';

export interface HabitDraftSnapshot {
  snapshot_seq: number; // 1, 2, 3, ...
  t_ms: number;
  active_ms: number;
  trigger: HabitSnapshotTrigger;
  text: string;
  char_count_with_spaces: number;
  sentence_count: number;
  meta?: string; // 예: 'sentence_3', 'turn_1'
  captured_at: string; // ISO 8601
}

/**
 * 4. 문장별 작성 시간 산출 레코드 (문장 구분 기호 ., ?, ! 기준)
 */
export interface HabitSentenceTiming {
  sentence_index: number; // 1, 2, 3, ...
  sentence_text: string;
  delimiter: '.' | '?' | '!' | 'none';
  char_count_with_spaces: number;
  started_at_ms: number; // 해당 문장 첫 입력 시각 (과제 시작 기준 ms)
  completed_at_ms: number; // 해당 문장 종료(구분 기호 입력 또는 제출) 시각 (ms)
  elapsed_sec: number; // 문장별 전체 경과 시간(초, 소수점 2자리)
  active_sec: number; // 문장별 순수 활성 작성 시간(초, 소수점 2자리)
  keystroke_count: number;
  delete_count: number;
  pause_count_2s: number;
}

/**
 * 5. 작성 과정 요약 지표 (`process_summary`)
 */
export interface HabitProcessSummary {
  started_at: string; // ISO 8601
  submitted_at: string | null; // ISO 8601
  planning_ms: number; // 과제 노출 후 첫 입력까지 계획 시간(ms)
  total_elapsed_ms: number; // 전체 경과 시간(ms)
  active_writing_ms: number; // 창 활성(visible & focus) 순수 작성 시간(ms)
  total_keystrokes: number;
  backspace_count: number;
  delete_count: number;
  pause_count_2s: number; // 2초 이상 휴지 횟수
  pause_count_5s: number; // 5초 이상 휴지 횟수
  total_pause_ms: number; // 2초 이상 휴지 누적 시간(ms)
  max_pause_ms: number; // 최장 휴지 시간(ms)
  focus_lost_count: number;
  focus_lost_ms: number;
  paste_blocked_count: number;
  ai_copy_count?: number; // AI 응답 영역 텍스트 복사 시도 횟수
  ai_copied_chars_total?: number; // AI 응답 영역 복사 시도 누적 글자 수
  bulk_delete_count?: number; // 에디터 선택 영역 일괄 삭제(2자 이상) 횟수
  bulk_deleted_chars?: number; // 에디터 선택 영역 일괄 삭제 누적 글자 수
  leading_edge_edit_count?: number; // 문서 끝(Leading Edge) 입력·수정 이벤트 수
  non_leading_edge_edit_count?: number; // 문서 내부 복귀(Non-Leading Edge) 수정 이벤트 수
  sentence_count: number;
  mean_sentence_elapsed_sec: number;
  mean_sentence_active_sec: number;
}

/**
 * 6. AI 채팅 요청·응답 원문 로그 (`research_habit_sessions/{session_id}/ai_logs/{turn_id}`)
 */
export interface HabitAiLog {
  turn_index: number; // 1, 2, ... (최대 20)
  session_id: string;
  participant_code: string;
  requested_at: string; // ISO 8601
  responded_at: string; // ISO 8601
  elapsed_ms_at_request: number; // 과제 시작 기준 요청 시점(ms)
  latency_ms: number;
  user_prompt: string;
  system_prompt_version: string;
  draft_snapshot_at_request: string;
  draft_char_count_with_spaces: number;
  model_requested: string;
  model_version: string;
  ai_response_raw: string;
}

/**
 * 7. 모국어 병기 자기보고 체크리스트 4문항 (`self_report`)
 */
export interface HabitSelfReport {
  display_language: HabitBilingualLang;
  // Q1. AI 활용 단계와 목적 (활용 공개)
  q1_stages_and_purposes: string[];
  q1_memo: string;
  // Q2. AI 제안의 수용·수정·거부 이유 (판단 설명)
  q2_adoption_pattern: string;
  q2_reason: string;
  // Q3. 도움받은 문장·표현 위치 표시 (출처와 책임)
  q3_no_ai_help: boolean;
  q3_helped_sentence_indices: number[]; // 1-based sentence indices checked by participant
  q3_helped_sentence_texts: string[];
  q3_specific_expressions_memo: string;
  // Q4. AI 제안의 정확성·적절성 자체 점검 여부 (출처와 책임)
  q4_self_verification: string;
  q4_memo: string;
  submitted_at: string; // ISO 8601
}

/**
 * 8. 쓰기 세션 통합 문서 (`research_habit_sessions/{session_id}`)
 */
export interface ResearchHabitSession {
  session_id: string; // 'HAB-YYYYMMDD-XXXXXX'
  participant_code: string; // 'S01'
  task_id: string; // 'my_habit_v1'
  task_title: string; // '나의 습관'
  target_char_range: [number, number]; // [300, 400]
  status: HabitSessionStatus;

  // 최종 글 산출물
  final_text: string;
  char_count_with_spaces: number;
  char_count_without_spaces: number;
  word_count_eojeol: number;

  // 작성 과정 요약 + 문장별 작성 시간
  process_summary: HabitProcessSummary | null;
  sentence_timings: HabitSentenceTiming[];
  process_chunk_count: number;
  draft_snapshot_count?: number;

  // AI 호출 카운트 (원문은 ai_logs 하위 컬렉션에 통합 저장)
  ai_turn_count: number;
  max_ai_turns: number;

  // 사후 자기보고 체크리스트 4문항
  self_report: HabitSelfReport | null;

  created_at: string;
  writing_submitted_at: string | null;
  completed_at: string | null;
}
