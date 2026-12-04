import {
  CorpusSubmission,
  SentenceErrorTagCode,
  SentenceAnnotationItem,
} from '../../types/corpus';
import {
  SENTENCE_ERROR_TAGS,
  ANALYTIC_RUBRIC_DIMENSIONS,
} from './constants';

/**
 * 오류 유형별 맞춤형 학습 처방 팁 (누적 약점 리포트용)
 */
export const ERROR_TAG_COACHING_TIPS: Record<SentenceErrorTagCode, string> = {
  PRT: "조사(은/는, 이/가, 을/를, 에/에서) 실수가 자주 보입니다. 동작이 일어나는 장소에는 '에서', 위치·도착점에는 '에'를 쓰는 연습을 해 보세요.",
  END: "연결어미(-아/어서 vs -(으)니까)와 종결어미 통일에 주의하세요. 한 글 안에서는 '-습니다/-어요' 또는 '-ㄴ다/는다' 문체를 끝까지 일관되게 유지하는 것이 좋습니다.",
  ORT: "맞춤법과 띄어쓰기 정확도를 높이면 점수가 빠르게 오릅니다. 글을 제출하기 전 받침 철자와 조사 앞 붙여쓰기를 한 번 더 확인해 보세요.",
  LEX: "비슷한 뜻의 단어 선택과 자연스러운 명사+동사 짝(연어)을 익혀 보세요. 첨삭의 [자연스러운 추천 표현] 문장을 소리 내어 읽어 보면 큰 도움이 됩니다.",
  SYN: "문장이 길어질 때 주어와 서술어의 호응이 어긋나기 쉽습니다. 한 문장을 너무 길게 쓰지 말고 두 문장으로 나누어 명확하게 표현해 보세요.",
  HON: "글의 대상과 독자에 맞는 높임법(-(으)시-, 께/드리다)을 점검해 보세요. 일반 논설문이나 보고서에서는 객관적인 평서체로 통일하는 것이 자연스럽습니다.",
  DSC: "문장과 문장을 잇는 접속부사(그러나, 따라서, 반면에, 게다가)를 적절히 배치하면 글의 논리 흐름이 훨씬 설득력 있게 보입니다.",
  L1: "모국어 표현을 한국어로 그대로 옮긴 번역투가 일부 보입니다. 첨삭에서 제안된 한국어 관용 표현과 자연스러운 어순을 노트에 모아 복습해 보세요.",
};

export interface LearnerWeaknessSummary {
  totalEssays: number;
  approvedEssays: number;
  averageScore: number;
  latestScore: number;
  firstScore: number;
  scoreDelta: number; // latest - first
  totalSentences: number;
  totalErrorInstances: number;
  topErrors: {
    code: SentenceErrorTagCode;
    label: string;
    shortLabel: string;
    count: number;
    percentage: number;
    tip: string;
    badgeClass: string;
  }[];
  recentMistakeNotes: {
    submissionId: string;
    topicTitle: string;
    sentence: SentenceAnnotationItem;
  }[];
}

/**
 * 학습자가 누적 작성한 모든 글에서 반복 약점 TOP 3, 점수 성장 추이, 오답 노트를 자동 집계
 */
