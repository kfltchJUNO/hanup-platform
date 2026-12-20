/**
 * 📘 한업 TOPIK 준비편 (TOPIK I · 1–2급 · 12강) 6페이지 확장 교재 데이터
 * - 각 강별 명확한 학습 목적 & TOPIK I 70문항(듣기 1~30 / 읽기 31~70) 실전 타겟 매핑
 * - 1~4과(기초 입문) → 5~8과(중반 핵심) → 9~12과(후반 고득점 실전) 단계적 난이도 상승 설계
 * - 단원별 상황 사진 + 확장 대화문 + 문법 공식 카드 2종 + 즉석 기초 연습문제 3문항
 */

export interface PrepGrammarCard {
  pattern: string;
  meaningKo: string;
  meaningEn: string;
  formRule: string;
  examples: [string, string];
  watchOut: string;
}

export interface PrepDrillExercise {
  id: string;
  type: 'vocab_blank' | 'grammar_transform' | 'error_fix';
  typeLabel: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface PrepChapterRichContent {
  chapterId: string;
  chapterNum: number;
  stageNum: 1 | 2 | 3;
  stageLabel: string;
  targetListeningRange: string; // e.g., "듣기 5~6번 (이어질 말)"
  targetReadingRange: string;   // e.g., "읽기 31~33번 (무엇에 대한 이야기)"
  targetProgressStart: number;  // 0~100 visual bar start on TOPIK I 70-item exam
  targetProgressEnd: number;    // 0~100 visual bar end
  learningPurposeKo: string;
  examStrategyTip: string;
  nextPreviewHint: string;
  scenePhotoUrl: string;
  scenePhotoAlt: string;
  sceneCaptionKo: string;
  sceneEmoji: string;
  sceneGradient: string;
  expandedDialogueTitle: string;
  expandedDialogue: { speaker: '여자' | '남자'; line: string }[];
  grammarCards: [PrepGrammarCard, PrepGrammarCard];
  practiceDrills: [PrepDrillExercise, PrepDrillExercise, PrepDrillExercise];
}

export const TOPIK_PREP_RICH_CONTENT: Record<string, PrepChapterRichContent> = {
  ch_prep_01: {
    chapterId: 'ch_prep_01',
    chapterNum: 1,
    stageNum: 1,
    stageLabel: '1단계 · TOPIK I 입문 (기초 점수 확보)',
    targetListeningRange: '듣기 5~6번 (이어질 말 고르기)',
    targetReadingRange: '읽기 31~33번 (주제·소재 찾기)',
    targetProgressStart: 0,
    targetProgressEnd: 12,
    learningPurposeKo:
      '하루 일과·시간·약속 표현을 익혀 TOPIK I 시험의 첫 관문인 [듣기 5~6번 이어질 말]과 [읽기 31~33번 주제 찾기]를 10초 안에 맞히는 것이 목표입니다.',
    examStrategyTip:
      '💡 [3초 공식] 듣기 5~6번은 상대방의 마지막 의문문("몇 시에 만날까요?", "주말에 뭐 해요?")의 시제·동사만 잡으면 정답이 바로 보입니다!',
    nextPreviewHint: '다음 제2회에서는 [듣기 7~10번 장소·목적]과 [읽기 34~39번 괄호 빈칸]을 공략합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '카페에서 친구와 주말 약속을 정하는 모습',
    sceneCaptionKo: '상황 장면: 카페에서 친구와 주말 약속 시간과 장소를 정하고 있어요.',
    sceneEmoji: '☕',
    sceneGradient: 'from-emerald-500 to-teal-600',
    expandedDialogueTitle: '확장 실전 대화: 주말 영화 약속 정하기',
    expandedDialogue: [
      { speaker: '남자', line: '수진 씨, 이번 토요일 오후에 시간 있어요? 같이 영화 볼까요?' },
      { speaker: '여자', line: '좋아요! 토요일 오후 2시는 어때요? 오전에는 아르바이트가 있어요.' },
      { speaker: '남자', line: '그럼 2시에 학교 앞 카페에서 만납시다. 커피를 마시고 극장에 가요.' },
      { speaker: '여자', line: '네, 알겠어요. 늦지 않게 2시 전에 도착할게요!' },
    ],
    grammarCards: [
      {
        pattern: '-(으)ㄹ까요?',
        meaningKo: '상대방에게 함께 하자고 제안하거나 의견을 물을 때',
        meaningEn: 'Shall we ~? / How about ~?',
        formRule: '받침 X → -ㄹ까요? (가다 → 갈까요?) / 받침 O → -을까요? (먹다 → 먹을까요?)',
        examples: [
          '우리 내일 도서관에서 같이 공부할까요?',
          '점심에 김치찌개를 먹을까요?',
        ],
        watchOut: '1인칭 주어(우리/저)와만 함께 쓰며, 상대방의 행동만 묻는 말에는 쓰지 않아요.',
      },
      {
        pattern: '-(으)ㅂ시다 / -아/어요',
        meaningKo: '함께 어떤 행동을 하자고 권유할 때 (청유형)',
        meaningEn: 'Let us ~',
        formRule: '받침 X → -ㅂ시다 (만납시다) / 받침 O → -읍시다 (먹읍시다)',
        examples: [
          '주말에 공원에서 같이 운동합시다.',
          '내일 아침 9시에 지하철역 앞에서 만납시다.',
        ],
        watchOut: '웃어른(교수님, 사장님)께는 "-(으)ㅂ시다" 대신 "-(으)실까요?"가 정중합니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep01_d1',
        type: 'vocab_blank',
        typeLabel: '어휘 빈칸 연습',
        prompt: '오후 3시에 친구와 (          )이 있어서 지금 출발해야 해요.',
        options: ['약속', '날씨', '교실', '지갑'],
        correctIndex: 0,
        explanation: '친구와 만나기로 정한 일은 "약속"입니다.',
      },
      {
        id: 'prep01_d2',
        type: 'grammar_transform',
        typeLabel: '문법 형태 바꾸기',
        prompt: '동사 "먹다"를 제안 표현 "-(으)ㄹ까요?"로 바르게 바꾼 것은?',
        options: ['먹ㄹ까요?', '먹을까요?', '먹읍까요?', '먹을까어요?'],
        correctIndex: 1,
        explanation: '"먹다"는 받침(ㄱ)이 있으므로 "-을까요?"가 붙어 "먹을까요?"가 됩니다.',
      },
      {
        id: 'prep01_d3',
        type: 'error_fix',
        typeLabel: '읽기 31~33번 맛보기',
        prompt: '"아침 7시에 일어납니다. 8시에 버스를 타고 회사에 갑니다." — 무엇에 대한 글입니까?',
        options: ['취미', '하루 일과', '가족 소개', '음식 주문'],
        correctIndex: 1,
        explanation: '시간대별로 일어나는 일(기상, 출근)을 설명하므로 "하루 일과"입니다.',
      },
    ],
  },

  ch_prep_02: {
    chapterId: 'ch_prep_02',
    chapterNum: 2,
    stageNum: 1,
    stageLabel: '1단계 · TOPIK I 입문 (기초 점수 확보)',
    targetListeningRange: '듣기 7~10번 (장소·화제 고르기)',
    targetReadingRange: '읽기 34~39번 (괄호 빈칸 채우기)',
    targetProgressStart: 8,
    targetProgressEnd: 20,
    learningPurposeKo:
      '쇼핑·교환·건강 어휘와 이유 연결어미(-아/어서 vs -(으)니까)를 구별해 [듣기 7~10번 장소 추론]과 [읽기 34~39번 빈칸 문법]을 정확히 맞힙니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 34~39번에서 빈칸 뒤 문장이 "-세요 / -ㅂ시다 / -(으)ㄹ까요?"로 끝나면 100% "-(으)니까"가 정답입니다!',
    nextPreviewHint: '다음 제3회에서는 [듣기 1~4번 그림·그래프]와 [읽기 40~42번 표지판·안내문]을 익힙니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '옷가게에서 쇼핑하고 사이즈를 교환하는 모습',
    sceneCaptionKo: '상황 장면: 백화점 옷가게에서 사이즈가 안 맞는 옷을 교환하고 있어요.',
    sceneEmoji: '🛍️',
    sceneGradient: 'from-teal-500 to-cyan-600',
    expandedDialogueTitle: '확장 실전 대화: 옷가게 사이즈 교환 & 영수증 확인',
    expandedDialogue: [
      { speaker: '여자', line: '어서 오세요, 손님. 무엇을 도와드릴까요?' },
      { speaker: '남자', line: '어제 여기서 바지를 샀는데 좀 작아요. 큰 사이즈로 바꿀 수 있어요?' },
      { speaker: '여자', line: '네, 가능합니다. 영수증 가지고 계세요?' },
      { speaker: '남자', line: '네, 여기 있어요. 그리고 색깔은 검은색으로 바꾸고 싶어요.' },
    ],
    grammarCards: [
      {
        pattern: '-아/어서 (이유·원인)',
        meaningKo: '앞 내용이 뒤 내용의 자연스러운 이유·원인이 될 때',
        meaningEn: 'Because / So (cannot precede imperatives)',
        formRule: 'ㅏ/ㅗ → -아서 (많아서) / 그 외 → -어서 (먹어서) / 하다 → 해서',
        examples: [
          '감기에 걸려서 오늘 학교에 못 갔어요.',
          '이 옷은 디자인이 예뻐서 인기가 많아요.',
        ],
        watchOut: '뒤에 명령(-세요)이나 청유(-ㅂ시다)가 올 수 없고, 앞 절에 과거 "-았/었-"도 쓰지 않습니다!',
      },
      {
        pattern: '-(으)니까 (이유 + 명령·청유)',
        meaningKo: '이유를 말하면서 상대방에게 권유하거나 부탁할 때',
        meaningEn: 'Since / Because (used with imperatives/suggestions)',
        formRule: '받침 X → -니까 (크니까) / 받침 O → -으니까 (작으니까)',
        examples: [
          '날씨가 추우니까 따뜻한 옷을 입으세요.',
          '세일 기간이니까 지금 같이 사러 갑시다.',
        ],
        watchOut: '감사·사과 표현("늦어서 죄송합니다", "도와줘서 고마워요")에는 "-(으)니까" 대신 "-아/어서"를 써야 자연스럽습니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep02_d1',
        type: 'vocab_blank',
        typeLabel: '어휘 빈칸 연습',
        prompt: '어제 산 운동화가 너무 작아서 큰 사이즈로 (          ) 싶어요.',
        options: ['바꾸고', '빌리고', '고치고', '보내고'],
        correctIndex: 0,
        explanation: '물건을 다른 사이즈나 상품으로 교환할 때는 "바꾸다(교환하다)"를 씁니다.',
      },
      {
        id: 'prep02_d2',
        type: 'grammar_transform',
        typeLabel: '읽기 34~39번 문법 빈칸',
        prompt: '비가 많이 (          ) 우산을 꼭 챙겨 가세요.',
        options: ['와서', '오니까', '오는데', '오거나'],
        correctIndex: 1,
        explanation: '뒤 문장이 명령문("챙겨 가세요")이므로 "-아서"가 아닌 "오니까"가 정답입니다.',
      },
      {
        id: 'prep02_d3',
        type: 'error_fix',
        typeLabel: '듣기 7~10번 장소 추론',
        prompt: '"이 셔츠 좀 입어 봐도 돼요? 탈의실은 저쪽입니다." — 이곳은 어디입니까?',
        options: ['우체국', '옷가게', '약국', '은행'],
        correctIndex: 1,
        explanation: '"셔츠", "입어 보다", "탈의실"은 모두 옷가게 핵심 단서 어휘입니다.',
      },
    ],
  },

  ch_prep_03: {
    chapterId: 'ch_prep_03',
    chapterNum: 3,
    stageNum: 1,
    stageLabel: '1단계 · TOPIK I 입문 (기초 점수 확보)',
    targetListeningRange: '듣기 1~4번 (알맞은 그림·질문)',
    targetReadingRange: '읽기 40~42번 (표지판·안내문)',
    targetProgressStart: 16,
    targetProgressEnd: 28,
    learningPurposeKo:
      '교통수단·환승·길 안내 표현을 익혀 TOPIK I에서 가장 자주 나오는 [듣기 1~4번]과 실생활 표지판을 읽는 [읽기 40~42번 안내문]을 확실히 정복합니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 40~42번 안내문 문제는 지문을 처음부터 다 읽지 말고, 보기 1~4번의 숫자(시간·요금·층수)부터 지문과 대조하면 15초 만에 끝납니다!',
    nextPreviewHint: '다음 제4회에서는 식당 주문 표현으로 [듣기 11~14번 대화 핵심]을 공략합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '서울 지하철과 도심 교통 풍경',
    sceneCaptionKo: '상황 장면: 서울 지하철 환승 안내판을 보며 명동역 가는 길을 찾고 있어요.',
    sceneEmoji: '🚇',
    sceneGradient: 'from-sky-500 to-blue-600',
    expandedDialogueTitle: '확장 실전 대화: 지하철 환승과 출구 길 찾기',
    expandedDialogue: [
      { speaker: '남자', line: '저기요, 명동에 가려면 여기서 몇 번 버스를 타야 해요?' },
      { speaker: '여자', line: '지금 퇴근 시간이라서 버스는 길이 많이 막혀요. 지하철이 더 빨라요.' },
      { speaker: '남자', line: '아, 그래요? 그럼 지하철을 타고 어떻게 가요?' },
      { speaker: '여자', line: '여기서 2호선을 타고 가다가 을지로3가역에서 3호선으로 갈아타면 됩니다.' },
    ],
    grammarCards: [
      {
        pattern: '-(으)로 (방향·교통수단)',
        meaningKo: '이동하는 방향이나 이용하는 교통수단을 나타낼 때',
        meaningEn: 'Toward / By (transport)',
        formRule: '받침 X 또는 ㄹ받침 → -로 (지하철로, 왼쪽으로) / 그 외 받침 O → -으로 (오른쪽으로)',
        examples: [
          '앞으로 똑바로 가다가 오른쪽으로 도세요.',
          '공항까지 공항철도로 50분쯤 걸립니다.',
        ],
        watchOut: '"지하철"은 ㄹ 받침이므로 "지하철으로(X)"가 아니라 "지하철로(O)"입니다!',
      },
      {
        pattern: '-(으)면 되다',
        meaningKo: '어떤 일을 하기 위한 간단한 방법이나 조건을 안내할 때',
        meaningEn: 'Just need to ~ / All you have to do is ~',
        formRule: '받침 X → -면 되다 (가면 돼요) / 받침 O → -으면 되다 (앉으면 돼요)',
        examples: [
          '다음 역에서 내려서 4번 출구로 나가면 됩니다.',
          '여기에 이름과 전화번호만 쓰면 돼요.',
        ],
        watchOut: '안내문·길 찾기 문제의 정답 선지로 가장 자주 등장하는 핵심 패턴입니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep03_d1',
        type: 'vocab_blank',
        typeLabel: '어휘 빈칸 연습',
        prompt: '2호선에서 내린 뒤에 4호선으로 (          ) 서울역에 갈 수 있습니다.',
        options: ['갈아타면', '건너면', '기다리면', '도착하면'],
        correctIndex: 0,
        explanation: '다른 노선의 지하철이나 버스로 옮겨 타는 것을 "갈아타다(환승하다)"라고 합니다.',
      },
      {
        id: 'prep03_d2',
        type: 'grammar_transform',
        typeLabel: 'ㄹ받침 조사 구별',
        prompt: '괄호 안에 알맞은 조사를 고르십시오: "서울역에서 지하철(     ) 환승했습니다."',
        options: ['으로', '로', '을', '에서'],
        correctIndex: 1,
        explanation: '"지하철"은 ㄹ 받침으로 끝나므로 "로"가 결합해 "지하철로"가 됩니다.',
      },
      {
        id: 'prep03_d3',
        type: 'error_fix',
        typeLabel: '읽기 40~42번 안내문 확인',
        prompt: '<박물관 안내: 관람료 무료 / 매주 월요일 휴관 / 오전 9시~오후 6시> 맞는 것은?',
        options: ['월요일에도 갈 수 있다.', '입장권을 돈 내고 사야 한다.', '오후 5시에 입장할 수 있다.', '밤 9시까지 문을 연다.'],
        correctIndex: 2,
        explanation: '오전 9시~오후 6시 운영이므로 오후 5시에는 이용 가능합니다(무료·월요일 휴관).',
      },
    ],
  },

  ch_prep_04: {
    chapterId: 'ch_prep_04',
    chapterNum: 4,
    stageNum: 1,
    stageLabel: '1단계 · TOPIK I 입문 (기초 점수 완성)',
    targetListeningRange: '듣기 11~16번 (대화 내용·그림 일치)',
    targetReadingRange: '읽기 34~39번 (형용사·어휘 빈칸)',
    targetProgressStart: 24,
    targetProgressEnd: 35,
    learningPurposeKo:
      '식당 주문·맛 표현과 ㅂ 불규칙 형용사(매운/싱거운)를 마스터해 1단계 입문 영역(듣기 1~16번, 읽기 31~42번)의 기초 점수를 완성합니다.',
    examStrategyTip:
      '💡 [3초 공식] 식당·가게 대화(듣기 15~16번)에서는 "여기서 먹을지 / 포장할지", "몇 인분인지", "덜 맵게 해 달라는지" 3가지 키워드에 귀를 세우세요!',
    nextPreviewHint: '다음 제5회부터는 2단계(중반 핵심)! [듣기 17~21번 · 읽기 43~45번 세부 내용 일치]로 넘어갑니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '다양한 한국 음식과 반찬이 차려진 식당 테이블',
    sceneCaptionKo: '상황 장면: 한국 식당에서 불고기와 비빔밥을 주문하고 반찬을 추가하고 있어요.',
    sceneEmoji: '🍲',
    sceneGradient: 'from-orange-500 to-rose-500',
    expandedDialogueTitle: '확장 실전 대화: 한국 식당에서 주문하고 포장하기',
    expandedDialogue: [
      { speaker: '여자', line: '주문하시겠어요? 오늘은 된장찌개하고 불고기가 인기 많아요.' },
      { speaker: '남자', line: '저는 매운 음식을 잘 못 먹어요. 불고기 1인분하고 공깃밥 하나 주세요.' },
      { speaker: '여자', line: '네, 알겠습니다. 반찬은 더 필요하시면 말씀해 주세요.' },
      { speaker: '남자', line: '감사합니다. 아, 그리고 김밥 한 줄은 집에 가져갈 거니까 포장해 주세요.' },
    ],
    grammarCards: [
      {
        pattern: '-(으)ㄹ래요 (희망·선택)',
        meaningKo: '구어체에서 자신이 무엇을 하고 싶은지 가볍게 선택해 말할 때',
        meaningEn: 'I want to ~ / I will have ~',
        formRule: '받침 X → -ㄹ래요 (마실래요) / 받침 O → -을래요 (먹을래요)',
        examples: [
          '저는 시원한 냉면을 먹을래요.',
          '커피는 안 마시고 녹차를 마실래요.',
        ],
        watchOut: '친구·동료 사이에서 자연스러우며, 격식 있는 자리에서는 "-(으)려고 합니다"를 씁니다.',
      },
      {
        pattern: '형용사 관형형 -(으)ㄴ (ㅂ 불규칙)',
        meaningKo: '형용사가 뒤의 명사를 꾸며 줄 때 (특히 맵다·춥다·덥다)',
        meaningEn: 'Adjective modifier (ㅂ-irregular)',
        formRule: '맵다 → 매운 / 싱겁다 → 싱거운 / 뜨겁다 → 뜨거운 / 춥다 → 추운',
        examples: [
          '매운 떡볶이보다 달콤한 불고기를 좋아해요.',
          '추운 겨울에는 뜨거운 국물이 최고예요.',
        ],
        watchOut: '"좁다(좁은)", "입다(입은)"는 규칙 활용이므로 ㅂ이 바뀌지 않아요!',
      },
    ],
    practiceDrills: [
      {
        id: 'prep04_d1',
        type: 'vocab_blank',
        typeLabel: '어휘 빈칸 연습',
        prompt: '식당에서 다 못 먹은 음식은 집에 가져갈 수 있게 (          ) 달라고 했어요.',
        options: ['포장해', '배달해', '예약해', '계산해'],
        correctIndex: 0,
        explanation: '음식을 싸서 가져가는 것은 "포장하다"입니다.',
      },
      {
        id: 'prep04_d2',
        type: 'grammar_transform',
        typeLabel: 'ㅂ 불규칙 활용',
        prompt: '괄호 안에 알맞은 형태를 고르십시오: "저는 너무 (맵다 →      ) 음식은 못 먹어요."',
        options: ['맵은', '매운', '맵는', '매워은'],
        correctIndex: 1,
        explanation: '"맵다"는 ㅂ 불규칙 형용사이므로 명사 앞에서 "매운"으로 바뀝니다.',
      },
      {
        id: 'prep04_d3',
        type: 'error_fix',
        typeLabel: '의미 대조 확인',
        prompt: '"김치찌개가 너무 맵지 않게 (     ) 맵게 해 주세요." 빈칸에 알맞은 부사는?',
        options: ['더', '덜', '아주', '제일'],
        correctIndex: 1,
        explanation: '정도를 줄여 달라는 뜻이므로 "더(more)"가 아닌 "덜(less)"이 맞습니다.',
      },
    ],
  },

  ch_prep_05: {
    chapterId: 'ch_prep_05',
    chapterNum: 5,
    stageNum: 2,
    stageLabel: '2단계 · TOPIK I 중반 핵심 (2급 합격권 돌파)',
    targetListeningRange: '듣기 17~21번 (대화 중심 내용·세부 일치)',
    targetReadingRange: '읽기 43~45번 (짧은 글 세부 내용 일치)',
    targetProgressStart: 35,
    targetProgressEnd: 46,
    learningPurposeKo:
      '취미·동호회 지문을 통해 TOPIK 2급 당락을 가르는 [듣기 17~21번]과 [읽기 43~45번 내용 일치]에서 함정 선지(안 해 봤다 ↔ 해 봤다)를 걸러내는 눈을 기릅니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 43~45번은 지문의 "-(으)ㄴ 적이 없다(경험 X)"를 보기에서 "자주 한다"로 슬쩍 바꾸는 함정이 단골입니다. 긍정/부정 어미에 동그라미를 치세요!',
    nextPreviewHint: '다음 제6회에서는 날씨·계절 지문으로 [읽기 46~48번 중심 생각 파악]에 도전합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '주말에 공원과 자연에서 사진을 찍으며 여가를 보내는 풍경',
    sceneCaptionKo: '상황 장면: 주말마다 사진 동호회 회원들과 공원에서 풍경 사진을 찍고 있어요.',
    sceneEmoji: '📷',
    sceneGradient: 'from-emerald-600 to-cyan-600',
    expandedDialogueTitle: '확장 실전 대화: 주말 사진 동호회 가입 이야기',
    expandedDialogue: [
      { speaker: '여자', line: '민수 씨, 주말에 보통 뭐 하면서 쉬어요? 요즘 얼굴이 좋아 보여요.' },
      { speaker: '남자', line: '작년부터 사진 동호회에 가입해서 주말마다 공원에 가요.' },
      { speaker: '여자', line: '우와, 멋지네요! 원래 사진을 잘 찍으셨어요?' },
      { speaker: '남자', line: '아니요, 전시회에 가 본 적은 있지만 직접 찍어 본 적은 없었어요. 요즘 음악을 들으면서 산책하고 사진 찍으면 스트레스가 싹 풀려요.' },
    ],
    grammarCards: [
      {
        pattern: '-(으)ㄴ 적이 있다 / 없다',
        meaningKo: '과거에 어떤 일을 해 본 경험이 있는지 없는지 말할 때',
        meaningEn: 'Have / have never experienced ~',
        formRule: '동사 + -아/어 본 적이 있다/없다 (가 본 적이 있다, 먹어 본 적이 없다)',
        examples: [
          '한국에서 한복을 입어 본 적이 있어요.',
          '아직 제주도에 가 본 적이 없어서 꼭 가고 싶어요.',
        ],
        watchOut: '현재 습관("매일 가요")과 과거 경험("가 본 적이 있어요")을 구별하는 문제가 자주 나옵니다.',
      },
      {
        pattern: '-(으)면서',
        meaningKo: '같은 사람이 두 가지 행동을 동시에 할 때',
        meaningEn: 'While doing A, also doing B',
        formRule: '받침 X → -면서 (보면서) / 받침 O → -으면서 (들으면서 ← ㄷ 불규칙)',
        examples: [
          '신나는 음악을 들으면서 공원을 산책해요.',
          '커피를 마시면서 한국어 뉴스를 읽어요.',
        ],
        watchOut: '앞뒤 문장의 주어가 반드시 같아야 하며, "듣다 → 들으면서", "걷다 → 걸으면서"(ㄷ 불규칙)를 꼭 챙기세요!',
      },
    ],
    practiceDrills: [
      {
        id: 'prep05_d1',
        type: 'vocab_blank',
        typeLabel: '어휘 연어(짝꿍) 연습',
        prompt: '취미가 같은 사람들을 만나려고 등산 동호회에 (          ).',
        options: ['가입했어요', '졸업했어요', '취소했어요', '도착했어요'],
        correctIndex: 0,
        explanation: '동호회·모임·클럽에 새로 들어갈 때는 항상 "가입하다"와 짝을 이룹니다.',
      },
      {
        id: 'prep05_d2',
        type: 'grammar_transform',
        typeLabel: 'ㄷ 불규칙 + -(으)면서',
        prompt: '동사 "듣다"에 "-(으)면서"를 붙인 올바른 형태는?',
        options: ['듣으면서', '듣면서', '들으면서', '들면서'],
        correctIndex: 2,
        explanation: '"듣다"는 ㄷ 불규칙 동사이므로 모음 앞에서 ㄷ이 ㄹ로 바뀌어 "들으면서"가 됩니다.',
      },
      {
        id: 'prep05_d3',
        type: 'error_fix',
        typeLabel: '읽기 43~45번 일치 함정 찾기',
        prompt: '"예전에 사진 전시회에 가 본 적은 있지만, 직접 찍어 본 적은 없었다."와 같은 내용은?',
        options: ['사진 전시회에 한 번도 안 갔다.', '전에는 직접 사진을 찍지 않았다.', '어릴 때부터 사진을 잘 찍었다.', '요즘은 사진을 안 찍는다.'],
        correctIndex: 1,
        explanation: '전시회는 가 봤지만(O), 직접 찍어 본 적은 없었다(X) → 2번이 정확합니다.',
      },
    ],
  },

  ch_prep_06: {
    chapterId: 'ch_prep_06',
    chapterNum: 6,
    stageNum: 2,
    stageLabel: '2단계 · TOPIK I 중반 핵심 (2급 합격권 돌파)',
    targetListeningRange: '듣기 17~21번 (일기예보·화자 의도)',
    targetReadingRange: '읽기 46~48번 (글의 중심 생각 고르기)',
    targetProgressStart: 44,
    targetProgressEnd: 55,
    learningPurposeKo:
      '날씨·계절 변화 표현(-아/어지다, -(으)ㄹ 것 같다)을 익혀, 지문 전체의 핵심 요지를 잡는 [읽기 46~48번 중심 생각]을 흔들림 없이 풀어냅니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 46~48번 "중심 생각"은 지문 맨 마지막 1~2문장("그래서 ~해야 합니다 / ~는 것이 좋습니다")에 정답의 80%가 숨어 있습니다!',
    nextPreviewHint: '다음 제7회에서는 높임말·초대 표현으로 [읽기 49~50번 2문항 세트 지문]을 연습합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '사계절 날씨와 맑은 하늘 자연 풍경',
    sceneCaptionKo: '상황 장면: 일기예보를 확인하며 환절기 기온 변화와 우산을 준비하고 있어요.',
    sceneEmoji: '🌦️',
    sceneGradient: 'from-sky-500 to-indigo-600',
    expandedDialogueTitle: '확장 실전 대화: 일기예보와 주말 등산 준비',
    expandedDialogue: [
      { speaker: '남자', line: '마리아 씨, 내일 산에 갈 건데 일기예보 봤어요?' },
      { speaker: '여자', line: '네, 방금 봤어요. 오전에는 맑은데 오후부터 구름이 많아지고 비가 올 것 같대요.' },
      { speaker: '남자', line: '아, 그리고 산 위는 바람이 불어서 더 추워질 것 같아요.' },
      { speaker: '여자', line: '맞아요. 감기에 걸리지 않게 두꺼운 옷하고 작은 우산을 꼭 챙깁시다.' },
    ],
    grammarCards: [
      {
        pattern: '-아/어지다 (상태의 변화)',
        meaningKo: '형용사 뒤에 붙어 시간이 지나며 상태가 점차 바뀔 때',
        meaningEn: 'To become / get + adjective',
        formRule: '춥다 → 추워지다 / 따뜻하다 → 따뜻해지다 / 맑다 → 맑아지다',
        examples: [
          '11월이 되니까 아침저녁으로 날씨가 많이 추워졌어요.',
          '매일 연습하니까 한국어 발음이 점점 좋아지고 있어요.',
        ],
        watchOut: '동사가 아니라 형용사(춥다·좋다·많다 등)와 결합해 상태 변화를 나타냅니다.',
      },
      {
        pattern: '-(으)ㄹ 것 같다 (추측)',
        meaningKo: '근거를 보고 앞으로 일어날 일이나 현재 상태를 추측할 때',
        meaningEn: 'It looks like / I think it will ~',
        formRule: '받침 X → -ㄹ 것 같다 (올 것 같아요) / 받침 O → -을 것 같다 (많을 것 같아요)',
        examples: [
          '하늘이 어두운 것을 보니까 곧 비가 올 것 같아요.',
          '주말이라서 놀이공원에 사람이 많을 것 같아요.',
        ],
        watchOut: '날씨 예보·계획 듣기 문제에서 단골로 나오는 완곡한 추측 표현입니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep06_d1',
        type: 'vocab_blank',
        typeLabel: '어휘 빈칸 연습',
        prompt: '아침에는 춥고 낮에는 더워서 (          )이/가 크니까 건강을 조심하세요.',
        options: ['일교차', '환승', '입장료', '기념품'],
        correctIndex: 0,
        explanation: '하루 중 최고 기온과 최저 기온의 차이를 "일교차"라고 합니다.',
      },
      {
        id: 'prep06_d2',
        type: 'grammar_transform',
        typeLabel: '상태 변화 활용',
        prompt: '"날씨가 춥다"가 점점 변하는 표현으로 바르게 바뀐 것은?',
        options: ['춥아지다', '추워지다', '춥어지다', '추우지다'],
        correctIndex: 1,
        explanation: 'ㅂ 불규칙 "춥다" + "-어지다" → "추워지다"입니다.',
      },
      {
        id: 'prep06_d3',
        type: 'error_fix',
        typeLabel: '읽기 46~48번 중심 생각 맛보기',
        prompt: '"일회용 컵 대신 개인 텀블러를 쓰면 쓰레기를 줄일 수 있다. 작은 실천이 지구를 지킨다." 중심 생각은?',
        options: ['텀블러는 가격이 비싸다.', '작은 환경 보호 습관이 중요하다.', '카페에 가지 말아야 한다.', '쓰레기통을 더 만들어야 한다.'],
        correctIndex: 1,
        explanation: '마지막 문장("작은 실천이 지구를 지킨다")이 글 전체의 중심 생각입니다.',
      },
    ],
  },

  ch_prep_07: {
    chapterId: 'ch_prep_07',
    chapterNum: 7,
    stageNum: 2,
    stageLabel: '2단계 · TOPIK I 중반 핵심 (2급 합격권 돌파)',
    targetListeningRange: '듣기 22~24번 (2문항 세트 · 세부 내용)',
    targetReadingRange: '읽기 49~52번 (2문항 세트 · 빈칸/일치)',
    targetProgressStart: 52,
    targetProgressEnd: 62,
    learningPurposeKo:
      '집들이·초대·높임말(-(으)시-, 드리다)을 익히며, 지문 하나에 문제가 2개 달린 [듣기 22~24번 · 읽기 49~52번 2문항 세트] 풀이 리듬을 몸에 익힙니다.',
    examStrategyTip:
      '💡 [3초 공식] 2문항 세트(읽기 49~52번)는 첫 번째 문제(빈칸)를 풀 때 앞뒤 문장의 접속부사("그래서/그러나/그런데")를 먼저 보면 정답률이 2배 올라갑니다!',
    nextPreviewHint: '다음 제8회에서는 병원·약국 증상 설명으로 [읽기 53~56번 2문항 세트 + 문장 순서]를 공략합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '친구들을 집에 초대해 함께 웃으며 식사하는 집들이 모습',
    sceneCaptionKo: '상황 장면: 새집으로 이사한 친구의 집들이에 세제와 휴지를 선물로 준비했어요.',
    sceneEmoji: '🎁',
    sceneGradient: 'from-amber-500 to-orange-600',
    expandedDialogueTitle: '확장 실전 대화: 집들이 초대와 한국 선물 문화',
    expandedDialogue: [
      { speaker: '남자', line: '수진 씨, 이번 토요일에 친구 집들이에 가는데 뭘 사 가면 좋을까요?' },
      { speaker: '여자', line: '한국에서는 보통 휴지나 세제를 선물해요. 일이 술술 잘 풀리라는 뜻이 있거든요.' },
      { speaker: '남자', line: '오, 재미있는 문화네요! 그럼 예쁜 세제 세트를 사서 드릴게요.' },
      { speaker: '여자', line: '참, 친구 부모님도 계신다고 했으니까 꼭 정중하게 인사드리세요!' },
    ],
    grammarCards: [
      {
        pattern: '-(으)시- (주체 높임)',
        meaningKo: '문장의 주어(할머니, 선생님, 부모님 등)를 높여 말할 때',
        meaningEn: 'Subject honorific',
        formRule: '받침 X → -시- (가시다) / 받침 O → -으시- (읽으시다) / 특수어휘: 드시다·주무시다·계시다',
        examples: [
          '할아버지께서는 매일 아침 공원에서 산책하십니다.',
          '선생님께서 교실에 계십니다.',
        ],
        watchOut: '"먹다 → 드시다", "자다 → 주무시다", "있다 → 계시다" 특수 높임 어휘가 시험 단골입니다!',
      },
      {
        pattern: '-아/어 드리다 (객체 높임)',
        meaningKo: '웃어른을 위해 어떤 행동을 해 줄 때 ("주다"의 높임)',
        meaningEn: 'To do something for an elder/superior',
        formRule: '동사 + -아/어 드리다 (써 드리다, 도와드리다, 말씀드리다)',
        examples: [
          '할머니 생신에 직접 카드를 써 드릴 거예요.',
          '무거운 짐을 제가 들어 드릴까요?',
        ],
        watchOut: '나보다 아랫사람이나 친구에게는 "드리다"가 아니라 "-아/어 주다"를 써야 합니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep07_d1',
        type: 'vocab_blank',
        typeLabel: '특수 높임 어휘',
        prompt: '어머니께서 지금 거실에서 과일을 (          ) 계십니다.',
        options: ['먹고', '드시고', '주무시고', '말씀하고'],
        correctIndex: 1,
        explanation: '"먹다"의 높임 어휘는 "드시다"이므로 "드시고 계십니다"가 바릅니다.',
      },
      {
        id: 'prep07_d2',
        type: 'grammar_transform',
        typeLabel: '주다 vs 드리다',
        prompt: '선생님께 생신 선물을 직접 (          ).',
        options: ['줬어요', '드렸어요', '받으셨어요', '계셨어요'],
        correctIndex: 1,
        explanation: '선생님(웃어른)께 선물을 주는 것이므로 객체 높임 "드렸어요"가 정답입니다.',
      },
      {
        id: 'prep07_d3',
        type: 'error_fix',
        typeLabel: '집들이 문화 내용 일치',
        prompt: '한국에서 집들이 선물로 휴지를 주는 이유로 알맞은 것은?',
        options: ['가격이 가장 비싸서', '일이 휴지처럼 잘 풀리라는 뜻으로', '음식을 만들 때 필요해서', '색깔이 예뻐서'],
        correctIndex: 1,
        explanation: '휴지가 잘 풀리는 것처럼 새집에서 모든 일이 잘 풀리라는 의미가 담겨 있습니다.',
      },
    ],
  },

  ch_prep_08: {
    chapterId: 'ch_prep_08',
    chapterNum: 8,
    stageNum: 2,
    stageLabel: '2단계 · TOPIK I 중반 핵심 (2급 안정권)',
    targetListeningRange: '듣기 22~24번 (2문항 세트 · 행동/이유)',
    targetReadingRange: '읽기 53~58번 (문장 순서 배열 · 2문항 세트)',
    targetProgressStart: 60,
    targetProgressEnd: 70,
    learningPurposeKo:
      '병원·약국 증상 설명과 의무·금지 표현(-아/어야 하다, -(으)면 안 되다)을 익히며, 중반부 최고 난관인 [읽기 57~58번 문장 순서 배열] 풀이법을 체득합니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 57~58번(순서 배열)은 "그래서 / 그런데 / 하지만 / 이처럼" 같은 접속어로 시작하는 문장은 절대 맨 앞(1번)에 올 수 없다는 규칙만 써도 보기가 절반으로 줄어듭니다!',
    nextPreviewHint: '다음 제9회부터는 대망의 3단계(후반 고득점 영역)! [듣기 25~30번 · 읽기 59~70번 장문]을 공략합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '병원 진료실과 약국에서 증상을 상담하는 모습',
    sceneCaptionKo: '상황 장면: 목이 아프고 열이 나서 내과 병원에서 진료를 받고 처방전을 받았어요.',
    sceneEmoji: '🏥',
    sceneGradient: 'from-rose-500 to-pink-600',
    expandedDialogueTitle: '확장 실전 대화: 병원 진료와 약국 복용법 안내',
    expandedDialogue: [
      { speaker: '남자', line: '어디가 불편해서 오셨어요? 열이 좀 있으시네요.' },
      { speaker: '여자', line: '어제 저녁부터 목이 많이 붓고 기침이 계속 나와요.' },
      { speaker: '남자', line: '목감기입니다. 처방전을 드릴 테니 약국에서 약을 받아서 하루 세 번 식후에 드셔야 해요.' },
      { speaker: '여자', line: '네, 알겠습니다. 그런데 찬 물은 마셔도 되나요?' },
      { speaker: '남자', line: '목이 부었으니까 찬 음료를 마시면 안 됩니다. 따뜻한 물을 자주 드세요.' },
    ],
    grammarCards: [
      {
        pattern: '-아/어야 하다 / 되다 (의무)',
        meaningKo: '반드시 해야 하는 의무나 필수 조건을 말할 때',
        meaningEn: 'Must / Have to ~',
        formRule: '먹다 → 먹어야 해요 / 가다 → 가야 해요 / 쉬다 → 쉬어야 해요',
        examples: [
          '이 약은 밥을 먹은 후 30분 뒤에 먹어야 합니다.',
          '열이 높으니까 오늘은 집에서 푹 쉬어야 해요.',
        ],
        watchOut: '병원·공공기관 안내문에서 필수 행동 조건으로 매회 출제됩니다.',
      },
      {
        pattern: '-(으)면 안 되다 (금지)',
        meaningKo: '규칙·건강상 절대 해서는 안 되는 일을 금지할 때',
        meaningEn: 'Must not / Should not ~',
        formRule: '받침 X → -면 안 되다 (마시면 안 돼요) / 받침 O → -으면 안 되다 (먹으면 안 돼요)',
        examples: [
          '감기약을 먹을 때는 술을 마시면 안 됩니다.',
          '병원 안에서는 큰 소리로 통화하면 안 돼요.',
        ],
        watchOut: '허가 표현("-아/어도 되다")과 정반대 의미이므로 문제에서 바꿔치기 함정을 조심하세요!',
      },
    ],
    practiceDrills: [
      {
        id: 'prep08_d1',
        type: 'vocab_blank',
        typeLabel: '병원 필수 어휘',
        prompt: '의사 선생님께 받은 (          )을/를 약국에 내고 감기약을 샀어요.',
        options: ['처방전', '영수증', '초대장', '시간표'],
        correctIndex: 0,
        explanation: '병원에서 의사에게 받아 약국에 제출하는 종이는 "처방전"입니다.',
      },
      {
        id: 'prep08_d2',
        type: 'grammar_transform',
        typeLabel: '금지 vs 허가 구별',
        prompt: '"약이 아주 졸리니까 약을 먹고 운전(          )." 빈칸에 알맞은 것은?',
        options: ['해도 됩니다', '하면 안 됩니다', '해야 합니다', '할 수 있습니다'],
        correctIndex: 1,
        explanation: '졸린 약을 먹고 운전하는 것은 위험하므로 금지 표현 "하면 안 됩니다"가 맞습니다.',
      },
      {
        id: 'prep08_d3',
        type: 'error_fix',
        typeLabel: '읽기 57~58번 순서 배열 연습',
        prompt: '(가) 그래서 병원에 가서 진료를 받았다. (나) 어제부터 머리가 아프고 열이 났다. 올바른 순서는?',
        options: ['(가) → (나)', '(나) → (가)', '둘 다 가능하다', '알 수 없다'],
        correctIndex: 1,
        explanation: '"그래서"로 시작하는 (가)는 결과이므로 원인인 (나) 뒤에 와야 합니다: (나) → (가).',
      },
    ],
  },

  ch_prep_09: {
    chapterId: 'ch_prep_09',
    chapterNum: 9,
    stageNum: 3,
    stageLabel: '3단계 · TOPIK I 후반 고득점 (180점+ 완성)',
    targetListeningRange: '듣기 25~28번 (긴 대화·공지 2문항 세트)',
    targetReadingRange: '읽기 59~62번 (문장 삽입 · 장문 빈칸)',
    targetProgressStart: 68,
    targetProgressEnd: 78,
    learningPurposeKo:
      '지금부터는 TOPIK I 후반부 고배점 문항(듣기 25~28번 · 읽기 59~62번) 타겟입니다! 학교 공지와 평서형 간접화법(-다고 하다)을 익혀 긴 문장의 핵심 정보를 놓치지 않습니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 59~60번(주어진 문장 들어갈 곳 찾기)은 주어진 문장 안의 지시어("이것 / 그때 / 그러나 / 그래서")가 바로 앞 문장의 어떤 단어를 가리키는지 연결하면 정답이 딱 꽂힙니다!',
    nextPreviewHint: '다음 제10회에서는 공공기관 안내문으로 [듣기 27~28번 · 읽기 63~64번 실용 장문]을 정복합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '대학교 강의실과 캠퍼스에서 공부하는 유학생들',
    sceneCaptionKo: '상황 장면: 대학 한국어 수업 공지사항을 확인하고 발표 일정을 친구에게 전하고 있어요.',
    sceneEmoji: '🎓',
    sceneGradient: 'from-indigo-500 to-violet-600',
    expandedDialogueTitle: '확장 실전 대화: 수업 변경 공지와 과제 전달',
    expandedDialogue: [
      { speaker: '여자', line: '마이클 씨, 방금 교수님께서 보내신 문자 봤어요? 내일 수업 장소가 바뀌었대요.' },
      { speaker: '남자', line: '정말요? 원래 301호였는데 어디로 바뀌었다고 해요?' },
      { speaker: '여자', line: '301호에서 에어컨 수리를 해서 405호로 옮겼다고 해요. 그리고 발표 과제도 다음 주까지 제출하래요.' },
      { speaker: '남자', line: '아, 알려 줘서 정말 고마워요! 하마터면 내일 301호로 갈 뻔했네요.' },
    ],
    grammarCards: [
      {
        pattern: '-ㄴ/는다고 하다 · -다고 하다 (평서형 간접화법)',
        meaningKo: '다른 사람이나 공지에서 들은 사실을 그대로 전달할 때',
        meaningEn: 'Someone said that ~ (declarative indirect speech)',
        formRule: '동사 현재: -ㄴ/는다고 해요 / 형용사: -다고 해요 / 과거: -았/었다고 해요',
        examples: [
          '교수님께서 내일 시험이 어렵지 않다고 하셨어요.',
          '일기예보에서 내일 눈이 많이 온다고 해요.',
        ],
        watchOut: '1~2급에서는 먼저 평서형("-다고 해요 / -대요")의 의미를 정확히 알아듣는 것이 핵심입니다!',
      },
      {
        pattern: '-(으)ㄹ 뻔하다 / -기 전에',
        meaningKo: '어떤 일이 일어날 뻔했으나 다행히 안 일어난 상황 및 시간 순서',
        meaningEn: 'Almost happened / Before doing ~',
        formRule: '놓치다 → 놓칠 뻔했어요 / 시작하다 → 시작하기 전에',
        examples: [
          '알람을 못 들어서 수업에 늦을 뻔했어요.',
          '발표를 시작하기 전에 자료를 한 번 더 확인하세요.',
        ],
        watchOut: '후반부 듣기(25~28번)에서 화자의 안도감이나 순서를 묻는 문항에 자주 등장합니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep09_d1',
        type: 'vocab_blank',
        typeLabel: '학교생활 어휘',
        prompt: '이번 금요일까지 한국 문화에 대한 보고서를 교수님께 (          ) 합니다.',
        options: ['제출해야', '주문해야', '환승해야', '예매해야'],
        correctIndex: 0,
        explanation: '과제·보고서·서류를 낼 때는 "제출하다"를 사용합니다.',
      },
      {
        id: 'prep09_d2',
        type: 'grammar_transform',
        typeLabel: '평서형 간접화법 인지',
        prompt: '친구가 "내일 도서관에 가요."라고 말했습니다. 이를 바르게 전달한 문장은?',
        options: ['친구가 내일 도서관에 간다고 해요.', '친구가 내일 도서관에 가자고 해요.', '친구가 내일 도서관에 가라고 해요.', '친구가 내일 도서관에 가냐고 해요.'],
        correctIndex: 0,
        explanation: '평서문("가요")을 전달할 때는 동사 현재형 "-ㄴ다고 해요(간다고 해요)"를 씁니다.',
      },
      {
        id: 'prep09_d3',
        type: 'error_fix',
        typeLabel: '읽기 59~60번 문장 삽입 힌트',
        prompt: '주어진 문장: "하지만 비가 너무 많이 와서 소풍이 취소되었다." 이 문장은 어디에 들어가야 자연스러울까요?',
        options: ['글의 맨 첫 문장', '"주말에 소풍을 가기로 했다." 바로 뒤', '"집에서 영화를 봤다." 바로 뒤', '글의 제목 자리'],
        correctIndex: 1,
        explanation: '"하지만(역접)"으로 소풍 계획과 반대되는 결과(취소)를 연결하므로 소풍 계획 문장 바로 뒤가 맞습니다.',
      },
    ],
  },

  ch_prep_10: {
    chapterId: 'ch_prep_10',
    chapterNum: 10,
    stageNum: 3,
    stageLabel: '3단계 · TOPIK I 후반 고득점 (180점+ 완성)',
    targetListeningRange: '듣기 27~28번 (안내 방송·인터뷰 2문항)',
    targetReadingRange: '읽기 63~64번 (안내문·공지 장문 2문항)',
    targetProgressStart: 76,
    targetProgressEnd: 86,
    learningPurposeKo:
      '도서관·우체국·은행 같은 공공기관 규칙과 안내문 구조를 익혀, 후반부 실용 장문인 [듣기 27~28번 안내 방송]과 [읽기 63~64번 목적·일치]를 100% 득점합니다.',
    examStrategyTip:
      '💡 [3초 공식] 읽기 63~64번은 1번 문제가 "이 글을 왜 썼습니까?(목적)", 2번 문제가 "내용과 같은 것"입니다. 제목과 첫 문장에서 목적을 잡고, 보기의 날짜·장소·예외 조건만 빠르게 검증하세요!',
    nextPreviewHint: '다음 제11회에서는 한국 명절·문화 장문으로 [듣기 29~30번 · 읽기 65~68번 최고난도 장문]에 도전합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '조용한 한국 공공 도서관 열람실과 서가',
    sceneCaptionKo: '상황 장면: 시립 도서관 이용 안내문을 읽고 대출 기간과 연장 방법을 확인하고 있어요.',
    sceneEmoji: '🏛️',
    sceneGradient: 'from-blue-600 to-indigo-700',
    expandedDialogueTitle: '확장 실전 대화: 도서관 회원증 발급과 책 연장 안내',
    expandedDialogue: [
      { speaker: '남자', line: '안녕하세요? 여기서 책을 빌리고 싶은데 회원증이 꼭 있어야 하나요?' },
      { speaker: '여자', line: '네, 신분증을 보여 주시면 5분 만에 무료로 회원증을 만들어 드립니다.' },
      { speaker: '남자', line: '한 번에 몇 권까지 빌릴 수 있고 며칠 동안 볼 수 있어요?' },
      { speaker: '여자', line: '최대 5권까지 2주 동안 빌릴 수 있어요. 반납 날짜가 지나면 일주일 동안 책을 못 빌리니까 기간 안에 꼭 반납하셔야 합니다.' },
    ],
    grammarCards: [
      {
        pattern: '-(으)려면 (의도·조건)',
        meaningKo: '어떤 목표를 이루기 위해 필요한 조건을 제시할 때',
        meaningEn: 'If you want to ~',
        formRule: '받침 X → -려면 (빌리려면) / 받침 O → -으려면 (찾으려면)',
        examples: [
          '도서관에서 책을 빌리려면 먼저 회원증을 만들어야 합니다.',
          '우체국에서 외국으로 소포를 보내려면 주소를 영어로 쓰세요.',
        ],
        watchOut: '공공기관 안내문·이용 규칙(읽기 63~64번)의 첫 문장에 가장 많이 등장합니다!',
      },
      {
        pattern: '-기 때문에 / -(으)ㄴ/는 바람에',
        meaningKo: '공식 안내문에서 명확한 이유를 밝힐 때',
        meaningEn: 'Because of ~ (formal explanation)',
        formRule: '동사/형용사 + -기 때문에 / 명사 + 때문에',
        examples: [
          '이번 주 월요일은 공휴일이기 때문에 도서관이 문을 닫습니다.',
          '실내 공사 때문에 2층 열람실을 이용할 수 없습니다.',
        ],
        watchOut: '격식 있는 공고문에서는 "-아/어서"보다 "-기 때문에"가 훨씬 자주 쓰입니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep10_d1',
        type: 'vocab_blank',
        typeLabel: '공공기관 어휘',
        prompt: '도서관에서 빌린 책은 2주 안에 반드시 (          ) 해야 합니다.',
        options: ['반납', '신청', '예매', '결제'],
        correctIndex: 0,
        explanation: '빌린 물건이나 책을 돌려주는 것은 "반납하다"입니다.',
      },
      {
        id: 'prep10_d2',
        type: 'grammar_transform',
        typeLabel: '조건 연결 -(으)려면',
        prompt: '"은행에서 통장을 (만들다 →         ) 신분증이 필요합니다."',
        options: ['만들려면', '만들으려면', '만들기 때문에', '만들어서'],
        correctIndex: 0,
        explanation: 'ㄹ 받침 동사 "만들다" + "-려면" → "만들려면"이 바른 형태입니다.',
      },
      {
        id: 'prep10_d3',
        type: 'error_fix',
        typeLabel: '읽기 63~64번 글의 목적 찾기',
        prompt: '"이번 주 토요일 오전 9시부터 엘리베이터 점검이 있습니다. 계단을 이용해 주십시오." 글의 목적은?',
        options: ['엘리베이터 수리를 부탁하려고', '점검 일정과 이용 제한을 안내하려고', '새 건물을 홍보하려고', '관리비를 받으려고'],
        correctIndex: 1,
        explanation: '점검 시간과 대안(계단 이용)을 알리는 "안내" 목적의 공지문입니다.',
      },
    ],
  },

  ch_prep_11: {
    chapterId: 'ch_prep_11',
    chapterNum: 11,
    stageNum: 3,
    stageLabel: '3단계 · TOPIK I 후반 고득점 (최상위권 도약)',
    targetListeningRange: '듣기 29~30번 (최후반 긴 담화 2문항)',
    targetReadingRange: '읽기 65~68번 (문화·사회 장문 빈칸 & 일치)',
    targetProgressStart: 84,
    targetProgressEnd: 94,
    learningPurposeKo:
      'TOPIK I 최후반부(듣기 29~30번 · 읽기 65~68번)에 단골 출제되는 한국 문화·명절 장문 독해와 피동·간접 설명 문장을 완벽하게 해석해 2급 만점에 도전합니다.',
    examStrategyTip:
      '💡 [3초 공식] 듣기 29~30번과 읽기 65~70번 장문은 길어 보이지만 사실 [도입 → 특징 1 → 특징 2 → 결론] 4문장 구조입니다! 문단마다 핵심 명사 1개씩만 밑줄 그으세요.',
    nextPreviewHint: '드디어 마지막 제12회! [TOPIK I 듣기 1~30번 + 읽기 31~70번 최종 실전 총정리]로 마무리합니다.',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '서울 경복궁과 한국 전통 한옥 문화 풍경',
    sceneCaptionKo: '상황 장면: 추석과 설날 등 한국의 전통 명절 문화와 예절을 장문으로 읽고 있어요.',
    sceneEmoji: '🏯',
    sceneGradient: 'from-violet-600 to-purple-700',
    expandedDialogueTitle: '확장 실전 대화: 한국의 명절(설날과 추석) 이야기',
    expandedDialogue: [
      { speaker: '남자', line: '수진 씨, 다음 주가 추석인데 한국 사람들은 추석에 보통 뭘 해요?' },
      { speaker: '여자', line: '오랜만에 고향에 내려가서 가족들이 모두 모여 송편을 만들고 보름달을 보며 소원을 빌어요.' },
      { speaker: '남자', line: '설날하고 비슷한 점도 있네요! 설날에는 떡국을 먹는다고 들었어요.' },
      { speaker: '여자', line: '맞아요. 설날에는 한복을 입고 어른들께 세배를 드린 뒤에 떡국을 먹으면서 한 살을 더 먹는다고 생각해요.' },
    ],
    grammarCards: [
      {
        pattern: '-(으)ㄴ/는 덕분에 · -아/어 보이다',
        meaningKo: '긍정적 원인을 밝히거나 겉으로 보이는 인상을 설명할 때',
        meaningEn: 'Thanks to ~ / Looks + adjective',
        formRule: '도와주다 → 도와준 덕분에 / 행복하다 → 행복해 보이다',
        examples: [
          '친구들이 도와준 덕분에 한국 생활에 빨리 적응했어요.',
          '한복을 입으니까 정말 아름다워 보여요.',
        ],
        watchOut: '긍정적 결과에는 "덕분에", 부정적 결과에는 "때문에"를 씁니다(읽기 빈칸 단골!).',
      },
      {
        pattern: '-게 되다 (상황 변화·결과)',
        meaningKo: '자신의 의지보다 외부 상황이나 계기로 어떤 상태가 되었을 때',
        meaningEn: 'Came to / Ended up ~',
        formRule: '동사 + -게 되다 (알게 되다, 살게 되다, 좋아하게 되다)',
        examples: [
          '한국 드라마를 보다가 한국 역사에 관심을 갖게 되었어요.',
          '내년부터 서울에 있는 대학교에 다니게 되었어요.',
        ],
        watchOut: '후반부 장문(읽기 65~70번)의 화자 경험담·인터뷰 결론 문장에 거의 매회 등장합니다.',
      },
    ],
    practiceDrills: [
      {
        id: 'prep11_d1',
        type: 'vocab_blank',
        typeLabel: '한국 명절 문화 어휘',
        prompt: '한국에서는 추석에 가족들과 함께 반달 모양의 (          )을/를 빚어 먹습니다.',
        options: ['송편', '떡국', '미역국', '삼계탕'],
        correctIndex: 0,
        explanation: '추석 대표 음식은 "송편", 설날 대표 음식은 "떡국"입니다.',
      },
      {
        id: 'prep11_d2',
        type: 'grammar_transform',
        typeLabel: '덕분에 vs 때문에',
        prompt: '"선생님께서 친절하게 가르쳐 주신 (          ) TOPIK 2급에 합격했습니다."',
        options: ['덕분에', '바람에', '대신에', '동안에'],
        correctIndex: 0,
        explanation: '합격이라는 긍정적인 결과의 원인이므로 "덕분에"가 가장 자연스럽습니다.',
      },
      {
        id: 'prep11_d3',
        type: 'error_fix',
        typeLabel: '읽기 65~68번 장문 흐름 파악',
        prompt: '"처음에는 젓가락 사용이 어색했지만 매일 연습해서 이제는 잘 쓰게 되었다." 알 수 있는 사실은?',
        options: ['아직도 젓가락을 못 쓴다.', '연습을 통해 젓가락 사용이 익숙해졌다.', '원래부터 젓가락을 잘 썼다.', '앞으로 젓가락을 쓰지 않을 것이다.'],
        correctIndex: 1,
        explanation: '"-게 되었다(상태 변화)"를 통해 연습 후 익숙해졌음을 알 수 있습니다.',
      },
    ],
  },

  ch_prep_12: {
    chapterId: 'ch_prep_12',
    chapterNum: 12,
    stageNum: 3,
    stageLabel: '3단계 · TOPIK I 최종 실전 모의평가 & 총정리',
    targetListeningRange: '듣기 1~30번 전 유형 총점검 (특히 25~30번)',
    targetReadingRange: '읽기 69~70번 최종 장문 & 31~70번 시간 배분',
    targetProgressStart: 90,
    targetProgressEnd: 100,
    learningPurposeKo:
      'TOPIK I 시험의 마지막 2문항인 [읽기 69~70번 최종 장문]과 1~11회 핵심 문법을 총정리하고, 실제 시험장 시간 배분(듣기 40분 + 읽기 60분)을 완벽하게 완성합니다.',
    examStrategyTip:
      '💡 [최종 합격 공식] TOPIK I 2급 합격 커트라인은 200점 중 140점! 읽기 31~56번을 30분 안에 끝내고, 남은 30분을 후반부 57~70번 장문에 투자하면 여유롭게 2급(170점+)에 합격합니다!',
    nextPreviewHint: '🎉 TOPIK 준비편 완주! 이제 [실전 문제은행 15분 모의고사] 또는 [TOPIK 도전편(3~4급)]으로 올라가세요!',
    scenePhotoUrl:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
    scenePhotoAlt: '시험지 앞에서 집중해 문제를 풀며 합격을 준비하는 모습',
    sceneCaptionKo: '상황 장면: TOPIK I 시험 당일 실전 시간 배분과 최종 장문 69~70번을 점검하고 있어요.',
    sceneEmoji: '🏆',
    sceneGradient: 'from-amber-500 via-indigo-600 to-violet-700',
    expandedDialogueTitle: '확장 실전 대화: TOPIK 시험 당일 체크리스트 & 합격 다짐',
    expandedDialogue: [
      { speaker: '여자', line: '드디어 내일이 TOPIK 시험 날이네요! 준비물은 다 챙겼어요?' },
      { speaker: '남자', line: '네, 수험표하고 신분증은 가방에 넣어 뒀어요. 사인펜은 시험장에서 나눠 준다고 해요.' },
      { speaker: '여자', line: '잘 챙기셨네요! 듣기가 끝나고 읽기 풀 때는 모르는 문제에서 시간을 너무 쓰면 안 돼요.' },
      { speaker: '남자', line: '맞아요. 쉬운 문제부터 빠르게 풀고 마지막 69~70번 장문까지 끝까지 집중해서 꼭 2급 합격할게요!' },
    ],
    grammarCards: [
      {
        pattern: 'TOPIK I 2급 필수 연결어미 총정리',
        meaningKo: '이유(-아/어서 · -(으)니까) / 대조(-지만 · -(으)ㄴ데) / 조건(-(으)면 · -(으)려면)',
        meaningEn: 'Core connective endings recap for TOPIK I',
        formRule: '명령·청유 앞 → -(으)니까 / 반대 내용 → -지만 / 목표 조건 → -(으)려면',
        examples: [
          '시간이 부족하니까 쉬운 문제부터 먼저 푸세요.',
          '2급에 합격하려면 후반부 장문 연습을 꾸준히 해야 합니다.',
        ],
        watchOut: '문장 중간의 연결어미 하나가 보기 1~4번의 정답을 결정합니다.',
      },
      {
        pattern: '읽기 69~70번 최종 장문 공략법',
        meaningKo: '① 필자의 중심 생각(주제) + ② 빈칸/세부 내용 일치 2문항 세트',
        meaningEn: 'Final long passage strategy (#69–70)',
        formRule: '1단계: 질문 먼저 읽기 → 2단계: 접속부사(그러나·따라서) 체크 → 3단계: 마지막 문장 주제 확인',
        examples: [
          '따라서 외국어를 배울 때는 실수를 두려워하지 말고 자주 말해 보는 것이 중요하다.',
          '이처럼 작은 습관이 모여 큰 변화를 만들어 낸다.',
        ],
        watchOut: '시간이 부족할 때는 마지막 문장만 읽어도 70번(중심 생각)은 맞힐 수 있습니다!',
      },
    ],
    practiceDrills: [
      {
        id: 'prep12_d1',
        type: 'vocab_blank',
        typeLabel: '시험장 필수 어휘',
        prompt: 'TOPIK 시험장에 갈 때는 반드시 (          )과/와 신분증을 가지고 가야 합니다.',
        options: ['수험표', '처방전', '영수증', '초대장'],
        correctIndex: 0,
        explanation: '시험 응시자임을 증명하는 표는 "수험표"입니다.',
      },
      {
        id: 'prep12_d2',
        type: 'grammar_transform',
        typeLabel: '총정리 문법 체크',
        prompt: '다음 중 문법적으로 틀린 문장은 무엇입니까?',
        options: ['비가 오니까 우산을 쓰세요.', '감기에 걸려서 약을 먹었어요.', '배가 아파서 병원에 가세요.', '시간이 없어서 택시를 탔어요.'],
        correctIndex: 2,
        explanation: '"-아/어서" 뒤에는 명령문("가세요")을 쓸 수 없습니다. "배가 아프니까 병원에 가세요."가 맞습니다!',
      },
      {
        id: 'prep12_d3',
        type: 'error_fix',
        typeLabel: '읽기 69~70번 최종 마무리',
        prompt: '"처음에는 혼자 한국어를 공부해서 어려웠다. 그러나 친구들과 매일 대화한 덕분에 실력이 크게 늘었다." 이 글의 중심 생각은?',
        options: ['한국어는 혼자 공부하는 것이 제일 좋다.', '실제로 자주 대화하며 연습하면 외국어 실력이 는다.', '한국인 친구를 사귀기 어렵다.', '외국어 공부는 금방 포기하게 된다.'],
        correctIndex: 1,
        explanation: '"그러나 ~ 덕분에 실력이 크게 늘었다"가 글의 핵심 주제입니다.',
      },
    ],
  },
};
