import { AuthoringBlock } from '../types/hanup';

/**
 * 🏅 [4순위 완성] 한업 TOPIK 완성편 (TOPIK II · 5–6급 · 12강)
 * - ch_mast_01 ~ ch_mast_12 최빈출 12대 논제 출판급 원고 12강 100% 완비
 * - 6개국어 해설(ko/zh/en/ja/vi/my), 고급 학술 한자어 + L1 번역투 교정 클리닉, 600~700자 54번 만점 모범 논술
 * - 12강 전체 54번 고급 논술 구문·L1 번역투 즉시 교정 훈련 카드 매핑
 */

export interface MasterEssayDrill {
  chapterId: string;
  badge: string;
  grammarTag: string;
  title: string;
  awkwardL1Sentence: string;
  sentenceBefore: string;
  sentenceAfter: string;
  placeholder: string;
  acceptedKeywords: string[];
  correctFeedback: string;
  hintFeedback: string;
}

export const TOPIK_MASTER_ESSAY_DRILLS: Record<string, MasterEssayDrill> = {
  ch_mast_01: {
    chapterId: 'ch_mast_01',
    badge: '01강 54번 고급 문장 업그레이드',
    grammarTag: '-는 반면 / -(으)ㄹ 수밖에 없다',
    title: '환경 보호와 경제 성장의 양립 논증 문장 완성',
    awkwardL1Sentence: '비교(구어/번역투): "단기적으로는 돈이 많이 들지만, 장기적으로는 환경을 지켜야 합니다."',
    sentenceBefore: '친환경 정책은 단기적으로 기업의 비용 부담을 높이는 (',
    sentenceAfter: '), 장기적으로는 지속 가능한 산업 경쟁력의 토대가 된다.',
    placeholder: '예: 반면 / 반면에',
    acceptedKeywords: ['반면', '반면에'],
    correctFeedback:
      '완벽합니다! 👏 54번 찬반·양면성 논제에서는 "-는 반면(에)"으로 단기적 한계와 장기적 가치를 대조하면 논리 응집력이 극대화됩니다.',
    hintFeedback:
      '힌트 💡 두 상반된 측면을 격식 문어체로 대조하는 연결 표현 "반면" 또는 "반면에"를 입력하세요.',
  },
  ch_mast_02: {
    chapterId: 'ch_mast_02',
    badge: '02강 54번 고급 문장 업그레이드',
    grammarTag: '-(으)ㅁ에 따라 / -는 법이다',
    title: '초고령화 사회의 필연적 변화 서술',
    awkwardL1Sentence: '비교(구어/번역투): "노인이 많아져서 젊은 사람들이 돈을 더 많이 내야 합니다."',
    sentenceBefore: '초고령화 현상이 급속도로 심화(',
    sentenceAfter: ') 청년 세대의 사회적 부양 부담 또한 가중되고 있다.',
    placeholder: '예: 됨에 따라 / 함에 따라',
    acceptedKeywords: ['됨에 따라', '함에 따라', '되어 감에 따라'],
    correctFeedback:
      '정확합니다! 👏 서론에서 사회적 배경 변화와 결과의 비례 관계를 제시할 때 "-(으)ㅁ에 따라"는 6급 최상위권 도입 공식입니다.',
    hintFeedback:
      '힌트 💡 "심화되다" + 비례적 변화 원인 "-(으)ㅁ에 따라" ➔ "됨에 따라"',
  },
  ch_mast_03: {
    chapterId: 'ch_mast_03',
    badge: '03강 54번 고급 문장 업그레이드',
    grammarTag: '-는 데 그치지 않고 / -기보다는',
    title: '경쟁에서 협력으로의 점층적 확장 논증',
    awkwardL1Sentence: '비교(구어/번역투): "협력은 효율만 좋은 게 아니라 창의성도 만듭니다."',
    sentenceBefore: '구성원 간의 상호 보완적 협력은 업무 효율을 높이는 (',
    sentenceAfter: ') 혁신적인 시너지 효과를 창출한다.',
    placeholder: '예: 데 그치지 않고 / 데에 그치지 않고',
    acceptedKeywords: ['데 그치지 않고', '데에 그치지 않고', '것에 그치지 않고'],
    correctFeedback:
      '훌륭합니다! 👏 "-는 데 그치지 않고"는 단순 나열("~고, 그리고~")을 대체해 54번 어휘·문법 표현 영역을 6급 수준으로 끌어올립니다.',
    hintFeedback:
      '힌트 💡 앞의 효과에서 멈추지 않고 더 나아감을 뜻하는 "데 그치지 않고"를 넣어 보세요.',
  },
  ch_mast_04: {
    chapterId: 'ch_mast_04',
    badge: '04강 54번 고급 문장 업그레이드',
    grammarTag: '-기 십상이다 / -(으)ㄹ 나위 없다',
    title: 'AI 과의존의 부작용 경고 (-기 십상이다)',
    awkwardL1Sentence: '비교(구어/번역투): "AI만 너무 믿으면 인간의 생각 능력이 쉽게 약해집니다."',
    sentenceBefore: '윤리적 규범 없이 인공지능에만 무분별하게 의존하면 인간의 비판적 사고력이 약화(',
    sentenceAfter: ').',
    placeholder: '예: 되기 십상이다 / 하기 십상이다',
    acceptedKeywords: ['되기 십상이다', '하기 십상이다', '될 수밖에 없다'],
    correctFeedback:
      '완벽합니다! 👏 5~6급 고급 논술 문형 "-기 십상이다"는 부정적 결과가 매우 쉽게 초래됨을 강렬하게 경고할 때 탁월합니다.',
    hintFeedback:
      '힌트 💡 "약화되다" + 부정적 결과가 쉽게 일어남 "-기 십상이다" ➔ "되기 십상이다"',
  },
  ch_mast_05: {
    chapterId: 'ch_mast_05',
    badge: '05강 54번 고급 문장 업그레이드',
    grammarTag: '-는 탓에 / -기 일쑤이다',
    title: '알고리즘 확증 편향의 부정적 원인 서술 (-는 탓에)',
    awkwardL1Sentence: '비교(구어/번역투): "알고리즘이 보고 싶은 것만 보여줘서 여론이 왜곡됩니다."',
    sentenceBefore: '알고리즘이 이용자의 성향에 맞는 정보만 선별해 노출(',
    sentenceAfter: ') 사회적 확증 편향과 여론 왜곡이 심화되고 있다.',
    placeholder: '예: 하는 탓에',
    acceptedKeywords: ['하는 탓에', '하기 때문에'],
    correctFeedback:
      '정확합니다! 👏 부정적 현상의 원인을 비판적으로 짚을 때 "-는 탓에"를 쓰면 객관성과 논리적 뉘앙스가 살아납니다.',
    hintFeedback:
      '힌트 💡 "노출하다" + 부정적 원인 "-는 탓에" ➔ "하는 탓에"',
  },
  ch_mast_06: {
    chapterId: 'ch_mast_06',
    badge: '06강 54번 고급 문장 업그레이드',
    grammarTag: '-고자 / -(으)ㄹ지라도',
    title: '전통문화 상업화의 한계 양보 논증 (-(으)ㄹ지라도)',
    awkwardL1Sentence: '비교(구어/번역투): "돈을 많이 벌 수 있어도 전통의 본질은 깨뜨리면 안 됩니다."',
    sentenceBefore: '전통문화의 상업화가 높은 경제적 부가가치를 창출(',
    sentenceAfter: '), 고유한 원형과 역사적 가치가 훼손되어서는 안 된다.',
    placeholder: '예: 할지라도 / 한다 할지라도',
    acceptedKeywords: ['할지라도', '한다 할지라도', '하더라도'],
    correctFeedback:
      '훌륭합니다! 👏 상대 측의 장점(경제적 가치)을 인정하되 자신의 핵심 주장(원형 보존)을 강조하는 "-(으)ㄹ지라도" 양보 논증은 54번 45점+ 필수 전략입니다.',
    hintFeedback:
      '힌트 💡 "창출하다" + 강한 양보 "-(으)ㄹ지라도" ➔ "할지라도"',
  },
  ch_mast_07: {
    chapterId: 'ch_mast_07',
    badge: '07강 54번 고급 문장 업그레이드',
    grammarTag: '-는 데 반해 / -(으)ㄹ 뿐더러',
    title: '주입식 교육 비판 점층 논증 (-(으)ㄹ 뿐더러)',
    awkwardL1Sentence: '비교(구어/번역투): "암기 위주 교육은 재미도 없고 창의력도 막습니다."',
    sentenceBefore: '정답 암기에 치우친 주입식 교육은 학습자의 흥미를 떨어뜨(',
    sentenceAfter: ') 미래 사회가 요구하는 창의적 잠재력까지 저해한다.',
    placeholder: '예: 릴 뿐더러 / 릴뿐만 아니라',
    acceptedKeywords: ['릴 뿐더러', '릴뿐더러', '릴 뿐만 아니라', '릴뿐만 아니라'],
    correctFeedback:
      '완벽합니다! 👏 중급의 "-(으)ㄹ 뿐만 아니라"를 고급 문어체 "-(으)ㄹ 뿐더러"로 격상시키면 6급 수준의 문체 완성도를 보여줍니다.',
    hintFeedback:
      '힌트 💡 "떨어뜨리다" + 고급 점층 추가 "-(으)ㄹ 뿐더러" ➔ "릴 뿐더러"',
  },
  ch_mast_08: {
    chapterId: 'ch_mast_08',
    badge: '08강 54번 고급 문장 업그레이드',
    grammarTag: '-다시피 / -(으)ㄴ 나머지',
    title: '과로와 번아웃의 극단적 결과 서술 (-(으)ㄴ 나머지)',
    awkwardL1Sentence: '비교(구어/번역투): "성공만 너무 신경 쓰다가 건강을 다 망쳤습니다."',
    sentenceBefore: '현대인들은 물질적 성취와 성과에만 과도하게 몰두(',
    sentenceAfter: ') 심각한 번아웃과 삶의 질 저하를 겪고 있다.',
    placeholder: '예: 한 나머지',
    acceptedKeywords: ['한 나머지'],
    correctFeedback:
      '정확합니다! 👏 어떤 상태나 행동이 지나쳐 부정적 결과에 이르렀을 때 "-(으)ㄴ 나머지"는 54번 본론 문제 분석의 정석 문형입니다.',
    hintFeedback:
      '힌트 💡 "몰두하다" + 지나침으로 인한 결과 "-(으)ㄴ 나머지" ➔ "한 나머지"',
  },
  ch_mast_09: {
    chapterId: 'ch_mast_09',
    badge: '09강 54번 고급 문장 업그레이드',
    grammarTag: '-(으)로 말미암아 / -는 바이다',
    title: '소득 양극화의 원인 서술 (-(으)로 말미암아)',
    awkwardL1Sentence: '비교(구어/번역투): "불평등 때문에 사회 갈등이 아주 커지고 있습니다."',
    sentenceBefore: '심화되는 소득 양극화(',
    sentenceAfter: ') 계층 이동의 사다리가 약화되고 사회적 갈등이 증폭되고 있다.',
    placeholder: '예: 로 말미암아 / 로 인해',
    acceptedKeywords: ['로 말미암아', '로 인하여', '로 인해'],
    correctFeedback:
      '탁월합니다! 👏 명사 뒤에 결합하는 최고급 문어 인과 표현 "-(으)로 말미암아"를 적재적소에 활용했습니다.',
    hintFeedback:
      '힌트 💡 "소득 양극화"(받침 없음) + 고급 문어 원인 "-(으)로 말미암아" ➔ "로 말미암아"',
  },
  ch_mast_10: {
    chapterId: 'ch_mast_10',
    badge: '10강 54번 고급 문장 업그레이드',
    grammarTag: '-(으)ㄹ 망정 / -는 한',
    title: '익명성의 한계 조건 설정 (-는 한)',
    awkwardL1Sentence: '비교(구어/번역투): "악성 댓글을 제대로 처벌하지 않으면 피해는 계속 생깁니다."',
    sentenceBefore: '타인의 인격권을 침해하는 악성 댓글에 대한 실효성 있는 제재가 마련되지 않(',
    sentenceAfter: ') 건전한 온라인 공론장 형성은 요원하다.',
    placeholder: '예: 는 한',
    acceptedKeywords: ['는 한'],
    correctFeedback:
      '완벽합니다! 👏 "-는 한"은 특정 조건이 지속되는 동안 결과가 변하지 않음을 단호하게 밝히는 고급 논증 문형입니다.',
    hintFeedback:
      '힌트 💡 "마련되지 않다" + 조건 한계 "-는 한" ➔ "는 한"',
  },
  ch_mast_11: {
    chapterId: 'ch_mast_11',
    badge: '11강 54번 고급 문장 업그레이드',
    grammarTag: '-기에 앞서 / -(으)ㄹ 따름이다',
    title: '국제 기후 연대의 선행 조건 제시 (-기에 앞서)',
    awkwardL1Sentence: '비교(구어/번역투): "다른 나라를 탓하기 전에 우리부터 먼저 실천해야 합니다."',
    sentenceBefore: '특정 국가에 기후 위기의 책임을 전가하(',
    sentenceAfter: ') 국제 사회 전체가 공정한 분담 원칙과 연대 방안을 모색해야 한다.',
    placeholder: '예: 기에 앞서',
    acceptedKeywords: ['기에 앞서'],
    correctFeedback:
      '정확합니다! 👏 결론부 제언에서 "-기에 앞서 ~해야 한다" 구문을 쓰면 설득력과 학술적 무게감이 즉시 배가됩니다.',
    hintFeedback:
      '힌트 💡 "전가하다" + 선행 조건 "-기에 앞서" ➔ "기에 앞서"',
  },
  ch_mast_12: {
    chapterId: 'ch_mast_12',
    badge: '12강 54번 파이널 최종 교정',
    grammarTag: '학술 해라체(-ㄴ다) & L1 번역투 최종 교정',
    title: '결론부 만점 제언 구문 완성 (선결 과제라 할 수 있다)',
    awkwardL1Sentence: '비교(중국어/영어 직역투): "이것이 우리가 해결해야 하는 가장 중요한 일입니다."',
    sentenceBefore: '결국 제도적 장치 마련과 시민 의식 성숙이 병행될 때 비로소 지속 가능한 공존을 이룰 수 있다는 점에서, 상호 신뢰 회복이야말로 가장 시급한 (',
    sentenceAfter: ').',
    placeholder: '예: 선결 과제라 할 수 있다 / 과제라 하겠다',
    acceptedKeywords: ['선결 과제라 할 수 있다', '선결 과제이다', '과제라 할 수 있다', '과제라 하겠다'],
    correctFeedback:
      '6급 만점 결론입니다! 👏 직역투("가장 중요한 일입니다")를 완전히 탈피해 "선결 과제라 할 수 있다"로 학술 해라체(-다)를 완벽히 통일했습니다.',
    hintFeedback:
      '힌트 💡 54번 결론부 대표 고급 표현 "선결 과제라 할 수 있다"를 넣어 완성해 보세요.',
  },
};