export function computeLearnerWeaknessReport(
  submissions: CorpusSubmission[]
): LearnerWeaknessSummary {
  if (!submissions || submissions.length === 0) {
    return {
      totalEssays: 0,
      approvedEssays: 0,
      averageScore: 0,
      latestScore: 0,
      firstScore: 0,
      scoreDelta: 0,
      totalSentences: 0,
      totalErrorInstances: 0,
      topErrors: [],
      recentMistakeNotes: [],
    };
  }

  // Sort chronologically (oldest -> newest) for growth calculation
  const chronological = [...submissions].sort(
    (a, b) => a.submission_seq - b.submission_seq
  );
  const firstScore = chronological[0]?.final_rubric_scores?.total_score || 0;
  const latestScore =
    chronological[chronological.length - 1]?.final_rubric_scores?.total_score ||
    0;

  const totalScoreSum = submissions.reduce(
    (acc, s) => acc + (s.final_rubric_scores?.total_score || 0),
    0
  );
  const averageScore = Math.round(totalScoreSum / submissions.length);
  const approvedEssays = submissions.filter(
    (s) => s.review_status === 'admin_approved'
  ).length;

  const counts: Record<SentenceErrorTagCode, number> = {
    ORT: 0,
    PRT: 0,
    END: 0,
    LEX: 0,
    SYN: 0,
    HON: 0,
    DSC: 0,
    L1: 0,
  };

  let totalSentences = 0;
  let totalErrorInstances = 0;
  const mistakeNotes: LearnerWeaknessSummary['recentMistakeNotes'] = [];

  // Process newest first for recent mistake notes
  const newestFirst = [...submissions].sort(
    (a, b) => b.submission_seq - a.submission_seq
  );

  newestFirst.forEach((sub) => {
    const sents = sub.final_sentences || [];
    totalSentences += sents.length;
    sents.forEach((sent) => {
      const tags = sent.error_tags || [];
      if (tags.length > 0) {
        tags.forEach((code) => {
          if (counts[code] !== undefined) {
            counts[code] += 1;
            totalErrorInstances += 1;
          }
        });
        if (mistakeNotes.length < 6) {
          mistakeNotes.push({
            submissionId: sub.submission_id,
            topicTitle: sub.topic_snapshot.title,
            sentence: sent,
          });
        }
      }
    });
  });

  const topErrors = SENTENCE_ERROR_TAGS.map((tag) => ({
    code: tag.code,
    label: tag.label,
    shortLabel: tag.shortLabel,
    count: counts[tag.code],
    percentage:
      totalErrorInstances > 0
        ? Math.round((counts[tag.code] / totalErrorInstances) * 100)
        : 0,
    tip: ERROR_TAG_COACHING_TIPS[tag.code],
    badgeClass: tag.badgeClass,
  }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  return {
    totalEssays: submissions.length,
    approvedEssays,
    averageScore,
    latestScore,
    firstScore,
    scoreDelta: latestScore - firstScore,
    totalSentences,
    totalErrorInstances,
    topErrors,
    recentMistakeNotes: mistakeNotes,
  };
}

/**
 * 점수 및 급수 구간 기반 진단 성취 등급 라벨 산출
 */
export function getAchievementTierLabel(
  totalScore: number,
  proficiencyBand: string
): { badge: string; levelDesc: string } {
  const bandName =
    proficiencyBand === 'beginner'
      ? '초급(1~2급)'
      : proficiencyBand === 'intermediate'
      ? '중급(3~4급)'
      : '고급(5~6급)';

  if (totalScore >= 90) {
    return { badge: '최우수 (S등급)', levelDesc: `${bandName} 목표 최상위 달성` };
  }
  if (totalScore >= 80) {
    return { badge: '우수 (A등급)', levelDesc: `${bandName} 안정적 쓰기 역량` };
  }
  if (totalScore >= 70) {
    return { badge: '양호 (B등급)', levelDesc: `${bandName} 핵심 의사소통 가능` };
  }
  return { badge: '성장 중 (C등급)', levelDesc: `${bandName} 기초 문형 집중 보완 권장` };
}

/**
 * Canvas 둥근 사각형 헬퍼
 */
function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * 한국어/영문 자동 줄바꿈 Canvas 텍스트 헬퍼
 */
function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): number {
  const chars = Array.from(text.replace(/\s+/g, ' ').trim());
  let line = '';
  let currentY = y;
  let linesDrawn = 0;

  for (let i = 0; i < chars.length; i++) {
    const testLine = line + chars[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line.length > 0) {
      linesDrawn += 1;
      if (linesDrawn === maxLines) {
        ctx.fillText(line.slice(0, Math.max(0, line.length - 1)) + '…', x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = chars[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && linesDrawn < maxLines) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

/**
 * 1080 x 1350 SNS 공유용 '나의 한국어 쓰기 진단 성적표' 고해상도 PNG 생성 및 다운로드
 */
export function downloadDiagnosticReportCardPng(
  submission: CorpusSubmission
): void {
  if (typeof document === 'undefined') return;

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const fontSans =
    "'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

  // 1. Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, '#0f172a');
  bgGrad.addColorStop(0.32, '#1e1b4b');
  bgGrad.addColorStop(0.321, '#f8fafc');
  bgGrad.addColorStop(1, '#eef2ff');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative glow in header
  const glow = ctx.createRadialGradient(900, 120, 20, 900, 120, 320);
  glow.addColorStop(0, 'rgba(99, 102, 241, 0.35)');
  glow.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 450);

  // 2. Top Header Branding
  const isApproved = submission.review_status === 'admin_approved';

  drawRoundRect(ctx, 64, 58, isApproved ? 390 : 350, 44, 22);
  ctx.fillStyle = isApproved
    ? 'rgba(16, 185, 129, 0.22)'
    : 'rgba(251, 191, 36, 0.2)';
  ctx.fill();
  ctx.strokeStyle = isApproved ? '#34d399' : '#fbbf24';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = isApproved ? '#6ee7b7' : '#fde68a';
  ctx.font = `800 20px ${fontSans}`;
  ctx.fillText(
    isApproved
      ? '✓ 한국어교육 전문가 1:1 정밀 검수 완료'
      : '✨ 한업 AI 1차 한국어 쓰기 정밀 진단',
    86,
    87
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = `900 44px ${fontSans}`;
  ctx.fillText('한업 (HanUp) 한국어 쓰기 진단 성적표', 64, 158);

  const submittedDate = (submission.submitted_at || '').slice(0, 10);
  ctx.fillStyle = '#c7d2fe';
  ctx.font = `600 22px ${fontSans}`;
  ctx.fillText(
    `작성일: ${submittedDate}   |   대상 급수: TOPIK ${submission.learner_snapshot.topik_level}급   |   분량: ${submission.char_count}자 (${submission.sentence_count}문장)`,
    64,
    202
  );

  // 3. Main White Floating Card
  drawRoundRect(ctx, 56, 242, W - 112, 995, 36);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // 4. Score Hero Box + Topic Title
  const scores = submission.final_rubric_scores;
  const tier = getAchievementTierLabel(
    scores.total_score,
    submission.learner_snapshot.proficiency_band
  );

  // Left: Topic & Achievement
  ctx.fillStyle = '#4f46e5';
  ctx.font = `800 20px ${fontSans}`;
  ctx.fillText(
    `${submission.topic_snapshot.genre_label}  작문 진단 리포트`,
    100,
    305
  );

  ctx.fillStyle = '#0f172a';
  ctx.font = `900 30px ${fontSans}`;
  drawWrappedText(ctx, submission.topic_snapshot.title, 100, 350, 620, 42, 2);

  // Achievement Pill
  drawRoundRect(ctx, 100, 412, 410, 46, 14);
  ctx.fillStyle = '#eef2ff';
  ctx.fill();
  ctx.fillStyle = '#3730a3';
  ctx.font = `800 20px ${fontSans}`;
  ctx.fillText(`${tier.badge}  ·  ${tier.levelDesc}`, 120, 442);

  // Right: Circular Score Badge
  const cx = 870;
  const cy = 368;
  ctx.beginPath();
  ctx.arc(cx, cy, 94, 0, Math.PI * 2);
  const scoreGrad = ctx.createLinearGradient(cx - 94, cy - 94, cx + 94, cy + 94);
  scoreGrad.addColorStop(0, '#4f46e5');
  scoreGrad.addColorStop(1, '#312e81');
  ctx.fillStyle = scoreGrad;
  ctx.fill();

  ctx.fillStyle = '#c7d2fe';
  ctx.font = `700 18px ${fontSans}`;
  ctx.textAlign = 'center';
  ctx.fillText('종합 점수', cx, cy - 30);

  ctx.fillStyle = '#fbbf24';
  ctx.font = `900 58px ${fontSans}`;
  ctx.fillText(String(scores.total_score), cx, cy + 28);

  ctx.fillStyle = '#e0e7ff';
  ctx.font = `700 18px ${fontSans}`;
  ctx.fillText('/ 100점', cx, cy + 60);
  ctx.textAlign = 'left';

  // Divider
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(100, 492);
  ctx.lineTo(W - 100, 492);
  ctx.stroke();

  // 5. 4-Dimension Analytic Rubric Progress Bars
  ctx.fillStyle = '#0f172a';
  ctx.font = `900 24px ${fontSans}`;
  ctx.fillText('4대 영역 분석적 채점 결과 (각 25점 만점)', 100, 542);

  const barColors = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b'];
  let barY = 582;

  ANALYTIC_RUBRIC_DIMENSIONS.forEach((dim, idx) => {
    const val = scores[dim.key] || 0;
    const pct = Math.max(0, Math.min(1, val / 25));

    ctx.fillStyle = '#334155';
    ctx.font = `800 21px ${fontSans}`;
    ctx.fillText(dim.title, 100, barY);

    ctx.fillStyle = '#1e1b4b';
    ctx.font = `900 22px ${fontSans}`;
    ctx.textAlign = 'right';
    ctx.fillText(`${val} / 25점`, W - 100, barY);
    ctx.textAlign = 'left';

    // Track
    drawRoundRect(ctx, 100, barY + 14, W - 200, 22, 11);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();

    // Fill
    const fillWidth = Math.max(24, (W - 200) * pct);
    drawRoundRect(ctx, 100, barY + 14, fillWidth, 22, 11);
    ctx.fillStyle = barColors[idx % barColors.length];
    ctx.fill();

    barY += 68;
  });

  // 6. Top 2 Error Focus Points in This Essay
  const tagCounts: Record<string, number> = {};
  (submission.final_sentences || []).forEach((s) => {
    (s.error_tags || []).forEach((c) => {
      tagCounts[c] = (tagCounts[c] || 0) + 1;
    });
  });
  const top2Tags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([code, count]) => {
      const meta = SENTENCE_ERROR_TAGS.find((t) => t.code === code);
      return `${meta?.shortLabel || code} (${count}건)`;
    });

  drawRoundRect(ctx, 100, 868, W - 200, 96, 20);
  ctx.fillStyle = '#fffbeb';
  ctx.fill();
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#92400e';
  ctx.font = `900 20px ${fontSans}`;
  ctx.fillText('🎯 이 글에서 발견된 핵심 집중 보완 포인트', 128, 904);

  ctx.fillStyle = '#0f172a';
  ctx.font = `800 22px ${fontSans}`;
  ctx.fillText(
    top2Tags.length > 0
      ? top2Tags.join('   ·   ')
      : '전 문장 주요 문법·표기 오류 없음 (매우 정확합니다!)',
    128,
    942
  );

  // 7. Expert Overall Feedback Box
  drawRoundRect(ctx, 100, 988, W - 200, 212, 22);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#312e81';
  ctx.font = `900 21px ${fontSans}`;
  ctx.fillText(
    isApproved ? '💬 한국어교육 전문가 종합 코멘트' : '💬 AI 작문 교사 1차 종합 코멘트',
    128,
    1028
  );

  ctx.fillStyle = '#334155';
  ctx.font = `600 21px ${fontSans}`;
  drawWrappedText(
    ctx,
    submission.expert_overall_feedback ||
      '주제에 맞추어 성실하게 글을 작성해 주셨습니다. 문장별 교정 제안을 참고해 다음 글쓰기에 도전해 보세요!',
    128,
    1068,
    W - 256,
    34,
    4
  );

  // 8. Brand Footer
  ctx.fillStyle = '#475569';
  ctx.font = `800 21px ${fontSans}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    '한업 (HanUp) 한국어 학습자 글쓰기 & 전문가 1:1 첨삭 센터   |   hanup-platform.vercel.app/corpus',
    W / 2,
    1295
  );

  // Trigger Download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `HanUp_Korean_Writing_Report_${submission.submission_id}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
