import { NextRequest, NextResponse } from 'next/server';
import { ZEROSHOT_SYSTEM_PROMPT_V1 } from '../../../../lib/writing-lab/constants';

const FIXED_TEMPERATURE = 0.2;
const PROMPT_VERSION = 'v1.0_zeroshot';

/**
 * Candidate models ordered from primary reasoning model to stable fallbacks.
 * Whichever model actually generates the response is logged in `ai_model_used`.
 */
const WRITING_LAB_MODEL_CANDIDATES = [
  'gemini-2.5-pro',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-pro',
  'gemini-1.5-flash',
];

function getWritingApiKeys(): string[] {
  const keys: string[] = [];
  const k1 = process.env.GEMINI_KEY_WRITING_1;
  const k2 = process.env.GEMINI_KEY_WRITING_2;
  const common = process.env.GEMINI_API_KEY;

  if (k1) keys.push(k1);
  if (k2 && !keys.includes(k2)) keys.push(k2);
  if (common && !keys.includes(common)) keys.push(common);
  return keys;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      taskTopic = '',
      draft1Text = '',
      experimentMode = 'ssci_generic_baseline',
    } = body;

    if (!draft1Text || typeof draft1Text !== 'string' || draft1Text.trim().length < 20) {
      return NextResponse.json(
        { error: '초안 분량이 너무 짧습니다. 최소 20자 이상 작성해 주세요.' },
        { status: 400 }
      );
    }

    const userPrompt = `[쓰기 과제 주제]
${taskTopic}

[학습자 초안]
${draft1Text.trim()}

위 초안을 읽고 피드백을 작성해 주세요.`;

    const apiKeys = getWritingApiKeys();
    if (apiKeys.length === 0) {
      return NextResponse.json(
        {
          error:
            '서버에 Gemini API 키(GEMINI_API_KEY 또는 GEMINI_KEY_WRITING_1)가 설정되어 있지 않습니다. 환경변수를 확인해 주세요.',
        },
        { status: 500 }
      );
    }

    for (const modelName of WRITING_LAB_MODEL_CANDIDATES) {
      for (const apiKey of apiKeys) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 20000);

          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: ZEROSHOT_SYSTEM_PROMPT_V1 }],
              },
              contents: [
                {
                  role: 'user',
                  parts: [{ text: userPrompt }],
                },
              ],
              generationConfig: {
                temperature: FIXED_TEMPERATURE,
              },
            }),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (response.ok) {
            const data = await response.json();
            const feedbackText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (feedbackText && feedbackText.trim().length > 0) {
              return NextResponse.json({
                success: true,
                ai_feedback_text: feedbackText.trim(),
                ai_model_used: modelName,
                ai_temperature: FIXED_TEMPERATURE,
                prompt_version: PROMPT_VERSION,
                experiment_mode: experimentMode,
              });
            }
          }
        } catch (err) {
          console.warn(`[writing-lab/feedback] Model ${modelName} attempt failed, trying fallback...`, err);
        }
      }
    }

    return NextResponse.json(
      {
        error:
          '현재 AI 피드백 서버 요청이 지연되고 있습니다. 잠시 후 다시 [초안 제출 및 AI 피드백 받기] 버튼을 눌러주세요.',
      },
      { status: 503 }
    );
  } catch (error: any) {
    console.error('[writing-lab/feedback] Unexpected error:', error);
    return NextResponse.json(
      {
        error: error?.message || 'AI 피드백 생성 중 오류가 발생했습니다.',
      },
      { status: 500 }
    );
  }
}
