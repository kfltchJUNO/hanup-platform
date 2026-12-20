/**
 * 🛍️ HanUp × Gumroad Global Checkout & License Key Configuration
 * (Replaces deprecated Lemon Squeezy — Sunset March 31, 2027)
 *
 * Vercel / .env.local 환경 변수 설정 가이드:
 * - NEXT_PUBLIC_GUMROAD_URL_WRITING53=https://<store>.gumroad.com/l/writing-53
 * - NEXT_PUBLIC_GUMROAD_URL_ITEM_BANK=https://<store>.gumroad.com/l/item-bank
 * - NEXT_PUBLIC_GUMROAD_URL_SINGLE=https://<store>.gumroad.com/l/topik-single
 * - NEXT_PUBLIC_GUMROAD_URL_PASS_60D=https://<store>.gumroad.com/l/topik-all-pass
 * - NEXT_PUBLIC_GUMROAD_URL_PRO_MONTHLY=https://<store>.gumroad.com/l/pro-monthly
 *
 * 서버 전용 라이선스 키 검증용 Product ID (Gumroad Content > Insert > License key 블록 내 product_id):
 * - GUMROAD_PRODUCT_ID_WRITING53=...
 * - GUMROAD_PRODUCT_ID_ITEM_BANK=...
 * - GUMROAD_PRODUCT_ID_SINGLE=...
 * - GUMROAD_PRODUCT_ID_PASS_60D=...
 * - GUMROAD_PRODUCT_ID_PRO_MONTHLY=...
 * - GUMROAD_SELLER_ID=... (선택: Gumroad Ping Webhook 검증용)
 */

export type GumroadPlanId =
  | 'pass_60d'
  | 'pro_monthly'
  | 'single'
  | 'writing53'
  | 'item_bank';

export interface GumroadPlanConfig {
  id: GumroadPlanId;
  titleKo: string;
  badgeKo: string;
  baseUsd: number;
  baseKrw: number;
  baseCny: number;
  isMonthly?: boolean;
  isChallengeRewardEligible?: boolean;
  subKo: string;
  descKo: string;
  validDays: number;
  unlockedSeriesIds: string[];
  checkoutUrl: string;
  envVarName: string;
  productIdEnvName: string;
  suggestedSlug: string;
}

export const ITEM_BANK_ENTITLEMENT_ID = 'hanup_item_bank';

const ALL_TOPIK_SERIES = [
  'hanup_topik_prep',
  'hanup_topik_challenge',
  'hanup_topik_master',
  'hanup_topik_writing53',
];

const ALL_HANUP_SERIES = [
  ...ALL_TOPIK_SERIES,
  ITEM_BANK_ENTITLEMENT_ID,
  'hanup_life_step1',
  'hanup_life_step2',
  'hanup_life_step3',
  'hanup_life_step4',
  'hanup_track_b',
  'hanup_academic_step1',
  'hanup_academic_step2',
  'hanup_academic_step3',
  'hanup_academic_step4',
];

