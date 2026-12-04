/**
 * HanUp Completion Reward Challenge (금액권 전원 통일 모델)
 * Core Types for:
 * - Feature 2: Branded Gift Voucher Barcode Card Compositor (한업 로고 + 축하 멘트 + 바코드)
 * - Feature 3: Drip-Release (공개 후 N일 이내 학습) + Grace Pass (지각/결석 면제권 2회) Engine
 */

export type ChallengeUnitStatus =
  | 'locked' // 아직 공개 전
  | 'open_on_time' // 현재 공개 중 & 정상 학습 기한 내 (공개 후 3일 이내)
  | 'completed_on_time' // 공개 후 3일 이내 정상 학습 완료
  | 'completed_late_grace' // 3일 기한 경과 후 완료 (지각 면제권 1회 소모)
  | 'missed_grace_used' // 기한 경과·미완료 (면제권 1회 자동 소모)
  | 'missed_disqualified'; // 면제권(2회) 초과로 금액권 대상 탈락

export interface ChallengePolicyConfig {
  unlockIntervalDays: number; // 차시 공개 간격 (예: 2일마다 1차시 공개)
  validWindowDays: number; // 정상 학습 인정 기한 (기본값: 3일 - 공개 후 3일 이내)
  maxGracePasses: number; // 지각/결석 면제권 최대 횟수 (기본값: 2회)
  requireFinalEvaluation: boolean; // 최종 평가 정상 완료 필수 여부
}

export interface ChallengeUnitScheduleItem {
  chapterId: string;
  chapterNumber: number;
  titleKo: string;
  unlockDayOffset: number; // 시작일로부터 몇 일 뒤 공개되는지 (0, 2, 4, ...)
  unlockedAt: string; // ISO timestamp
  deadlineAt: string; // unlockedAt + validWindowDays (공개 후 3일 마감)
  completedAt: string | null; // 학생이 실제 학습 완료한 시각
  status: ChallengeUnitStatus;
  usedGracePass: boolean; // 이 차시에서 면제권 1회가 소모되었는지
}

export interface ChallengeEvaluationSummary {
  totalUnits: number;
  completedOnTimeCount: number;
  completedLateCount: number;
  missedOverdueCount: number;
  remainingUnitsCount: number;
  maxGracePasses: number;
  usedGracePasses: number;
  remainingGracePasses: number;
  finalEvalCompleted: boolean;
  isDisqualified: boolean; // 면제권 2회 초과 여부
  isRewardEligible: boolean; // 전 차시 완료 + 최종 평가 완료 + 면제권 2회 이내 = 금액권 지급 확정!
  statusHeadline: string;
}

export interface VoucherCardRenderOptions {
  recipientName: string; // 수령 학생 이름 (또는 닉네임)
  seriesTitle: string; // 완주한 커리큘럼명
  completionDateText: string; // 완주일 (예: 2026.12.04)
  voucherTitle: string; // 금액권 종류 및 금액 (예: 스타벅스 / 네이버페이 금액권 10,000원)
  voucherPinCode?: string; // 선택: 바코드 번호 / PIN 코드 텍스트
  topCongratsTitle: string; // 상단 축하 제목
  topCongratsSubtitle: string; // 상단 정상 학습 축하 멘트
  bottomCheerMessage: string; // 하단 응원 메시지
  graceUsedSummary?: string; // 예: 전 차시 정상 완주 (면제권 2/2회 보존)
  barcodeImageDataUrl: string | null; // 관리자가 업로드한 상품권 바코드 이미지
  logoImageUrl?: string; // 기본값: /images/hanup-logo-square.jpg
}
