import { NextRequest, NextResponse } from 'next/server';
import { getGumroadPlanById, GumroadPlanId } from '../../../../../lib/gumroad';

/**
 * POST /api/payment/gumroad/verify
 * Official Gumroad License Key Verification (`https://api.gumroad.com/v2/licenses/verify`)
 * Verifies a student's purchased Gumroad license key and returns unlocked series metadata.
 */

function getServerProductIds(planId: GumroadPlanId): { planId: GumroadPlanId; productId: string }[] {
  const map: Record<GumroadPlanId, string> = {
    pass_60d: process.env.GUMROAD_PRODUCT_ID_PASS_60D || '',
    pro_monthly: process.env.GUMROAD_PRODUCT_ID_PRO_MONTHLY || '',
    single: process.env.GUMROAD_PRODUCT_ID_SINGLE || '',
    writing53: process.env.GUMROAD_PRODUCT_ID_WRITING53 || '',
    item_bank: process.env.GUMROAD_PRODUCT_ID_ITEM_BANK || '',
  };

  // Prioritize the selected plan first, then check any other configured plans in case user picked a different tab
  const ordered: { planId: GumroadPlanId; productId: string }[] = [];
  if (map[planId]) {
    ordered.push({ planId, productId: map[planId] });
  }
  (Object.keys(map) as GumroadPlanId[]).forEach((k) => {
    if (k !== planId && map[k]) {
      ordered.push({ planId: k, productId: map[k] });
    }
  });
  return ordered;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const licenseKey = String(body?.licenseKey || '').trim();
    const requestedPlanId = (body?.planId || 'pass_60d') as GumroadPlanId;

    if (!licenseKey || licenseKey.length < 8) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Gumroad 결제 완료 이메일로 받으신 라이선스 키(예: XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX)를 정확히 입력해 주세요.',
        },
        { status: 400 }
      );
    }

    const candidates = getServerProductIds(requestedPlanId);
    if (candidates.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            '서버에 Gumroad Product ID 환경 변수(GUMROAD_PRODUCT_ID_PASS_60D / PRO_MONTHLY / SINGLE / WRITING53 / ITEM_BANK)가 아직 등록되지 않았습니다. Vercel 환경 변수 설정 후 자동 검증이 활성화됩니다.',
        },
        { status: 503 }
      );
    }

    for (const candidate of candidates) {
      const formBody = new URLSearchParams();
      formBody.set('product_id', candidate.productId);
      formBody.set('license_key', licenseKey);
      formBody.set('increment_uses_count', 'true');

      const gumroadRes = await fetch('https://api.gumroad.com/v2/licenses/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody.toString(),
      });

      const data = await gumroadRes.json().catch(() => null);
      if (gumroadRes.ok && data?.success && data?.purchase) {
        const purchase = data.purchase;

        if (purchase.refunded) {
          return NextResponse.json(
            { success: false, error: '환불 처리된 Gumroad 라이선스 키입니다.' },
            { status: 403 }
          );
        }
        if (purchase.chargebacked || purchase.disputed) {
          return NextResponse.json(
            { success: false, error: '결제 분쟁/취소 상태인 라이선스 키입니다.' },
            { status: 403 }
          );
        }
        if (purchase.subscription_ended_at || purchase.subscription_failed_at) {
          return NextResponse.json(
            { success: false, error: '만료되거나 해지된 구독 라이선스 키입니다.' },
            { status: 403 }
          );
        }

        const matchedPlan = getGumroadPlanById(candidate.planId);
        return NextResponse.json({
          success: true,
          planId: matchedPlan.id,
          planTitle: matchedPlan.titleKo,
          unlockedSeriesIds: matchedPlan.unlockedSeriesIds,
          validDays: matchedPlan.validDays,
          purchaseEmail: purchase.email || '',
          saleId: purchase.sale_id || '',
          uses: data.uses || 1,
        });
      }
    }

    return NextResponse.json(
      {
        success: false,
        error:
          '유효하지 않은 Gumroad 라이선스 키입니다. 대소문자와 하이픈(-)을 포함해 다시 확인해 주세요.',
      },
      { status: 404 }
    );
  } catch (err: unknown) {
    console.error('[api/payment/gumroad/verify] Error:', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Gumroad 라이선스 서버 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      },
      { status: 500 }
    );
  }
}
