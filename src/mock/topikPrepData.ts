import { AuthoringBlock } from '../types/hanup';

/**
 * 🥈 [2순위 완성] 한업 TOPIK 준비편 (TOPIK I · 1–2급)
 * - 제4회 ~ 제12회 출판급 상세 원고 9개 (1~3회는 mockData.ts 기존 유지, 총 12강 100% 완비)
 * - 제1회 ~ 제12회 전체 미니 문장 완성 과제 매핑
 */

export interface PrepMiniWritingTask {
  chapterId: string;
  badge: string;
  title: string;
  situation: string;
  sentenceBefore: string;
  sentenceAfter: string;
  placeholder: string;
  acceptedKeywords: string[];
  correctFeedback: string;
  hintFeedback: string;
}

export const TOPIK_PREP_MINI_WRITING_TASKS: Record<string, PrepMiniWritingTask> = {
  ch_prep_01: {
    chapterId: 'ch_prep_01',
    badge: '제1회 실전 문장 완성',
    title: '문장 완성하기: 제안/약속 표현 (-(으)ㄹ까요?)',
    situation: '상황: 비가 와서 만남이 취소된 후 다음 날 약속을 제안할 때',
    sentenceBefore: '수진: "오늘 비가 많이 와서 못 만났네요. 내일은 날씨가 맑다고 해요. 우리 내일 (',
    sentenceAfter: ')?"',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 만날까요)',
    acceptedKeywords: ['만날까요', '만나요', '만날래요'],
    correctFeedback:
      '정답입니다! 👏 상대방의 의견을 묻거나 정중하게 제안할 때는 동사 어간에 "-(으)ㄹ까요?"를 붙여 "만날까요?"라고 합니다.',
    hintFeedback:
      '다시 한번 생각해 보세요! 💡 힌트: "만나다" + 제안 어미 "-(으)ㄹ까요?" ➔ "만날까요"',
  },
  ch_prep_02: {
    chapterId: 'ch_prep_02',
    badge: '제2회 실전 문장 완성',
    title: '문장 완성하기: 이유 연결 (-아/어서 vs -(으)니까)',
    situation: '상황: 집들이 파티에 친구들을 초대하는 초대장을 보낼 때',
    sentenceBefore: '"이번 주말에 저희 집에서 파티를 해요. 맛있는 한국 음식을 많이 (',
    sentenceAfter: ') 꼭 놀러 오세요!"',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 준비했으니까)',
    acceptedKeywords: ['준비했으니까', '만들었으니까', '준비하니까', '있으니까'],
    correctFeedback:
      '정답입니다! 👏 뒤 문장에 명령·청유("-세요 / -ㅂ시다")가 올 때는 "-아/어서"가 아닌 "-(으)니까"를 결합해야 합니다.',
    hintFeedback:
      '틀렸습니다! 💡 힌트: 뒤 문장에 "오세요(명령/청유)"가 있으므로 "-(으)니까"를 사용해 "준비했으니까"로 써야 합니다.',
  },
  ch_prep_03: {
    chapterId: 'ch_prep_03',
    badge: '제3회 실전 문장 완성',
    title: '문장 완성하기: 방향·방법 (-(으)로 / -(으)면 되다)',
    situation: '상황: 지하철에서 길을 묻는 외국인에게 환승 방법을 안내할 때',
    sentenceBefore: '"명동역에 가시려면 다음 역에서 4호선으로 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 갈아타면 됩니다)',
    acceptedKeywords: ['갈아타면 됩니다', '갈아타면 돼요', '환승하면 됩니다', '환승하면 돼요'],
    correctFeedback:
      '정답입니다! 👏 방법이나 조건을 안내할 때는 동사 어간에 "-(으)면 되다"를 붙여 "갈아타면 됩니다/돼요"라고 표현합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "갈아타다(환승하다)" + 방법 표현 "-(으)면 됩니다" ➔ "갈아타면 됩니다"',
  },
  ch_prep_04: {
    chapterId: 'ch_prep_04',
    badge: '제4회 실전 문장 완성',
    title: '문장 완성하기: 희망·선택 (-(으)ㄹ래요) & 형용사 관형형',
    situation: '상황: 식당에서 친구에게 덜 매운 음식을 고르겠다고 말할 때',
    sentenceBefore: '"저는 매운 음식을 잘 못 먹어요. 그래서 오늘은 덜 (',
    sentenceAfter: ') 불고기를 먹을래요."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 매운)',
    acceptedKeywords: ['매운', '맵지 않은'],
    correctFeedback:
      '정답입니다! 👏 ㅂ 불규칙 형용사 "맵다"가 명사를 꾸밀 때는 ㅂ이 ㅜ로 바뀌어 "매운 음식 / 매운 불고기"가 됩니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: 형용사 "맵다"의 ㅂ 불규칙 관형형 ➔ "매운"',
  },
  ch_prep_05: {
    chapterId: 'ch_prep_05',
    badge: '제5회 실전 문장 완성',
    title: '문장 완성하기: 경험 (-(으)ㄴ 적이 있다) & 동시 동작 (-(으)면서)',
    situation: '상황: 주말 여가 활동으로 음악 감상과 산책을 함께 한다고 말할 때',
    sentenceBefore: '"저는 주말에 공원에서 신나는 음악을 (',
    sentenceAfter: ') 산책하는 것을 좋아해요."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 들으면서)',
    acceptedKeywords: ['들으면서', '듣고'],
    correctFeedback:
      '정답입니다! 👏 두 가지 행동을 동시에 할 때는 "-(으)면서"를 쓰며, ㄷ 불규칙 동사 "듣다"는 "들으면서"로 활용합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "듣다"(ㄷ 불규칙) + 동시 동작 "-(으)면서" ➔ "들으면서"',
  },
  ch_prep_06: {
    chapterId: 'ch_prep_06',
    badge: '제6회 실전 문장 완성',
    title: '문장 완성하기: 추측 (-(으)ㄹ 것 같다) & 상태 변화 (-아/어지다)',
    situation: '상황: 일기예보를 보고 내일 날씨가 추워질 것이라고 예상할 때',
    sentenceBefore: '"하늘에 구름이 많고 바람이 불어요. 내일은 오늘보다 기온이 많이 내려가서 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 추워질 것 같아요)',
    acceptedKeywords: ['추워질 것 같아요', '추워질 것 같습니다', '추울 것 같아요', '추울 것 같습니다'],
    correctFeedback:
      '정답입니다! 👏 상태의 변화("-아/어지다")와 추측("-(으)ㄹ 것 같다")을 결합해 "추워질 것 같아요"라고 자연스럽게 표현했습니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "춥다" ➔ 상태 변화 "추워지다" + 추측 "-(으)ㄹ 것 같아요" ➔ "추워질 것 같아요"',
  },
  ch_prep_07: {
    chapterId: 'ch_prep_07',
    badge: '제7회 실전 문장 완성',
    title: '문장 완성하기: 주체 높임 (-(으)시-) & 수혜 (-아/어 드리다)',
    situation: '상황: 할머니 생신에 직접 만든 카드를 드릴 계획이라고 말할 때',
    sentenceBefore: '"이번 일요일은 할머니 생신이에요. 할머니께 예쁜 생신 카드를 써서 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 드릴 거예요)',
    acceptedKeywords: ['드릴 거예요', '드리려고 해요', '드릴게요', '드렸어요', '드리고 싶어요'],
    correctFeedback:
      '정답입니다! 👏 웃어른(할머니)께 무언가를 줄 때는 "주다"의 높임 표현인 "드리다"를 사용합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "주다"의 객체 높임 동사 "드리다" 활용 ➔ "드릴 거예요 / 드리려고 해요"',
  },
  ch_prep_08: {
    chapterId: 'ch_prep_08',
    badge: '제8회 실전 문장 완성',
    title: '문장 완성하기: 의무 (-아/어야 하다) & 금지 (-지 마세요)',
    situation: '상황: 약사가 환자에게 식후 30분에 약을 먹으라고 안내할 때',
    sentenceBefore: '"이 감기약은 빈속에 드시지 말고, 꼭 식사 후 30분에 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 드셔야 합니다)',
    acceptedKeywords: ['드셔야 합니다', '드셔야 해요', '복용해야 합니다', '먹어야 해요', '먹어야 합니다'],
    correctFeedback:
      '정답입니다! 👏 꼭 지켜야 하는 의무나 복약 지침은 "-아/어야 하다"를 써서 "드셔야 합니다/해요"라고 안내합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "드시다(먹다)" + 의무 표현 "-아/어야 합니다" ➔ "드셔야 합니다"',
  },
  ch_prep_09: {
    chapterId: 'ch_prep_09',
    badge: '제9회 실전 문장 완성',
    title: '문장 완성하기: 전제 (-는데) & 평서형 -다고 하다 (기본 형태 인지)',
    situation: '상황: 친구가 오늘 회의가 있어서 조금 늦는다는 소식을 전달할 때',
    sentenceBefore: '"방금 민수 씨한테 문자가 왔는데, 회사 회의가 길어져서 10분쯤 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 늦는다고 해요)',
    acceptedKeywords: ['늦는다고 해요', '늦는다고 했어요', '늦는다고 합니다', '늦을 거라고 해요'],
    correctFeedback:
      '정답입니다! 👏 다른 사람의 평서문 말을 전달할 때는 동사 어간에 "-ㄴ/는다고 하다"를 붙여 "늦는다고 해요"로 표현합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: 동사 "늦다" + 평서형 간접화법 "-는다고 해요" ➔ "늦는다고 해요"',
  },
  ch_prep_10: {
    chapterId: 'ch_prep_10',
    badge: '제10회 실전 문장 완성',
    title: '문장 완성하기: 허락 (-아/어도 되다) & 금지 (-(으)면 안 되다)',
    situation: '상황: 대학교 도서관 열람실 이용 규칙을 안내할 때',
    sentenceBefore: '"열람실 안에서는 물을 마셔도 되지만, 큰 소리로 전화 통화를 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 하면 안 됩니다)',
    acceptedKeywords: ['하면 안 됩니다', '하면 안 돼요', '하지 마세요'],
    correctFeedback:
      '정답입니다! 👏 공공장소에서 금지된 규칙을 안내할 때는 "-(으)면 안 됩니다/돼요"를 정확히 결합합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "하다" + 금지 표현 "-(으)면 안 됩니다" ➔ "하면 안 됩니다"',
  },
  ch_prep_11: {
    chapterId: 'ch_prep_11',
    badge: '제11회 실전 문장 완성',
    title: '문장 완성하기: 계획 (-기로 하다) & 순서 (-기 전에)',
    situation: '상황: 방학에 친구와 경주 여행을 가기로 약속했다고 말할 때',
    sentenceBefore: '"이번 방학에 고향 친구가 한국에 놀러 와요. 그래서 같이 기차를 타고 경주에 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 가기로 했어요)',
    acceptedKeywords: ['가기로 했어요', '가기로 했습니다', '갈 예정이에요', '갈 계획이에요'],
    correctFeedback:
      '정답입니다! 👏 누군가와 약속하거나 스스로 결심한 계획은 "-기로 했어요"로 자연스럽게 표현합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "가다" + 결심·약속 "-기로 했어요" ➔ "가기로 했어요"',
  },
  ch_prep_12: {
    chapterId: 'ch_prep_12',
    badge: '제12회 파이널 문장 완성',
    title: '파이널 문장 완성: TOPIK I 핵심 연결어미·의무 총정리',
    situation: '상황: TOPIK I 시험 당일 준비물 유의사항을 정리할 때',
    sentenceBefore: '"TOPIK 시험장에 갈 때는 잊어버리지 말고 반드시 신분증과 수험표를 (',
    sentenceAfter: ')."',
    placeholder: '괄호 안에 들어갈 표현을 입력하세요 (예: 가지고 가야 합니다)',
    acceptedKeywords: ['가지고 가야 합니다', '가지고 가야 해요', '지참해야 합니다', '챙겨야 합니다', '챙겨야 해요'],
    correctFeedback:
      '축하합니다! 🎉 TOPIK I (1–2급) 준비편 12강 전체 핵심 문형을 완벽하게 마스터하셨습니다!',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "지참하다 / 가지고 가다 / 챙기다" + 의무 "-아/어야 합니다" ➔ "가지고 가야 합니다"',
  },
};

