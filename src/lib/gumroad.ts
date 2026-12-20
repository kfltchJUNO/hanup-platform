/**
 * 🛍️ HanUp × Gumroad Global Checkout & License Key Configuration
 * (Replaces deprecated Lemon Squeezy — Sunset March 31, 2027)
 *
 * Vercel / .env.local 환경 변수 설정 가이드:
 * - NEXT_PUBLIC_GUMROAD_URL_SINGLE=https://hanup.gumroad.com/l/single
 * - NEXT_PUBLIC_GUMROAD_URL_PRO_MONTHLY=https://hanup.gumroad.com/l/pro-monthly
 * - NEXT_PUBLIC_GUMROAD_URL_PASS_60D=https://hanup.gumroad.com/l/topik-60d
 * - NEXT_PUBLIC_GUMROAD_URL_SUPER_PASS=https://hanup.gumroad.com/l/super-pass
 *
 * 서버 전용 라이선스 키 검증용 Product ID (Gumroad 상품 설정 > Advanced > Product ID):
 * - GUMROAD_PRODUCT_ID_SINGLE=...
 * - GUMROAD_PRODUCT_ID_PRO_MONTHLY=...
 * - GUMROAD_PRODUCT_ID_PASS_60D=...
 * - GUMROAD_PRODUCT_ID_SUPER_PASS=...
 * - GUMROAD_SELLER_ID=... (선택: Gumroad Ping Webhook 검증용)
 */

export type GumroadPlanId = 'single' | 'pro_monthly' | 'pass_60d' | 'super_pass';

export interface GumroadPlanConfig {
  id: GumroadPlanId;
  titleKo: string;
  badgeKo: string;
  baseUsd: number;
  baseKrw: number;
  baseCny: number;
  subKo: string;
  descKo: string;
  validDays: number;
  unlockedSeriesIds: string[];
  checkoutUrl: string;
  envVarName: string;
}

const ALL_TOPIK_SERIES = [
  'hanup_topik_prep',
  'hanup_topik_challenge',
  'hanup_topik_master',
  'hanup_topik_writing53',
];

const ALL_HANUP_SERIES = [
  ...ALL_TOPIK_SERIES,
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
    id: 'single',
    titleKo: '단품 교재 구매',
    badgeKo: '원하는 강좌만',
    baseUsd: 19.0,
    baseKrw: 25900,
    baseCny: 138,
    subKo: 'TOPIK 도전편 · 완성편 · 쓰기53 택1 (60일 수강)',
    descKo: '해당 교재 12강 전체 + 실전 문항 + AI 1:1 정밀 첨삭 해금',
    validDays: 60,
    unlockedSeriesIds: ['hanup_topik_prep', 'hanup_topik_challenge', 'hanup_topik_writing53'],
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_SINGLE || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_SINGLE',
  },
  {
    id: 'pro_monthly',
    titleKo: '한업 Pro 월구독',
    badgeKo: '월간 구독',
    baseUsd: 14.9,
    baseKrw: 19900,
    baseCny: 108,
    subKo: '월 자동 결제 (언제든 해지 가능)',
    descKo: '전 교재 AI 첨삭 무제한 + 120제 클리닉 전체 해금',
    validDays: 35,
    unlockedSeriesIds: ALL_HANUP_SERIES,
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_PRO_MONTHLY || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_PRO_MONTHLY',
  },
  {
    id: 'pass_60d',
    titleKo: 'TOPIK 60일 합격 패스',
    badgeKo: '수험생 1위',
    baseUsd: 24.9,
    baseKrw: 33900,
    baseCny: 178,
    subKo: '60일 집중 대비 일시납',
    descKo: '준비·도전·완성편 + 53번 공식집 특강 40강 전체 개방',
    validDays: 60,
    unlockedSeriesIds: ALL_TOPIK_SERIES,
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_PASS_60D || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_PASS_60D',
  },
  {
    id: 'super_pass',
    titleKo: '한업 × 소리튜터 슈퍼패스',
    badgeKo: '👑 올인원 추천',
    baseUsd: 19.9,
    baseKrw: 26900,
    baseCny: 142,
    subKo: '한업 Pro + 소리튜터 Pro 결합',
    descKo: '전 교재 + AI 쓰기 첨삭 무제한 + 논증 트랙 B + 소리튜터 바우처',
    validDays: 60,
    unlockedSeriesIds: ALL_HANUP_SERIES,
    checkoutUrl: process.env.NEXT_PUBLIC_GUMROAD_URL_SUPER_PASS || '',
    envVarName: 'NEXT_PUBLIC_GUMROAD_URL_SUPER_PASS',
  },
];

export function getGumroadPlanById(planId: string): GumroadPlanConfig {
  return (
    GUMROAD_PLANS.find((p) => p.id === planId) ||
    GUMROAD_PLANS[GUMROAD_PLANS.length - 1]
  );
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
    // Gumroad supports offer codes appended as `/<offerCode>` on `/l/<permalink>` URLs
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
