import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/payment/gumroad/webhook
 * Official Gumroad Ping Webhook Receiver
 *
 * Gumroad 대시보드 설정 경로:
 * Settings > Advanced > Ping URL:
 *   https://<your-vercel-domain>/api/payment/gumroad/webhook
 *
 * Gumroad sends `application/x-www-form-urlencoded` payload containing:
 * seller_id, product_id, product_name, sale_id, email, price, currency,
 * license_key, refunded, disputed, is_recurring_charge, test, etc.
 */
export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    let payload: Record<string, string> = {};

    if (contentType.includes('application/x-www-form-urlencoded')) {
      const formData = await req.formData();
      formData.forEach((value, key) => {
        payload[key] = String(value);
      });
    } else if (contentType.includes('application/json')) {
      const json = await req.json().catch(() => ({}));
      Object.entries(json || {}).forEach(([k, v]) => {
        payload[k] = String(v ?? '');
      });
    } else {
      const text = await req.text();
      const params = new URLSearchParams(text);
      params.forEach((value, key) => {
        payload[key] = value;
      });
    }

    // Optional Seller ID Verification (recommended in production)
    const expectedSellerId = (process.env.GUMROAD_SELLER_ID || '').trim();
    if (expectedSellerId && payload.seller_id !== expectedSellerId) {
      return NextResponse.json(
        { ok: false, error: 'Invalid Gumroad seller_id' },
        { status: 403 }
      );
    }

    const eventSummary = {
      provider: 'gumroad',
      saleId: payload.sale_id || '',
      productId: payload.product_id || '',
      productName: payload.product_name || '',
      buyerEmail: payload.email || '',
      priceCents: Number(payload.price || 0),
      currency: payload.currency || 'usd',
      licenseKeyMasked: payload.license_key
        ? `${payload.license_key.slice(0, 4)}****${payload.license_key.slice(-4)}`
        : '',
      refunded: payload.refunded === 'true',
      disputed: payload.disputed === 'true',
      isTest: payload.test === 'true',
      receivedAt: new Date().toISOString(),
    };

    console.log('[Gumroad Ping Webhook Received]', JSON.stringify(eventSummary));

    // Gumroad requires a fast 200 OK response to acknowledge receipt
    return NextResponse.json({
      ok: true,
      received: true,
      saleId: eventSummary.saleId,
    });
  } catch (err: any) {
    console.error('[api/payment/gumroad/webhook] Error:', err);
    return NextResponse.json(
      { ok: false, error: err?.message || 'Webhook processing error' },
      { status: 500 }
    );
  }
}
