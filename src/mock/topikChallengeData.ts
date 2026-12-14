import { AuthoringBlock } from '../types/hanup';

/**
 * 🥉 [3순위 완성] 한업 TOPIK 도전편 (TOPIK II · 3–4급 · 12강)
 * - ch_chal_01 ~ ch_chal_12 출판급 상세 원고 12강 100% 완비
 * - 6개국어 해설(ko/zh/en/ja/vi/my), 중급 필수 어휘 + L1 오류 클리닉, 딕테이션, 51·52·53번 쓰기 루브릭
 * - 12강 전체 실전 51·52·53번 괄호 빈칸 훈련 과제 매핑
 */

export interface ChallengeBlankTask {
  chapterId: string;
  badge: string;
  styleTag: string; // e.g. '쓰기 51번 (-ㅂ니다 격식체)' | '쓰기 52번 (-ㄴ다 기본형)' | '쓰기 53번 (도표 핵심 문장)'
  title: string;
  situation: string;
  sentenceBefore: string;
  sentenceAfter: string;
  placeholder: string;
  acceptedKeywords: string[];
  correctFeedback: string;
  hintFeedback: string;
}

export const TOPIK_CHALLENGE_WRITING5152_TASKS: Record<string, ChallengeBlankTask> = {
  ch_chal_01: {
    chapterId: 'ch_chal_01',
    badge: '01강 쓰기 51번 실전 훈련',
    styleTag: '쓰기 51번 (-ㅂ니다/-십시오 격식체)',
    title: '행사 안내문 공지 빈칸 완성 (-도록 하십시오 / -(으)ㄹ 예정입니다)',
    situation: '상황: 도서관 시설 공사로 인한 임시 휴관 및 재개관 안내문',
    sentenceBefore: '이용객 여러분께 안내 말씀 드립니다. 다음 주 월요일에 열람실 냉방기 수리가 (',
    sentenceAfter: '). 불편하시겠지만 해당 날짜에는 2층 자료실을 이용해 주시기 바랍니다.',
    placeholder: '예: 진행될 예정입니다 / 있을 예정입니다',
    acceptedKeywords: ['진행될 예정입니다', '있을 예정입니다', '실시될 예정입니다', '이루어질 예정입니다'],
    correctFeedback:
      '정답입니다! 👏 쓰기 51번 공고·안내문에서는 격식체 "-ㅂ니다"를 통일해 "진행될 예정입니다 / 있을 예정입니다"처럼 정확히 서술해야 감점이 없습니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: 미래 일정을 안내하는 격식 표현 "-(으)ㄹ 예정입니다"를 활용해 "진행될 예정입니다" 또는 "있을 예정입니다"로 작성하세요.',
  },
  ch_chal_02: {
    chapterId: 'ch_chal_02',
    badge: '02강 쓰기 51번 실전 훈련',
    styleTag: '쓰기 51번 (사과·일정 변경 이메일)',
    title: '부정적 이유·사과 표현 완성 (-느라고 / -는 바람에)',
    situation: '상황: 갑작스러운 교통 체증으로 회의에 늦게 되어 팀장님께 양해를 구할 때',
    sentenceBefore: '팀장님, 죄송합니다. 오는 길에 교통사고가 (',
    sentenceAfter: ') 회의 시간에 15분 정도 늦을 것 같습니다. 너그러운 양해를 부탁드립니다.',
    placeholder: '예: 나는 바람에 / 생기는 바람에',
    acceptedKeywords: ['나는 바람에', '생기는 바람에', '발생하는 바람에', '일어나는 바람에'],
    correctFeedback:
      '정답입니다! 👏 예상치 못한 외부 사건 때문에 부정적 결과가 생겼을 때는 "-는 바람에"를 사용합니다. (※ "-는 바람에"는 과거형 "-았/었는 바람에"로 쓰지 않도록 주의!)',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: 예상치 못한 원인을 나타내는 "-는 바람에"를 결합해 "나는 바람에" 또는 "생기는 바람에"로 써 보세요.',
  },
  ch_chal_03: {
    chapterId: 'ch_chal_03',
    badge: '03강 쓰기 51번 실전 훈련',
    styleTag: '쓰기 51번 (신청·문의 게시판)',
    title: '조건·요청 표현 완성 (-(으)려면 / -기 바랍니다)',
    situation: '상황: 한국어 말하기 대회 참가 신청 방법을 안내할 때',
    sentenceBefore: '이번 말하기 대회에 참가( ',
    sentenceAfter: ' ) 5월 20일까지 학과 누리집에서 신청서를 제출해 주시기 바랍니다.',
    placeholder: '예: 하려면 / 하시려면',
    acceptedKeywords: ['하려면', '하시려면', '하고 싶으시면', '하고자 하시면'],
    correctFeedback:
      '정답입니다! 👏 어떤 목적이나 의도를 달성하기 위한 조건을 제시할 때는 "-(으)려면"을 써서 "참가하려면 / 참가하시려면"이라고 합니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "참가하다" + 의도 조건 "-(으)려면" ➔ "하려면" 또는 높임 "하시려면"',
  },
  ch_chal_04: {
    chapterId: 'ch_chal_04',
    badge: '04강 쓰기 53번 기초① 훈련',
    styleTag: '쓰기 53번 (도표 증감 추이 1문장)',
    title: '중고 거래 이용률 급증 추이 객관 서술 (-ㄴ다 기본형)',
    situation: '자료: 중고 거래 이용률 2020년 22% ➔ 2025년 58% (2배 이상 급증)',
    sentenceBefore: '소비자연구원의 조사 결과에 따르면, 중고 거래 이용률은 2020년 22%에서 2025년 (',
    sentenceAfter: ').',
    placeholder: '예: 58%로 두 배 이상 크게 증가하였다',
    acceptedKeywords: ['58%로', '증가', '늘었다', '상승'],
    correctFeedback:
      '정답입니다! 👏 숫자 뒤 단위 조사 "%로"와 객관적 변화 동사("증가하였다 / 늘었다")를 기본형(-다)으로 완벽하게 결합했습니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: "58%로" + 변화 동사 기본형("증가하였다 / 크게 늘었다")을 반드시 포함해 작성하세요.',
  },
  ch_chal_05: {
    chapterId: 'ch_chal_05',
    badge: '05강 쓰기 52번 실전 훈련',
    styleTag: '쓰기 52번 (-ㄴ다 설명문 빈칸)',
    title: '필연적 결과 서술 (-기 마련이다)',
    situation: '상황: 수면 부족이 면역력 저하로 이어지는 건강 원리를 설명하는 글',
    sentenceBefore: '충분히 잠을 자지 못하면 피로가 쌓여 결국 면역력이 (',
    sentenceAfter: '). 따라서 하루 7시간 이상의 규칙적인 수면이 필수적이다.',
    placeholder: '예: 떨어지기 마련이다 / 약해지기 마련이다',
    acceptedKeywords: ['떨어지기 마련이다', '약해지기 마련이다', '낮아지기 마련이다', '저하되기 마련이다'],
    correctFeedback:
      '정답입니다! 👏 쓰기 52번 설명문에서는 당연하거나 필연적인 결과를 기본형 "-기 마련이다"로 마무리하면 만점 표현으로 인정받습니다.',
    hintFeedback:
      '다시 생각해 보세요! 💡 힌트: "면역력이 떨어지다/약해지다" + 당연한 결과 "-기 마련이다" ➔ "떨어지기 마련이다"',
  },
  ch_chal_06: {
    chapterId: 'ch_chal_06',
    badge: '06강 쓰기 53번 기초② 훈련',
    styleTag: '쓰기 53번 (원그래프 비율 비교)',
    title: '1위 항목과 2위 항목의 비율 비교 문장 (-로 가장 높았다)',
    situation: '자료: 선호 여행 유형 — 힐링·휴양 46%(1위), 미식·체험 32%(2위)',
    sentenceBefore: '선호하는 여행 유형을 살펴보면, 힐링·휴양이 46%로 가장 (',
    sentenceAfter: '), 그 뒤를 이어 미식·체험이 32%를 차지하였다.',
    placeholder: '예: 높았고 / 높았으며 / 많았고',
    acceptedKeywords: ['높았고', '높았으며', '많았고', '많았으며', '높게 나타났고'],
    correctFeedback:
      '정답입니다! 👏 원그래프 1위·2위 비교 공식 "[1위]가 ~%로 가장 높았고, 그 뒤를 이어 [2위]가 ~%를 차지하였다"를 정확히 구현했습니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: 비율이 1위일 때는 "높았고 / 높았으며"로 연결하면 자연스럽습니다.',
  },
  ch_chal_07: {
    chapterId: 'ch_chal_07',
    badge: '07강 쓰기 52번 실전 훈련',
    styleTag: '쓰기 52번 (대인 관계 대조 설명문)',
    title: '추가·포괄 연결 (-(으)ㄹ 뿐만 아니라)',
    situation: '상황: 직장 내 경청의 태도가 업무 효율과 신뢰 형성에 미치는 긍정적 영향',
    sentenceBefore: '상대방의 이야기를 끝까지 경청하면 오해를 줄일 수 (',
    sentenceAfter: ') 동료 간의 깊은 신뢰도 쌓을 수 있다.',
    placeholder: '예: 있을 뿐만 아니라',
    acceptedKeywords: ['있을 뿐만 아니라', '있을뿐더러'],
    correctFeedback:
      '정답입니다! 👏 앞의 장점에 뒤의 장점을 덧붙일 때 "-(으)ㄹ 뿐만 아니라 ~도" 호응 구조를 쓰면 쓰기 52번 문맥 논리 점수를 확실히 확보합니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: "줄일 수 있다" + 추가 연결 "-(으)ㄹ 뿐만 아니라" ➔ "있을 뿐만 아니라"',
  },
  ch_chal_08: {
    chapterId: 'ch_chal_08',
    badge: '08강 쓰기 53번 기초③ 훈련',
    styleTag: '쓰기 53번 (원인·전망 문장화)',
    title: '증가 원인 문장화 공식 (이러한 변화는 ~기 때문이다)',
    situation: '자료: 재활용 분리배출 참여율 상승 원인 — ① 일회용품 규제 강화, ② 시민 의식 향상',
    sentenceBefore: '이러한 변화는 정부의 일회용품 규제가 (',
    sentenceAfter: ') 시민들의 환경 보호 의식이 높아졌기 때문이다.',
    placeholder: '예: 강화되었을 뿐만 아니라 / 강화되고',
    acceptedKeywords: ['강화되고', '강화되었을 뿐만 아니라', '강화되었으며', '강화되어'],
    correctFeedback:
      '정답입니다! 👏 쓰기 53번 원인 두 가지를 한 문장으로 묶을 때 피동 표현("강화되다")과 나열 연결("-고 / -(으)ㄹ 뿐만 아니라")을 결합하면 매우 깔끔합니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: "규제가 강화되다"를 뒤의 "의식이 높아졌기 때문이다"와 자연스럽게 이어 "강화되고" 또는 "강화되었을 뿐만 아니라"로 써 보세요.',
  },
  ch_chal_09: {
    chapterId: 'ch_chal_09',
    badge: '09강 쓰기 52번 실전 훈련',
    styleTag: '쓰기 51·52번 감점 0점 문어체',
    title: '격식 인과 연결 (-(으)므로) & 대조 (-에 비해)',
    situation: '상황: 글로벌 OTT 플랫폼 확산으로 한류 콘텐츠 소비가 급증한 배경 설명',
    sentenceBefore: '글로벌 영상 플랫폼을 통해 전 세계 어디서나 한국 드라마를 쉽게 볼 수 (',
    sentenceAfter: ') 한류 콘텐츠의 해외 파급력이 크게 확대되었다.',
    placeholder: '예: 있게 되었으므로 / 있으므로',
    acceptedKeywords: ['있으므로', '있게 되었으므로', '있기 때문에', '있게 되어'],
    correctFeedback:
      '정답입니다! 👏 문어체 설명문에서 구어체 "-아/어서" 대신 "-(으)므로"를 사용하면 격식성과 어휘 점수가 동시에 상승합니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: "볼 수 있다" + 문어체 원인 연결 "-(으)므로" ➔ "있으므로" 또는 "있게 되었으므로"',
  },
  ch_chal_10: {
    chapterId: 'ch_chal_10',
    badge: '10강 쓰기 53번 실전① 훈련',
    styleTag: '쓰기 53번 (200~300자 전망 마무리)',
    title: '미래 전망 마무리 공식 (앞으로도 ~ 것으로 전망된다)',
    situation: '자료: 이상 기후로 인한 도심 폭우 피해 예방 예산 — 향후 지속 증가 예상',
    sentenceBefore: '전문가들은 기후 변화가 가속화됨에 따라 안전 예방 예산이 앞으로도 꾸준히 (',
    sentenceAfter: ').',
    placeholder: '예: 증가할 것으로 전망된다 / 늘어날 것으로 보인다',
    acceptedKeywords: ['증가할 것으로 전망된다', '늘어날 것으로 전망된다', '증가할 것으로 보인다', '늘어날 것으로 보인다', '확대될 것으로 전망된다'],
    correctFeedback:
      '정답입니다! 👏 쓰기 53번에서 미래 전망이 제시되면 반드시 "-(으)ㄹ 것으로 전망된다 / 보인다" 공식으로 객관적으로 마무리해야 합니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: 전망 마무리 공식 "증가할 것으로 전망된다" 또는 "늘어날 것으로 보인다"를 써 보세요.',
  },
  ch_chal_11: {
    chapterId: 'ch_chal_11',
    badge: '11강 쓰기 52번 실전 훈련',
    styleTag: '쓰기 52번 (심리 실험 보고서 빈칸)',
    title: '부정적 습관·경향 서술 (-기 일쑤이다)',
    situation: '상황: 다수의 의견에 무비판적으로 따르는 동조 심리 실험 결과',
    sentenceBefore: '사람들은 자신의 판단이 옳더라도 주변 다수의 의견과 다르면 쉽게 자신의 생각을 (',
    sentenceAfter: ').',
    placeholder: '예: 바꾸기 일쑤이다 / 포기하기 일쑤이다',
    acceptedKeywords: ['바꾸기 일쑤이다', '포기하기 일쑤이다', '숨기기 일쑤이다', '따르기 일쑤이다'],
    correctFeedback:
      '정답입니다! 👏 바람직하지 않은 행동이 자주 반복되는 심리적 경향을 서술할 때 "-기 일쑤이다"는 3~4급 핵심 고득점 문형입니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: "생각을 바꾸다/포기하다" + 부정적 빈발 "-기 일쑤이다" ➔ "바꾸기 일쑤이다"',
  },
  ch_chal_12: {
    chapterId: 'ch_chal_12',
    badge: '12강 파이널 종합 쓰기 훈련',
    styleTag: '쓰기 53번 실전② (4급 합격 파이널)',
    title: '도표 대조 핵심 표현 (-(으)ㄴ 반면에 / -에 비해)',
    situation: '자료: 온라인 신문 구독률 64%로 급증 vs 종이 신문 구독률 12%로 하락',
    sentenceBefore: '온라인 뉴스 이용률은 64%로 크게 증가한 (',
    sentenceAfter: ') 종이 신문 구독률은 12%로 절반 이하로 줄어들었다.',
    placeholder: '예: 반면에 / 반면',
    acceptedKeywords: ['반면에', '반면'],
    correctFeedback:
      '정답입니다! 👏 상반된 두 수치를 한 문장으로 대조할 때 "-(으)ㄴ 반면에"를 사용하면 4급 합격을 넘어 5급 수준의 응집력을 보여줄 수 있습니다.',
    hintFeedback:
      '다시 확인해 보세요! 💡 힌트: 상반된 두 수치를 대조하는 연결어미 "반면에" 또는 "반면"을 넣어 보세요.',
  },
};