export const TOPIK_PREP_BLOCKS_4_TO_12: AuthoringBlock[] = [
  // =========================================================================
  // 제4회: 식당 주문과 한국 음식 문화
  // =========================================================================
  {
    blockId: 'blk_topik_prep_04',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_04',
    chapterTitle: '제4회: 식당 주문과 한국 음식 문화',
    orderIndex: 4,
    blockType: 'reading_passage',
    title: '제4회: 식당 주문과 한국 음식 문화 (듣기 15–16 · 읽기 34–39)',
    koContent: `[실전 대화문: 한국 식당에서 주문하기]
직원: 어서 오세요! 몇 분이세요?
유진: 두 명이에요. 창가 자리에 앉아도 될까요?
직원: 네, 이쪽으로 안내해 드리겠습니다. 주문하시겠어요?
민수: 저는 얼큰한 김치찌개를 먹을래요. 유진 씨는 뭐 먹을래요?
유진: 저는 매운 음식을 잘 못 먹어서 덜 매운 불고기 정식을 먹을래요. 혹시 반찬 좀 더 주실 수 있어요?
직원: 네, 반찬은 무료로 추가해 드립니다. 남은 음식은 포장도 가능하니까 말씀해 주세요.

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 희망·선택 '-(으)ㄹ래요'
   • 화자의 가벼운 의지나 친한 사이에서의 선택을 물어볼 때 사용합니다.
   • 예문: "저는 시원한 냉면을 먹을래요. 민수 씨는 뭐 마실래요?"
   • ⚠️ 주의: 교수님이나 낯선 어른에게는 '-(으)ㄹ래요' 대신 '-(으)려고 합니다 / -(으)시겠어요?'를 씁니다!

2. 형용사 관형사형 '-(으)ㄴ' + ㅂ 불규칙
   • 형용사가 뒤의 명사를 꾸밀 때: 받침 O ➔ '-은' (작은 방), 받침 X ➔ '-ㄴ' (비싼 옷)
   • ㅂ 불규칙 필수 암기: 맵다 ➔ 매운 음식 / 덥다 ➔ 더운 날씨 / 춥다 ➔ 추운 겨울`,
    zhExplanation: '【TOPIK I 第4课：餐厅点餐与饮食文化】\n1. “-(으)ㄹ래요”用于亲近关系中表达意愿或询问选择（不可对长辈使用）。\n2. 形容词定语“-(으)ㄴ”中，“맵다/덥다/춥다”发生ㅂ不规则变化，变为“매운/더운/추운”。',
    multilingualExplanations: {
      ko: '【제4회 핵심 정리】 식당 주문 핵심 표현(반찬 추가, 포장, 덜 맵게)과 친근한 선택 어미 "-(으)ㄹ래요", ㅂ 불규칙 형용사 관형형("매운 음식")을 집중 훈련합니다. TOPIK I 듣기 15–16번 및 읽기 34–39번 빈칸 유형에 직결됩니다.',
      zh: '【第4回重点】掌握餐厅点餐词汇、意愿表达“-(으)ㄹ래요”及ㅂ不规则形容词定语“매운 음식”。对应TOPIK I听力15–16题与阅读34–39题。',
      en: '【Unit 4 Guide】 Master restaurant ordering expressions, "-(으)ㄹ래요" (casual intention/choice), and ㅂ-irregular adjective modifiers like "매운 음식". Maps to Listening #15–16 and Reading #34–39.',
      ja: '【第4回ポイント】食堂での注文表現、「-(으)ㄹ래요」、ㅂ不規則形容詞の連体形（매운 음식）を整理します。聞き取り15–16番・読解34–39番に対応。',
      vi: '【Bài 4】 Học cách gọi món ăn, đuôi câu "-(으)ㄹ래요" và định ngữ tính từ bất quy tắc ㅂ (매운 음식).',
      my: '【သင်ခန်းစာ ၄】 စားသောက်ဆိုင် မှာယူပုံ၊ "-(으)ㄹ래요" နှင့် ㅂ မမှန်နာမဝိသေသန (매운 음식) ကို လေ့ကျင့်ပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '반찬을 추가하다',
        zhMeaning: '加小菜',
        enMeaning: 'to ask for extra side dishes',
        topikLevel: 1,
        commonChineseErrorNote: '한국 식당에서는 기본 반찬을 대부분 무료로 추가(리필)할 수 있습니다.',
      },
      {
        word: '포장하다',
        zhMeaning: '打包、外带',
        enMeaning: 'to pack to go / takeout',
        topikLevel: 1,
        commonChineseErrorNote: "'포장해 주세요'(싸 주세요)는 듣기 15–16번 그림 고르기 단골 표현입니다.",
      },
      {
        word: '덜 맵다',
        zhMeaning: '微辣、不那么辣',
        enMeaning: 'less spicy',
        topikLevel: 2,
        commonChineseErrorNote: "'더(more)'와 '덜(less)'의 차이를 정확히 구별해야 합니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['덜 매운', '먹을래요', '포장도'],
      durationSec: 36,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['매운'],
      rhetoricStructureGuide: '형용사 관형형(매운)과 -(으)ㄹ래요를 결합하여 주문 문장을 완성합니다.',
      modelAnswer: '저는 매운 음식을 잘 못 먹어서 덜 매운 불고기를 먹을래요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_04',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제5회: 취미 생활과 주말 여가 활동
  // =========================================================================
  {
    blockId: 'blk_topik_prep_05',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_05',
    chapterTitle: '제5회: 취미 생활과 주말 여가 활동',
    orderIndex: 5,
    blockType: 'reading_passage',
    title: '제5회: 취미 생활과 주말 여가 활동 (듣기 17–21 · 읽기 43–45)',
    koContent: `[실전 읽기 지문: 나의 주말 취미 동호회]
저는 평일에 회사 일이 많아서 스트레스를 자주 받습니다. 그래서 작년부터 주말마다 사진 동호회에 가입해서 활동하고 있습니다. 동호회 사람들과 함께 공원이나 산에 가서 예쁜 풍경 사진을 찍습니다. 
저는 예전에 사진 전시회에 가 본 적은 있지만, 직접 사진을 찍어 본 적은 없었습니다. 처음에는 카메라 사용법이 어려웠지만, 요즘은 신나는 음악을 들으면서 공원을 산책하고 사진을 찍으면 스트레스가 싹 풀립니다.

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 경험 표현 '-(으)ㄴ 적이 있다 / 없다'
   • 과거에 어떤 일을 해 본 경험 유무를 말합니다.
   • 동사 받침 O ➔ '-은 적이 있다' (먹은 적이 있다), 받침 X ➔ '-ㄴ 적이 있다' (가 본 적이 있다)
   • ⚠️ 팁: 보통 '-아/어 본 적이 있다' 형태로 결합해 '시도해 본 경험'을 나타냅니다.

2. 동시 동작 '-(으)면서'
   • 한 주어가 두 가지 행동을 동시에 할 때 사용합니다.
   • 예문: "음악을 들으면서 산책해요." / "커피를 마시면서 책을 읽어요."
   • ⚠️ 주의: 앞 문장과 뒤 문장의 주어가 반드시 같아야 합니다!`,
    zhExplanation: '【TOPIK I 第5课：兴趣爱好与周末休闲】\n1. “-(으)ㄴ 적이 있다/없다”表示曾经有过/没有过某种经历。\n2. “-(으)면서”表示同一主语同时进行两个动作（如음악을 들으면서 산책하다）。',
    multilingualExplanations: {
      ko: '【제5회 핵심 정리】 취미·동호회 어휘와 경험("-(으)ㄴ 적이 있다"), 동시 동작("-(으)면서")을 익히며 TOPIK I 듣기 17–21번 및 읽기 43–45번 세부 내용 일치 유형을 공략합니다.',
      zh: '【第5回重点】掌握爱好社团词汇、经历表达“-(으)ㄴ 적이 있다”与同时动作“-(으)면서”，攻克听力17–21与阅读43–45细节一致题。',
      en: '【Unit 5 Guide】 Learn hobby/club vocabulary, experience "-(으)ㄴ 적이 있다", and simultaneous action "-(으)면서" for Listening #17–21 & Reading #43–45 detail-matching questions.',
      ja: '【第5回ポイント】経験表現「-(으)ㄴ 적이 있다」と同時動作「-(으)면서」を学び、聞き取り17–21番・読解43–45番の内容一致問題を攻略します。',
      vi: '【Bài 5】 Học biểu hiện kinh nghiệm "-(으)ㄴ 적이 있다" và hành động đồng thời "-(으)면서" cho dạng bài đọc/nghe chi tiết.',
      my: '【သင်ခန်းစာ ၅】 အတွေ့အကြုံ "-(으)ㄴ 적이 있다" နှင့် တစ်ပြိုင်နက်လုပ်ဆောင်မှု "-(으)면서" ကို လေ့လာပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '동호회에 가입하다',
        zhMeaning: '加入兴趣社团',
        enMeaning: 'to join a hobby club',
        topikLevel: 2,
        commonChineseErrorNote: "'동호회'는 취미가 같은 사람들의 모임이며 반드시 '가입하다'와 결합합니다.",
      },
      {
        word: '스트레스를 풀다',
        zhMeaning: '缓解压力',
        enMeaning: 'to relieve stress',
        topikLevel: 2,
        commonChineseErrorNote: "'스트레스를 받다(받음)' ↔ '스트레스를 풀다(해소함)' 짝으로 암기하세요.",
      },
      {
        word: '여가를 즐기다',
        zhMeaning: '享受闲暇时光',
        enMeaning: 'to enjoy leisure time',
        topikLevel: 2,
        commonChineseErrorNote: 'TOPIK I 읽기 43–45번 취미·주말 지문에서 매우 자주 등장하는 핵심 연어입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['가입해서', '찍어 본 적은', '들으면서'],
      durationSec: 38,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['들으면서'],
      rhetoricStructureGuide: 'ㄷ 불규칙(듣다 ➔ 들으면서)을 적용하여 동시 동작 문장을 완성합니다.',
      modelAnswer: '저는 주말에 공원에서 신나는 음악을 들으면서 산책하는 것을 좋아해요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_05',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제6회: 계절 변화와 날씨 예보
  // =========================================================================
  {
    blockId: 'blk_topik_prep_06',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_06',
    chapterTitle: '제6회: 계절 변화와 날씨 예보',
    orderIndex: 6,
    blockType: 'reading_passage',
    title: '제6회: 계절 변화와 날씨 예보 (듣기 22–24 · 읽기 46–48)',
    koContent: `[실전 담화: 가을철 일기예보 안내]
시청자 여러분, 안녕하십니까? 내일 날씨를 알려 드리겠습니다.
내일 오전에는 전국이 대체로 맑겠지만, 오후부터는 하늘이 흐려져서 저녁에 비가 올 것 같습니다. 외출하실 때 작은 우산을 꼭 챙기시기 바랍니다.
또한 비가 그친 뒤에는 찬 바람이 불면서 기온이 오늘보다 5도 이상 크게 내려가겠습니다. 아침과 낮의 일교차가 커져서 감기에 걸리기 쉬우므로 따뜻한 겉옷을 준비하는 것이 좋습니다.

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 추측 표현 '-(으)ㄹ 것 같다'
   • 어떤 상황이나 근거를 보고 미래의 일을 추측할 때 사용합니다.
   • 예문: "구름이 많은 것을 보니 비가 올 것 같아요." / "내일은 더 추워질 것 같아요."

2. 상태 변화 '-아/어지다'
   • 형용사 어간에 붙어 점차 어떤 상태로 변해 감을 나타냅니다.
   • 예문: "날씨가 따뜻해지다 / 하늘이 흐려지다 / 일교차가 커지다 / 기온이 낮아지다"`,
    zhExplanation: '【TOPIK I 第6课：季节变化与天气预报】\n1. “-(으)ㄹ 것 같다”表示根据情况推测将要发生的事（如비가 올 것 같다）。\n2. 形容词+“-아/어지다”表示状态逐渐变化（如흐려지다, 커지다, 추워지다）。',
    multilingualExplanations: {
      ko: '【제6회 핵심 정리】 일기예보 필수 어휘(일교차, 기온, 우산을 챙기다)와 추측("-(으)ㄹ 것 같다"), 상태 변화("-아/어지다")를 통해 듣기 22–24번 및 읽기 46–48번 중심 생각 파악 유형을 훈련합니다.',
      zh: '【第6回重点】掌握天气预报核心词汇（일교차, 기온）及推测“-(으)ㄹ 것 같다”、状态变化“-아/어지다”，对应听力22–24与阅读46–48中心思想题。',
      en: '【Unit 6 Guide】 Learn weather forecast terms, conjecture "-(으)ㄹ 것 같다", and state change "-아/어지다" for Listening #22–24 & Reading #46–48 main idea questions.',
      ja: '【第6回ポイント】天気予報の重要語彙と推測「-(으)ㄹ 것 같다」、状態変化「-아/어지다」を学び、中心思考問題を攻略します。',
      vi: '【Bài 6】 Học từ vựng dự báo thời tiết, phỏng đoán "-(으)ㄹ 것 같다" và biến đổi trạng thái "-아/어지다".',
      my: '【သင်ခန်းစာ ၆】 မိုးလေဝသ ဝေါဟာရများ၊ ခန့်မှန်းချက် "-(으)ㄹ 것 같다" နှင့် "-아/어지다" ကို လေ့ကျင့်ပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '일교차가 크다',
        zhMeaning: '昼夜温差大',
        enMeaning: 'large daily temperature range',
        topikLevel: 2,
        commonChineseErrorNote: '아침·저녁과 낮의 기온 차이를 뜻하며 항상 형용사 "크다/작다"와 결합합니다.',
      },
      {
        word: '우산을 챙기다',
        zhMeaning: '带好雨伞',
        enMeaning: 'to pack/bring an umbrella',
        topikLevel: 2,
        commonChineseErrorNote: "'챙기다'는 잊지 않고 준비해 가지고 간다는 뜻으로 시험 빈출 동사입니다.",
      },
      {
        word: '기온이 내려가다',
        zhMeaning: '气温下降',
        enMeaning: 'temperature drops',
        topikLevel: 2,
        commonChineseErrorNote: "'기온이 올라가다(상승)' ↔ '기온이 내려가다(하락)' 대조 표현을 함께 익히세요.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['흐려져서', '올 것 같습니다', '일교차가'],
      durationSec: 38,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['추워질 것 같아요'],
      rhetoricStructureGuide: '상태 변화(-아/어지다)와 추측(-(으)ㄹ 것 같다)을 결합해 날씨 예상을 씁니다.',
      modelAnswer: '내일은 오늘보다 기온이 많이 내려가서 추워질 것 같아요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_06',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제7회: 가족 소개와 특별한 날 선물
  // =========================================================================
  {
    blockId: 'blk_topik_prep_07',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_07',
    chapterTitle: '제7회: 가족 소개와 특별한 날 선물',
    orderIndex: 7,
    blockType: 'reading_passage',
    title: '제7회: 가족 소개와 특별한 날 선물 (듣기 11–14 · 읽기 40–42)',
    koContent: `[실전 읽기 지문: 할머니 생신 초대 메시지]
친척 여러분, 안녕하세요?
다가오는 10월 25일 일요일은 우리 할머니의 일흔 번째 생신입니다.
할머니께서는 요즘 건강이 많이 좋아지셔서 매일 아침 공원에서 산책을 하십니다. 가족들이 모두 모여 함께 식사를 하면 할머니께서 정말 기뻐하실 것입니다.
선물은 따로 준비하지 않으셔도 되고, 오셔서 할머니께 따뜻한 안부 인사만 전해 드리시면 됩니다. 일요일 오후 1시에 한강 식당에서 뵙겠습니다!

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 주체 높임 '-(으)시-' & 높임 어휘
   • 문장의 주어(할머니, 부모님, 교수님)를 높일 때: 께서 + -(으)시-
   • 특수 높임 어휘 필수 암기: 생일 ➔ 생신 / 먹다 ➔ 드시다·잡수시다 / 자다 ➔ 주무시다 / 있다 ➔ 계시다

2. 객체 높임 수혜 표현 '-아/어 드리다'
   • 웃어른께 어떤 행동을 해 줄 때는 '-아/어 주다' 대신 반드시 '-아/어 드리다'를 씁니다.
   • 예문: "할머니께 생신 선물을 사 드렸어요." / "부모님께 전화를 걸어 드렸어요."`,
    zhExplanation: '【TOPIK I 第7课：家庭介绍与节日礼物】\n1. 主体敬语“께서 + -(으)시-”及特殊敬语词（생신, 드시다, 주무시다, 계시다）。\n2. 对长辈做某事时必须用“-아/어 드리다”代替“-아/어 주다”。',
    multilingualExplanations: {
      ko: '【제7회 핵심 정리】 가족·어른 높임 표현("께서", "-(으)시-", "-아/어 드리다")과 초대장·감사 카드 어휘를 집중 학습하여 듣기 11–14번(인물·화제)과 읽기 40–42번(안내·초대장)을 마스터합니다.',
      zh: '【第7回重点】掌握主体敬语“-(으)시-”与客体敬语“-아/어 드리다”，攻克听力11–14人物关系题与阅读40–42邀请函题。',
      en: '【Unit 7 Guide】 Master subject honorifics "-(으)시-", special honorific nouns (생신), and humble "-아/어 드리다" for Listening #11–14 and Reading #40–42 invitations.',
      ja: '【第7回ポイント】主体敬語「-(으)시-」と謙譲表現「-아/어 드리다」を整理し、招待状・感謝カードの読解に対応します。',
      vi: '【Bài 7】 Học kính ngữ chủ thể "-(으)시-" và "-아/어 드리다" khi nói về gia đình và người lớn tuổi.',
      my: '【သင်ခန်းစာ ၇】 ယဉ်ကျေးသော အသုံးအနှုန်း "-(으)시-" နှင့် "-아/어 드리다" ကို လေ့ကျင့်ပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '생신을 축하하다',
        zhMeaning: '祝贺（长辈）寿辰',
        enMeaning: 'to celebrate an elder’s birthday',
        topikLevel: 2,
        commonChineseErrorNote: "어른의 생일은 '생일' 대신 반드시 '생신'을 써야 합니다.",
      },
      {
        word: '안부를 묻다',
        zhMeaning: '问候近况',
        enMeaning: 'to ask after someone’s well-being',
        topikLevel: 2,
        commonChineseErrorNote: "'전화로 안부를 묻다 / 안부 인사를 드리다' 형태로 자주 출제됩니다.",
      },
      {
        word: '기뻐하시다',
        zhMeaning: '（长辈）感到高兴',
        enMeaning: 'to be delighted (honorific)',
        topikLevel: 2,
        commonChineseErrorNote: "감정 형용사 '기쁘다'는 3인칭(할머니)이 주어일 때 '기뻐하다 ➔ 기뻐하시다'로 바뀝니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['생신입니다', '기뻐하실', '전해 드리시면'],
      durationSec: 36,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['드릴'],
      rhetoricStructureGuide: '웃어른께 행동을 베풀 때는 "주다" 대신 "드리다"를 활용합니다.',
      modelAnswer: '이번 일요일 할머니 생신에 예쁜 카드를 써서 드릴 거예요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_07',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제8회: 병원 진료와 약국 복약 안내
  // =========================================================================
  {
    blockId: 'blk_topik_prep_08',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_08',
    chapterTitle: '제8회: 병원 진료와 약국 복약 안내',
    orderIndex: 8,
    blockType: 'reading_passage',
    title: '제8회: 병원 진료와 약국 복약 안내 (듣기 5–6 · 읽기 43–45)',
    koContent: `[실전 안내문: 약국 처방약 복약 안내]
약사: 안녕하세요, 처방전 주시겠어요? 목감기 약이 3일 치 처방되었네요.
환자: 네, 어제부터 목이 많이 붓고 기침이 계속 나요. 약은 언제 먹으면 되나요?
약사: 하루에 세 번, 아침·점심·저녁 식사 후 30분에 따뜻한 물과 함께 드셔야 합니다.
환자: 알겠습니다. 혹시 주의할 점이 있나요?
약사: 약을 드신 후에 졸릴 수 있으니까 운전은 하지 마세요. 그리고 찬 음료도 마시지 마시고 집에서 충분히 쉬셔야 빨리 낫습니다.

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 금지 표현 '-지 마세요 / -지 마십시오'
   • 동사 어간에 붙어 상대방에게 어떤 행동을 하지 말라고 권유·금지합니다.
   • 예문: "운전하지 마세요." / "찬 음료를 마시지 마세요."

2. 의무·필수 표현 '-아/어야 하다'
   • 반드시 해야 하는 행동이나 조건을 나타냅니다.
   • 예문: "식사 후 30분에 약을 드셔야 합니다." / "충분히 쉬어야 빨리 낫습니다."`,
    zhExplanation: '【TOPIK I 第8课：医院就诊与药店服药说明】\n1. “-지 마세요”表示禁止或劝阻（如운전하지 마세요）。\n2. “-아/어야 하다”表示必须履行的义务或服药要求（如식사 후 30분에 드셔야 합니다）。',
    multilingualExplanations: {
      ko: '【제8회 핵심 정리】 병원 증상·약국 복약 어휘(처방전, 식후 복용, 증상)와 금지("-지 마세요"), 의무("-아/어야 하다")를 통해 듣기 5–6번(이어질 말) 및 읽기 43–45번(안내문 일치)을 집중 공략합니다.',
      zh: '【第8回重点】掌握医院与药店核心词汇、禁止“-지 마세요”和义务“-아/어야 하다”，对应听力5–6与阅读43–45题。',
      en: '【Unit 8 Guide】 Master clinic/pharmacy vocabulary, prohibition "-지 마세요", and obligation "-아/어야 하다" for Listening #5–6 and Reading #43–45.',
      ja: '【第8回ポイント】病院・薬局の語彙と禁止「-지 마세요」、義務「-아/어야 하다」を学び、服薬案内文の読解に対応します。',
      vi: '【Bài 8】 Học từ vựng bệnh viện/nhà thuốc, cấu trúc cấm "-지 마세요" và bắt buộc "-아/어야 하다".',
      my: '【သင်ခန်းစာ ၈】 ဆေးရုံ/ဆေးဆိုင် ဝေါဟာရများ၊ တားမြစ်ချက် "-지 마세요" နှင့် "-아/어야 하다" ကို လေ့လာပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '처방전을 받다',
        zhMeaning: '开处方单',
        enMeaning: 'to receive a prescription',
        topikLevel: 2,
        commonChineseErrorNote: '병원에서 의사가 써 주는 종이가 "처방전"이며, 이것을 약국에 내고 약을 받습니다.',
      },
      {
        word: '식후 30분에 복용하다',
        zhMeaning: '饭后30分钟服用',
        enMeaning: 'to take medicine 30 minutes after a meal',
        topikLevel: 2,
        commonChineseErrorNote: "'복용하다'는 '약을 먹다'의 격식체 표현으로 약 봉투 안내문에 항상 나옵니다.",
      },
      {
        word: '충분히 쉬다',
        zhMeaning: '充分休息',
        enMeaning: 'to get enough rest',
        topikLevel: 1,
        commonChineseErrorNote: "'푹 쉬다 / 충분히 쉬다'는 병원·건강 주제 듣기 정답에 자주 등장합니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['처방전', '드셔야 합니다', '운전은 하지 마세요'],
      durationSec: 36,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['드셔야'],
      rhetoricStructureGuide: '복약 의무 표현 "-아/어야 합니다"를 정확히 결합해 완성합니다.',
      modelAnswer: '이 감기약은 꼭 식사 후 30분에 따뜻한 물과 함께 드셔야 합니다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_08',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제9회: 전화 통화와 문자 메시지 예절 (평서형 -다고 하다 기본 형태 인지)
  // =========================================================================
  {
    blockId: 'blk_topik_prep_09',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_09',
    chapterTitle: '제9회: 전화 통화와 문자 메시지 예절',
    orderIndex: 9,
    blockType: 'reading_passage',
    title: '제9회: 전화 통화와 문자 메시지 예절 (듣기 25–26 · 읽기 49–50)',
    koContent: `[실전 대화문: 부재중 전화와 문자 전달]
지영: 여보세요? 민수 씨, 조금 전에 전화하셨어요?
민수: 네, 방금 전화를 걸었는데 계속 통화 중이어서 문자를 남겼어요.
지영: 아, 죄송해요. 동아리 선배와 통화하고 있었어요. 그런데 무슨 일이에요?
민수: 내일 오후 3시에 스터디 모임이 있는데, 수진 씨가 갑자기 감기에 걸려서 못 온다고 해요. 그래서 모임 시간을 토요일로 바꾸면 어떨까 해서 연락했어요.
지영: 그렇군요! 저는 토요일 오후가 괜찮은데, 다른 친구들에게도 바로 물어볼게요.

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 배경·전제 설명 '-는데 / -(으)ㄴ데'
   • 뒤 문장을 말하기 전에 먼저 상황이나 배경을 부드럽게 설명할 때 씁니다.
   • 동사 ➔ '-는데' (걸었는데, 있는데) / 형용사 ➔ '-(으)ㄴ데' (괜찮은데, 바쁜데)

2. 평서형 간접화법 '-다고 하다' (TOPIK I 기본 형태 인지 중심)
   • 다른 사람이 한 말(사실·평서문)을 전달할 때 씁니다. (초급에서는 평서형 기본 형태 인지!)
   • 동사 현재: '-ㄴ/는다고 하다' (못 온다고 해요 / 늦는다고 해요)
   • 형용사 현재: '-다고 하다' (바쁘다고 해요 / 날씨가 춥다고 해요)`,
    zhExplanation: '【TOPIK I 第9课：电话通话与短信礼仪】\n1. “-는데/-(으)ㄴ데”用于引出背景或前提条件。\n2. 陈述句间接引语“-다고 하다”（初级重点识别基本陈述形式：动词用-ㄴ/는다고 해요，形容词用-다고 해요）。',
    multilingualExplanations: {
      ko: '【제9회 핵심 정리】 전화·문자 어휘와 배경 설명("-는데/-(으)ㄴ데"), 그리고 TOPIK I 출제 범위에 맞춘 평서형 간접화법("-다고 하다" 기본 형태 인지)을 익혀 듣기 25–26번 및 읽기 49–50번 괄호 추론을 공략합니다.',
      zh: '【第9回重点】掌握电话短信表达、“-는데/-(으)ㄴ데”及陈述句间接引语“-다고 하다”基本形态识别，对应听力25–26与阅读49–50题。',
      en: '【Unit 9 Guide】 Learn phone/text etiquette, background "-는데/-(으)ㄴ데", and declarative indirect quotation "-다고 하다" (basic form recognition for TOPIK I) for Listening #25–26 & Reading #49–50.',
      ja: '【第9回ポイント】電話・メッセージ表現、前提の「-는데/-(으)ㄴ데」、平叙形間接話法「-다고 하다」の基本形を整理します。',
      vi: '【Bài 9】 Học cách gọi điện/nhắn tin, ngữ pháp bối cảnh "-는데/-(으)ㄴ데" và nhận diện câu trần thuật gián tiếp "-다고 하다".',
      my: '【သင်ခန်းစာ ၉】 ဖုန်းဆက်ခြင်းဆိုင်ရာ အသုံးအနှုန်းများ၊ "-는데" နှင့် "-다고 하다" အခြေခံပုံစံကို လေ့လာပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '통화 중이다',
        zhMeaning: '正在通话中',
        enMeaning: 'the line is busy / on another call',
        topikLevel: 2,
        commonChineseErrorNote: '전화가 연결되지 않고 다른 사람과 말하고 있는 상태를 뜻합니다.',
      },
      {
        word: '메시지를 남기다',
        zhMeaning: '留言、发信息',
        enMeaning: 'to leave a message',
        topikLevel: 2,
        commonChineseErrorNote: "'메시지/문자를 남기다'는 전화 부재중 상황의 필수 연어입니다.",
      },
      {
        word: '다시 연락하다',
        zhMeaning: '稍后再联系',
        enMeaning: 'to contact again later',
        topikLevel: 1,
        commonChineseErrorNote: "'이따가 다시 연락드릴게요' 형태로 정중하게 통화를 마무리할 때 씁니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['통화 중이어서', '못 온다고 해요', '괜찮은데'],
      durationSec: 38,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['늦는다고'],
      rhetoricStructureGuide: '평서형 간접화법 "-는다고 해요"를 이용해 친구의 말을 전달합니다.',
      modelAnswer: '방금 민수 씨한테 문자가 왔는데, 회의가 길어져서 10분쯤 늦는다고 해요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_09',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제10회: 도서관·기숙사 공공장소 규칙
  // =========================================================================
  {
    blockId: 'blk_topik_prep_10',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_10',
    chapterTitle: '제10회: 도서관·기숙사 공공장소 규칙',
    orderIndex: 10,
    blockType: 'reading_passage',
    title: '제10회: 도서관·기숙사 공공장소 규칙 (듣기 27–28 · 읽기 51–54)',
    koContent: `[실전 게시문: 대학교 중앙도서관 이용 안내]
학생 여러분, 쾌적한 도서관 이용을 위해 다음 규칙을 꼭 지켜 주십시오.
1. 도서 대출은 학생증을 지참하면 1인당 최대 5권까지 14일 동안 가능합니다. 반납 기한을 넘기면 연체 기간만큼 책을 빌릴 수 없습니다.
2. 열람실 안에서는 뚜껑이 있는 생수를 마셔도 되지만, 냄새가 나는 음식물이나 커피를 가지고 들어가면 안 됩니다.
3. 다른 사람의 공부를 방해하지 않도록 휴대전화는 진동으로 바꾸고, 통화는 반드시 복도에서 해 주시기 바랍니다. 분실물에 주의하시고 귀중품은 직접 보관하십시오.

──────────────────────────────────
[TOPIK I 핵심 문법 대조]
1. 허락 표현 '-아/어도 되다'
   • 어떤 행동을 하는 것이 허용됨을 나타냅니다.
   • 예문: "열람실에서 물을 마셔도 됩니다." / "사진을 찍어도 돼요?"

2. 금지·규칙 표현 '-(으)면 안 되다'
   • 규칙상 절대 해서는 안 되는 행동을 나타냅니다.
   • 예문: "음식물을 가지고 들어가면 안 됩니다." / "큰 소리로 떠들면 안 됩니다."`,
    zhExplanation: '【TOPIK I 第10课：图书馆与宿舍公共规则】\n1. “-아/어도 되다”表示允许（如물을 마셔도 됩니다）。\n2. “-(으)면 안 되다”表示禁止（如음식물을 가지고 들어가면 안 됩니다）。注意阅读51–54题的“允许 vs 禁止”细节陷阱！',
    multilingualExplanations: {
      ko: '【제10회 핵심 정리】 도서관·기숙사 게시문 어휘(대출·반납, 정숙, 분실물)와 허락("-아/어도 되다") vs 금지("-(으)면 안 되다")를 완벽 대조하여 듣기 27–28번 및 읽기 51–54번 2문항 세트를 공략합니다.',
      zh: '【第10回重点】对比允许“-아/어도 되다”与禁止“-(으)면 안 되다”，攻克听力27–28广播通知与阅读51–54规则公告题。',
      en: '【Unit 10 Guide】 Contrast permission "-아/어도 되다" vs prohibition "-(으)면 안 되다" in campus notices for Listening #27–28 and Reading #51–54.',
      ja: '【第10回ポイント】許可「-아/어도 되다」と禁止「-(으)면 안 되다」を対比し、図書館・寮の案内文2問セットを攻略します。',
      vi: '【Bài 10】 Đối chiếu cho phép "-아/어도 되다" và cấm đoán "-(으)면 안 되다" trong nội quy thư viện/ký túc xá.',
      my: '【သင်ခန်းစာ ၁၀】 ခွင့်ပြုချက် "-아/어도 되다" နှင့် တားမြစ်ချက် "-(으)면 안 되다" ကို နှိုင်းယှဉ်လေ့လာပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '대출 및 반납하다',
        zhMeaning: '借阅及归还',
        enMeaning: 'to borrow and return (books)',
        topikLevel: 2,
        commonChineseErrorNote: '도서관에서 책을 빌리는 것은 "대출", 돌려주는 것은 "반납"이라고 합니다.',
      },
      {
        word: '정숙을 유지하다',
        zhMeaning: '保持安静',
        enMeaning: 'to keep quiet',
        topikLevel: 2,
        commonChineseErrorNote: '도서관·미술관·박물관 안내 방송에서 "조용히 하다"의 격식체로 자주 출제됩니다.',
      },
      {
        word: '분실물에 주의하다',
        zhMeaning: '注意勿遗失物品',
        enMeaning: 'to watch out for lost items',
        topikLevel: 2,
        commonChineseErrorNote: "'분실물'은 잃어버린 물건을 뜻합니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['마셔도 되지만', '들어가면 안 됩니다', '분실물에'],
      durationSec: 40,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['하면 안'],
      rhetoricStructureGuide: '공공장소 금지 규칙 "-(으)면 안 됩니다"를 사용해 문장을 완성합니다.',
      modelAnswer: '열람실 안에서는 물을 마셔도 되지만, 큰 소리로 전화 통화를 하면 안 됩니다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_10',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제11회: 한국 생활 적응과 여행 계획
  // =========================================================================
  {
    blockId: 'blk_topik_prep_11',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_11',
    chapterTitle: '제11회: 한국 생활 적응과 여행 계획',
    orderIndex: 11,
    blockType: 'reading_passage',
    title: '제11회: 한국 생활 적응과 여행 계획 (듣기 29–30 · 읽기 55–56)',
    koContent: `[실전 읽기 지문: 한국 유학 생활과 경주 여행 계획]
(가) 저는 1년 전에 한국에 와서 처음에는 음식과 날씨가 낯설어서 적응하기가 쉽지 않았습니다.
(나) 하지만 한국 친구들의 도움으로 이제는 한국 생활에 완전히 적응해서 즐겁게 지내고 있습니다.
(다) 다음 주 방학에는 고향 친구가 한국에 놀러 오기 때문에 함께 경주에 가기로 했습니다.
(라) 출발하기 전에 미리 기차표와 한옥 숙소를 예약하고, 경주에서 전통 문화를 체험할 예정입니다.

──────────────────────────────────
[TOPIK I 핵심 문법 & 순서 배열(55–56번) 공식]
1. 계획·약속 '-기로 하다' & 예정 '-(으)ㄹ 예정이다'
   • '-기로 했어요': 다른 사람과 약속하거나 스스로 결정한 계획
   • '-(으)ㄹ 예정이에요': 정해진 공식 일정이나 여행 계획 안내

2. 시간 순서 '-기 전에'
   • 앞 동작을 하기 이전의 준비 행동을 연결합니다. (예: "출발하기 전에 기차표를 예약했어요.")
   • ★ 읽기 55–56번 순서 배열 비법: [시간 흐름: 처음에는 ➔ 이제는 ➔ 다음 주에는 ➔ 출발하기 전에]와 [접속어: 하지만 / 그래서]를 먼저 찾으면 10초 만에 정답이 보입니다!`,
    zhExplanation: '【TOPIK I 第11课：韩国生活适应与旅行计划】\n1. “-기로 하다”（决定/约定）与“-(으)ㄹ 예정이다”（预定计划）。\n2. 阅读55–56题句子排序秘诀：抓住时间轴（처음에는 ➔ 이제는 ➔ 다음 주에는）与转折/因果连词（하지만, 그래서）。',
    multilingualExplanations: {
      ko: '【제11회 핵심 정리】 계획("-기로 하다", "-(으)ㄹ 예정이다")과 순서("-기 전에")를 익히고, TOPIK I 후반부 고득점 관문인 듣기 29–30번(장문 2문항)과 읽기 55–56번(문장 순서 배열) 공식을 마스터합니다.',
      zh: '【第11回重点】掌握计划表达“-기로 하다 / -(으)ㄹ 예정이다”与顺序“-기 전에”，攻克听力29–30与阅读55–56句子排序题。',
      en: '【Unit 11 Guide】 Learn planning "-기로 하다 / -(으)ㄹ 예정이다" and sequence "-기 전에", plus sentence-ordering strategies for Listening #29–30 and Reading #55–56.',
      ja: '【第11回ポイント】計画「-기로 하다 / -(으)ㄹ 예정이다」と順序「-기 전에」を学び、読解55–56番の並べ替え問題を攻略します。',
      vi: '【Bài 11】 Học cách nói kế hoạch "-기로 하다 / -(으)ㄹ 예정이다" và thứ tự "-기 전에" cho dạng bài sắp xếp câu 55–56.',
      my: '【သင်ခန်းစာ ၁၁】 အစီအစဉ် "-기로 하다" နှင့် အစဉ်လိုက် "-기 전에" ကို စာကြောင်းစီခြင်းမေးခွန်းအတွက် လေ့ကျင့်ပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '적응하다',
        zhMeaning: '适应',
        enMeaning: 'to adapt / adjust',
        topikLevel: 2,
        commonChineseErrorNote: "'한국 생활에 적응하다'처럼 반드시 조사 '에'와 결합합니다.",
      },
      {
        word: '문화를 체험하다',
        zhMeaning: '体验文化',
        enMeaning: 'to experience culture',
        topikLevel: 2,
        commonChineseErrorNote: "'한복 체험, 전통 문화 체험' 등 여행·행사 지문의 핵심 어휘입니다.",
      },
      {
        word: '일정을 세우다',
        zhMeaning: '制定日程',
        enMeaning: 'to make a schedule/itinerary',
        topikLevel: 2,
        commonChineseErrorNote: "'계획/일정을 세우다'는 '세우다' 동사와 결합하는 필수 연어입니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['적응해서', '가기로 했습니다', '출발하기 전에'],
      durationSec: 40,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['가기로'],
      rhetoricStructureGuide: '약속·계획 표현 "-기로 했어요"를 활용해 여행 계획을 완성합니다.',
      modelAnswer: '이번 방학에 고향 친구와 같이 기차를 타고 경주에 가기로 했어요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_11',
    updatedAt: '2026-12-14T09:30:00Z',
  },

  // =========================================================================
  // 제12회: TOPIK I (1–2급) 파이널 모의평가
  // =========================================================================
  {
    blockId: 'blk_topik_prep_12',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_12',
    chapterTitle: '제12회: TOPIK I (1–2급) 파이널 모의평가',
    orderIndex: 12,
    blockType: 'reading_passage',
    title: '제12회: TOPIK I (1–2급) 최종 파이널 총정리 & 실전 모의평가',
    koContent: `[TOPIK I 2급 합격 보장! 1–11강 필수 오답 총정리 체크리스트]
1. 장소 조사: 동작이 일어나는 곳은 '에서' (도서관에서 공부해요), 존재·도착점은 '에' (학교에 가요 / 집에 있어요).
2. 이유 연결어미: 뒤에 명령(-세요)·청유(-ㅂ시다)가 오면 '-아/어서(❌)' 금지 ➔ 반드시 '-(으)니까(⭕)'!
3. 불규칙 활용 필수 3종:
   • ㅂ 불규칙: 맵다 ➔ 매운 / 춥다 ➔ 추워지다
   • ㄷ 불규칙: 듣다 ➔ 들으면서 / 걷다 ➔ 걸어가다
   • 르 불규칙: 모르다 ➔ 몰라서 / 빠르다 ➔ 빨라요
4. 접속부사 정답 공식:
   • 앞뒤 반대 ➔ 그러나 / 하지만 / 그런데
   • 앞이 원인, 뒤가 결과 ➔ 그래서 / 그러니까
   • 정보 추가 ➔ 그리고 / 또한

──────────────────────────────────
[실전 시험장(듣기 1–30번 · 읽기 31–70번) 시간 배분 전략]
• 듣기(40분): 안내 음성이 나오는 동안 다음 문제의 보기 4개를 먼저 눈으로 훑어 핵심 명사에 밑줄을 그으세요.
• 읽기(60분): 31–48번(단문)은 문항당 30초 이내에 빠르게 풀고, 후반부 55–70번(순서 배열 및 장문 2문항 세트)에 최소 25분을 확보해야 2급(140점 이상)을 안정적으로 돌파합니다!`,
    zhExplanation: '【TOPIK I 第12课：1–2级终极模拟考与考场提分策略】\n全面总结助词(에/에서)、理由连词(-아/어서 vs -(으)니까)、三大不规则变化及接续副词，并通过下方全真模拟读写题检验2级通关实力！',
    multilingualExplanations: {
      ko: '【제12회 파이널 정리】 1~11강에서 학습한 TOPIK I 핵심 문법·접속부사·불규칙 활용을 최종 점검하고, 듣기 1–30번 및 읽기 31–70번 전 유형 종합 모의평가로 2급 합격을 마무리합니다.',
      zh: '【第12回终极模拟】汇总1–11课所有高频易错语法与接续副词，进行TOPIK I全题型综合模拟测评。',
      en: '【Unit 12 Final Mock】 Final checklist of all TOPIK I grammar, irregular conjugations, and conjunctions, followed by a comprehensive listening & reading mock assessment.',
      ja: '【第12回ファイナル模擬試験】1〜11回の重要文法・不規則活用・接続副詞を総復習し、総合模擬評価で2級合格を仕上げます。',
      vi: '【Bài 12 Thi thử tổng hợp】 Tổng ôn toàn bộ ngữ pháp, bất quy tắc và liên từ trọng tâm TOPIK I cùng bài kiểm tra cuối khóa.',
      my: '【သင်ခန်းစာ ၁၂ နောက်ဆုံးအစမ်းစာမေးပွဲ】 သင်ခန်းစာ ၁-၁၁ ၏ အဓိက သဒ္ဒါများကို ပြန်လည်သုံးသပ်ပြီး စုပေါင်းအကဲဖြတ်စစ်ဆေးပါမည်။',
    },
    vocabAnnotations: [
      {
        word: '중심 생각 파악',
        zhMeaning: '把握中心思想',
        enMeaning: 'identifying the main idea',
        topikLevel: 2,
        commonChineseErrorNote: '글의 마지막 문장이나 "그래서/따라서" 뒤에 중심 생각이 오는 경우가 80% 이상입니다.',
      },
      {
        word: '세부 내용 일치',
        zhMeaning: '细节内容一致',
        enMeaning: 'matching specific details',
        topikLevel: 2,
        commonChineseErrorNote: '보기 4개를 먼저 읽고 지문 속 숫자·시간·부정 표현(안/못/없다)과 1:1 대조하세요.',
      },
      {
        word: '신분증을 지참하다',
        zhMeaning: '携带身份证件',
        enMeaning: 'to bring valid ID',
        topikLevel: 2,
        commonChineseErrorNote: '시험 당일 신분증(여권·외국인등록증)과 수험표를 반드시 지참해야 합니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['지참해야', '접속부사', '시간 배분'],
      durationSec: 45,
    },
    writingRubric: {
      targetChars: [15, 70],
      requiredKeywords: ['가지고 가야', '지참해야', '챙겨야'],
      rhetoricStructureGuide: '의무 표현 "-아/어야 합니다"를 사용해 시험장 유의사항을 완성합니다.',
      modelAnswer: 'TOPIK 시험장에 갈 때는 반드시 신분증과 수험표를 가지고 가야 합니다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_12',
    updatedAt: '2026-12-14T09:30:00Z',
  },
];
