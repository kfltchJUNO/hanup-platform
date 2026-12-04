import {
  ChallengePolicyConfig,
  ChallengeUnitScheduleItem,
  ChallengeEvaluationSummary,
} from '../../types/challenge';
import { SyllabusChapter } from '../../mock/syllabusData';

export const DEFAULT_CHALLENGE_POLICY: ChallengePolicyConfig = {
  unlockIntervalDays: 2, // 2일 간격으로 다음 차시 공개
  validWindowDays: 3, // 공개 후 3일 이내 학습 완료 시 정상 인정
  maxGracePasses: 2, // 지각/미학습 면제권 2회 부여
  requireFinalEvaluation: true, // 최종 평가 정상 참여 필수
};

function addDaysIso(baseDate: Date, days: number): string {
  const d = new Date(baseDate.getTime());
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

/**
 * 선택한 커리큘럼 시리즈의 전체 차시에 대해
 * [차시별 공개일(unlockedAt) + 공개 후 3일 마감일(deadlineAt)] 스케줄을 자동 생성
 */
export function buildChallengeScheduleFromChapters(
  chapters: SyllabusChapter[],
  startDateIso: string,
  policy: ChallengePolicyConfig = DEFAULT_CHALLENGE_POLICY
): ChallengeUnitScheduleItem[] {
  const startDate = new Date(startDateIso);

  return chapters.map((ch, idx) => {
    const unlockDayOffset = idx * policy.unlockIntervalDays;
    const unlockedAt = addDaysIso(startDate, unlockDayOffset);
    // 공개 시점 + validWindowDays(기본 3일) 23:59:59 마감
    const deadlineDate = new Date(unlockedAt);
    deadlineDate.setDate(deadlineDate.getDate() + policy.validWindowDays);

    return {
      chapterId: ch.chapterId,
      chapterNumber: ch.chapterNumber,
      titleKo: ch.titleKo,
      unlockDayOffset,
      unlockedAt,
      deadlineAt: deadlineDate.toISOString(),
      completedAt: null,
      status: idx === 0 ? 'open_on_time' : 'locked',
      usedGracePass: false,
    };
  });
}

/**
 * [공개 후 3일 이내 정상 학습 + 지각/결석 면제권 2회] 핵심 판정 엔진
 * - 공개 후 3일 이내 완료 ➔ 정상 학습(면제권 차감 없음)
 * - 3일 기한 경과 후 완료(지각) 또는 기한 경과 미완료 ➔ 면제권 1회씩 차감
 * - 면제권 2회 이하 소모 + 전 차시 완료 + 최종 평가 완료 ➔ 금액권 지급 대상 확정!
 * - 면제권 2회 초과 시 ➔ 금액권 지급 대상 제외 (단, 일반 학습 열람은 계속 가능)
 */
export function evaluateChallengeProgress(
  schedule: ChallengeUnitScheduleItem[],
  finalEvalCompleted: boolean,
  policy: ChallengePolicyConfig = DEFAULT_CHALLENGE_POLICY,
  nowDate: Date = new Date()
): {
  evaluatedUnits: ChallengeUnitScheduleItem[];
  summary: ChallengeEvaluationSummary;
} {
  const nowMs = nowDate.getTime();
  let usedGracePasses = 0;
  let completedOnTimeCount = 0;
  let completedLateCount = 0;
  let missedOverdueCount = 0;

  const evaluatedUnits: ChallengeUnitScheduleItem[] = schedule.map((unit) => {
    const unlockMs = new Date(unit.unlockedAt).getTime();
    const deadlineMs = new Date(unit.deadlineAt).getTime();

    if (unit.completedAt) {
      const completedMs = new Date(unit.completedAt).getTime();
      if (completedMs <= deadlineMs) {
        completedOnTimeCount += 1;
        return {
          ...unit,
          status: 'completed_on_time',
          usedGracePass: false,
        };
      } else {
        // 3일 기한 경과 후 완료 ➔ 지각 면제권 1회 소모
        usedGracePasses += 1;
        completedLateCount += 1;
        return {
          ...unit,
          status:
            usedGracePasses <= policy.maxGracePasses
              ? 'completed_late_grace'
              : 'missed_disqualified',
          usedGracePass: true,
        };
      }
    }

    // 미완료 상태 판정
    if (nowMs < unlockMs) {
      return {
        ...unit,
        status: 'locked',
        usedGracePass: false,
      };
    }

    if (nowMs <= deadlineMs) {
      return {
        ...unit,
        status: 'open_on_time',
        usedGracePass: false,
      };
    }

    // 공개 후 3일 마감 경과 & 미완료 ➔ 면제권 1회 소모
    usedGracePasses += 1;
    missedOverdueCount += 1;
    return {
      ...unit,
      status:
        usedGracePasses <= policy.maxGracePasses
          ? 'missed_grace_used'
          : 'missed_disqualified',
      usedGracePass: true,
    };
  });

  const totalUnits = evaluatedUnits.length;
  const completedTotal = completedOnTimeCount + completedLateCount;
  const remainingUnitsCount = Math.max(0, totalUnits - completedTotal);
  const isDisqualified = usedGracePasses > policy.maxGracePasses;
  const remainingGracePasses = Math.max(0, policy.maxGracePasses - usedGracePasses);

  const meetsEval = policy.requireFinalEvaluation ? finalEvalCompleted : true;
  const isRewardEligible =
    totalUnits > 0 &&
    !isDisqualified &&
    completedTotal === totalUnits &&
    meetsEval;

  let statusHeadline = '';
  if (isRewardEligible) {
    statusHeadline = `🎉 금액권 지급 대상 확정! (전 ${totalUnits}차시 완료 · 최종 평가 완료 · 면제권 ${remainingGracePasses}/${policy.maxGracePasses}회 보존)`;
  } else if (isDisqualified) {
    statusHeadline = `⚠️ 면제권(${policy.maxGracePasses}회) 초과로 금액권 지급 대상에서 제외되었습니다 (누적 지각·미완료 ${usedGracePasses}회). 일반 학습은 계속 가능합니다.`;
  } else if (completedTotal === totalUnits && !meetsEval) {
    statusHeadline = `📝 전 차시 학습 완료! 마지막 [최종 평가]만 정상 제출하면 금액권 지급 대상이 확정됩니다.`;
  } else {
    statusHeadline = `🔥 정상 챌린지 진행 중! (${completedTotal}/${totalUnits}차시 완료 · 남은 면제권 ${remainingGracePasses}/${policy.maxGracePasses}회)`;
  }

  return {
    evaluatedUnits,
    summary: {
      totalUnits,
      completedOnTimeCount,
      completedLateCount,
      missedOverdueCount,
      remainingUnitsCount,
      maxGracePasses: policy.maxGracePasses,
      usedGracePasses,
      remainingGracePasses,
      finalEvalCompleted,
      isDisqualified,
      isRewardEligible,
      statusHeadline,
    },
  };
}
