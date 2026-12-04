import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      recipientEmail = '',
      topicTitle = '',
      submissionId = '',
      totalScore = 0,
      expertFeedback = '',
      portalUrl = 'https://hanup-platform.vercel.app/corpus',
    } = body;

    const cleanEmail = String(recipientEmail || '').trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return NextResponse.json({
        success: false,
        channel: 'no_email',
        message: '등록된 학습자 알림 이메일이 없습니다.',
      });
    }

    const subject = `[한업 HanUp] 작성하신 한국어 글('${topicTitle}')의 선생님 1:1 첨삭이 완료되었습니다!`;

    const safeFeedback = String(expertFeedback || '')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');

    const htmlBody = `
      <div style="font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 20px; background: #ffffff;">
        <div style="display: inline-block; padding: 6px 14px; border-radius: 999px; background: #eef2ff; color: #4338ca; font-weight: 800; font-size: 12px; margin-bottom: 14px;">
          ✨ 한업 (HanUp) 한국어교육 전문가 1:1 쓰기 첨삭 완료
        </div>
        <h2 style="margin: 0 0 10px 0; color: #0f172a; font-size: 20px; line-height: 1.4;">
          선생님의 정밀 첨삭과 쓰기 진단 성적표가 도착했습니다!
        </h2>
        <p style="margin: 0 0 18px 0; color: #475569; font-size: 13px; line-height: 1.6;">
          Your Korean writing essay has been reviewed by a Korean language education specialist.<br/>
          아래에서 종합 점수와 선생님의 코멘트를 확인하고, 문장별 교정 내역과 진단 성적표 이미지를 저장해 보세요!
        </p>

        <div style="padding: 18px; border-radius: 16px; background: #0f172a; color: #ffffff; margin-bottom: 18px;">
          <div style="font-size: 11px; color: #a5b4fc; font-weight: 700; margin-bottom: 4px;">
            작문 번호: ${submissionId}
          </div>
          <div style="font-size: 15px; font-weight: 800; margin-bottom: 10px;">
            주제: ${topicTitle}
          </div>
          <div style="font-size: 22px; font-weight: 900; color: #fbbf24;">
            종합 점수: ${totalScore} / 100점
          </div>
        </div>

        <div style="padding: 16px; border-radius: 14px; background: #f8fafc; border: 1px solid #e2e8f0; margin-bottom: 22px;">
          <div style="font-size: 12px; font-weight: 800; color: #312e81; margin-bottom: 6px;">
            💬 선생님의 종합 첨삭 코멘트
          </div>
          <div style="font-size: 13px; color: #1e293b; line-height: 1.7;">
            ${safeFeedback || '문장별 교정 내역과 자연스러운 표현 추천이 업데이트되었습니다.'}
          </div>
        </div>

        <div style="text-align: center; margin-bottom: 20px;">
          <a href="${portalUrl}" target="_blank" style="display: inline-block; padding: 14px 28px; border-radius: 14px; background: #4f46e5; color: #ffffff; font-weight: 800; font-size: 14px; text-decoration: none;">
            내 문장별 첨삭 결과 & 진단서 확인하기 →
          </a>
        </div>

        <div style="padding-top: 14px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">
          본 메일은 한업(HanUp) 한국어 학습자 글쓰기 첨삭 센터에서 자동 발송되었습니다.<br/>
          로그인하신 구글 계정으로 접속하시면 이전 글과 새로운 주제를 바로 이어서 작성하실 수 있습니다.
        </div>
      </div>
    `;

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CORPUS_NOTIFY_WEBHOOK_URL;

    let sentChannel: 'resend_email' | 'webhook_email' | 'not_configured' =
      'not_configured';

    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            'HanUp Korean Lab <onboarding@resend.dev>',
          to: [cleanEmail],
          subject,
          html: htmlBody,
        }),
      });
      if (res.ok) {
        sentChannel = 'resend_email';
      }
    }

    if (sentChannel === 'not_configured' && webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: cleanEmail,
          subject,
          html: htmlBody,
          summary: `한업 한국어 쓰기 첨삭 완료 (${topicTitle} · ${totalScore}/100점)`,
        }),
      });
      if (res.ok) {
        sentChannel = 'webhook_email';
      }
    }

    return NextResponse.json({
      success: true,
      channel: sentChannel,
      recipientEmail: cleanEmail,
      subject,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      channel: 'error',
      error: err?.message || '학생 알림 메일 발송 중 오류가 발생했습니다.',
    });
  }
}
