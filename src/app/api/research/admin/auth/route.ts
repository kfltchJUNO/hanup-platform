import { NextRequest, NextResponse } from 'next/server';
import {
  checkAdminLoginRateLimit,
  clearAdminLoginFailures,
  createAdminSessionCookieValue,
  HABIT_ADMIN_COOKIE_NAME,
  recordAdminLoginFailure,
  verifyAdminPassword,
  verifyAdminSessionCookieValue,
} from '../../../../../lib/research-habit/crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function GET(req: NextRequest) {
  const cookieVal = req.cookies.get(HABIT_ADMIN_COOKIE_NAME)?.value;
  const authenticated = verifyAdminSessionCookieValue(cookieVal);
  return NextResponse.json(
    { authenticated },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const limit = checkAdminLoginRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `로그인 시도가 너무 많습니다. ${limit.retryAfterSec}초 후에 다시 시도해 주세요.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const password = typeof body?.password === 'string' ? body.password : '';
    const result = verifyAdminPassword(password);

    if (!result.configured) {
      return NextResponse.json(
        {
          error:
            '서버에 관리자 비밀번호 환경변수(RESEARCH_HABIT_ADMIN_PASSWORD_HASH 또는 RESEARCH_HABIT_ADMIN_PASSWORD)가 설정되지 않았습니다.',
        },
        { status: 500 }
      );
    }

    if (!result.ok) {
      recordAdminLoginFailure(ip);
      return NextResponse.json(
        { error: '연구자 비밀번호가 올바르지 않습니다.' },
        { status: 401 }
      );
    }

    clearAdminLoginFailures(ip);
    const cookieVal = createAdminSessionCookieValue();

    const res = NextResponse.json(
      { authenticated: true },
      { headers: { 'Cache-Control': 'no-store' } }
    );
    res.cookies.set(HABIT_ADMIN_COOKIE_NAME, cookieVal, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 2 * 60 * 60, // 2 hours
    });
    return res;
  } catch (err: any) {
    console.error('[research/admin/auth] Error:', err);
    return NextResponse.json(
      { error: '인증 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json(
    { authenticated: false },
    { headers: { 'Cache-Control': 'no-store' } }
  );
  res.cookies.set(HABIT_ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
  return res;
}