export const TOPIK_MASTER_BLOCKS: AuthoringBlock[] = [
  // 01강
  {
    blockId: 'blk_topik_mast_01',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_01',
    chapterTitle: '01강: 환경 보호와 경제 발전의 양립',
    orderIndex: 1,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 01강: 환경 보호와 경제 발전의 양립 (54번 논술 & 읽기 32~34번)',
    koContent: `[실전 54번 논제: 환경 규제와 산업 경쟁력의 조화]
지구 온난화와 환경 오염이 심각해지면서 강력한 환경 규제가 필요하다는 목소리가 높다. 반면 과도한 규제는 기업의 부담을 가중시켜 경제 성장을 위축시킨다는 반론도 만만치 않다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 환경 보호와 경제 발전이 충돌하는 주된 원인은 무엇인가?
2) 환경 보호를 유보한 채 경제 성장만 추구할 경우 어떤 문제가 초래되는가?
3) 두 가치가 양립하기 위해 정부와 기업이 나아가야 할 방향은 무엇인가?

[고급 문법 & L1 번역투 교정 클리닉]
1. '-는 반면': 상반된 두 입장·효과를 학술적으로 대조할 때 필수입니다.
2. '-(으)ㄹ 수밖에 없다': 필연적 귀결을 논리적으로 단정 짓는 고급 표현입니다.
3. 번역투 교정: "환경이 나빠져서 돈도 못 번다" (X) ➔ "생태계 파괴가 심화되면 결국 지속 가능한 경제 성장 기반마저 붕괴될 수밖에 없다" (O).`,
    zhExplanation:
      '【TOPIK II 完成篇 第01课：环境保护与经济发展的并存】聚焦54题高频对立议题“环保与经济”，掌握“-는 반면”和“-(으)ㄹ 수밖에 없다”及学术书面体650字四段结构，同时攻克阅读32~34题主题推理。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 01강】 환경 보호와 경제 발전의 양립 논제를 통해 '-는 반면', '-(으)ㄹ 수밖에 없다'와 650자 54번 서론-본론-결론 구조를 완성합니다.",
      zh: '【TOPIK II 完成篇 01课】围绕环保与经济并存议题，掌握“-는 반면”“-(으)ㄹ 수밖에 없다”与650字54题逻辑架构。',
      en: '【TOPIK II Master Unit 01】 Tackle balancing environmental protection and economic growth using -는 반면 and -(으)ㄹ 수밖에 없다 for 650-char Writing #54.',
      ja: '【TOPIK II 完成編 第01回】 環境保護と経済発展の両立をテーマに「-는 반면」「-(으)ㄹ 수밖에 없다」で650字論述と読解32〜34番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 01】 Luận văn 650 chữ về cân bằng môi trường và kinh tế với -는 반면, -(으)ㄹ 수밖에 없다.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၁】 သဘာဝပတ်ဝန်းကျင်နှင့် စီးပွားရေး ဟန်ချက်ညီမှု အရေး ၅၄ စာစီစာကုံးကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '양립하다',
        zhMeaning: '并存、兼容',
        enMeaning: 'to coexist / be compatible',
        jaMeaning: '両立する',
        viMeaning: 'cùng tồn tại, tương thích',
        myMeaning: 'တစ်ပြိုင်နက် တည်ရှိနိုင်သည်',
        topikLevel: 6,
        commonChineseErrorNote: '‘환경 보호와 경제 발전이 양립하다(兩立)’처럼 대립해 보이는 두 가치가 함께 성립할 때 쓰는 6급 핵심 동사입니다.',
      },
      {
        word: '초래하다',
        zhMeaning: '招致、导致（多指不良后果）',
        enMeaning: 'to bring about / trigger (negative outcome)',
        jaMeaning: '招来する・引き起こす',
        viMeaning: 'gây ra, dẫn đến (hậu quả xấu)',
        myMeaning: 'ဖြစ်ပေါ်စေသည် (ဆိုးကျိုး)',
        topikLevel: 5,
        commonChineseErrorNote: '‘문제를 만들다’ 대신 ‘심각한 부작용을 초래하다’로 대체하면 어휘 점수가 즉각 상승합니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_01_env.mp3',
      dictationBlanks: ['양립하다', '부작용을 초래한다', '붕괴될 수밖에 없다'],
      durationSec: 52,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['양립', '반면', '초래', '수밖에 없다'],
      rhetoricStructureGuide: '서론(배경·대립 제시) ➔ 본론1(충돌 원인 및 환경 유보 시 문제점) ➔ 본론2(정부·기업의 양립 방안) ➔ 결론(지속 가능한 공존 제언)',
      modelAnswer:
        '기후 위기가 심화되면서 환경 보호와 경제 발전의 조화가 시대적 과제로 떠올랐다. 강력한 환경 규제가 시급하다는 입장이 있는 반면, 과도한 규제가 산업 경쟁력을 약화시킨다는 우려도 크다. 두 가치가 충돌하는 주된 원인은 단기적 비용 구조에 있다. 친환경 설비 도입에는 막대한 초기 투자가 요구되므로 기업들이 당장의 수익성 악화를 우려하는 것이다. 그러나 환경 보호를 유보한 채 성장만 추구할 경우 심각한 생태계 파괴와 기상 재해를 초래하여 결국 경제 기반마저 흔들릴 수밖에 없다. 따라서 두 가치가 양립하기 위해서는 정부와 기업의 긴밀한 협력이 뒷받침되어야 한다. 정부는 친환경 기술 연구에 세제 혜택을 제공하고, 기업은 탄소 중립을 위기가 아닌 신성장 동력으로 전환해야 한다. 결국 환경과 경제는 대립하는 선택지가 아니라, 미래 세대를 위해 반드시 함께 지켜야 할 상생의 토대라 할 수 있다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_01?qr=mast_01',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 02강
  {
    blockId: 'blk_topik_mast_02',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_02',
    chapterTitle: '02강: 초고령화 사회와 세대 간 갈등',
    orderIndex: 2,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 02강: 초고령화 사회와 세대 간 갈등 (54번 논술 & 읽기 35~38번)',
    koContent: `[실전 54번 논제: 정년 연장과 청년 일자리의 조화]
저출산과 기대 수명 연장으로 초고령화 사회가 빠르게 도래함에 따라, 노인 빈곤과 청년층의 부양 부담을 둘러싼 세대 간 갈등이 심화되고 있다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 초고령화 사회에서 세대 간 갈등이 깊어지는 원인은 무엇인가?
2) 정년 연장 논의가 갖는 긍정적 측면과 우려점은 무엇인가?
3) 전 세대가 공존하기 위한 사회적 안전망 구축 방안을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-(으)ㅁ에 따라': 사회적 구조 변화와 그로 인한 파급 현상을 연결하는 서론 최빈출 문형입니다.
2. '-는 법이다': 사회의 일반적 이치나 보편적 원리를 설득력 있게 강조합니다.
3. 읽기 35~38번(필자의 주장·목적): 마지막 문단의 당위 표현('-어야 한다 / 시급하다 / 요구된다')에 정답이 직결됩니다.`,
    zhExplanation:
      '【TOPIK II 完成篇 第02课：超老龄化社会与代际冲突】掌握“-(으)ㅁ에 따라”和“-는 법이다”，深度剖析退休年龄延长与青年就业平衡议题，同步攻克阅读35~38题作者主张题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 02강】 초고령화 사회와 세대 갈등 논제에서 '-(으)ㅁ에 따라', '-는 법이다'를 활용해 54번 논술과 읽기 35~38번을 완성합니다.",
      zh: '【TOPIK II 完成篇 02课】掌握“-(으)ㅁ에 따라”“-는 법이다”，完成老龄化与代际冲突54题及阅读35~38题。',
      en: '【TOPIK II Master Unit 02】 Analyze super-aged society and generational conflict using -(으)ㅁ에 따라 and -는 법이다 for Reading #35–38 and Writing #54.',
      ja: '【TOPIK II 完成編 第02回】 超高齢化社会と世代間葛藤をテーマに「-(으)ㅁ에 따라」「-는 법이다」と読解35〜38番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 02】 Phân tích xã hội siêu già hóa và xung đột thế hệ với -(으)ㅁ에 따라, -는 법이다.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၂】 သက်ကြီးရွယ်အိုလူ့အဖွဲ့အစည်းနှင့် မျိုးဆက်ပဋိပက္ခ အရေး ၅၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '부양 부담',
        zhMeaning: '赡养负担、抚养压力',
        enMeaning: 'burden of supporting dependents/elderly',
        jaMeaning: '扶養負担',
        viMeaning: 'gánh nặng phụng dưỡng',
        myMeaning: 'ပြုစုစောင့်ရှောက်ရသည့် ဝန်ထုပ်ဝန်ပိုး',
        topikLevel: 5,
        commonChineseErrorNote: '‘부양(扶養) 부담이 가중되다’는 고령화·인구 구조 논제에서 100% 활용 가능한 핵심 연어입니다.',
      },
      {
        word: '사회적 안전망',
        zhMeaning: '社会安全网',
        enMeaning: 'social safety net',
        jaMeaning: '社会的セーフティネット',
        viMeaning: 'mạng lưới an sinh xã hội',
        myMeaning: 'လူမှုလုံခြုံရေး ကွန်ရက်',
        topikLevel: 5,
        commonChineseErrorNote: '‘사회적 안전망을 구축하다 / 확충하다’ 형태로 결론부 정책 대안에 사용하세요.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_02_aging.mp3',
      dictationBlanks: ['심화됨에 따라', '부양 부담', '사회적 안전망'],
      durationSec: 54,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['됨에 따라', '부양 부담', '안전망', '법이다'],
      rhetoricStructureGuide: '서론(초고령화 도래) ➔ 본론1(갈등 원인·정년 연장의 명암) ➔ 본론2(임금체계 개편·사회적 안전망) ➔ 결론(세대 연대 강조)',
      modelAnswer:
        '저출산과 기대 수명 연장으로 초고령화 사회가 빠르게 진행됨에 따라 세대 간 갈등이 심각한 사회 문제로 부상하고 있다. 갈등이 심화되는 주된 원인은 한정된 자원과 일자리를 둘러싼 이해관계 충돌에 있다. 고령 인구가 늘어날수록 청년층의 연금 및 의료비 부양 부담은 커지는 반면, 노년층은 조기 퇴직에 따른 빈곤과 소외감을 겪기 때문이다. 대안으로 거론되는 정년 연장은 숙련된 인력을 활용하고 노후 소득을 보장한다는 장점이 있으나, 신규 청년 채용이 위축될 수 있다는 우려도 크다. 어느 한 세대의 일방적 희생만으로는 지속 가능한 공동체를 유지할 수 없는 법이다. 따라서 직무 중심의 유연한 임금 체계를 도입하여 정년 연장과 청년 고용이 조화를 이루도록 설계해야 한다. 아울러 취약 계층을 보호하는 촘촘한 사회적 안전망을 확충하고 세대 간 소통 창구를 넓힐 때 비로소 건강한 공존이 가능해질 것이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_02?qr=mast_02',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 03강
  {
    blockId: 'blk_topik_mast_03',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_03',
    chapterTitle: '03강: 경쟁과 협력의 가치',
    orderIndex: 3,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 03강: 경쟁과 협력의 가치 (54번 논술 & 듣기 33~36번)',
    koContent: `[실전 54번 논제: 무한 경쟁의 한계와 협력 모델]
현대 사회는 효율성과 성과를 극대화하기 위해 치열한 경쟁을 강조한다. 그러나 지나친 경쟁은 구성원 간의 불신과 도태 불안을 키워 오히려 조직의 발전을 저해하기도 한다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 건전한 경쟁이 개인과 사회에 주는 긍정적 기능은 무엇인가?
2) 과열 경쟁이 불러오는 폐해는 무엇인가?
3) 경쟁과 협력이 조화를 이루는 바람직한 방안을 제시하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-는 데 그치지 않고': 긍정적 효과나 문제의 파급 범위를 점층적으로 확장할 때 필수입니다.
2. '-기보다는': 대안적 가치관(경쟁보다 협력)을 세련되게 대비시킵니다.
3. 듣기 33~36번(강연·대담 입장 비교): 화자 A·B의 공통점과 핵심 쟁점의 차이('반면/다만')를 메모하며 들으세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第03课：竞争与合作的价值】掌握“-는 데 그치지 않고”与“-기보다는”，辩证论述良性竞争与协作共赢，同步突破听力33~36题立场对比题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 03강】 '-는 데 그치지 않고', '-기보다는'을 활용해 경쟁과 협력의 균형 논술과 듣기 33~36번 화자 입장 비교를 완성합니다.",
      zh: '【TOPIK II 完成篇 03课】运用“-는 데 그치지 않고”“-기보다는”完成竞争与合作议论文及听力33~36题。',
      en: '【TOPIK II Master Unit 03】 Explore healthy competition vs. collaboration using -는 데 그치지 않고 and -기보다는 for Listening #33–36 and Writing #54.',
      ja: '【TOPIK II 完成編 第03回】 競争と協力の価値をテーマに「-는 데 그치지 않고」「-기보다는」と聴解33〜36番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 03】 Biện luận về cạnh tranh và hợp tác với -는 데 그치지 않고, -기보다는 cho Nghe 33–36 và Viết 54.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၃】 ယှဉ်ပြိုင်မှုနှင့် ပူးပေါင်းဆောင်ရွက်မှုတန်ဖိုး အရေး ၅၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '시너지 효과',
        zhMeaning: '协同效应、1+1>2的效果',
        enMeaning: 'synergy effect',
        jaMeaning: 'シナジー効果・相乗効果',
        viMeaning: 'hiệu ứng cộng hưởng',
        myMeaning: 'ပူးပေါင်းအကျိုးသက်ရောက်မှု',
        topikLevel: 5,
        commonChineseErrorNote: '‘시너지 효과를 창출하다 / 극대화하다’ 형태로 협력의 긍정적 결과를 서술할 때 매우 효과적입니다.',
      },
      {
        word: '도태되다',
        zhMeaning: '被淘汰',
        enMeaning: 'to fall behind / be eliminated',
        jaMeaning: '淘汰される',
        viMeaning: 'bị đào thải',
        myMeaning: 'ကျန်ရစ်ဖယ်ထုတ်ခံရသည်',
        topikLevel: 6,
        commonChineseErrorNote: '‘경쟁에서 도태되다(淘汰)’는 피동형으로만 자연스럽게 쓰이며, ‘도태를 당하다’(X)로 쓰지 않도록 주의하세요.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_03_coop.mp3',
      dictationBlanks: ['과열 경쟁', '그치지 않고', '시너지 효과'],
      durationSec: 53,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['그치지 않고', '기보다는', '상호 보완', '시너지'],
      rhetoricStructureGuide: '서론(경쟁·협력의 양면성) ➔ 본론1(선의의 경쟁 순기능 vs 과열 경쟁 폐해) ➔ 본론2(상호 보완적 협력 모델) ➔ 결론(균형 가치 제언)',
      modelAnswer:
        '오늘날 우리는 치열한 경쟁 속에서 살아가고 있다. 선의의 경쟁은 개인의 잠재력을 일깨우고 혁신을 촉진하는 순기능을 지닌다. 그러나 결과만을 중시하는 과열 경쟁은 구성원에게 도태에 대한 극심한 불안을 안겨 줄 뿐 아니라, 타인을 배려하지 않는 이기주의를 확산시킨다. 이러한 한계를 극복하기 위해서는 상대를 꺾고 혼자 앞서 나가기보다는 서로의 강점을 결합하는 협력의 가치가 재조명되어야 한다. 상호 보완적인 협력은 단순히 개인의 부족함을 메우는 데 그치지 않고, 집단 지성을 통해 혼자서는 이룰 수 없는 창의적 시너지 효과를 창출한다. 따라서 교육과 기업 평가 제도는 줄 세우기식 상대 평가에서 벗어나 공동 프로젝트의 기여도와 협업 과정을 공정하게 인정하는 방향으로 개편되어야 한다. 결국 공정한 규칙 아래 건전한 경쟁과 따뜻한 협력이 조화를 이룰 때 개인과 사회 모두가 동반 성장할 수 있을 것이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_03?qr=mast_03',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 04강
  {
    blockId: 'blk_topik_mast_04',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_04',
    chapterTitle: '04강: 인공지능(AI) 발전과 기술 윤리',
    orderIndex: 4,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 04강: AI 발전과 기술 윤리 (고급 문법 교정판 · 읽기 28~31번)',
    koContent: `[실전 54번 논제: 생성형 AI 시대의 기술 윤리와 인간의 주체성]
생성형 인공지능(AI)이 산업과 학문, 예술 영역까지 급속히 확산되면서 인간의 노동을 대체하고 있다. 기술 혁신이 인류의 편의를 극대화한다는 찬사와 함께, 윤리적 규범 부재와 인간 사고력의 종속을 우려하는 목소리도 크다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 인공지능 발전이 인간 사회에 가져온 혁신적 성과는 무엇인가?
2) AI에 무분별하게 의존할 때 초래될 수 있는 윤리적·사회적 위험은 무엇인가?
3) 인간이 기술의 주체로 남기 위해 필요한 제도적·교육적 대안을 논하시오.

[고급 논술 문법 클리닉 (5~6급 변별력 강화)]
1. '-기 십상이다': 부정적 결과가 아주 쉽게 발생함을 경고합니다. ("주체성을 상실하기 십상이다")
2. '-(으)ㄹ 나위 없다': 더 이상 바랄 것이 없을 만큼 완벽함을 나타냅니다. ("생산성 향상 측면에서는 더할 나위 없다")
3. 읽기 28~31번(과학·기술 장문 빈칸): 전문 용어에 쫄지 말고 '원리(원인) ➔ 결과'의 인과 화살표만 따라가세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第04课：人工智能与技术伦理（高级文法升级版）】用高分论说语法“-기 십상이다”与“-(으)ㄹ 나위 없다”替代中级表达，攻克科技类阅读28~31题与AI伦理54题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 04강】 5~6급 변별력 문법 '-기 십상이다', '-(으)ㄹ 나위 없다'를 적용해 AI 윤리 54번 논술과 과학·기술 읽기 28~31번을 정복합니다.",
      zh: '【TOPIK II 完成篇 04课】运用5~6级高级语法“-기 십상이다”“-(으)ㄹ 나위 없다”，突破科技阅读28~31题与AI伦理大作文。',
      en: '【TOPIK II Master Unit 04】 Upgrade to Level 5–6 grammar (-기 십상이다, -(으)ㄹ 나위 없다) for tech Reading #28–31 and AI Ethics Writing #54.',
      ja: '【TOPIK II 完成編 第04回】 高級論述文法「-기 십상이다」「-(으)ㄹ 나위 없다」でAI倫理54番と科学読解28〜31番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 04】 Nâng cấp ngữ pháp cao cấp (-기 십상이다, -(으)ㄹ 나위 없다) cho Đọc 28–31 và Viết 54 Đạo đức AI.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၄】 အဆင့်မြင့်သဒ္ဒါ -기 십상이다, -(으)ㄹ 나위 없다 ဖြင့် AI ကျင့်ဝတ် အရေး ၅၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '윤리적 규범',
        zhMeaning: '伦理规范',
        enMeaning: 'ethical norms / standards',
        jaMeaning: '倫理的規範',
        viMeaning: 'chuẩn mực đạo đức',
        myMeaning: 'ကျင့်ဝတ်ဆိုင်ရာ စံနှုန်း',
        topikLevel: 6,
        commonChineseErrorNote: '‘규범(規範)을 수립하다 / 마련하다’는 AI·미디어·생명공학 논제 어디에나 적용되는 만능 6급 어휘입니다.',
      },
      {
        word: '종속되다',
        zhMeaning: '从属、依附于',
        enMeaning: 'to become subordinate / dependent on',
        jaMeaning: '従属する',
        viMeaning: 'bị lệ thuộc, phụ thuộc',
        myMeaning: 'လက်အောက်ခံ မှီခိုဖြစ်သွားသည်',
        topikLevel: 6,
        commonChineseErrorNote: '‘기술에 종속되다(從屬)’는 ‘기술을 주도하다’와 정확한 대립 쌍으로 논술에 쓰면 설득력이 극대화됩니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_04_ai.mp3',
      dictationBlanks: ['더할 나위 없다', '종속되기 십상이다', '윤리적 규범'],
      durationSec: 55,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['기 십상이다', '나위 없다', '윤리적 규범', '종속'],
      rhetoricStructureGuide: '서론(AI 혁신의 빛과 그림자) ➔ 본론1(생산성 극대화 vs 사고력 종속·일자리 재편) ➔ 본론2(윤리 규범 수립·비판적 교육) ➔ 결론(인간 중심 기술 상생)',
      modelAnswer:
        '생성형 인공지능의 비약적인 발전은 인류의 삶과 산업 지형을 근본적으로 바꾸어 놓고 있다. 방대한 자료를 순식간에 분석하고 반복 업무를 대체한다는 점에서 AI는 효율성 측면에서 더할 나위 없는 도구이다. 그러나 명확한 윤리적 규범 없이 기술에만 무비판적으로 의존할 경우, 인간은 스스로 사유하는 힘을 잃고 알고리즘에 종속되기 십상이다. 또한 대규모 일자리 재편과 데이터 편향성, 저작권 침해 같은 부작용도 날로 커지고 있다. 이러한 위기를 극복하려면 기술 발전을 통제할 제도적 기준과 교육의 혁신이 병행되어야 한다. 정부와 기업은 AI 알고리즘의 투명성과 책임 소재를 명확히 하는 윤리 규범을 수립해야 하며, 교육 현장에서는 정답 암기 대신 질문하고 검증하는 비판적 사고력을 길러야 한다. 결국 AI는 인간을 대체하는 주체가 아니라 인간의 창의성을 확장하는 보조 수단으로 기능할 때 진정한 가치를 발휘할 것이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_04?qr=mast_04',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 05강
  {
    blockId: 'blk_topik_mast_05',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_05',
    chapterTitle: '05강: 미디어 리터러시와 확증 편향',
    orderIndex: 5,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 05강: 미디어 리터러시와 확증 편향 (54번 논술 & 듣기 37~40번)',
    koContent: `[실전 54번 논제: 가짜뉴스·알고리즘 편향과 미디어 분별력]
1인 미디어와 알고리즘 추천 시스템의 확산으로 정보가 범람하는 시대가 되었다. 그러나 검증되지 않은 허위 정보와 확증 편향이 여론을 왜곡하고 사회적 갈등을 부추긴다는 비판이 거세다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 현대 디지털 미디어 환경에서 확증 편향이 심화되는 원인은 무엇인가?
2) 허위 정보의 무비판적 수용이 사회에 미치는 악영향은 무엇인가?
3) 건강한 정보 생태계를 위한 개인과 플랫폼의 역할을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-는 탓에': 부정적 결과의 책임이나 원인을 짚어 주는 비판적 논술 문형입니다.
2. '-기 일쑤이다': 검증 없이 공유하는 등 바람직하지 않은 행태의 반복을 지적합니다.
3. 듣기 37~40번(다큐·강연 핵심 논지): 강연 도입의 질문("왜 이러한 현상이 생길까요?") 뒤에 나오는 답변이 곧 핵심 논지입니다.`,
    zhExplanation:
      '【TOPIK II 完成篇 第05课：媒体素养与确认偏误】掌握“-는 탓에”和“-기 일쑤이다”，探讨算法推荐与假新闻治理，突破听力37~40题讲座主旨题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 05강】 '-는 탓에', '-기 일쑤이다'를 익혀 알고리즘 확증 편향·미디어 리터러시 54번 논술과 듣기 37~40번을 완벽히 대비합니다.",
      zh: '【TOPIK II 完成篇 05课】掌握“-는 탓에”“-기 일쑤이다”，攻克媒体素养与假新闻54题及听力37~40题。',
      en: '【TOPIK II Master Unit 05】 Address media literacy and confirmation bias using -는 탓에 and -기 일쑤이다 for Listening #37–40 and Writing #54.',
      ja: '【TOPIK II 完成編 第05回】 メディアリテラシーと確証バイアスを「-는 탓에」「-기 일쑤이다」で論じ、聴解37〜40番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 05】 Phân tích thiên kiến xác nhận và tin giả với -는 탓에, -기 일쑤이다 cho Nghe 37–40 và Viết 54.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၅】 မီဒီယာသတင်းမှားနှင့် အတည်ပြုဘက်လိုက်မှု အရေး ၅၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '범람하다',
        zhMeaning: '泛滥、充斥',
        enMeaning: 'to overflow / flood (with information)',
        jaMeaning: '氾濫する',
        viMeaning: 'tràn lan',
        myMeaning: 'လျှံထွက်ပျံ့နှံ့သည်',
        topikLevel: 6,
        commonChineseErrorNote: '‘정보가 너무 많다’ 대신 ‘검증되지 않은 정보가 범람하다(氾濫)’로 쓰면 6급 어휘력이 빛납니다.',
      },
      {
        word: '분별력',
        zhMeaning: '辨别力、判断力',
        enMeaning: 'discernment / critical judgment',
        jaMeaning: '分別力・見分ける力',
        viMeaning: 'khả năng phân biệt, phán đoán',
        myMeaning: 'ခွဲခြားဆုံးဖြတ်နိုင်စွမ်း',
        topikLevel: 5,
        commonChineseErrorNote: '‘정보를 가려내는 분별력을 기르다 / 함양하다’가 미디어 리터러시 결론부의 정석 표현입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_05_media.mp3',
      dictationBlanks: ['범람하는 시대', '노출하는 탓에', '분별력을 기르다'],
      durationSec: 53,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['범람', '탓에', '일쑤이다', '분별력'],
      rhetoricStructureGuide: '서론(정보 범람과 확증 편향) ➔ 본론1(알고리즘 원인 및 여론 왜곡 폐해) ➔ 본론2(개인의 비판적 분별력 + 플랫폼 책무) ➔ 결론(성숙한 미디어 리터러시)',
      modelAnswer:
        '디지털 플랫폼의 발달로 누구나 정보를 생산하고 소비할 수 있게 되면서 엄청난 양의 콘텐츠가 범람하고 있다. 그러나 자극적인 가짜뉴스와 알고리즘 기반 추천 시스템이 맞물려 사회적 확증 편향이 날로 심각해지고 있다. 플랫폼 기업이 체류 시간을 늘리기 위해 이용자의 기존 신념에 부합하는 정보만 선별해 노출하는 탓에, 사람들은 반대 의견을 접할 기회를 잃고 편향된 시각에 갇히기 일쑤이다. 이러한 허위 정보의 무비판적 수용은 결국 여론을 왜곡하고 사회 구성원 간의 불신과 갈등을 증폭시킨다. 따라서 건전한 정보 생태계를 조성하기 위해서는 개인과 플랫폼 모두의 노력이 요구된다. 이용자는 정보의 출처와 사실 여부를 교차 검증하는 비판적 분별력을 길러야 하며, 플랫폼 기업은 다양한 관점을 균형 있게 노출하도록 알고리즘을 개선하고 허위 정보 유포에 엄격한 책임을 물어야 한다. 성숙한 미디어 리터러시야말로 디지털 민주주의를 지키는 핵심 역량이라 하겠다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_05?qr=mast_05',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 06강
  {
    blockId: 'blk_topik_mast_06',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_06',
    chapterTitle: '06강: 전통문화의 원형 보존과 상업화',
    orderIndex: 6,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 06강: 전통문화의 원형 보존과 상업화 (54번 논술 & 읽기 42~43번)',
    koContent: `[실전 54번 논제: 전통문화 산업화의 명암과 현대적 계승]
한옥, 한복, 전통 공예 등 전통문화를 관광 상품과 결합해 상업적으로 활용하려는 시도가 늘고 있다. 전통을 널리 알리고 고부가가치를 창출한다는 긍정적 평가와, 본래의 정신과 원형이 훼손된다는 비판이 맞선다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 전통문화의 상업화가 갖는 긍정적 효과는 무엇인가?
2) 무분별한 상업화로 인해 발생할 수 있는 문제점은 무엇인가?
3) 원형 보존과 현대적 재해석이 조화를 이루는 계승 방안을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-고자': 격식체 문장에서 행위의 뚜렷한 목적·의도를 밝힙니다. ("전통을 계승하고자")
2. '-(으)ㄹ지라도': 강한 양보를 통해 반론을 포용한 뒤 자신의 주장을 더욱 단단히 세웁니다.
3. 읽기 42~43번(고급 문학·인문 지문 태도): 인물의 내면 묘사·비유에서 '회한(후회)·체념·연민·경외감' 등 고급 감정 어휘를 정확히 파악하세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第06课：传统文化的原貌保护与商业化】掌握“-고자”和让步语法“-(으)ㄹ지라도”，辩证写作传统文化产业化大作文，并突破阅读42~43题人文态度题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 06강】 '-고자', '-(으)ㄹ지라도'를 활용해 전통문화 원형 보존과 상업화의 균형 논술 및 읽기 42~43번 태도 추론을 완성합니다.",
      zh: '【TOPIK II 完成篇 06课】掌握“-고자”“-(으)ㄹ지라도”，完成传统文化商业化54题及阅读42~43题。',
      en: '【TOPIK II Master Unit 06】 Debate preserving cultural heritage vs. commercialization using -고자 and -(으)ㄹ지라도 for Reading #42–43 and Writing #54.',
      ja: '【TOPIK II 完成編 第06回】 伝統文化の保存と商業化を「-고자」「-(으)ㄹ지라도」で論じ、読解42〜43番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 06】 Biện luận bảo tồn và thương mại hóa văn hóa truyền thống với -고자, -(으)ㄹ지라도.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၆】 ရိုးရာယဉ်ကျေးမှု ထိန်းသိမ်းခြင်းနှင့် စီးပွားဖြစ်အသုံးချခြင်း အရေး ၅၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '고부가가치',
        zhMeaning: '高附加值',
        enMeaning: 'high value-added',
        jaMeaning: '高付加価値',
        viMeaning: 'giá trị gia tăng cao',
        myMeaning: 'တန်ဖိုးမြင့် ထပ်တိုးတန်ဖိုး',
        topikLevel: 6,
        commonChineseErrorNote: '‘문화 산업을 통해 고부가가치(高附加價値)를 창출하다’는 문화·경제 융합 논제의 6급 고급 표현입니다.',
      },
      {
        word: '현대적 재해석',
        zhMeaning: '现代重新诠释',
        enMeaning: 'modern reinterpretation',
        jaMeaning: '現代的再解釈',
        viMeaning: 'diễn giải lại theo hướng hiện đại',
        myMeaning: 'ခေတ်သစ်အမြင်ဖြင့် ပြန်လည်ဖော်ထုတ်ခြင်း',
        topikLevel: 5,
        commonChineseErrorNote: '‘원형 보존’과 대칭을 이루는 핵심 키워드로, ‘본질을 지키되 현대적 재해석을 더하다’로 연결하세요.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_06_tradition.mp3',
      dictationBlanks: ['고부가가치', '창출할지라도', '현대적 재해석'],
      durationSec: 53,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['고자', 'ㄹ지라도', '원형', '재해석'],
      rhetoricStructureGuide: '서론(전통문화 산업화 확산) ➔ 본론1(대중화·고부가가치 효과 vs 상업적 훼손 위험) ➔ 본론2(원형 기록 보존 + 현대적 재해석) ➔ 결론(살아 숨 쉬는 전통 계승)',
      modelAnswer:
        '전통문화의 가치를 널리 알리고자 이를 관광 상품이나 현대적 콘텐츠로 상업화하는 시도가 활발하다. 이러한 산업화는 자칫 잊히기 쉬운 전통을 대중의 일상으로 끌어들이고 높은 경제적 고부가가치를 창출한다는 점에서 긍정적이다. 그러나 단기 수익에만 치중한 무분별한 상업화가 높은 이익을 가져다줄지라도, 전통 고유의 정신과 역사적 원형이 훼손된다면 본말이 전도된 결과를 낳는다. 국적 불명의 변형이나 저급한 모방은 오히려 전통문화의 품격과 정체성을 떨어뜨리기 때문이다. 따라서 전통의 계승과 발전은 ‘보존’과 ‘창조’의 이원적 접근을 통해 이루어져야 한다. 핵심 문화유산의 원형은 철저한 학술 연구와 제도적 지원으로 온전히 보존하되, 일상 영역에서는 고유한 미학을 존중하는 세련된 현대적 재해석을 장려해야 한다. 박물관에 갇힌 유물이 아니라 현대인과 호흡하며 진화하는 전통이야말로 진정한 계승의 모범이라 할 수 있다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_06?qr=mast_06',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 07강
  {
    blockId: 'blk_topik_mast_07',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_07',
    chapterTitle: '07강: 바람직한 교육: 지식 vs 창의성',
    orderIndex: 7,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 07강: 바람직한 교육: 지식 vs 창의성 (54번 논술 & 읽기 39~41번 심화)',
    koContent: `[실전 54번 논제: 미래 교육이 지향해야 할 방향성]
지식이 빠르게 낡고 인공지능이 정보를 즉시 찾아 주는 시대에, 기존의 암기·주입식 교육으로는 미래 사회가 요구하는 융합형 인재를 기르기 어렵다는 지적이 많다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 기존의 지식 전달 위주 교육이 지닌 한계는 무엇인가?
2) 그럼에도 불구하고 기초 지식 교육이 여전히 중요한 이유는 무엇인가?
3) 기초 역량과 창의적 사고력을 함께 기르는 미래 교육의 방향을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-는 데 반해': 두 대상이나 교육 방식의 선명한 대조를 문어체로 구현합니다.
2. '-(으)ㄹ 뿐더러': 중급 '-(으)ㄹ 뿐만 아니라'를 대체하는 6급 점층 추가 연결어미입니다.
3. 읽기 39~41번(심화 문장 삽입): 추상적 개념어('이러한 획일화', '반면 그 토대')의 지시 범위를 좁혀 정답을 확정하세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第07课：理想教育——知识与创造力】掌握“-는 데 반해”和“-(으)ㄹ 뿐더러”，深化未来融合型人才培养大作文，同步攻克阅读39~41题进阶插句题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 07강】 '-는 데 반해', '-(으)ㄹ 뿐더러'를 활용해 지식과 창의성의 조화 54번 논술 및 읽기 39~41번 심화 삽입 유형을 완성합니다.",
      zh: '【TOPIK II 完成篇 07课】掌握“-는 데 반해”“-(으)ㄹ 뿐더러”，完成未来教育54题与阅读39~41题进阶插句。',
      en: '【TOPIK II Master Unit 07】 Contrast rote knowledge vs. creativity using -는 데 반해 and -(으)ㄹ 뿐더러 for Reading #39–41 and Writing #54.',
      ja: '【TOPIK II 完成編 第07回】 知識と創造性の教育論を「-는 데 반해」「-(으)ㄹ 뿐더러」で展開し、読解39〜41番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 07】 Luận về giáo dục kiến thức và sáng tạo với -는 데 반해, -(으)ㄹ 뿐더러 cho Đọc 39–41 và Viết 54.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၇】 အသိပညာနှင့် တီထွင်ဖန်တီးနိုင်စွမ်း ပညာရေး အရေး ၅၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '주입식 교육',
        zhMeaning: '填鸭式教育、灌输式教育',
        enMeaning: 'rote / cramming education',
        jaMeaning: '詰め込み教育',
        viMeaning: 'giáo dục nhồi nhét',
        myMeaning: 'အလွတ်ကျက် ပညာရေးစနစ်',
        topikLevel: 5,
        commonChineseErrorNote: '‘주입식(注入式) 교육’의 반대 개념은 ‘토론식·탐구 중심 교육’ 또는 ‘자기주도적 학습’입니다.',
      },
      {
        word: '획일화',
        zhMeaning: '千篇一律、单一化',
        enMeaning: 'standardization / uniformity',
        jaMeaning: '画一化',
        viMeaning: 'sự đồng nhất hóa, rập khuôn',
        myMeaning: 'တစ်ပုံစံတည်းဖြစ်အောင် ပုံသွင်းခြင်း',
        topikLevel: 6,
        commonChineseErrorNote: '‘사고의 획일화(劃一化)를 초래하다’처럼 다양성·창의성 억압을 비판할 때 쓰는 6급 핵심 명사입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_07_edu.mp3',
      dictationBlanks: ['주입식 교육', '떨어뜨릴 뿐더러', '융합형 인재'],
      durationSec: 54,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['반해', '뿐더러', '주입식', '잠재력'],
      rhetoricStructureGuide: '서론(미래 인재상의 변화) ➔ 본론1(주입식 교육의 한계 vs 기초 지식의 토대 역할) ➔ 본론2(토론·융합 탐구 중심 평가 전환) ➔ 결론(지식 기반 창의성 제언)',
      modelAnswer:
        '급변하는 디지털 시대에 맞춰 교육의 패러다임을 전환해야 한다는 요구가 거세다. 기존의 주입식 교육은 정해진 정답을 빠르게 암기하는 데 효율적인 데 반해, 스스로 문제를 정의하고 해결하는 역량을 기르는 데에는 뚜렷한 한계가 있다. 특히 획일화된 평가 방식은 학습자의 지적 호기심을 떨어뜨릴 뿐더러 각 개인이 지닌 고유한 잠재력마저 억누른다. 그렇다고 해서 기초 지식 습득 자체를 소홀히 해서는 안 된다. 진정한 창의성은 무에서 유를 만드는 것이 아니라 탄탄한 기초 학문과 배경 지식을 새롭게 연결할 때 발현되기 때문이다. 따라서 미래 교육은 기초 소양 위에 창의적 응용력을 쌓아 올리는 방향으로 나아가야 한다. 학교 현장에서는 일방적 강의 비중을 줄이고 토론과 프로젝트 기반의 융합 수업을 확대하며, 결과 점수보다 탐구 과정을 중시하는 평가 체계를 정착시켜야 한다. 깊이 있는 지식과 유연한 상상력이 결합될 때 비로소 시대를 선도할 융합형 인재가 길러질 것이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_07?qr=mast_07',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 08강
  {
    blockId: 'blk_topik_mast_08',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_08',
    chapterTitle: '08강: 여가 생활과 행복의 기준(워라밸)',
    orderIndex: 8,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 08강: 여가 생활과 행복의 기준(워라밸) (54번 논술 & 듣기 41~44번)',
    koContent: `[실전 54번 논제: 진정한 휴식과 유연근무제(워라밸) 논쟁]
경제 성장으로 물질적 풍요를 이루었음에도 많은 현대인이 과로와 번아웃에 시달리며 삶의 질 저하를 호소한다. 이에 주 4일제나 유연근무제 등 일과 삶의 균형(워라밸)을 보장하자는 논의가 활발하다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 물질적 풍요에도 불구하고 현대인의 행복도가 정체되는 이유는 무엇인가?
2) 진정한 여가와 휴식이 개인과 기업 생산성에 미치는 영향은 무엇인가?
3) 건강한 일과 삶의 균형을 정착시키기 위한 제도적·문화적 방안을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-다시피': 청자·독자도 널리 아는 일반적 사실('주지하다시피 / 누구나 알다시피')을 환기해 논지의 공감을 높입니다.
2. '-(으)ㄴ 나머지': 과도한 몰두나 집착이 부정적 결과를 낳았음을 서술합니다.
3. 듣기 41~44번(사회·경제 강연 2문항 세트): 1문항(중심 생각) + 2문항(세부 일치)이므로 강연자의 '결론 제언'과 '수치·예외 조건'을 동시에 체크하세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第08课：休闲生活与幸福标准（工作生活平衡）】掌握“-다시피”和“-(으)ㄴ 나머지”，深度撰写弹性工作制与幸福感54题，同步攻克听力41~44题2题组讲座。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 08강】 '-다시피', '-(으)ㄴ 나머지'를 활용해 워라밸·행복의 기준 54번 논술과 듣기 41~44번 사회·경제 강연 세트를 완성합니다.",
      zh: '【TOPIK II 完成篇 08课】掌握“-다시피”“-(으)ㄴ 나머지”，完成幸福观与弹性工作制54题及听力41~44题。',
      en: '【TOPIK II Master Unit 08】 Examine work-life balance and true rest using -다시피 and -(으)ㄴ 나머지 for Listening #41–44 and Writing #54.',
      ja: '【TOPIK II 完成編 第08回】 ワークライフバランスと幸福の基準を「-다시피」「-(으)ㄴ 나머지」で論じ、聴解41〜44番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 08】 Viết luận về cân bằng công việc-cuộc sống với -다시피, -(으)ㄴ 나머지 và luyện Nghe 41–44.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၈】 အလုပ်နှင့်ဘဝ ဟန်ချက်ညီမှု အရေး ၅၄ နှင့် အကြား ၄၁~၄၄ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '자아실현',
        zhMeaning: '自我实现',
        enMeaning: 'self-actualization / self-realization',
        jaMeaning: '自己実現',
        viMeaning: 'khẳng định bản thân, tự hoàn thiện',
        myMeaning: 'မိမိကိုယ်ကို ဖော်ထုတ်အောင်မြင်စေခြင်း',
        topikLevel: 5,
        commonChineseErrorNote: '‘단순 휴식을 넘어 자아실현(自我實現)의 계기로 삼다’ 형태로 여가의 가치를 높게 서술하세요.',
      },
      {
        word: '번아웃',
        zhMeaning: '职业倦怠、身心耗竭',
        enMeaning: 'burnout',
        jaMeaning: 'バーンアウト（燃え尽き症候群）',
        viMeaning: 'kiệt sức, cháy sạch năng lượng',
        myMeaning: 'စိတ်ပင်ပန်းနွမ်းနယ်မှု လွန်ကဲခြင်း',
        topikLevel: 5,
        commonChineseErrorNote: '우리말 표현 ‘소진(消盡) 증후군’과 함께 최근 시사·노동 지문에 빈출됩니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_08_wlb.mp3',
      dictationBlanks: ['주지하다시피', '몰두한 나머지', '자아실현'],
      durationSec: 54,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['다시피', '나머지', '삶의 질', '자아실현'],
      rhetoricStructureGuide: '서론(물질적 풍요와 행복의 역설) ➔ 본론1(과로·번아웃 원인 및 휴식의 생산성 효과) ➔ 본론2(유연근무제·능동적 여가 문화) ➔ 결론(삶의 질 중심 전환)',
      modelAnswer:
        '주지하다시피 현대 사회는 눈부신 경제 성장을 통해 전례 없는 물질적 풍요를 달성했다. 그럼에도 불구하고 많은 이들이 여전히 진정한 행복을 느끼지 못하는데, 이는 치열한 성과 경쟁에 과도하게 몰두한 나머지 정작 자신을 돌볼 시간과 마음의 여유를 상실했기 때문이다. 쉼 없는 장시간 노동은 개인의 심각한 번아웃을 유발할 뿐만 아니라, 집중력 저하로 이어져 장기적으로는 기업의 생산성마저 떨어뜨린다. 반면 충분한 휴식과 주체적인 여가 생활은 지친 심신을 재충전하고 창의적 영감과 자아실현의 기회를 제공한다. 따라서 일과 삶의 균형을 정착시키기 위해서는 제도적 뒷받침과 조직 문화의 변화가 동시에 요구된다. 기업은 출퇴근 시간 중심의 평가에서 벗어나 유연근무제와 성과 중심 문화를 확산해야 하며, 개인 역시 수동적 소비가 아닌 능동적 여가로 삶의 질을 가꾸어야 한다. 진정한 휴식이 보장될 때 비로소 일의 보람과 삶의 행복이 선순환을 이룰 것이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_08?qr=mast_08',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 09강
  {
    blockId: 'blk_topik_mast_09',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_09',
    chapterTitle: '09강: 경제적 불평등과 복지의 역할',
    orderIndex: 9,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 09강: 경제적 불평등과 복지의 역할 (54번 논술 & 읽기 44~47번)',
    koContent: `[실전 54번 논제: 소득 양극화 해소와 복지 정책의 방향]
자산과 소득의 격차가 벌어지는 양극화로 말미암아 계층 간 이동이 어려워지고 사회적 갈등이 깊어지고 있다. 이에 모든 국민에게 동일한 혜택을 주는 '보편적 복지'와 취약 계층에 집중 지원하는 '선별적 복지'를 두고 논쟁이 이어진다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 경제적 양극화가 사회 통합에 미치는 부정적 영향은 무엇인가?
2) 보편적 복지와 선별적 복지의 각각의 장점과 한계는 무엇인가?
3) 지속 가능하고 실효성 있는 복지 정책의 방향을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-(으)로 말미암아': 격식 학술 문장에서 명사 원인을 제시하는 최상급 문어 표현입니다.
2. '-는 바이다': 필자의 확고한 견해나 결론을 격조 높게 마무리합니다. ("~할 필요가 있는 바이다 / ~해야 할 바이다")
3. 읽기 44~47번(시사·사회 장문 2문항 세트): 글의 핵심 논점(찬반/원인)과 세부 진술의 인과 뒤바뀜 함정을 집중 점검하세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第09课：经济不平等与福利政策】掌握“-(으)로 말미암아”与“-는 바이다”，辩证分析普遍福利与选择性福利，攻克阅读44~47题长文2题组。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 09강】 '-(으)로 말미암아', '-는 바이다'를 활용해 소득 양극화·복지 정책 54번 논술과 읽기 44~47번 시사 장문 세트를 정복합니다.",
      zh: '【TOPIK II 完成篇 09课】运用“-(으)로 말미암아”“-는 바이다”，完成福利政策54题及阅读44~47题长文组。',
      en: '【TOPIK II Master Unit 09】 Analyze income polarization and welfare models using -(으)로 말미암아 and -는 바이다 for Reading #44–47 and Writing #54.',
      ja: '【TOPIK II 完成編 第09回】 所得格差と福祉政策を「-(으)로 말미암아」「-는 바이다」で論じ、読解44〜47番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 09】 Phân tích bất bình đẳng và chính sách phúc lợi với -(으)로 말미암아, -는 바이다 cho Đọc 44–47.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၀၉】 ဝင်ငွေကွာဟမှုနှင့် လူမှုဖူလုံရေးမူဝါဒ အရေး ၅၄ နှင့် စာဖတ် ၄၄~၄၇ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '양극화',
        zhMeaning: '两极分化',
        enMeaning: 'polarization',
        jaMeaning: '二極化',
        viMeaning: 'sự phân cực',
        myMeaning: 'အစွန်းနှစ်ဖက် ကွာဟခြင်း',
        topikLevel: 5,
        commonChineseErrorNote: '‘소득 양극화 / 교육 양극화가 심화되다’는 사회·경제 논제 1순위 핵심 어휘입니다.',
      },
      {
        word: '사각지대',
        zhMeaning: '盲区、死角',
        enMeaning: 'blind spot / gap in coverage',
        jaMeaning: '死角地帯・抜け落ちた領域',
        viMeaning: 'điểm mù, vùng bị bỏ sót',
        myMeaning: 'မမြင်ကွယ်ရာ၊ လစ်ဟာနေသောနေရာ',
        topikLevel: 6,
        commonChineseErrorNote: '‘복지 사각지대(死角地帶)를 해소하다’는 제도 개선을 논할 때 6급 수험생이 즐겨 쓰는 명품 연어입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_09_welfare.mp3',
      dictationBlanks: ['양극화로 말미암아', '복지 사각지대', '보편적 복지'],
      durationSec: 55,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['말미암아', '양극화', '사각지대', '바이다'],
      rhetoricStructureGuide: '서론(소득 양극화와 사회 갈등) ➔ 본론1(보편적 vs 선별적 복지의 장단점 비교) ➔ 본론2(혼합형 복지·자립 지원·재정 건전성) ➔ 결론(상생의 복지 제언)',
      modelAnswer:
        '최근 심화되는 소득 양극화로 말미암아 계층 간 위화감이 커지고 사회 통합이 위협받고 있다. 경제적 불평등이 고착화되면 취약 계층은 교육과 기회의 출발선에서부터 소외되어 빈곤이 대물림되는 악순환에 빠진다. 이를 해소하기 위한 복지 방식을 두고 보편적 복지와 선별적 복지가 대립한다. 보편적 복지는 수혜자에 대한 낙인 효과를 없애고 사회적 연대감을 높이는 반면 막대한 재정 부담을 수반한다. 반대로 선별적 복지는 한정된 재원을 꼭 필요한 곳에 집중할 수 있으나, 행정 비용이 크고 지원에서 누락되는 복지 사각지대가 발생하기 쉽다. 따라서 이분법적 논쟁에서 벗어나 두 방식의 장점을 결합한 유연한 전략이 요구되는 바이다. 의료와 기초 교육 등 기본권 영역은 보편적으로 보장하되, 소득 보전과 긴급 생계 지원은 취약 계층에 선별적으로 집중하고 직업 훈련을 통해 자립 기반을 넓혀야 한다. 공정하고 촘촘한 복지야말로 지속 가능한 공동체의 버팀목이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_09?qr=mast_09',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 10강
  {
    blockId: 'blk_topik_mast_10',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_10',
    chapterTitle: '10강: 익명성과 온라인 표현의 자유',
    orderIndex: 10,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 10강: 익명성과 온라인 표현의 자유 (54번 논술 & 듣기 45~48번)',
    koContent: `[실전 54번 논제: 표현의 자유와 사이버 규제의 경계]
인터넷의 익명성은 권력 비판과 소수자의 자유로운 의견 표출을 돕는 순기능이 있다. 반면 익명 뒤에 숨은 악성 댓글과 허위 사실 유포가 심각한 인격권 침해로 이어진다는 비판도 거세다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 온라인 익명성이 민주주의 공론장에 기여하는 긍정적 측면은 무엇인가?
2) 익명성이 악용될 때 발생하는 문제점은 무엇인가?
3) 표현의 자유를 위축시키지 않으면서 건전한 온라인 문화를 정착시킬 방안을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-(으)ㄹ 망정': 앞의 극단적 상황을 감수하더라도 뒤의 원칙만은 결코 포기하지 않겠다는 강한 결의·대조 문형입니다.
2. '-는 한': 특정 조건이 유지되는 범위 내에서 결과가 필연적임을 밝힙니다.
3. 듣기 45~48번(고급 토론·논쟁 2문항 세트): 찬성·반대 토론자의 '반박 근거'와 '공통 인정 부분'을 구분해 메모하세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第10课：匿名性与网络言论自由】掌握6级高难语法“-(으)ㄹ 망정”和“-는 한”，深度思辨言论自由与网络规制边界，同步攻克听力45~48题高级辩论题。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 10강】 '-(으)ㄹ 망정', '-는 한'을 익혀 익명성과 온라인 표현의 자유 54번 논술 및 듣기 45~48번 고급 토론 세트를 정복합니다.",
      zh: '【TOPIK II 完成篇 10课】掌握“-(으)ㄹ 망정”“-는 한”，攻克网络匿名与言论自由54题及听力45~48题辩论组。',
      en: '【TOPIK II Master Unit 10】 Debate online anonymity vs. regulation using -(으)ㄹ 망정 and -는 한 for Listening #45–48 and Writing #54.',
      ja: '【TOPIK II 完成編 第10回】 匿名性と表現の自由を「-(으)ㄹ 망정」「-는 한」で論じ、聴解45〜48番討論セットを攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 10】 Tranh luận về ẩn danh mạng và tự do ngôn luận với -(으)ㄹ 망정, -는 한 cho Nghe 45–48.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၁၀】 အွန်လိုင်းအမည်ဝှက်နှင့် လွတ်လပ်စွာပြောဆိုခွင့် အရေး ၅၄ နှင့် အကြား ၄၅~၄၈ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '공론장',
        zhMeaning: '公共舆论场、公共领域',
        enMeaning: 'public sphere / public forum',
        jaMeaning: '公論場・公共圏',
        viMeaning: 'diễn đàn công luận',
        myMeaning: 'အများပြည်သူ ဆွေးနွေးရာနယ်ပယ်',
        topikLevel: 6,
        commonChineseErrorNote: '‘건전한 온라인 공론장(公論場)을 형성하다’는 미디어·민주주의 논제에서 6급 수준을 입증하는 고급 어휘입니다.',
      },
      {
        word: '자기 검열',
        zhMeaning: '自我审查',
        enMeaning: 'self-censorship',
        jaMeaning: '自己検閲',
        viMeaning: 'tự kiểm duyệt',
        myMeaning: 'မိမိကိုယ်ကို ဆင်ဆာဖြတ်ခြင်း',
        topikLevel: 6,
        commonChineseErrorNote: '과도한 규제의 부작용으로 ‘표현의 자유가 위축되어 자기 검열(自己檢閱)이 심화된다’고 논증할 때 사용합니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_10_anon.mp3',
      dictationBlanks: ['인격권 침해', '자기 검열', '공론장'],
      durationSec: 55,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['망정', '는 한', '인격권', '공론장'],
      rhetoricStructureGuide: '서론(온라인 익명성의 양면성) ➔ 본론1(공론장 순기능 vs 악성 댓글·인격권 침해) ➔ 본론2(사후 엄벌·플랫폼 자정·디지털 시민 교육) ➔ 결론(자유와 책임의 균형)',
      modelAnswer:
        '온라인 공간의 익명성은 개인이 신분 노출에 대한 두려움 없이 자유롭게 목소리를 낼 수 있게 하여 민주적 공론장을 확장하는 데 기여했다. 특히 사회적 약자나 내부 고발자가 부당한 권력을 비판할 때 익명성은 소중한 보호막이 된다. 그러나 익명성의 그늘에 숨은 악성 댓글과 무분별한 인신공격이 방치되는 한, 피해자의 심각한 인격권 침해와 사회적 불신은 끊이지 않을 것이다. 그렇다고 실명제를 전면 강제할 경우 이용자들이 불이익을 우려해 자기 검열에 빠지고 건전한 비판마저 위축될 위험이 크다. 표현의 자유를 보장하기 위해 일부 불편을 감수할망정 타인의 존엄을 짓밟는 폭력까지 용인되어서는 안 된다. 따라서 사전 검열 대신 명예훼손과 혐오 표현에 대한 명확한 사후 법적 책임을 강화하고, 플랫폼의 신속한 삭제 조치와 디지털 시민 윤리 교육을 병행해야 한다. 자유에는 반드시 책임이 따른다는 원칙이 자리 잡을 때 건강한 온라인 공론장이 완성될 것이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_10?qr=mast_10',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 11강
  {
    blockId: 'blk_topik_mast_11',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_11',
    chapterTitle: '11강: 국제 사회의 협력과 기후·환경 연대',
    orderIndex: 11,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 11강: 국제 협력과 기후 연대 (54번 논술 & 읽기 48~50번 최고난도)',
    koContent: `[실전 54번 논제: 기후 위기 대응과 국제 연대의 책임]
기후 변화, 감염병, 난민 문제 등 국경을 초월한 지구촌 위기가 빈발하면서 국제 공조의 중요성이 커지고 있다. 그러나 자국 우선주의와 선진국·개발도상국 간의 책임 분담 갈등으로 실질적 합의가 난항을 겪고 있다. 아래 내용을 중심으로 600~700자의 글을 쓰십시오.
1) 기후 위기 등 지구적 문제 해결에 국제 연대가 필수적인 이유는 무엇인가?
2) 국제 협력이 원활하게 이루어지지 못하는 주된 걸림돌은 무엇인가?
3) 지속 가능한 공존을 위해 국제 사회가 실천해야 할 구체적 연대 방안을 논하시오.