export const TOPIK_CHALLENGE_BLOCKS: AuthoringBlock[] = [
  // 01강
  {
    blockId: 'blk_topik_chal_01',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_01',
    chapterTitle: '01강: 공공시설 이용과 행사 안내',
    orderIndex: 1,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 01강: 공공시설 이용 안내문 & 쓰기 51번 공지 격식체',
    koContent: `[핵심 공고문: 인주시 중앙도서관 하계 특별 연장 운영 안내]
시민 여러분의 독서 문화 증진을 위하여 7월 1일부터 한 달간 종합자료실 운영 시간을 밤 10시까지 연장할 예정입니다.
• 이용 대상: 도서관 회원증을 소지한 시민 누구나
• 준수 사항: 열람실 내 음식물 반입을 삼가시고, 귀중품 및 소지품 보관에 각별히 유의하도록 하십시오.
• 안내 사항: 좌석 예약은 방문 전 모바일 앱을 통해 미리 신청하도록 해야 합니다.

[핵심 문법 클리닉 (3~4급 격식 맥락)]
1. 공고·안내 격식체 '-도록 하십시오 / -도록 해야 합니다': 초급의 단순 지시('-도록 하다')를 넘어, 공식 안내문·규정에서 청자에게 준수 의무를 정중하고 단호하게 전달할 때 사용합니다.
2. '-(으)ㄹ 예정이다': 확정된 공식 행사·공사 일정을 공지할 때 쓰는 쓰기 51번 최빈출 종결 표현입니다.

[실전 시험 공략: 읽기 5~8번 & 쓰기 51번]
• 읽기 5~8번(광고·안내문)은 제목보다 '대상·기간·예외 조건(단, ~제외)'을 먼저 스캔하세요.
• 쓰기 51번 공고문은 문장 끝을 반드시 합쇼체('-ㅂ니다/습니다', '-십시오')로 통일해야 합니다.`,
    zhExplanation:
      '【TOPIK II 挑战篇 第01课：公共设施公告与51题正式体】重点掌握公告语境下的高级指令表达“-도록 하십시오 / -도록 해야 합니다”与日程预告“-(으)ㄹ 예정이다”，突破阅读5~8题与写作51题。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 01강】 공고문·안내문의 격식체('-도록 하십시오 / -도록 해야 합니다')와 '-(으)ㄹ 예정이다'를 익혀 읽기 5~8번과 쓰기 51번 감점을 방지합니다.",
      zh: '【TOPIK II 挑战篇 01课】掌握公告正式体“-도록 하십시오 / -도록 해야 합니다”与“-(으)ㄹ 예정이다”，攻克阅读5~8题及写作51题。',
      en: '【TOPIK II Challenge Unit 01】 Master formal public-notice grammar (-도록 하십시오 / -도록 해야 합니다, -(으)ㄹ 예정이다) for Reading #5–8 and Writing #51.',
      ja: '【TOPIK II 挑戦編 第01回】 公告文の格式表現「-도록 하십시오 / -도록 해야 합니다」と「-(으)ㄹ 예정이다」で読解5〜8番・作文51番を攻略します。',
      vi: '【TOPIK II Thử thách Bài 01】 Làm chủ ngữ pháp thông báo trang trọng (-도록 하십시오, -(으)ㄹ 예정이다) cho Đọc 5–8 và Viết 51.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၁】 အများပြည်သူ ကြေညာစာ သဒ္ဒါ (-도록 하십시오, -(으)ㄹ 예정이다) ဖြင့် စာဖတ် ၅~၈ နှင့် အရေး ၅၁ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '준수 사항',
        zhMeaning: '须遵守事项、规章',
        enMeaning: 'rules to observe / compliance items',
        jaMeaning: '遵守事項',
        viMeaning: 'quy định cần tuân thủ',
        myMeaning: 'လိုက်နာရမည့် စည်းကမ်းချက်များ',
        topikLevel: 3,
        commonChineseErrorNote: '‘준수(遵守)하다’는 법·규칙을 지키는 격식어이며, 구어에서는 ‘지키다’를 씁니다.',
      },
      {
        word: '소지품 유의',
        zhMeaning: '注意随身物品',
        enMeaning: 'mind your personal belongings',
        jaMeaning: '所持品への注意',
        viMeaning: 'chú ý tư trang cá nhân',
        myMeaning: 'ကိုယ်ပိုင်ပစ္စည်းများ ဂရုပြုခြင်း',
        topikLevel: 3,
        commonChineseErrorNote: '‘유의(留意)하다’는 ‘주의하다’의 격식 표현으로, 안내문에서 ‘각별히 유의하도록 하십시오’ 형태로 자주 나옵니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_01_notice.mp3',
      dictationBlanks: ['연장할 예정입니다', '준수 사항', '유의하도록 하십시오'],
      durationSec: 42,
    },
    writingRubric: {
      targetChars: [30, 120],
      requiredKeywords: ['예정입니다', '도록 하십시오'],
      rhetoricStructureGuide: '공고문 격식체(-ㅂ니다/-십시오)를 유지하여 행사 일정과 이용자 준수 사항을 작성하십시오.',
      modelAnswer: '다음 주 수요일에 시설 점검이 진행될 예정입니다. 이용객께서는 사전에 일정을 확인하도록 하십시오.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_01?qr=chal_01',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 02강
  {
    blockId: 'blk_topik_chal_02',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_02',
    chapterTitle: '02강: 거절과 사과, 일정 변경 요청',
    orderIndex: 2,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 02강: 사과·일정 변경 이메일 & 원인 문법(-느라고 vs -는 바람에)',
    koContent: `[핵심 이메일: 세미나 발표 일정 변경 요청]
교수님, 안녕하십니까? 한국어교육학과 김민지입니다.
다름이 아니라 이번 금요일로 예정된 세미나 발표 일정을 부득이하게 변경하고자 연락드렸습니다.
어제 실험 데이터를 정리하느라고 밤을 새운 데다, 오늘 아침 갑작스럽게 고열이 나는 바람에 병원에 다녀왔습니다.
발표 준비에 차질을 빚어 진심으로 죄송합니다. 혹시 다음 주 화요일로 일정을 미룰 수 있을지 너그러운 양해를 구합니다.

[핵심 문법 클리닉: '-느라고' vs '-는 바람에' 완벽 구별]
1. '-느라고': 주어의 의도적 행동(동사만 가능) 때문에 뒤의 부정적 결과 발생. (앞뒤 주어 반드시 동일, 과거 '-았/었느라고' 불가!)
2. '-는 바람에': 예상치 못한 사건·사고(외부 요인) 때문에 뒤의 부정적 결과 발생. (앞뒤 주어 달라도 가능, 과거 '-았/었는 바람에' 불가!)

[실전 시험 공략: 읽기 1~2번 & 듣기 4~8번]
• 읽기 1~2번 괄호 문법에서는 '-느라고'의 주어 일치 제약과 시제 제약을 함정으로 자주 출제합니다.`,
    zhExplanation:
      '【TOPIK II 挑战篇 第02课：道歉改期与负面原因语法】彻底区分高频考点“-느라고”（主观持续动作导致负面结果，前后主语一致）与“-는 바람에”（突发意外导致负面结果），突破阅读1~2题和写作51题。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 02강】 부정적 원인을 나타내는 '-느라고'와 '-는 바람에'의 주어·시제 제약을 완벽히 구분하고 쓰기 51번 사과 이메일을 완성합니다.",
      zh: '【TOPIK II 挑战篇 02课】精准辨析“-느라고”与“-는 바람에”的主语和时态限制，掌握51题道歉改期邮件写法。',
      en: '【TOPIK II Challenge Unit 02】 Distinguish negative-cause connectives -느라고 and -는 바람에 for Reading #1–2, Listening #4–8, and Writing #51 apology emails.',
      ja: '【TOPIK II 挑戦編 第02回】 否定原因の「-느라고」と「-는 바람에」の制約を見分け、読解1〜2番・作文51番のお詫びメールを攻略します。',
      vi: '【TOPIK II Thử thách Bài 02】 Phân biệt rõ -느라고 và -는 바람에 về chủ ngữ và thì cho Đọc 1–2 và Viết 51.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၂】 အနုတ်လက္ခဏာ အကြောင်းပြချက် -느라고 နှင့် -는 바람에 ကွာခြားချက်ကို ကျွမ်းကျင်အောင် လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '양해를 구하다',
        zhMeaning: '请求谅解',
        enMeaning: 'to ask for understanding / pardon',
        jaMeaning: '了解・容赦を求める',
        viMeaning: 'mong nhận được sự thông cảm',
        myMeaning: 'နားလည်ခွင့်လွှတ်ပေးရန် တောင်းပန်သည်',
        topikLevel: 4,
        commonChineseErrorNote: '‘양해(諒解)를 구하다’는 격식 사과 이메일의 핵심 연어(Collocation)입니다. ‘양해를 부탁하다’도 자연스럽습니다.',
      },
      {
        word: '차질을 빚다',
        zhMeaning: '出现差池、受阻',
        enMeaning: 'to cause a setback / disruption',
        jaMeaning: '支障をきたす',
        viMeaning: 'gây trở ngại, trục trặc',
        myMeaning: 'အနှောင့်အယှက် ဖြစ်စေသည်',
        topikLevel: 4,
        commonChineseErrorNote: '‘차질’은 항상 동사 ‘빚다’ 또는 ‘생기다’와 짝을 이룹니다(‘차질을 만들다’ X).',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_02_apology.mp3',
      dictationBlanks: ['정리하느라고', '고열이 나는 바람에', '양해를 구합니다'],
      durationSec: 44,
    },
    writingRubric: {
      targetChars: [30, 120],
      requiredKeywords: ['바람에', '양해'],
      rhetoricStructureGuide: '일정 변경 이유(-느라고/-는 바람에)를 설명하고 정중히 양해를 구하는 51번 이메일 문장을 작성하십시오.',
      modelAnswer: '갑작스러운 출장이 잡히는 바람에 회의에 참석하지 못하게 되어 너그러운 양해를 구합니다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_02?qr=chal_02',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 03강
  {
    blockId: 'blk_topik_chal_03',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_03',
    chapterTitle: '03강: 프로그램 신청·예약과 문의',
    orderIndex: 3,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 03강: 프로그램 신청·환불 규정 & 유사 문법 치환(읽기 3~4번)',
    koContent: `[핵심 안내문: 외국인 유학생 한국 문화 체험 프로그램 모집]
• 접수 기한: 9월 10일(수) 오후 6시까지 (정원 40명 선착순 마감)
• 신청 방법: 본 프로그램에 참여하려면 국제교류처 홈페이지에서 온라인 신청서를 작성하여 제출하기 바랍니다.
• 환불 규정: 행사 3일 전까지 취소할 경우 참가비 전액이 환불되나, 당일 취소 시에는 환불이 불가합니다.

[핵심 문법 클리닉: 읽기 3~4번 유사 문법 치환 공식]
1. '-(으)려면' (= -(으)려고 하면): 의도·목적의 조건.
2. '-기 바란다' (= -아/어 주십시오): 공고문·게시글의 정중한 요청.
3. 자주 출제되는 치환 쌍: '-기 때문에' ↔ '-(으)므로' / '-는 반면에' ↔ '-(으)나' / '-게 되다' ↔ '-도록 하다(주의: 의미 다름!)'

[실전 시험 공략: 듣기 9~12번 이어질 행동]
• 대화 끝부분에서 화자가 '~해야겠어요 / 지금 바로 ~할게요'라고 말한 주체(남자 vs 여자)를 정확히 구분하세요!`,
    zhExplanation:
      '【TOPIK II 挑战篇 第03课：报名咨询与近义语法替换】掌握“-(으)려면”与“-기 바란다”，熟练应对阅读3~4题近义语法替换及听力9~12题后续行动题。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 03강】 신청·예약 조건('-(으)려면')과 요청('-기 바란다'), 그리고 읽기 3~4번 유사 문법 치환 공식 및 듣기 9~12번 화자별 후속 행동 파악 전략을 훈련합니다.",
      zh: '【TOPIK II 挑战篇 03课】掌握报名条件与请求表达，攻克阅读3~4题同义语法替换与听力9~12题后续行动题。',
      en: '【TOPIK II Challenge Unit 03】 Master registration expressions (-(으)려면, -기 바란다) and equivalent grammar swaps for Reading #3–4 & Listening #9–12.',
      ja: '【TOPIK II 挑戦編 第03回】 申込条件「-(으)려면」・依頼「-기 바란다」と読解3〜4番の類似文法置換を攻略します。',
      vi: '【TOPIK II Thử thách Bài 03】 Nắm vững -(으)려면, -기 바란다 và kỹ năng thay thế ngữ pháp đồng nghĩa cho Đọc 3–4.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၃】 -(으)려면, -기 바란다 နှင့် တူညီသော သဒ္ဒါအစားထိုးခြင်း (စာဖတ် ၃~၄) ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '선착순 마감',
        zhMeaning: '先到先得、额满即止',
        enMeaning: 'first-come, first-served closing',
        jaMeaning: '先着順締切',
        viMeaning: 'đóng đăng ký theo thứ tự ưu tiên',
        myMeaning: 'ဦးရာလူစနစ်ဖြင့် ပိတ်သိမ်းခြင်း',
        topikLevel: 3,
        commonChineseErrorNote: '‘선착순(先着順)’은 먼저 도착하거나 신청한 순서대로 받는다는 뜻으로 공고문 단골 어휘입니다.',
      },
      {
        word: '환불 규정',
        zhMeaning: '退款规定',
        enMeaning: 'refund policy',
        jaMeaning: '返金規定',
        viMeaning: 'quy định hoàn tiền',
        myMeaning: 'ငွေပြန်အမ်းခြင်း စည်းမျဉ်း',
        topikLevel: 3,
        commonChineseErrorNote: '‘환불(還拂)하다’는 낸 돈을 돌려받는 것이며, 물건을 바꾸는 ‘교환(交換)’과 구별하세요.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_03_apply.mp3',
      dictationBlanks: ['선착순 마감', '참여하려면', '제출하기 바랍니다'],
      durationSec: 40,
    },
    writingRubric: {
      targetChars: [30, 120],
      requiredKeywords: ['려면', '바랍니다'],
      rhetoricStructureGuide: '신청 조건(-(으)려면)과 기한 내 제출 요청(-기 바랍니다)을 결합해 안내 문장을 작성하십시오.',
      modelAnswer: '장학금을 신청하려면 접수 기한 내에 필수 서류를 모두 제출하기 바랍니다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_03?qr=chal_03',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 04강
  {
    blockId: 'blk_topik_chal_04',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_04',
    chapterTitle: '04강: 소비 생활과 현명한 구매',
    orderIndex: 4,
    blockType: 'writing_prompt',
    title: 'TOPIK II 도전편 04강: 소비 심리·문장 순서 배열(읽기 13~15번) & 쓰기 53번 기초①',
    koContent: `[핵심 지문: 가성비 소비와 중고 거래 확산]
최근 물가가 가파르게 오를수록 합리적인 가격에 높은 만족을 추구하는 '가성비' 소비 심리가 확산되고 있다.
소비자들은 새 제품을 무작정 구매하는 대신에, 중고 거래 플랫폼을 통해 필요한 물건을 알뜰하게 구입한다.
충동구매를 줄이고 꼭 필요한 소비만 실천하려는 이러한 흐름은 젊은 세대를 중심으로 더욱 뚜렷해지고 있다.

[핵심 문법 클리닉]
1. '-는 대신에': 앞의 선택을 하지 않고 그에 상응하는 다른 행동을 취하거나, 앞의 단점을 보상하는 장점을 제시할 때 사용합니다.
2. '-(으)ㄹ수록': 앞의 정도가 심화됨에 따라 뒤의 결과도 비례해 커짐을 나타냅니다.

[실전 시험 공략: 읽기 13~15번 순서 배열 + 쓰기 53번 기초①]
• 읽기 13~15번은 ① 지시어(이/그/이러한) ② 접속부사(그러나/따라서) ③ 시간·인과 고리 3가지만 찾으면 20초 만에 풀립니다.
• 쓰기 53번 기초①: 2020년(22%) ➔ 2025년(58%)처럼 단순 증감 추이는 '[항목]은 2020년 22%에서 2025년 58%로 두 배 이상 크게 증가하였다' 공식으로 씁니다.`,
    zhExplanation:
      '【TOPIK II 挑战篇 第04课：理性消费、句子排序与53题基础①】掌握“-는 대신에”和“-(으)ㄹ수록”，攻克阅读13~15题排序技巧，并学会53题趋势变化首段公式。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 04강】 '-는 대신에'와 '-(으)ㄹ수록'을 익히고, 읽기 13~15번 문장 순서 배열 3단 공식 및 쓰기 53번 증감 추이 1문단 작성을 훈련합니다.",
      zh: '【TOPIK II 挑战篇 04课】掌握“-는 대신에”与“-(으)ㄹ수록”，演练阅读13~15题排序与53题增减趋势第一段写法。',
      en: '【TOPIK II Challenge Unit 04】 Master -는 대신에 and -(으)ㄹ수록, Reading #13–15 sentence ordering, and Writing #53 trend-paragraph basics.',
      ja: '【TOPIK II 挑戦編 第04回】 「-는 대신에」「-(으)ㄹ수록」と読解13〜15番の文配列・作文53番の増減推移基礎を学びます。',
      vi: '【TOPIK II Thử thách Bài 04】 Nắm vững -는 대신에, -(으)ㄹ수록, sắp xếp câu Đọc 13–15 và đoạn xu hướng Viết 53.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၄】 -는 대신에 နှင့် -(으)ㄹ수록၊ စာကြောင်းစီခြင်း (စာဖတ် ၁၃~၁၅) နှင့် အရေး ၅၃ အခြေခံကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '충동구매',
        zhMeaning: '冲动消费、冲动购物',
        enMeaning: 'impulse buying',
        jaMeaning: '衝動買い',
        viMeaning: 'mua sắm bốc đồng',
        myMeaning: 'စိတ်လိုက်မာန်ပါ ဝယ်ယူခြင်း',
        topikLevel: 4,
        commonChineseErrorNote: '‘충동(衝動)구매’의 반대 개념은 ‘계획 소비 / 합리적 소비’입니다.',
      },
      {
        word: '가성비',
        zhMeaning: '性价比',
        enMeaning: 'cost-effectiveness / value for money',
        jaMeaning: 'コスパ（価格対性能比）',
        viMeaning: 'giá cả tương xứng chất lượng',
        myMeaning: 'ဈေးနှုန်းနှင့်တန်သော အရည်အသွေး',
        topikLevel: 3,
        commonChineseErrorNote: '‘가격 대비 성능의 비율’의 줄임말로, 최근 TOPIK 소비·트렌드 지문에 빈출됩니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_04_consume.mp3',
      dictationBlanks: ['오를수록', '구매하는 대신에', '충동구매'],
      durationSec: 45,
    },
    writingRubric: {
      targetChars: [120, 220],
      requiredKeywords: ['조사 결과', '증가하였다'],
      rhetoricStructureGuide: '도입부 공식 + 2020년 22% ➔ 2025년 58% 증감 수치를 기본형(-다)으로 객관 서술하십시오.',
      modelAnswer: '소비자연구원에서 성인 1,000명을 대상으로 중고 거래 이용률 변화를 조사하였다. 그 결과, 이용률은 2020년 22%에서 2025년 58%로 두 배 이상 크게 증가하였다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_04?qr=chal_04',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 05강
  {
    blockId: 'blk_topik_chal_05',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_05',
    chapterTitle: '05강: 건강 관리와 운동 습관',
    orderIndex: 5,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 05강: 건강 원리 지문 빈칸 추론(읽기 16~18번) & 쓰기 52번',
    koContent: `[핵심 설명문: 수면과 면역력 증진의 상관관계]
현대인들은 바쁜 업무와 스마트폰 사용으로 인해 밤늦게까지 깨어 있는 편이다.
그러나 수면 시간이 절대적으로 부족하면 신체 회복이 제대로 이루어지지 않아 면역력이 떨어지기 마련이다.
또한 인스턴트식품 위주의 식습관은 영양 불균형을 초래하므로, 규칙적인 운동과 균형 잡힌 식단을 병행해야 건강을 지킬 수 있다.

[핵심 문법 클리닉]
1. '-기 마련이다': 사물의 이치나 자연의 법칙상 당연히 그렇게 될 수밖에 없음을 나타내는 쓰기 52번 핵심 문형입니다.
2. '-는 편이다': 단정짓지 않고 전반적 성향이나 경향을 부드럽게 서술합니다. (동사 '-는 편이다' / 형용사 '-(으)ㄴ 편이다')

[실전 시험 공략: 읽기 16~18번 & 쓰기 52번]
• 쓰기 52번 설명문은 반드시 기본형('-ㄴ다/는다', '-이다')으로 종결하고, 빈칸 앞뒤의 인과('그래서/따라서')·대조('그러나/반면') 단서를 그대로 번역해 채워야 합니다.`,
    zhExplanation:
      '【TOPIK II 挑战篇 第05课：健康习惯、阅读填空与52题说明文】掌握说明文高频句型“-기 마련이다”（必然会……）与“-는 편이다”，突破阅读16~18题及写作52题基本形“-ㄴ다”规范。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 05강】 '-기 마련이다'와 '-는 편이다'로 읽기 16~18번 빈칸 핵심 표현 추론과 쓰기 52번 기본형(-ㄴ다) 설명문 작성을 완성합니다.",
      zh: '【TOPIK II 挑战篇 05课】掌握“-기 마련이다”与“-는 편이다”，攻克阅读16~18题填空和写作52题说明文。',
      en: '【TOPIK II Challenge Unit 05】 Master -기 마련이다 and -는 편이다 for Reading #16–18 context inference and Writing #52 plain-form essays.',
      ja: '【TOPIK II 挑戦編 第05回】 「-기 마련이다」「-는 편이다」で読解16〜18番の空欄推論と作文52番(-ㄴ다)を攻略します。',
      vi: '【TOPIK II Thử thách Bài 05】 Làm chủ -기 마련이다 và -는 편이다 cho Đọc 16–18 và Viết 52 thể thông thường (-ㄴ다).',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၅】 -기 마련이다 နှင့် -는 편이다 ဖြင့် စာဖတ် ၁၆~၁၈ နှင့် အရေး ၅၂ ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '면역력 증진',
        zhMeaning: '增强免疫力',
        enMeaning: 'boosting immunity',
        jaMeaning: '免疫力の増進',
        viMeaning: 'tăng cường hệ miễn dịch',
        myMeaning: 'ကိုယ်ခံအား မြှင့်တင်ခြင်း',
        topikLevel: 4,
        commonChineseErrorNote: '‘증진(增進)하다’는 건강·복지·교류 등을 더 높이고 발전시킬 때 쓰는 격식 한자어입니다.',
      },
      {
        word: '영양 불균형',
        zhMeaning: '营养失衡',
        enMeaning: 'nutritional imbalance',
        jaMeaning: '栄養の偏り・不均衡',
        viMeaning: 'mất cân bằng dinh dưỡng',
        myMeaning: 'အာဟာရ မညီမျှခြင်း',
        topikLevel: 4,
        commonChineseErrorNote: '‘균형(均衡)’ 앞에 부정 접두사 ‘불(不)-’이 붙은 형태입니다. (‘균형을 이루다’ ↔ ‘불균형을 초래하다’)',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_05_health.mp3',
      dictationBlanks: ['깨어 있는 편이다', '떨어지기 마련이다', '영양 불균형'],
      durationSec: 43,
    },
    writingRubric: {
      targetChars: [40, 120],
      requiredKeywords: ['기 마련이다'],
      rhetoricStructureGuide: '쓰기 52번 기본형(-ㄴ다)을 유지하여 잘못된 생활 습관의 필연적 결과를 설명하십시오.',
      modelAnswer: '규칙적인 운동 없이 오래 앉아만 있으면 체력이 약해지고 각종 질병에 걸리기 마련이다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_05?qr=chal_05',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 06강
  {
    blockId: 'blk_topik_chal_06',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_06',
    chapterTitle: '06강: 여행 트렌드와 여가 문화',
    orderIndex: 6,
    blockType: 'writing_prompt',
    title: 'TOPIK II 도전편 06강: 여가 문화 트렌드(읽기 19~20번) & 쓰기 53번 기초② 원그래프',
    koContent: `[핵심 지문: 패키지 여행에서 체험·힐링 중심으로]
과거에는 여러 관광지를 빠르게 둘러보는 패키지 여행이 인기를 끌었다.
그러나 최근에는 업무 스트레스와 개인 취향의 다양화로 인해, 한 지역에 오래 머물며 쉬는 '힐링 휴가'를 선호하는 경향이 뚜렷하다.
실제로 한국관광연구원의 설문 결과에 따르면, 선호 여행 유형은 힐링·휴양이 46%로 가장 높았고, 체험 중심 여행(32%), 미식 탐방(15%), 쇼핑(7%)이 그 뒤를 이었다.

[핵심 문법 클리닉]
1. '-(으)로 인해(서)': 명사 뒤에 붙어 공식적·객관적 원인을 밝히는 문어체 핵심 표현입니다.
2. '-는 경향이 있다': 사회 트렌드나 설문 통계의 전반적 흐름을 서술할 때 53번과 읽기 지문 모두에서 최빈출됩니다.

[실전 시험 공략: 읽기 19~20번 & 쓰기 53번 기초② 원그래프]
• 읽기 19번은 접속부사(따라서/그러나/게다가/반면), 20번은 글 전체의 중심 내용입니다.
• 원그래프 53번 공식: 1위('~%로 가장 높았고') ➔ 2위('그 뒤를 이어 ~%를 차지하였다') ➔ 하위 항목('~와 ~은 각각 ~%, ~%에 그쳤다').`,
    zhExplanation:
      '【TOPIK II 挑战篇 第06课：旅游趋势、接续副词与53题饼图比较】掌握“-(으)로 인해”和“-는 경향이 있다”，突破阅读19~20题与53题饼图占比排序公式。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 06강】 '-(으)로 인해'와 '-는 경향이 있다'를 익혀 읽기 19~20번(접속부사·중심 내용), 듣기 17~20번, 쓰기 53번 원그래프 비교 공식을 완성합니다.",
      zh: '【TOPIK II 挑战篇 06课】掌握“-(으)로 인해”与“-는 경향이 있다”，攻克阅读19~20题和53题饼图比例比较。',
      en: '【TOPIK II Challenge Unit 06】 Master -(으)로 인해 and -는 경향이 있다 for Reading #19–20, Listening #17–20, and Writing #53 pie-chart comparisons.',
      ja: '【TOPIK II 挑戦編 第06回】 「-(으)로 인해」「-는 경향이 있다」で読解19〜20番と作文53番円グラフ比較を攻略します。',
      vi: '【TOPIK II Thử thách Bài 06】 Nắm vững -(으)로 인해, -는 경향이 있다 cho Đọc 19–20 và biểu đồ tròn Viết 53.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၆】 -(으)로 인해 နှင့် -는 경향이 있다 ဖြင့် စာဖတ် ၁၉~၂၀ နှင့် အရေး ၅၃ စက်ဝိုင်းဇယားကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '체험 중심',
        zhMeaning: '体验为主、注重体验',
        enMeaning: 'experience-centered',
        jaMeaning: '体験中心',
        viMeaning: 'lấy trải nghiệm làm trung tâm',
        myMeaning: 'အတွေ့အကြုံကို အခြေခံသော',
        topikLevel: 3,
        commonChineseErrorNote: '‘~ 중심(中心)’은 ‘관광 중심 / 체험 중심 / 소비자 중심’처럼 복합 명사구로 자주 출제됩니다.',
      },
      {
        word: '힐링 휴가',
        zhMeaning: '疗愈假期、放松度假',
        enMeaning: 'healing / relaxing vacation',
        jaMeaning: 'ヒーリング休暇',
        viMeaning: 'kỳ nghỉ chữa lành',
        myMeaning: 'စိတ်အပန်းဖြေ အားလပ်ရက်',
        topikLevel: 3,
        commonChineseErrorNote: '한국 사회에서 외래어 ‘힐링(healing)’은 ‘심신 치유와 휴식’의 의미로 뉴스·통계 지문에 빈출됩니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_06_travel.mp3',
      dictationBlanks: ['다양화로 인해', '선호하는 경향이', '그 뒤를 이었다'],
      durationSec: 46,
    },
    writingRubric: {
      targetChars: [130, 240],
      requiredKeywords: ['가장 높았고', '차지하였다'],
      rhetoricStructureGuide: '원그래프 1위(46%)~4위(7%) 순위를 비율 비교 공식으로 간결하게 서술하십시오.',
      modelAnswer: '한국관광연구원의 조사 결과, 선호 여행 유형은 힐링·휴양이 46%로 가장 높았고, 그 뒤를 이어 체험 중심 여행이 32%를 차지하였다. 반면 미식 탐방과 쇼핑은 각각 15%, 7%에 그쳤다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_06?qr=chal_06',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 07강
  {
    blockId: 'blk_topik_chal_07',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_07',
    chapterTitle: '07강: 직장 생활과 대인 관계',
    orderIndex: 7,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 07강: 관용 표현·속담 추론(읽기 21~22번) & 쓰기 52번 대조문',
    koContent: `[핵심 지문: 원만한 직장 생활과 상호 배려]
직장은 다양한 세대와 배경을 가진 사람들이 함께 일하는 공간이므로, 상황에 따라 서로의 입장을 존중하는 태도가 필요하다.
만약 의사소통 부재로 오해가 쌓이면 업무 효율이 떨어질 뿐만 아니라 팀 전체의 분위기도 나빠진다.
옛말에 '가는 말이 고와야 오는 말이 곱다'고 했듯이, 작은 배려와 따뜻한 말 한마디가 원만한 인간관계의 출발점이 된다.

[핵심 문법 & 관용어 클리닉 (읽기 21~22번 필수)]
1. '-에 따라': 기준·조건·변화에 비례하거나 달라짐을 나타냅니다.
2. '-(으)ㄹ 뿐만 아니라': 앞의 사실에 더해 뒤의 사실까지 포괄합니다. (뒤 절의 '도/까지'와 호응)
3. TOPIK II 빈출 관용어 5선: 발이 넓다(인맥이 넓다) / 귀가 얇다(남의 말을 쉽게 믿다) / 눈코 뜰 새 없다(매우 바쁘다) / 손이 크다(씀씀이가 넉넉하다) / 입이 무겁다(비밀을 잘 지키다).`,
    zhExplanation:
      '【TOPIK II 挑战篇 第07课：职场沟通、惯用语俗语与52题对比】掌握“-에 따라”与“-(으)ㄹ 뿐만 아니라”，熟记TOPIK高频身体惯用语，拿下阅读21~22题。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 07강】 '-에 따라', '-(으)ㄹ 뿐만 아니라'와 필수 신체 관용어·속담을 정리해 읽기 21~22번과 쓰기 52번 대조 설명문을 정복합니다.",
      zh: '【TOPIK II 挑战篇 07课】掌握“-에 따라”“-(으)ㄹ 뿐만 아니라”与高频惯用语，突破阅读21~22题及写作52题。',
      en: '【TOPIK II Challenge Unit 07】 Master -에 따라, -(으)ㄹ 뿐만 아니라, and high-frequency idioms/proverbs for Reading #21–22 and Writing #52.',
      ja: '【TOPIK II 挑戦編 第07回】 「-에 따라」「-(으)ㄹ 뿐만 아니라」と必須慣用句で読解21〜22番・作文52番を攻略します。',
      vi: '【TOPIK II Thử thách Bài 07】 Nắm vững -에 따라, -(으)ㄹ 뿐만 아니라 và thành ngữ trọng tâm cho Đọc 21–22.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၇】 -에 따라, -(으)ㄹ 뿐만 아니라 နှင့် ဓလေ့စကားပုံများ (စာဖတ် ၂၁~၂၂) ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '의사소통 부재',
        zhMeaning: '缺乏沟通',
        enMeaning: 'lack of communication',
        jaMeaning: '意思疎通の欠如・不在',
        viMeaning: 'thiếu giao tiếp',
        myMeaning: 'ဆက်သွယ်ပြောဆိုမှု မရှိခြင်း',
        topikLevel: 4,
        commonChineseErrorNote: '‘부재(不在)’는 있어야 할 것이 없음을 뜻하는 격식 한자어로, ‘소통 부재 / 책임감 부재’로 자주 쓰입니다.',
      },
      {
        word: '원만한 관계',
        zhMeaning: '融洽的关系',
        enMeaning: 'harmonious relationship',
        jaMeaning: '円満な関係',
        viMeaning: 'mối quan hệ hòa thuận',
        myMeaning: 'သင့်မြတ်ပြေလည်သော ဆက်ဆံရေး',
        topikLevel: 4,
        commonChineseErrorNote: '‘원만(圓滿)하다’는 모나지 않고 부드럽고 조화롭다는 뜻으로 대인관계 지문 단골 형용사입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_07_work.mp3',
      dictationBlanks: ['상황에 따라', '떨어질 뿐만 아니라', '상호 배려'],
      durationSec: 44,
    },
    writingRubric: {
      targetChars: [40, 120],
      requiredKeywords: ['뿐만 아니라'],
      rhetoricStructureGuide: '-(으)ㄹ 뿐만 아니라 ~도 호응 구조를 활용해 직장 내 상호 배려의 두 가지 효과를 쓰십시오.',
      modelAnswer: '동료의 의견을 경청하면 업무 실수가 줄어들 뿐만 아니라 원만한 인간관계도 유지할 수 있다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_07?qr=chal_07',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 08강
  {
    blockId: 'blk_topik_chal_08',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_08',
    chapterTitle: '08강: 환경 오염과 분리배출',
    orderIndex: 8,
    blockType: 'writing_prompt',
    title: 'TOPIK II 도전편 08강: 환경 정책 세부 일치(읽기 9~12번) & 쓰기 53번 기초③ 원인·전망',
    koContent: `[핵심 지문: 일회용품 규제와 자원 재활용률 변화]
탄소 배출을 줄이고 지구를 보호하기 위해서 각 지방자치단체는 일회용품 규제를 단계적으로 강화하고 있다.
이에 따라 카페 내 플라스틱 컵 사용이 크게 제한되었으며, 다회용 컵 보증금 제도가 점차 확대되어 가고 있다.
실제로 재활용 분리배출 참여율이 최근 5년간 34%에서 71%로 두 배 이상 상승했는데, 이러한 변화는 제도적 규제 강화와 시민들의 환경 보호 의식 개선이 맞물렸기 때문이다.

[핵심 문법 클리닉]
1. '-기 위해서': 행위의 뚜렷한 목적을 제시합니다. (명사 뒤에는 '을/를 위해서')
2. '-아/어지다 (피동/상태 변화)': '규제가 강화되다 / 분리배출이 쉬워지다 / 오염이 심해지다'처럼 상태가 저절로 혹은 제도적으로 변함을 서술합니다.

[실전 시험 공략: 읽기 9~12번 & 쓰기 53번 기초③ 원인·전망]
• 읽기 9~12번(도표·기사 일치)은 보기에서 '항상/모두/전혀/가장 적다' 같은 극단적 한정어를 먼저 의심하세요.
• 쓰기 53번 원인 2개 연결 공식: '이러한 변화는 ① ~기 때문이다. 또한 ② ~것도 주요 원인으로 작용하였다.'`,
    zhExplanation:
      '【TOPIK II 挑战篇 第08课：环境保护、细节匹配与53题原因展望】掌握“-기 위해서”和状态变化“-아/어지다”，突破阅读9~12题细节匹配及53题双原因串联公式。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 08강】 '-기 위해서'와 피동·변화 '-아/어지다'를 통해 읽기 9~12번, 듣기 13~16번 일치 유형과 쓰기 53번 원인·전망 문장화를 완성합니다.",
      zh: '【TOPIK II 挑战篇 08课】运用“-기 위해서”与“-아/어지다”，攻克阅读9~12题、听力13~16题及53题原因与展望句型。',
      en: '【TOPIK II Challenge Unit 08】 Master -기 위해서 and passive -아/어지다 for Reading #9–12, Listening #13–16, and Writing #53 cause/outlook sentences.',
      ja: '【TOPIK II 挑戦編 第08回】 「-기 위해서」「-아/어지다」で読解9〜12番・聴解13〜16番と作文53番の原因・展望文を攻略します。',
      vi: '【TOPIK II Thử thách Bài 08】 Nắm vững -기 위해서 và -아/어지다 cho Đọc 9–12, Nghe 13–16 và phần nguyên nhân Viết 53.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၈】 -기 위해서 နှင့် -아/어지다 ဖြင့် စာဖတ် ၉~၁၂ နှင့် အရေး ၅၃ အကြောင်းရင်းရေးသားခြင်းကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '일회용품 규제',
        zhMeaning: '一次性用品管制',
        enMeaning: 'regulation of disposable goods',
        jaMeaning: '使い捨て用品の規制',
        viMeaning: 'quy định hạn chế đồ dùng một lần',
        myMeaning: 'တစ်ခါသုံးပစ္စည်း ကန့်သတ်ချက်',
        topikLevel: 4,
        commonChineseErrorNote: '‘규제(規制)하다’는 법·제도로 제한하는 것이며, ‘규제를 강화하다 ↔ 규제를 완화하다’ 쌍으로 암기하세요.',
      },
      {
        word: '자원 재활용',
        zhMeaning: '资源回收再利用',
        enMeaning: 'resource recycling',
        jaMeaning: '資源リサイクル',
        viMeaning: 'tái chế tài nguyên',
        myMeaning: 'သယံဇာတ ပြန်လည်အသုံးပြုခြင်း',
        topikLevel: 3,
        commonChineseErrorNote: '‘재활용(再活用)’과 ‘분리배출(分離排出)’은 환경 지문과 53번 도표의 핵심 짝꿍 어휘입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_08_env.mp3',
      dictationBlanks: ['보호하기 위해서', '규제가 강화되었으며', '자원 재활용'],
      durationSec: 45,
    },
    writingRubric: {
      targetChars: [130, 230],
      requiredKeywords: ['원인', '기 때문이다'],
      rhetoricStructureGuide: '재활용 참여율 상승의 두 가지 원인(규제 강화 + 시민 의식 향상)을 53번 공식으로 연결하십시오.',
      modelAnswer: '이러한 변화는 일회용품 규제가 강화되었기 때문이다. 또한 시민들의 자원 재활용 의식이 크게 높아진 것도 주요 원인으로 작용하였다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_08?qr=chal_08',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 09강
  {
    blockId: 'blk_topik_chal_09',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_09',
    chapterTitle: '09강: 대중문화와 한류 열풍',
    orderIndex: 9,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 09강: 필자 심정·태도(읽기 23~24번 / 듣기 25~28번) & 51·52번 감점 0점',
    koContent: `[핵심 지문: K-콘텐츠의 글로벌 팬덤과 문화적 파급력]
과거 아시아 일부 지역에 머물렀던 것에 비해서, 오늘날 한국 대중문화는 전 세계가 실시간으로 즐기는 주류 문화로 자리 잡았다.
특히 온라인 동영상 플랫폼을 통해 언어의 장벽이 크게 낮아졌으므로 한국 영화와 드라마의 해외 콘텐츠 수출은 해마다 최고치를 경신하고 있다.
다만 반짝 유행에 그치지 않으려면, 화려한 볼거리뿐 아니라 보편적 공감을 이끌어 내는 탄탄한 서사와 창작 생태계 지원이 병행되어야 할 것이다.

[핵심 문법 클리닉]
1. '-에 비해서': 비교 대상과 대조해 차이점을 뚜렷이 부각합니다. (문어 축약형 '-에 비해')
2. '-(으)므로': 문어체에서 객관적 근거·원인을 제시할 때 쓰며, 뒤 문장에 명령·청유는 올 수 없습니다.

[실전 시험 공략: 읽기 23~24번(심정·태도) & 듣기 25~28번(인터뷰 태도)]
• 심정·태도 어휘 필수 정리: '우려하다(걱정)' / '비판적이다(문제 지적)' / '긍정적으로 평가하다(칭찬)' / '촉구하다(강력 요청)' / '안도하다(안심)'.`,
    zhExplanation:
      '【TOPIK II 挑战篇 第09课：韩流文化、作者态度与51·52题零失误】掌握“-에 비해서”和书面因果“-(으)므로”，熟记阅读23~24题及听力25~28题高频态度词汇。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 09강】 '-에 비해서', '-(으)므로'와 필자·화자의 심정/태도 어휘를 집중 정리해 읽기 23~24번과 듣기 25~28번, 쓰기 51·52번 감점 0점을 달성합니다.",
      zh: '【TOPIK II 挑战篇 09课】掌握“-에 비해서”“-(으)므로”及高频态度词，突破阅读23~24题和听力25~28题。',
      en: '【TOPIK II Challenge Unit 09】 Master -에 비해서, -(으)므로, and attitude vocabulary for Reading #23–24, Listening #25–28, and error-free Writing #51–52.',
      ja: '【TOPIK II 挑戦編 第09回】 「-에 비해서」「-(으)므로」と筆者の態度語彙で読解23〜24番・聴解25〜28番を攻略します。',
      vi: '【TOPIK II Thử thách Bài 09】 Nắm vững -에 비해서, -(으)므로 và từ vựng thái độ cho Đọc 23–24 và Nghe 25–28.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၀၉】 -에 비해서, -(으)므로 နှင့် စာရေးသူသဘောထား ဝေါဟာရများ (စာဖတ် ၂၃~၂၄) ကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '문화적 파급력',
        zhMeaning: '文化影响力、波及力',
        enMeaning: 'cultural ripple effect / impact',
        jaMeaning: '文化的波及力',
        viMeaning: 'sức lan tỏa văn hóa',
        myMeaning: 'ယဉ်ကျေးမှု သက်ရောက်ပျံ့နှံ့မှု',
        topikLevel: 4,
        commonChineseErrorNote: '‘파급력(波及力)’은 한 현상이 주변 분야(관광·음식·언어 등)로 널리 퍼져 미치는 힘을 뜻합니다.',
      },
      {
        word: '콘텐츠 수출',
        zhMeaning: '内容出口、文化产品输出',
        enMeaning: 'content export',
        jaMeaning: 'コンテンツ輸出',
        viMeaning: 'xuất khẩu nội dung văn hóa',
        myMeaning: 'ယဉ်ကျေးမှုအကြောင်းအရာ တင်ပို့ခြင်း',
        topikLevel: 4,
        commonChineseErrorNote: '‘수출(輸出)’ ↔ ‘수입(輸入)’ 대립 쌍과 ‘최고치를 경신하다(기록을 새로 쓰다)’ 표현을 함께 익히세요.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_09_hallyu.mp3',
      dictationBlanks: ['과거에 비해서', '낮아졌으므로', '문화적 파급력'],
      durationSec: 46,
    },
    writingRubric: {
      targetChars: [40, 120],
      requiredKeywords: ['비해', '므로'],
      rhetoricStructureGuide: '과거와 현재를 -에 비해로 대조하고 -(으)므로를 사용해 원인-결과 문어체 문장을 작성하십시오.',
      modelAnswer: '과거에 비해 온라인 플랫폼 접근성이 높아졌으므로 한국 콘텐츠의 글로벌 영향력이 더욱 커졌다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_09?qr=chal_09',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 10강
  {
    blockId: 'blk_topik_chal_10',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_10',
    chapterTitle: '10강: 사건·사고와 기상 뉴스',
    orderIndex: 10,
    blockType: 'writing_prompt',
    title: 'TOPIK II 도전편 10강: 뉴스·보도 담화(듣기 21~24번) & 쓰기 53번 실전① 풀세트',
    koContent: `[핵심 뉴스 대본: 이례적인 집중 호우와 피해 복구 보도]
아나운서: 중부 지방에 이례적인 폭우가 사흘째 이어지는 가운데, 저지대 침수 피해가 잇따르고 있습니다.
기상청은 지반이 크게 약해져 산사태 위험이 높다며, 안전 수칙을 철저히 지켜 줄 것을 당부했습니다.
전문가들은 기후 위기를 방치하다 보면 극한 기상 현상이 일상화될 것이라며, 배수 시설 확충과 신속한 피해 복구 체계 구축을 강조했습니다.

[핵심 문법 클리닉]
1. '-는 가운데': 어떤 배경·상황이 진행되고 있는 도중에 주절의 사건이 일어남을 나타내는 뉴스 보도 최빈출 문형입니다.
2. '-다 보면': 어떤 행동을 계속 반복하거나 방치할 때 자연스럽게 도달하게 되는 결과·경고를 나타냅니다.

[실전 시험 공략: 듣기 21~24번(뉴스 보도) & 쓰기 53번 실전① 200~300자]
• 뉴스 듣기(21~24번)는 첫 문장의 '핵심 사건(무엇이)'과 마지막 문장의 '대책/전망(어떻게 할 것인가)'에 정답이 집중됩니다.
• 쓰기 53번 실전①: 아래 쓰기 탭에서 [도입 ➔ 변화 ➔ 원인 ➔ 전망] 4단계 200~300자 풀세트를 직접 작성하고 AI 53번 전용 루브릭 채점을 받아 보세요!`,
    zhExplanation:
      '【TOPIK II 挑战篇 第10课：气象新闻听力与53题实战①全套写作】掌握新闻高频语法“-는 가운데”与“-다 보면”，攻克听力21~24题新闻播报，并完成200~300字53题完整实战。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 10강】 뉴스 보도 핵심 문형('-는 가운데', '-다 보면')으로 듣기 21~24번을 공략하고, 쓰기 53번 200~300자 실전 풀세트를 완성합니다.",
      zh: '【TOPIK II 挑战篇 10课】掌握新闻语法“-는 가운데”与“-다 보면”，突破听力21~24题及53题200~300字全套写作。',
      en: '【TOPIK II Challenge Unit 10】 Master broadcast news grammar (-는 가운데, -다 보면) for Listening #21–24 and write a full 200–300 char Writing #53 essay.',
      ja: '【TOPIK II 挑戦編 第10回】 ニュース報道文法「-는 가운데」「-다 보면」で聴解21〜24番と作文53番フルセットを攻略します。',
      vi: '【TOPIK II Thử thách Bài 10】 Nắm vững ngữ pháp bản tin (-는 가운데, -다 보면) cho Nghe 21–24 và hoàn thiện bài Viết 53 đầy đủ.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၁၀】 သတင်းသဒ္ဒါ (-는 가운데, -다 보면) ဖြင့် အကြား ၂၁~၂၄ နှင့် အရေး ၅၃ အပြည့်အစုံကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '이례적인 폭우',
        zhMeaning: '罕见的暴雨',
        enMeaning: 'unprecedented heavy rain',
        jaMeaning: '異例の大雨・豪雨',
        viMeaning: 'mưa lớn bất thường',
        myMeaning: 'မကြုံစဖူး မိုးသည်းထန်စွာ ရွာသွန်းမှု',
        topikLevel: 4,
        commonChineseErrorNote: '‘이례적(異例的)’은 전례가 없을 만큼 드물고 예외적이라는 뉴스 단골 어휘입니다.',
      },
      {
        word: '안전 수칙',
        zhMeaning: '安全守则',
        enMeaning: 'safety guidelines / rules',
        jaMeaning: '安全規則',
        viMeaning: 'quy tắc an toàn',
        myMeaning: 'ဘေးကင်းရေး စည်းကမ်းချက်',
        topikLevel: 3,
        commonChineseErrorNote: '‘수칙(守則)’은 반드시 지켜야 할 규칙이며 ‘안전 수칙을 준수하다 / 지키다’로 쓰입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_10_news.mp3',
      dictationBlanks: ['이어지는 가운데', '방치하다 보면', '안전 수칙'],
      durationSec: 47,
    },
    writingRubric: {
      targetChars: [200, 300],
      requiredKeywords: ['조사하였다', '증가하였다', '원인', '전망된다'],
      rhetoricStructureGuide: '도입(조사 기관·주제) ➔ 변화(수치 비교) ➔ 원인(2가지) ➔ 전망(-(으)ㄹ 것으로 전망된다) 4단계 200~300자 풀세트를 작성하십시오.',
      modelAnswer: '인주시 안전연구소에서 최근 5년간 도심 침수 예방 예산 변화를 조사하였다. 그 결과, 예방 예산은 2021년 120억 원에서 2025년 310억 원으로 두 배 이상 크게 증가하였다. 이러한 변화는 이례적인 폭우가 잦아졌기 때문이다. 또한 시민들의 안전 의식이 높아진 것도 주요 원인으로 작용하였다. 앞으로도 기후 변화에 대비해 관련 예산은 꾸준히 확대될 것으로 전망된다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_10?qr=chal_10',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 11강
  {
    blockId: 'blk_topik_chal_11',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_11',
    chapterTitle: '11강: 심리와 인간 행동의 이해',
    orderIndex: 11,
    blockType: 'reading_passage',
    title: 'TOPIK II 도전편 11강: 심리 실험 문장 삽입(읽기 39~41번) & 쓰기 52번 보고서',
    koContent: `[핵심 지문: 동조 심리와 자기 합리화 실험]
인간은 스스로를 합리적인 존재라고 믿지만, 집단 안에서는 다수의 의견에 무비판적으로 따르는 '동조 심리'를 보이기 일쑤이다.
심리학자 애쉬의 선분 길이 비교 실험에서도 참가자들은 명백한 정답을 알고 있었음에도, 주변 사람들이 모두 오답을 말하자 자신의 선택을 바꾸었다.
이 실험은 사회적 압력이 개인의 판단력을 얼마나 쉽게 흔들 수 있는지를 실증적으로 보여 주었다는 점에서 큰 의의가 있다.

[핵심 문법 클리닉]
1. '-는다는 점에서': 어떤 평가나 결론을 내리는 구체적 근거·측면을 짚어 주는 중·고급 핵심 문형입니다.
2. '-기 일쑤이다': 바람직하지 않거나 부정적인 행동이 습관처럼 자주 일어남을 나타냅니다. (긍정적 행동에는 쓰지 않음!)

[실전 시험 공략: 읽기 39~41번 주어진 문장 삽입]
• 주어진 문장의 지시어('이 실험은 / 이러한 태도는')와 연결어('그러나 / 반면')가 받는 앞 문장을 찾으면 삽입 위치(㉠~㉣)가 정확히 떨어집니다.`,
    zhExplanation:
      '【TOPIK II 挑战篇 第11课：心理实验、插句题与52题实验报告】掌握“-는다는 점에서”（从……这一点来看）与“-기 일쑤이다”（动辄、常常），突破阅读39~41题插句题。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 11강】 '-는다는 점에서'와 '-기 일쑤이다'를 익혀 읽기 39~41번 문장 삽입 유형과 쓰기 52번 심리 실험 보고서 빈칸을 완벽히 대비합니다.",
      zh: '【TOPIK II 挑战篇 11课】掌握“-는다는 점에서”与“-기 일쑤이다”，攻克阅读39~41题插句与写作52题实验报告。',
      en: '【TOPIK II Challenge Unit 11】 Master -는다는 점에서 and -기 일쑤이다 for Reading #39–41 sentence insertion and Writing #52 psychology reports.',
      ja: '【TOPIK II 挑戦編 第11回】 「-는다는 점에서」「-기 일쑤이다」で読解39〜41番の文挿入と作文52番心理実験報告を攻略します。',
      vi: '【TOPIK II Thử thách Bài 11】 Nắm vững -는다는 점에서 và -기 일쑤이다 cho Đọc 39–41 chèn câu và Viết 52.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၁၁】 -는다는 점에서 နှင့် -기 일쑤이다 ဖြင့် စာဖတ် ၃၉~၄၁ စာကြောင်းထည့်ခြင်းကို လေ့ကျင့်ပါ။',
    },
    vocabAnnotations: [
      {
        word: '동조 심리',
        zhMeaning: '从众心理',
        enMeaning: 'conformity psychology / herd mentality',
        jaMeaning: '同調心理',
        viMeaning: 'tâm lý đám đông / hùa theo',
        myMeaning: 'အများနောက်လိုက်သည့် စိတ်နေစိတ်ထား',
        topikLevel: 4,
        commonChineseErrorNote: '‘동조(同調)하다’는 남의 의견이나 행동에 그대로 따르는 것으로, TOPIK 심리 지문의 대표 키워드입니다.',
      },
      {
        word: '자기 합리화',
        zhMeaning: '自我合理化',
        enMeaning: 'self-rationalization',
        jaMeaning: '自己合理化',
        viMeaning: 'tự hợp lý hóa',
        myMeaning: 'မိမိကိုယ်ကို မှန်ကန်ကြောင်း ဆင်ခြေပေးခြင်း',
        topikLevel: 4,
        commonChineseErrorNote: '자신의 실수나 잘못된 선택에 그럴듯한 이유를 붙여 정당화하는 심리 방어 기제입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_11_psych.mp3',
      dictationBlanks: ['보이기 일쑤이다', '보여 주었다는 점에서', '동조 심리'],
      durationSec: 45,
    },
    writingRubric: {
      targetChars: [40, 120],
      requiredKeywords: ['다는 점에서', '기 일쑤이다'],
      rhetoricStructureGuide: '심리적 경향(-기 일쑤이다)과 그 의의(-는다는 점에서)를 문어체 기본형(-다)으로 서술하십시오.',
      modelAnswer: '인간은 불확실한 상황에서 다수의 선택을 따르기 일쑤이며, 이 실험은 집단 압력의 영향력을 입증했다는 점에서 의의가 크다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_11?qr=chal_11',
    updatedAt: '2026-12-14T09:55:00Z',
  },

  // 12강
  {
    blockId: 'blk_topik_chal_12',
    seriesId: 'hanup_topik_challenge',
    chapterId: 'ch_chal_12',
    chapterTitle: '12강: 신문 표제어 & 3·4급 파이널',
    orderIndex: 12,
    blockType: 'writing_prompt',
    title: 'TOPIK II 도전편 12강: 신문 기사 제목 추론(읽기 25~27번) & 4급 합격 파이널 모의평가',
    koContent: `[핵심 신문 표제어 해독 공식 (읽기 25~27번 100% 적중)]
신문 제목은 조사를 생략하고 한자어·명사형으로 압축합니다. 아래 빈출 표제어 짝꿍만 알면 읽기 25~27번 6점을 30초 만에 확보할 수 있습니다!
1. 상승·호황: '폭등(갑자기 크게 오름)', '급증', '호조를 보이다(상태가 좋음)', '사상 최대', '돌파(기준을 넘김)'
2. 하락·위기: '폭락(갑자기 크게 떨어짐)', '급감', '난항을 겪다(진행이 어려움)', '제동이 걸리다(멈추거나 막힘)', '비상(긴급 위기)'
3. 대책·변화: '팔 걷어붙이다(적극 나서다)', '시급(매우 급함)', '눈길(관심을 끌다)', '본격화(정식으로 시작됨)'

[실전 시험 공략: 4급 합격을 가르는 최종 체크리스트]
• 읽기 1~27번까지 25분 안에 정확히 돌파하고, 28~41번에서 핵심 문단 중심 풀이로 65점 이상을 확보하세요.
• 쓰기 51번(10점)·52번(10점)·53번(30점) 합계 38점 이상을 목표로, 기본형(-다)과 단위 조사(%로/명으로) 실수를 0건으로 줄이면 TOPIK 4급 합격이 확실합니다!`,
    zhExplanation:
      '【TOPIK II 挑战篇 第12课：新闻标题词典与4级通关终极模考】系统梳理阅读25~27题高频新闻缩略词（폭등/폭락、난항을 겪다、호조를 보이다），完成4级实战终极冲刺。',
    multilingualExplanations: {
      ko: "【TOPIK II 도전편 12강 파이널】 읽기 25~27번 신문 표제어 필수 축약 표현과 쓰기 53번 실전② 최종 모의평가로 TOPIK 4급 합격을 마무리합니다.",
      zh: '【TOPIK II 挑战篇 12课终极冲刺】攻克阅读25~27题新闻标题词与53题终极模考，稳拿TOPIK 4级。',
      en: '【TOPIK II Challenge Unit 12 Final】 Master newspaper headline idioms for Reading #25–27 and complete the final Writing #53 Level-4 mock assessment.',
      ja: '【TOPIK II 挑戦編 第12回ファイナル】 新聞見出し表現（読解25〜27番）と作文53番最終模擬評価で4級合格を確実化します。',
      vi: '【TOPIK II Thử thách Bài 12 Chung kết】 Làm chủ tiêu đề báo chí Đọc 25–27 và đề thi thử cuối kỳ Viết 53 đạt cấp 4.',
      my: '【TOPIK II စိန်ခေါ်မှု သင်ခန်းစာ ၁၂ နောက်ဆုံးအဆင့်】 သတင်းခေါင်းစီး စကားလုံးများ (စာဖတ် ၂၅~၂၇) နှင့် အဆင့် ၄ နောက်ဆုံးစမ်းသပ်စာမေးပွဲကို ဖြေဆိုပါ။',
    },
    vocabAnnotations: [
      {
        word: '난항을 겪다',
        zhMeaning: '遭遇困难、陷入僵局',
        enMeaning: 'to face difficulties / hit a snag',
        jaMeaning: '難航する',
        viMeaning: 'gặp nhiều khó khăn, bế tắc',
        myMeaning: 'အခက်အခဲနှင့် ကြုံတွေ့ရသည်',
        topikLevel: 4,
        commonChineseErrorNote: '‘난항(難航)’은 배가 항해하기 어렵다는 뜻에서 유래해 협상·정책 추진이 어려울 때 신문 제목에 단골로 나옵니다.',
      },
      {
        word: '호조를 보이다',
        zhMeaning: '呈现良好势头',
        enMeaning: 'to show favorable performance / strong growth',
        jaMeaning: '好調を見せる',
        viMeaning: 'cho thấy xu hướng tích cực',
        myMeaning: 'ကောင်းမွန်သော အခြေအနေ ပြသသည်',
        topikLevel: 4,
        commonChineseErrorNote: '‘호조(好調)’는 수출·매출·경기가 순조롭게 잘 풀리는 상태입니다. 반대말은 ‘부진(不振)을 겪다’입니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/chal_12_final.mp3',
      dictationBlanks: ['난항을 겪다', '호조를 보이다', '폭등과 폭락'],
      durationSec: 48,
    },
    writingRubric: {
      targetChars: [200, 300],
      requiredKeywords: ['조사하였다', '반면', '기 때문이다', '전망된다'],
      rhetoricStructureGuide: '온라인 뉴스 이용률(64% 급증)과 종이 신문 구독률(12% 하락)을 대조하고 원인과 전망을 포함한 53번 200~300자 최종 답안을 작성하십시오.',
      modelAnswer: '한국언론진흥재단의 뉴스 매체 이용 현황 조사 결과에 따르면, 온라인 뉴스 이용률은 최근 5년간 38%에서 64%로 크게 증가한 반면 종이 신문 구독률은 29%에서 12%로 절반 이상 줄어들었다. 이러한 변화는 스마트폰 보급 확대로 언제 어디서나 실시간 뉴스를 확인하기 쉬워졌기 때문이다. 앞으로도 디지털 중심의 뉴스 소비 경향은 더욱 심화될 것으로 전망된다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_challenge/ch_chal_12?qr=chal_12',
    updatedAt: '2026-12-14T09:55:00Z',
  },
];
