import { NextRequest, NextResponse } from 'next/server';

const ADMIN_EMAIL = 'ot.helper7@gmail.com';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      submissionId = '',
      learnerCode = '',
      nationalityLabel = '',
      topikLevel = 3,
      topicTitle = '',
      charCount = 0,
      totalScore = 0,
      totalSubmittedCount = 1,
      aiGradedCount = 1,
      pendingAdminCount = 1,
      adminApprovedCount = 0,
    } = body;

    const subject = `[한업 말뭉치 알림] 제출 완료 ${totalSubmittedCount}건 / AI 채점 완료 ${aiGradedCount}건 / 관리자 확인 대기중 ${pendingAdminCount}건 (신규: ${learnerCode})`;

    const htmlBody = `
      <div style="font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background: #ffffff;">
        <h2 style="margin: 0 0 12px 0; color: #0f172a; font-size: 18px;">
          📊 한국어 학습자 작문 말뭉치(Corpus) 신규 제출 알림
        </h2>
        <div style="padding: 16px; border-radius: 12px; background: #1e1b4b; color: #ffffff; font-weight: bold; font-size: 14px; margin-bottom: 16px;">
          제출 완료 ${totalSubmittedCount}건 &nbsp;/&nbsp; AI 채점 완료 ${aiGradedCount}건 &nbsp;/&nbsp; <span style="color: #fbbf24;">관리자 확인 대기중 ${pendingAdminCount}건</span> &nbsp;(검수 완료 ${adminApprovedCount}건)
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #334155;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 130px;">작문 고유 번호:</td>
            <td style="padding: 8px 0;">${submissionId}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">학습자 패스코드:</td>
            <td style="padding: 8px 0;"><strong>${learnerCode}</strong> (${nationalityLabel} · TOPIK ${topikLevel}급)</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">작성 주제:</td>
            <td style="padding: 8px 0;">${topicTitle}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">분량 및 AI 1차 점수:</td>
            <td style="padding: 8px 0;">${charCount}자 (AI 1차 루브릭: ${totalScore}/100점)</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
          관리자 검수 워크스테이션(<code>/admin/corpus</code>)에서 문장별 오류 태그와 최소 교정문을 확인·승인해 주세요.
        </div>
      </div>
    `;

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CORPUS_NOTIFY_WEBHOOK_URL;

    let sentChannel = 'logged_only';

    // 1. Send via Resend API if RESEND_API_KEY is configured
    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'HanUp Corpus <onboarding@resend.dev>',
          to: [ADMIN_EMAIL],
          subject,
          html: htmlBody,
        }),
      });
      if (res.ok) {
        sentChannel = 'resend_email';
      }
    }

    // 2. Or send via Google Apps Script / Webhook if configured
    if (sentChannel === 'logged_only' && webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: ADMIN_EMAIL,
          subject,
          html: htmlBody,
          summary: `제출 완료 ${totalSubmittedCount}건 / AI 채점 완료 ${aiGradedCount}건 / 관리자 확인 대기중 ${pendingAdminCount}건`,
        }),
      });
      if (res.ok) {
        sentChannel = 'webhook_email';
      }
    }

    return NextResponse.json({
      success: true,
      recipient: ADMIN_EMAIL,
      channel: sentChannel,
      subject,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err?.message || '알림 발송 중 오류가 발생했습니다.',
    });
  }
}
