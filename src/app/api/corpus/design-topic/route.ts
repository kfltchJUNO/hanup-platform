import { NextRequest, NextResponse } from 'next/server';
import { CorpusProficiencyBand } from '../../../../types/corpus';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      proficiencyBand = 'intermediate' as CorpusProficiencyBand,
      genreLabel = '[찬반·의견]',
      keyword = '',
    } = body;

    if (!keyword || typeof keyword !== 'string' || keyword.trim().length < 2) {
      return NextResponse.json(
        { error: '설계할 주제 키워드를 2글자 이상 입력해 주세요.' },
        { status: 400 }
      );
    }

    const cleanKeyword = keyword.trim();
    const minChars =
      proficiencyBand === 'beginner'
        ? 150
        : proficiencyBand === 'intermediate'
        ? 300
        : 500;
    const maxChars =
      proficiencyBand === 'beginner'
        ? 300
        : proficiencyBand === 'intermediate'
        ? 500
        : 800;

    const apiKey =
      process.env.GEMINI_KEY_WRITING_1 ||
      process.env.GEMINI_KEY_WRITING_2 ||
      process.env.GEMINI_API_KEY;

    const fallbackTopic =
      proficiencyBand === 'beginner'
        ? {
            title: `${cleanKeyword} 이야기`,
            context_intro: `여러분은 '${cleanKeyword}'에 대해 생각해 본 적이 있어요? 여러분의 경험이나 생각을 쉬운 한국어로 써 주세요.`,
            guiding_questions: [
              `언제, 어디에서 '${cleanKeyword}'을(를) 경험했어요?`,
              `그때 누구하고 무엇을 했어요?`,
              `'${cleanKeyword}'에 대해 어떻게 생각해요? 기분이 어땠어요?`,
            ] as [string, string, string],
            min_chars: minChars,
            max_chars: maxChars,
          }
        : proficiencyBand === 'intermediate'
        ? {
            title: `${cleanKeyword}에 대한 나의 경험과 생각`,
            context_intro: `요즘 우리 생활에서 '${cleanKeyword}'와(과) 관련된 이야기를 자주 들을 수 있습니다. 여러분의 경험이나 생각을 구체적으로 써 보세요.`,
            guiding_questions: [
              `'${cleanKeyword}'와(과) 관련하여 기억에 남는 경험이나 주변의 모습은 어떻습니까?`,
              `이것의 좋은 점(장점)과 아쉬운 점(문제점)은 무엇이라고 생각합니까?`,
              `앞으로 더 좋은 방향이 되려면 어떤 노력이 필요합니까?`,
            ] as [string, string, string],
            min_chars: minChars,
            max_chars: maxChars,
          }
        : {
            title: `${cleanKeyword}의 사회적 영향과 바람직한 방향`,
            context_intro: `현대 사회에서 '${cleanKeyword}'을(를) 둘러싼 변화가 빠르게 진행되면서, 그 긍정적 효과를 강조하는 입장과 부작용을 우려하는 입장이 대립하고 있습니다.`,
            guiding_questions: [
              `'${cleanKeyword}' 현상이 등장하거나 중요해진 사회적 배경은 무엇입니까?`,
              `이에 대한 찬성과 반대(또는 긍정적·부정적 측면) 중 본인은 어떤 입장을 지지하며 그 근거는 무엇입니까?`,
              `예상되는 부작용을 줄이고 지속 가능한 발전을 이루기 위해 필요한 제도적·사회적 대안은 무엇입니까?`,
            ] as [string, string, string],
            min_chars: minChars,
            max_chars: maxChars,
          };

    if (!apiKey) {
      return NextResponse.json({
        success: true,
        source: 'template_fallback',
        data: fallbackTopic,
      });
    }

    const levelInstruction =
      proficiencyBand === 'beginner'
        ? '초급(TOPIK 1~2급) 학습자가 사전 없이도 100% 이해할 수 있도록 3급 이상 한자어를 절대 쓰지 말고, 1급 기초 어휘와 "-았/었어요?", "무엇을 해요?", "왜 좋아해요?" 문형만 사용하여 도입과 질문을 작성하십시오.'
        : proficiencyBand === 'intermediate'
        ? '중급(TOPIK 3~4급) 학습자가 쉽게 이해할 수 있도록 지나치게 어려운 학술 한자어를 피하고, 3~4급 표준 어휘와 "-ㅂ니까/습니까?" 문형으로 작성하십시오.'
        : '고급(TOPIK 5~6급) 학습자를 위한 TOPIK II 쓰기 54번 표준 학술 논증 지시문 형태로, 대립하는 두 관점을 2줄로 제시하고 3개의 심층 논증 질문을 작성하십시오.';

    const prompt = `당신은 한국어 학습자 작문 말뭉치(Corpus) 설계 전문가입니다.
관리자가 입력한 키워드와 목표 급수에 맞추어 [2줄 상황/맥락 도입 + 3개 하위 질문 가이드] 표준 형식의 작문 주제를 설계하십시오.

- 목표 급수: ${
      proficiencyBand === 'beginner'
        ? '초급 (1~2급)'
        : proficiencyBand === 'intermediate'
        ? '중급 (3~4급)'
        : '고급 (5~6급)'
    }
- 장르 구분: ${genreLabel}
- 핵심 키워드: ${cleanKeyword}
- 어휘·문법 난이도 통제 원칙: ${levelInstruction}

반드시 아래 JSON 스키마로만 응답하십시오:
{
  "title": "주제 제목",
  "context_intro": "해당 급수 어휘·문법 수준에 맞춘 2줄 상황/맥락 도입문 (학습자가 제시문 어휘를 그대로 베껴 쓰지 않도록 핵심 맥락만 간결히 제시)",
  "guiding_questions": [
    "첫 번째 하위 질문",
    "두 번째 하위 질문",
    "세 번째 하위 질문"
  ]
}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({
        success: true,
        source: 'template_fallback',
        data: fallbackTopic,
      });
    }

    const json = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) {
      return NextResponse.json({
        success: true,
        source: 'template_fallback',
        data: fallbackTopic,
      });
    }

    const parsed = JSON.parse(raw);
    const questions = Array.isArray(parsed.guiding_questions)
      ? [
          parsed.guiding_questions[0] || fallbackTopic.guiding_questions[0],
          parsed.guiding_questions[1] || fallbackTopic.guiding_questions[1],
          parsed.guiding_questions[2] || fallbackTopic.guiding_questions[2],
        ]
      : fallbackTopic.guiding_questions;

    return NextResponse.json({
      success: true,
      source: 'gemini_ai',
      data: {
        title: parsed.title || fallbackTopic.title,
        context_intro: parsed.context_intro || fallbackTopic.context_intro,
        guiding_questions: questions,
        min_chars: minChars,
        max_chars: maxChars,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'AI 주제 자동 설계 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