export const GUMROAD_PLANS: GumroadPlanConfig[] = [
  {
    id: 'pass_60d',
    titleKo: 'TOPIK 올인원 합격 패스',
    badgeKo: '👑 1위 · 완주 1만원 금액권',
    baseUsd: 34.9,
    baseKrw: 48800,
    baseCny: 252,
    isChallengeRewardEligible: true,
    subKo: '60일 집중 일시납 · TOPIK 4종 + 문제은행 포함',
    descKo: '준비·도전·완성편 + 53번 특강(40강) + 실전 문제은행(138문항) + AI 정밀 첨삭',
    validDays: 60,
    unlockedSeriesIds: [...ALL_TOPIK_SERIES, ITEM_BANK_ENTITLEMENT_ID],
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_PASS_60D || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_PASS_60D',
    productIdEnvName: 'GUMROAD_PRODUCT_ID_PASS_60D',
    suggestedSlug: 'topik-all-pass',
  },
  {
    id: 'pro_monthly',
    titleKo: '한업 Pro 월구독',
    badgeKo: '전 트랙 무제한',
    baseUsd: 16.9,
    baseKrw: 23600,
    baseCny: 122,
    isMonthly: true,
    subKo: '월 자동 결제 (언제든 해지 가능)',
    descKo: 'TOPIK + 학문목적 논증 + 실전 문제은행 + AI 쓰기 정밀 첨삭 전체 개방',
    validDays: 35,
    unlockedSeriesIds: ALL_HANUP_SERIES,
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_PRO_MONTHLY || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_PRO_MONTHLY',
    productIdEnvName: 'GUMROAD_PRODUCT_ID_PRO_MONTHLY',
    suggestedSlug: 'pro-monthly',
  },
  {
    id: 'single',
    titleKo: 'TOPIK 단품 교재 (택1)',
    badgeKo: '1권 집중 학습',
    baseUsd: 19.9,
    baseKrw: 27800,
    baseCny: 144,
    subKo: '준비편·도전편·완성편 중 선택 (60일)',
    descKo: '해당 급수 12강 전체 + 실전 확인 문항 + AI 1:1 정밀 첨삭 해금',
    validDays: 60,
    unlockedSeriesIds: ['hanup_topik_prep', 'hanup_topik_challenge', 'hanup_topik_master'],
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_SINGLE || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_SINGLE',
    productIdEnvName: 'GUMROAD_PRODUCT_ID_SINGLE',
    suggestedSlug: 'topik-single',
  },
  {
    id: 'writing53',
    titleKo: '쓰기 53번 공식집 특강',
    badgeKo: '🔥 입문 인기 · 단기완성',
    baseUsd: 9.9,
    baseKrw: 13800,
    baseCny: 72,
    subKo: '4강 단기 집중 (30일 수강)',
    descKo: '도표 4종 템플릿 공식 + 원고지/문장 전환 드릴 + AI 53번 전용 정밀 첨삭',
    validDays: 30,
    unlockedSeriesIds: ['hanup_topik_writing53'],
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_WRITING53 || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_WRITING53',
    productIdEnvName: 'GUMROAD_PRODUCT_ID_WRITING53',
    suggestedSlug: 'writing-53',
  },
  {
    id: 'item_bank',
    titleKo: 'TOPIK 실전 문제은행',
    badgeKo: '부가 기능 단독',
    baseUsd: 12.9,
    baseKrw: 18000,
    baseCny: 94,
    subKo: '138문항 전체 + 타이머 모의고사 (60일)',
    descKo: '1~6급 읽기·듣기 유형별 드릴 + 15분 실전 모의고사 + 자동 오답노트 + 6개국어 해설',
    validDays: 60,
    unlockedSeriesIds: [ITEM_BANK_ENTITLEMENT_ID],
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_ITEM_BANK || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_ITEM_BANK',
    productIdEnvName: 'GUMROAD_PRODUCT_ID_ITEM_BANK',
    suggestedSlug: 'item-bank',
  },
];

export function getGumroadPlanById(planId: string): GumroadPlanConfig {
  return GUMROAD_PLANS.find((p) => p.id === planId) || GUMROAD_PLANS[0];
}

/**
 * Build Gumroad direct checkout URL with `wanted=true` (skips product landing straight to checkout),
 * pre-filled buyer email, and optional Gumroad offer code.
 */
export function buildGumroadCheckoutUrl(params: {
  planId: GumroadPlanId;
  userEmail?: string;
  couponCode?: string | null;
}): string | null {
  const plan = getGumroadPlanById(params.planId);
  const rawBase = plan.checkoutUrl.trim();
  if (!rawBase) return null;

  try {
    let baseWithCoupon = rawBase.replace(/\/+$/, '');
    if (params.couponCode && /^[A-Za-z0-9_-]{3,32}$/.test(params.couponCode.trim())) {
      baseWithCoupon = `${baseWithCoupon}/${encodeURIComponent(params.couponCode.trim())}`;
    }

    const url = new URL(baseWithCoupon);
    url.searchParams.set('wanted', 'true');
    if (params.userEmail && params.userEmail.includes('@')) {
      url.searchParams.set('email', params.userEmail.trim());
    }
    return url.toString();
  } catch {
    return rawBase;
  }
}