[고급 문법 & L1 번역투 교정 클리닉]
1. '-기에 앞서': 본론에서 결론으로 넘어갈 때 선행되어야 할 핵심 태도를 강조합니다. ("책임을 전가하기에 앞서")
2. '-(으)ㄹ 따름이다': 다른 선택의 여지없이 그 결과뿐임을 격조 있게 종결합니다. ("공멸을 앞당길 따름이다")
3. 읽기 48~50번(최고난도 장문 3문항 세트): ① 글의 목적/주제 ② 밑줄 친 태도/의미 ③ 세부 내용 일치를 문단별 핵심어 매핑으로 한 번에 공략하세요.`,
    zhExplanation:
      '【TOPIK II 完成篇 第11课：国际合作与气候环境联合】掌握“-기에 앞서”和“-(으)ㄹ 따름이다”，撰写全球气候责任分担54题，并攻克最高难度阅读48~50题3题组。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 11강】 '-기에 앞서', '-(으)ㄹ 따름이다'를 활용해 국제 기후 연대 54번 논술과 최고난도 읽기 48~50번 3문항 세트를 완성합니다.",
      zh: '【TOPIK II 完成篇 11课】掌握“-기에 앞서”“-(으)ㄹ 따름이다”，攻克气候合作54题及最高难阅读48~50题。',
      en: '【TOPIK II Master Unit 11】 Argue for global climate solidarity using -기에 앞서 and -(으)ㄹ 따름이다 for Reading #48–50 and Writing #54.',
      ja: '【TOPIK II 完成編 第11回】 国際気候連帯を「-기에 앞서」「-(으)ㄹ 따름이다」で論じ、最難関読解48〜50番を攻略します。',
      vi: '【TOPIK II Hoàn thiện Bài 11】 Luận về hợp tác khí hậu toàn cầu với -기에 앞서, -(으)ㄹ 따름이다 và Đọc 48–50.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၁၁】 နိုင်ငံတကာ ရာသီဥတုပူးပေါင်းဆောင်ရွက်မှု အရေး ၅၄ နှင့် စာဖတ် ၄၈~၅၀ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '국제 공조',
        zhMeaning: '国际协作、国际联动',
        enMeaning: 'international cooperation / coordinated action',
        jaMeaning: '国際協調・国際共助',
        viMeaning: 'hợp tác quốc tế chặt chẽ',
        myMeaning: 'နိုင်ငံတကာ ပူးပေါင်းဆောင်ရွက်မှု',
        topikLevel: 6,
        commonChineseErrorNote: '‘국제 공조(共助) 체계를 구축하다’는 단순 ‘국제 협력’보다 한 단계 격상된 6급 외교·환경 어휘입니다.',
      },
      {
        word: '분담하다',
        zhMeaning: '分担、共同承担',
        enMeaning: 'to share (responsibilities/costs)',
        jaMeaning: '分担する',
        viMeaning: 'chia sẻ gánh nặng, phân chia trách nhiệm',
        myMeaning: 'တာဝန်ခွဲဝေ ထမ်းဆောင်သည်',
        topikLevel: 5,
        commonChineseErrorNote: '‘책임과 비용을 공정하게 분담(分擔)하다’ 형태로 선진국·개도국 갈등 해법을 서술하세요.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_11_global.mp3',
      dictationBlanks: ['국제 공조', '전가하기에 앞서', '앞당길 따름이다'],
      durationSec: 55,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['기에 앞서', '따름이다', '공조', '분담'],
      rhetoricStructureGuide: '서론(국경 초월 위기와 국제 연대 필요) ➔ 본론1(자국 우선주의·책임 분담 갈등) ➔ 본론2(선진국 기술 이전·공정한 분담 체계) ➔ 결론(지속 가능한 지구촌 공존)',
      modelAnswer:
        '지구 온난화와 신종 감염병처럼 국경을 가리지 않는 글로벌 위기가 잇따르면서 국제 공조의 필요성이 어느 때보다 절실하다. 어느 한 국가가 아무리 철저히 대응하더라도 인접국의 협력이 뒷받침되지 않으면 위기를 근본적으로 차단할 수 없기 때문이다. 그럼에도 국제 연대가 난항을 겪는 이유는 각국의 단기적 국익을 앞세운 자국 우선주의와 역사적 책임 분담을 둘러싼 선진국·개발도상국 간의 입장 차이 때문이다. 서로의 이익만 고수하며 책임을 미루는 태도는 결국 인류 전체의 위기를 앞당길 따름이다. 따라서 특정 국가에 책임을 전가하기에 앞서, 경제 발전 단계와 배출 규모를 고려한 공정한 분담 원칙을 수립해야 한다. 특히 선진국은 개발도상국이 친환경 산업으로 전환할 수 있도록 녹색 기술과 재정을 적극 지원하고, 국제기구는 이행 여부를 투명하게 점검해야 한다. 인도주의적 연대와 실질적 공조만이 지구촌의 지속 가능한 공존을 열어 갈 유일한 해법이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_11?qr=mast_11',
    updatedAt: '2026-12-18T22:58:00Z',
  },

  // 12강
  {
    blockId: 'blk_topik_mast_12',
    seriesId: 'hanup_topik_master',
    chapterId: 'ch_mast_12',
    chapterTitle: '12강: TOPIK II 6급 파이널 모의평가',
    orderIndex: 12,
    blockType: 'writing_prompt',
    title: 'TOPIK II 완성편 12강: 6급 파이널 통합 평가 (읽기/듣기 45~50번 & 54번 최종 실전)',
    koContent: `[6급 합격을 확정 짓는 54번 최종 점검 5대 체크리스트]
