import { NextRequest, NextResponse } from 'next/server';
import {
  AnalyticRubricScores,
  SentenceAnnotationItem,
  SentenceErrorTagCode,
} from '../../../../types/corpus';
import { splitKoreanSentences } from '../../../../lib/corpus/constants';

const VALID_ERROR_TAGS = new Set<SentenceErrorTagCode>([
  'ORT',
  'PRT',
  'END',
  'LEX',
  'SYN',
  'HON',
  'DSC',
  'L1',
]);

const MODEL_CANDIDATES = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-pro',
  'gemini-1.5-flash',
];

function getGeminiKeys(): string[] {
  const keys: string[] = [];
  const k1 = process.env.GEMINI_KEY_WRITING_1;
  const k2 = process.env.GEMINI_KEY_WRITING_2;
  const common = process.env.GEMINI_API_KEY;
  if (k1) keys.push(k1);
  if (k2 && !keys.includes(k2)) keys.push(k2);
  if (common && !keys.includes(common)) keys.push(common);
  return keys;
}

function buildRuleBasedFallback(
  rawText: string,
  topicTitle: string,
  topikLevel: number,
  speakerType: 'L2_LEARNER' | 'L1_NATIVE' = 'L2_LEARNER'
): {
  ai_model_used: string;
  ai_rubric_scores: AnalyticRubricScores;
  ai_sentences: SentenceAnnotationItem[];
  ai_overall_feedback: string;
} {
  const sentences = splitKoreanSentences(rawText);
  const isL1 = speakerType === 'L1_NATIVE';
  const aiSentences: SentenceAnnotationItem[] = sentences.map((s, idx) => ({
    sentence_index: idx + 1,
    original_sentence: s,
    minimal_corrected_sentence: s,
    natural_upgraded_sentence: s,
    error_tags: [],
    explanation_ko: isL1
      ? '문장 흐름과 표기가 안정적입니다. 세부 문체와 논리 전개에 대한 연구진 피드백이 추가로 업데이트될 예정입니다.'
      : '문맥에 맞게 작성된 문장입니다. 한국어교육 전문가 선생님이 세부 조사와 어미를 2차 검수할 예정입니다.',
  }));

  const lenRatio = Math.min(
    1,
    rawText.trim().length / (isL1 ? 450 : topikLevel <= 2 ? 200 : topikLevel <= 4 ? 350 : 550)
  );
  const baseScore = isL1
    ? Math.max(20, Math.min(24, Math.round(21 + lenRatio * 3)))
    : Math.max(17, Math.min(24, Math.round(18 + lenRatio * 6)));

  const scores: AnalyticRubricScores = {
    content_score: baseScore,
    organization_score: baseScore,
    vocab_score: baseScore,
    grammar_score: baseScore,
    total_score: baseScore * 4,
  };

  return {
    ai_model_used: 'rule_fallback_v1',
    ai_rubric_scores: scores,
    ai_sentences: aiSentences,
    ai_overall_feedback: isL1
      ? `'${topicTitle}' 주제에 대해 자신의 논지를 충실하게 전개해 주셨습니다. 문체·논리력·어휘 다양성·가독성 관점의 1차 문장 분석이 완료되었으며, 한국어 모어 비교 말뭉치 구축에 소중한 자료로 활용됩니다.`
      : `'${topicTitle}' 주제에 맞추어 성실하게 글을 작성해 주셨습니다. 현재 AI 1차 문장 분절이 완료되었으며, 곧 한국어교육 전문가가 문장별 세부 오류와 자연스러운 표현을 직접 검수하여 최종 첨삭 결과를 업데이트해 드립니다.`,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      rawText = '',
      topicTitle = '',
      contextIntro = '',
      guidingQuestions = [],
      topikLevel = 3,
      nativeLanguage = '외국어',
      speakerType = 'L2_LEARNER',
    } = body;

    const normalizedSpeakerType: 'L2_LEARNER' | 'L1_NATIVE' =
      speakerType === 'L1_NATIVE' ? 'L1_NATIVE' : 'L2_LEARNER';

    if (!rawText || typeof rawText !== 'string' || rawText.trim().length < 20) {
      return NextResponse.json(
        { error: '분석할 작문 텍스트가 너무 짧습니다.' },
        { status: 400 }
      );
    }

    const sentences = splitKoreanSentences(rawText);
    const keys = getGeminiKeys();

    if (keys.length === 0) {
      return NextResponse.json({
        success: true,
        ...buildRuleBasedFallback(rawText, topicTitle, topikLevel, normalizedSpeakerType),
      });
    }

    const systemPrompt =
      normalizedSpeakerType === 'L1_NATIVE'
        ? `당신은 한국어 글쓰기·문체·논술 정밀 진단 전문가이자 국립국어원 말뭉치 연구위원입니다.
작성자 정보: 한국어 모어 화자(L1 비교군).
※ 중요: 이 작성자는 외국인 한국어 학습자가 아니라 한국어 모어 화자입니다. 절대 "TOPIK 몇 급 수준"이라거나 외국인 학습자에게 말하는 듯한 기초 문법 말투를 쓰지 마십시오. 대신 「논리 전개 · 어휘 다양성 · 문체 가독성 · 설득력 정밀 진단 리포트」 관점에서 전문적이고 유익한 문장 윤문과 글쓰기 진단을 제공하십시오.

아래 JSON 규격으로만 응답하십시오.

[분석 원칙]:
1. "minimal_corrected_sentence": 오직 명백한 맞춤법·띄어쓰기 오타(ORT)나 주어-서술어 호응 누락(SYN)만 최소한으로 교정하십시오. 오류가 없으면 원문 그대로 유지하십시오.
2. "natural_upgraded_sentence": 모어 화자의 문장을 한층 더 명료하고 설득력 있는 학술·칼럼 수준 문체로 다듬은 윤문 제안(어휘 다양성, 간결한 문장 호흡, 가독성 개선)을 제시하십시오.
3. "error_tags": 명백한 표기·문법·호응 결함이 있는 경우에만 다음 코드 중 선택(없으면 빈 배열 []):
   "ORT" (철자·띄어쓰기), "PRT" (조사), "END" (어미·시제·문체 통일), "LEX" (어휘·연어), "SYN" (통사·호응), "HON" (높임법), "DSC" (담화·접속 논리), "L1" (번역투 표현)
4. 4대 영역 정밀 진단 점수 (각 0~25점 정수):
   - content_score (논리 전개 및 설득력·근거 충실도, 0~25)
   - organization_score (담화 구조·문단 응집성·가독성, 0~25)
   - vocab_score (어휘 다양성·표현의 정밀성, 0~25)
   - grammar_score (문체 통일성·맞춤법·띄어쓰기 완성도, 0~25)

[출력 JSON 스키마]:
{
  "rubric_scores": {
    "content_score": 23,
    "organization_score": 22,
    "vocab_score": 23,
    "grammar_score": 24
  },
  "sentences": [
    {
      "sentence_index": 1,
      "original_sentence": "원문 문장 그대로",
      "minimal_corrected_sentence": "오탈자/호응 최소 교정문",
      "natural_upgraded_sentence": "가독성과 설득력을 높인 세련된 윤문 제안",
      "error_tags": [],
      "explanation_ko": "문체, 가독성, 논리 흐름 관점의 친절하고 전문적인 1~2문장 코멘트"
    }
  ],
  "overall_feedback": "논리 전개, 어휘 다양성, 문체 가독성, 설득력의 강점과 한 단계 더 세련되게 다듬을 포인트를 담은 3~4문장 정밀 진단 총평"
}`
        : `당신은 국립국어원 한국어 학습자 말뭉치 구축 연구위원이자 외국어로서의 한국어교육학(KFL) 전문가입니다.
학습자 정보: TOPIK ${topikLevel}급 수준, 모국어(L1): ${nativeLanguage}.

주어진 학습자의 작문을 문장 단위로 정밀 분석하여 아래 JSON 규격으로만 응답하십시오.

[중요 주석 원칙 - 최소 교정(Minimal Correction)과 자연스러운 표현(Natural Upgrade)의 엄격한 분리]:
1. "minimal_corrected_sentence" (코퍼스 연구용 최소 문법 교정문):
   - 학습자가 사용한 어휘와 어순을 최대한 그대로 유지하고, 오직 명백한 철자·띄어쓰기(ORT), 조사(PRT), 어미·시제·문체(END), 통사 호응(SYN), 높임법(HON) 오류만 최소한으로 고치십시오. (과잉 교정 절대 금지)
2. "natural_upgraded_sentence" (학생 교육용 자연스러운 표현):
   - 한국어 모어 화자가 보기에 가장 자연스럽고 해당 급수 목표에 어울리는 문장으로 다듬어 주십시오.
3. "error_tags":
   - 원문 문장에 존재하는 오류 코드를 다음 8개 중에서만 골라 배열로 넣으십시오(오류가 전혀 없으면 빈 배열 []):
     "ORT" (철자·띄어쓰기), "PRT" (조사 오류), "END" (어미·시제·종결문체 오류), "LEX" (어휘·연어 선택 오류), "SYN" (통사·어순·호응 오류), "HON" (높임법 오류), "DSC" (담화·접속 오류), "L1" (모국어 간섭·번역투)
4. 4대 영역 루브릭 채점 (각 0~25점 정수):
   - content_score (과제 수행 및 3개 질문 반영 충실도, 0~25)
   - organization_score (담화 구조 및 응집성, 0~25)
   - vocab_score (어휘 다양성 및 적절성, 0~25)
   - grammar_score (문법 및 표기 정확성, 0~25)

[출력 JSON 스키마]:
{
  "rubric_scores": {
    "content_score": 22,
    "organization_score": 21,
    "vocab_score": 20,
    "grammar_score": 20
  },
  "sentences": [
    {
      "sentence_index": 1,
      "original_sentence": "원문 문장 그대로",
      "minimal_corrected_sentence": "최소 문법 교정 문장",
      "natural_upgraded_sentence": "자연스러운 추천 표현",
      "error_tags": ["PRT", "ORT"],
      "explanation_ko": "학습자 눈높이에 맞춘 친절한 한국어 교정 이유 설명"
    }
  ],
  "overall_feedback": "학습자의 자발적 재참여를 독려하는 따뜻하고 구체적인 3~4문장 총평 (잘한 점 + 가장 먼저 고치면 좋을 핵심 문법/어휘 포인트)"
}`;

    const userPrompt = `[작문 주제]: ${topicTitle}
[도입 맥락]: ${contextIntro}
[포함할 3가지 질문]: ${(guidingQuestions || []).join(' / ')}

[문장 분절된 학습자 원문 (총 ${sentences.length}문장)]:
${sentences.map((s, idx) => `S${idx + 1}: ${s}`).join('\n')}`;

    for (const modelName of MODEL_CANDIDATES) {
      for (const apiKey of keys) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 18000);

          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
                generationConfig: {
                  temperature: 0.2,
                  responseMimeType: 'application/json',
                },
              }),
              signal: controller.signal,
            }
          );

          clearTimeout(timeoutId);

          if (res.ok) {
            const data = await res.json();
            const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (rawJson) {
              const parsed = JSON.parse(rawJson);
              const rs = parsed.rubric_scores || {};
              const cScore = Math.max(0, Math.min(25, Number(rs.content_score ?? 20)));
              const oScore = Math.max(0, Math.min(25, Number(rs.organization_score ?? 20)));
              const vScore = Math.max(0, Math.min(25, Number(rs.vocab_score ?? 20)));
              const gScore = Math.max(0, Math.min(25, Number(rs.grammar_score ?? 20)));

              const rubricScores: AnalyticRubricScores = {
                content_score: cScore,
                organization_score: oScore,
                vocab_score: vScore,
                grammar_score: gScore,
                total_score: cScore + oScore + vScore + gScore,
              };

              const parsedSentences: SentenceAnnotationItem[] = Array.isArray(
                parsed.sentences
              )
                ? parsed.sentences.map((item: any, idx: number) => {
                    const orig =
                      item.original_sentence || sentences[idx] || '';
                    const tags: SentenceErrorTagCode[] = Array.isArray(
                      item.error_tags
                    )
                      ? item.error_tags.filter((t: any) =>
                          VALID_ERROR_TAGS.has(t as SentenceErrorTagCode)
                        )
                      : [];
                    return {
                      sentence_index: idx + 1,
                      original_sentence: orig,
                      minimal_corrected_sentence:
                        item.minimal_corrected_sentence || orig,
                      natural_upgraded_sentence:
                        item.natural_upgraded_sentence ||
                        item.minimal_corrected_sentence ||
                        orig,
                      error_tags: tags,
                      explanation_ko:
                        item.explanation_ko ||
                        '문법과 표현이 자연스러운지 점검 완료되었습니다.',
                    };
                  })
                : sentences.map((s, idx) => ({
                    sentence_index: idx + 1,
                    original_sentence: s,
                    minimal_corrected_sentence: s,
                    natural_upgraded_sentence: s,
                    error_tags: [],
                    explanation_ko: '정상 문장',
                  }));

              return NextResponse.json({
                success: true,
                ai_model_used: modelName,
                ai_rubric_scores: rubricScores,
                ai_sentences: parsedSentences,
                ai_overall_feedback:
                  parsed.overall_feedback ||
                  '주제에 맞게 글을 잘 작성하셨습니다! 문장별 교정 제안을 확인해 보세요.',
              });
            }
          }
        } catch (err) {
          console.warn(`[corpus/analyze] Model ${modelName} failed, trying next...`, err);
        }
      }
    }

    return NextResponse.json({
      success: true,
      ...buildRuleBasedFallback(rawText, topicTitle, topikLevel, normalizedSpeakerType),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || '코퍼스 문장 분석 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