1. 논제 이탈 금지: 주어진 3개 하위 질문을 각각 독립된 문단(본론1·본론2·결론)에 빠짐없이 배치했는가?
2. 문체 통일: 구어체('-아요/어요', '-습니다', '아주/진짜')를 완전히 배제하고 학술 해라체('-ㄴ다/는다', '-이다')로 통일했는가?
3. L1 번역투 제거: '가장 중요한 일입니다'(X) ➔ '가장 시급한 선결 과제라 할 수 있다'(O)처럼 자연스러운 한국어 연어를 구사했는가?
4. 고급 논술 표지 배치: 서론('주지하다시피 / -(으)ㅁ에 따라'), 본론('-는 반면 / -기 십상이다 / -(으)ㄹ지라도'), 결론('-기에 앞서 / -라 할 수 있다')을 고르게 사용했는가?
5. 분량 준수: 600~700자 원고지 기준을 안정적으로 충족했는가?

[최종 파이널 실전 54번 논제: 기술 혁신 시대의 '느림의 미학'과 성찰]
모든 것이 초고속으로 처리되는 효율 중심 사회에서 '빠름'만이 미덕으로 여겨지고 있다. 그러나 속도 경쟁에 매몰될수록 성찰과 인간적 유대가 약화된다는 지적이 제기된다. '속도 중심 사회의 명암과 성찰의 가치'에 대해 600~700자로 논술하십시오.`,
    zhExplanation:
      '【TOPIK II 完成篇 第12课：6级终极综合模考】汇总阅读45~50题与听力45~50题最高难压轴题型，对照54题6级满分五大清单完成终极实战冲刺。',
    multilingualExplanations: {
      ko: "【TOPIK II 완성편 12강 파이널】 읽기 45~50번 / 듣기 45~50번 고난도 통합 평가와 54번 최종 실전 650자 논술로 TOPIK 6급 합격을 완성합니다.",
      zh: '【TOPIK II 完成篇 12课终极冲刺】攻克阅读45~50题与听力45~50题高难压轴题，完成54题6级终极模考。',
      en: '【TOPIK II Master Unit 12 Final】 Conquer Reading #45–50 & Listening #45–50 top-tier items and complete the final Level-6 Writing #54 mock exam.',
      ja: '【TOPIK II 完成編 第12回ファイナル】 読解45〜50番・聴解45〜50番統合評価と54番最終実戦で6級合格を確定します。',
      vi: '【TOPIK II Hoàn thiện Bài 12 Chung kết】 Tổng ôn Đọc 45–50, Nghe 45–50 và đề thi thử cuối kỳ Viết 54 đạt cấp 6.',
      my: '【TOPIK II ပြီးပြည့်စုံအဆင့် သင်ခန်းစာ ၁၂ နောက်ဆုံးအဆင့်】 စာဖတ် ၄၅~၅၀၊ အကြား ၄၅~၅၀ နှင့် အဆင့် ၆ နောက်ဆုံး အရေး ၅၄ ကို ဖြေဆိုပါ။',
    },
    vocabAnnotations: [
      {
        word: '선결 과제',
        zhMeaning: '先决课题、首要任务',
        enMeaning: 'prerequisite task / top priority',
        jaMeaning: '先決課題',
        viMeaning: 'nhiệm vụ tiên quyết',
        myMeaning: 'ဦးစွာဖြေရှင်းရမည့် အဓိကတာဝန်',
        topikLevel: 6,
        commonChineseErrorNote: '54번 결론부에서 ‘~이야말로 가장 시급한 선결 과제라 할 수 있다’로 마무리하면 6급 학술 문체가 완성됩니다.',
      },
      {
        word: '성찰하다',
        zhMeaning: '省察、深刻反思',
        enMeaning: 'to reflect deeply upon',
        jaMeaning: '省察する・深く振り返る',
        viMeaning: 'tự suy ngẫm, chiêm nghiệm',
        myMeaning: 'နက်နဲစွာ ပြန်လည်သုံးသပ်ဆင်ခြင်သည်',
        topikLevel: 6,
        commonChineseErrorNote: '‘자신을 되돌아보다’의 6급 격식 한자어 표현입니다. (‘삶의 방향을 성찰하다’)',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/mast_12_final.mp3',
      dictationBlanks: ['성찰의 가치', '선결 과제라 할 수 있다', '인간적 유대'],
      durationSec: 56,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['반면', '기 십상이다', '성찰', '선결 과제'],
      rhetoricStructureGuide: '서론(효율·속도 사회의 빛과 그림자) ➔ 본론1(속도 경쟁의 성과 vs 성찰 부재·유대 약화) ➔ 본론2(개인의 성찰 습관 + 사회적 여유 보장) ➔ 결론(선결 과제 제언)',
      modelAnswer:
        '첨단 기술의 발달로 현대 사회는 전례 없는 속도와 효율을 달성했다. 신속한 정보 처리와 생산성 향상은 인류에게 막대한 편의를 제공한 반면, 빠름만을 절대적 미덕으로 여기는 풍조를 낳았다. 이러한 속도 경쟁에 매몰될수록 사람들은 과정의 의미를 음미하기보다 결과에만 집착하게 되어, 깊은 사유와 타인과의 인간적 유대를 상실하기 십상이다. 또한 끊임없는 조급함은 개인의 정신적 소진과 사회적 갈등을 심화시키는 원인이 된다. 물론 현대 사회에서 효율성 자체를 부정할 수는 없으나, 방향에 대한 점검 없이 앞만 보고 달리는 성장은 공허할 따름이다. 따라서 빠른 성취를 추구하기에 앞서, 잠시 멈추어 삶의 방향과 가치를 성찰하는 ‘느림의 미학’을 회복해야 한다. 개인은 일상 속에서 의도적으로 디지털 기기를 내려놓고 사색하는 시간을 가져야 하며, 사회 역시 시행착오와 여유를 포용하는 성숙한 문화를 조성해야 한다. 속도와 성찰의 균형을 되찾는 것이야말로 기술 시대의 인간다운 삶을 지키기 위한 가장 시급한 선결 과제라 할 수 있다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_master/ch_mast_12?qr=mast_12',
    updatedAt: '2026-12-18T22:58:00Z',
  },
];
