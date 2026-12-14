import { ItemBankQuestion } from '../types/hanup';

/**
 * 🥈 [2순위 완성] 한업 TOPIK 준비편 (TOPIK I · 1–2급)
 * 제3회 ~ 제12회 실전 유형 매핑 확인 문항 40선 (각 회차 읽기 2문항 + 듣기 2문항)
 * - 1~2회 기존 8문항(mockData.ts) + 3~12회 신규 40문항 = 총 48문항 완비
 * - 검증된 TOPIK I 실제 출제 문항 번호 엄격 반영
 */
export const TOPIK_PREP_ITEMS_3_TO_12: ItemBankQuestion[] = [
  // =========================================================================
  // 제3회: 교통·길 찾기와 여행 계획 (듣기 1~4번 / 읽기 40~42번)
  // =========================================================================
  {
    itemId: 'item_prep_03_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 40~42번·표지판/안내문',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 40~42번 유형] 다음 안내문의 내용과 같은 것을 고르십시오.\n\n<지하철 환승 안내>\n• 2호선 ➔ 3호선 갈아타는 곳: 오른쪽 계단 이용\n• 환승 할인: 내린 후 30분 안에 버스로 갈아타면 할인됩니다.\n• 막차 시간: 밤 11시 50분',
    options: [
      '3호선으로 갈아타려면 왼쪽 계단으로 가야 합니다.',
      '지하철에서 내리고 1시간 뒤에 버스를 타도 할인됩니다.',
      '밤 11시 50분에 마지막 지하철이 떠납니다.',
      '이 역에서는 버스로 갈아탈 수 없습니다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'막차 시간: 밤 11시 50분'은 마지막 지하철이 밤 11시 50분에 출발한다는 뜻이므로 3번이 정답입니다.",
    explanationZh:
      "告示中写明“막차 시간: 밤 11시 50분”（末班车时间：晚11点50分），与选项3一致。",
    multilingualExplanations: {
      ko: "'막차 시간: 밤 11시 50분'은 마지막 지하철이 밤 11시 50분에 출발한다는 뜻이므로 3번이 정답입니다.",
      zh: "告示写明末班车时间为晚上11点50分，与选项3完全相符。",
      en: "'막차 시간: 11:50 PM' means the last subway train departs at 11:50 PM (Option 3).",
      ja: "「막차 시간（終電時間）：夜11時50分」とあるため、3番が正解です。",
      vi: "'막차 시간: 11:50 tối' nghĩa là chuyến tàu điện ngầm cuối cùng rời đi lúc 11:50 tối (Đáp án 3).",
      my: "နောက်ဆုံးရထားချိန် ည ၁၁:၅၀ ဖြစ်သဖြင့် အဖြေ ၃ သည် မှန်ကန်ပါသည်။",
    },
    liveAnalytics: { totalAttempts: 490, correctRate: 88.2, optionSelectionCounts: [20, 24, 432, 14] },
  },
  {
    itemId: 'item_prep_03_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 40~42번·여행 안내표',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 40~42번 유형] 다음 공항버스 안내표와 맞지 않는 것을 고르십시오.\n\n<인천공항 6002번 리무진 버스>\n• 타는 곳: 신촌역 3번 출구 앞\n• 요금: 성인 17,000원 (교통카드·현금 가능)\n• 걸리는 시간: 약 1시간 10분',
    options: [
      '이 버스는 인천공항에 갑니다.',
      '신촌역 3번 출구 앞에서 탈 수 있습니다.',
      '현금으로는 버스 요금을 낼 수 없습니다.',
      '공항까지 한 시간 십 분쯤 걸립니다.',
    ],
    correctIndex: 2,
    explanationKo:
      "안내표에 '(교통카드·현금 가능)'이라고 적혀 있으므로, 현금으로 낼 수 없다는 3번은 내용과 다릅니다.",
    explanationZh:
      "告示牌明确标注“交通卡·现金均可(교통카드·현금 가능)”，故选项3与内容不符。",
    multilingualExplanations: {
      ko: "안내표에 '(교통카드·현금 가능)'이라고 적혀 있으므로, 현금으로 낼 수 없다는 3번은 내용과 다릅니다.",
      zh: "告示写明支持现金支付，故“不能用现金支付”的选项3错误。",
      en: "The notice states both transit card and cash are accepted, so Option 3 is incorrect.",
      ja: "案内板に「交通カード・現金可能」とあるため、現金不可とする3番は誤りです。",
      vi: "Bảng thông báo ghi chấp nhận cả thẻ giao thông và tiền mặt nên đáp án 3 sai.",
      my: "ငွေသားဖြင့် ပေးချေနိုင်သည်ဟု ဖော်ပြထားသဖြင့် အဖြေ ၃ သည် မှားယွင်းပါသည်။",
    },
    liveAnalytics: { totalAttempts: 440, correctRate: 86.1, optionSelectionCounts: [18, 22, 379, 21] },
  },
  {
    itemId: 'item_prep_03_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 1~4번·알맞은 대답',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 1~4번 유형] 다음을 듣고 가장 알맞은 대답을 고르십시오.\n\n남자: "실례지만 시청에 가려면 몇 번 버스를 타야 해요?"',
    options: [
      '네, 시청이 아주 커요.',
      '저기 앞에서 150번 버스를 타면 돼요.',
      '아니요, 어제 버스를 탔어요.',
      '시청에 친구가 있어요.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자가 시청에 가는 버스 번호('몇 번 버스')를 물었으므로, 타야 할 버스 번호와 방법('150번 버스를 타면 돼요')을 안내하는 2번이 정답입니다.",
    explanationZh:
      "男士询问去市政厅该乘几路公交车，回答具体路数和搭乘方式的选项2最恰当。",
    multilingualExplanations: {
      ko: "남자가 시청에 가는 버스 번호를 물었으므로 '150번 버스를 타면 돼요'라고 답하는 2번이 알맞습니다.",
      zh: "问“坐几路车”，回答“坐150路车就行”的选项2正确。",
      en: "The man asks which bus number goes to City Hall, so Option 2 ('Take bus 150') fits best.",
      ja: "何番のバスに乗るべきか尋ねているため、150番バスを案内する2番が正解です。",
      vi: "Người đàn ông hỏi đi xe buýt số mấy nên đáp án 2 ('Đi xe buýt số 150') là đúng.",
      my: "ဘတ်စ်ကားနံပါတ် မေးခြင်းဖြစ်၍ နံပါတ် ၁၅၀ စီးရန် ဖြေသော အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 510, correctRate: 93.1, optionSelectionCounts: [12, 475, 11, 12] },
  },
  {
    itemId: 'item_prep_03_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 1~4번·교통수단 파악',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 1~4번 유형] 다음 대화를 듣고 알맞은 대답을 고르십시오.\n\n여자: "집에서 학교까지 보통 무엇을 타고 가요?"',
    options: [
      '매일 아침 8시에 일어나요.',
      '집 근처에 학교가 없어요.',
      '지하철로 20분쯤 걸려요.',
      '친구와 같이 점심을 먹어요.',
    ],
    correctIndex: 2,
    explanationKo:
      "'무엇을 타고 가요?'는 교통수단을 묻는 질문이므로 수단 조사 '-(으)로'를 써서 '지하철로 20분쯤 걸려요'라고 답한 3번이 정답입니다.",
    explanationZh:
      "“무엇을 타고 가요?”询问交通方式，用手段助词“-(으)로”回答“坐地铁约20分钟”的选项3最准确。",
    multilingualExplanations: {
      ko: "교통수단을 묻는 질문에 '지하철로'를 사용해 답한 3번이 정확합니다.",
      zh: "针对交通方式的提问，使用“지하철로”作答的选项3最自然。",
      en: "Answering 'What do you take?' with 'By subway (지하철로)' in Option 3 is correct.",
      ja: "交通手段の質問に「地下鉄で(지하철로)」と答えている3番が正解です。",
      vi: "Câu hỏi về phương tiện đi lại được trả lời bằng '지하철로' (bằng tàu điện ngầm) ở đáp án 3.",
      my: "မည်သည့်ယာဉ်ဖြင့် သွားသနည်းဟု မေး၍ မြေအောက်ရထားဖြင့်ဟု ဖြေသော အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 480, correctRate: 90.4, optionSelectionCounts: [15, 16, 434, 15] },
  },

  // =========================================================================
  // 제4회: 식당 주문과 한국 음식 문화 (듣기 15~16번 / 읽기 34~39번)
  // =========================================================================
  {
    itemId: 'item_prep_04_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 34~39번·괄호 문맥(어휘)',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 34~39번 유형] 다음 ( )에 들어갈 가장 알맞은 것을 고르십시오.\n\n"이 김치찌개는 고추가 많이 들어가서 아주 ( ). 물을 좀 주세요."',
    options: ['달아요', '매워요', '싱거워요', '시원해요'],
    correctIndex: 1,
    explanationKo:
      "'고추가 많이 들어가서'와 '물을 좀 주세요'라는 단서를 통해 맛이 '매워요(맵다)'임을 알 수 있습니다.",
    explanationZh:
      "根据“放了很多辣椒(고추)”和“请给点水(물을 좀 주세요)”的语境，填入“매워요（辣）”最合理。",
    multilingualExplanations: {
      ko: "고추가 많이 들어가고 물을 찾는 상황은 음식이 '매워요'일 때입니다.",
      zh: "放很多辣椒且要喝水，说明菜很“辣(매워요)”。",
      en: "Lots of chili peppers and asking for water indicate the dish is spicy ('매워요').",
      ja: "唐辛子が多く水が必要な文脈から「辛い(매워요)」が正解です。",
      vi: "Cho nhiều ớt và xin nước cho thấy món ăn rất cay ('매워요').",
      my: "ငရုတ်သီးများပြီး ရေတောင်းသဖြင့် စပ်သည် ('매워요') ဖြစ်ပါသည်။",
    },
    liveAnalytics: { totalAttempts: 460, correctRate: 94.1, optionSelectionCounts: [8, 433, 12, 7] },
  },
  {
    itemId: 'item_prep_04_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 34~39번·괄호 문맥(문법)',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 34~39번 유형] 다음 ( )에 들어갈 가장 알맞은 것을 고르십시오.\n\n"한국 식당에서는 보통 반찬이 부족하면 직원에게 더 달라고 ( )."',
    options: ['부탁할 수 있어요', '부탁하면 안 돼요', '부탁하지 마세요', '부탁할 리가 없어요'],
    correctIndex: 0,
    explanationKo:
      "한국 식당에서는 기본 반찬을 무료로 추가 요청할 수 있으므로 가능 표현 '-(으)ㄹ 수 있어요(부탁할 수 있어요)'가 정답입니다.",
    explanationZh:
      "在韩国餐厅小菜不够时可以请服务员免费加菜，故表示可能的“부탁할 수 있어요”正确。",
    multilingualExplanations: {
      ko: "한국 식당에서 반찬이 부족하면 직원에게 추가로 '부탁할 수 있어요'가 문맥상 자연스럽습니다.",
      zh: "韩国餐厅可以免费续小菜，应选表示允许/可能的“부탁할 수 있어요”。",
      en: "In Korean restaurants you can ask staff for side-dish refills ('부탁할 수 있어요').",
      ja: "韓国の食堂ではおかずのお代わりを頼むことができるため、1番が正解です。",
      vi: "Tại nhà hàng Hàn Quốc có thể xin thêm món ăn kèm nên đáp án 1 đúng.",
      my: "ကိုရီးယားစားသောက်ဆိုင်တွင် အရံဟင်း ထပ်တောင်းနိုင်သဖြင့် အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 89.5, optionSelectionCounts: [385, 19, 16, 10] },
  },
  {
    itemId: 'item_prep_04_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 15~16번·식당 주문 상황',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 15~16번 유형] 다음 대화를 듣고 대화 내용과 맞는 상황을 고르십시오.\n\n직원: "어서 오세요. 몇 분이세요?"\n여자: "두 명이에요. 창가 쪽 자리에 앉고 싶어요."\n직원: "네, 이쪽으로 오세요. 메뉴판 여기 있습니다."',
    options: [
      '여자가 식당에서 혼자 밥을 먹고 있다.',
      '여자가 직원에게 창가 자리를 요청하고 있다.',
      '직원이 음식 값을 계산해 주고 있다.',
      '여자가 음식을 포장해 가려고 기다리고 있다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자가 '두 명이에요. 창가 쪽 자리에 앉고 싶어요'라고 말했으므로 직원에게 창가 자리를 요청하는 2번이 일치합니다.",
    explanationZh:
      "女士说“两位，想坐靠窗的位置”，因此选项2符合对话情景。",
    multilingualExplanations: {
      ko: "여자가 창가 쪽 자리에 앉고 싶다고 요청하는 상황(2번)이 정확합니다.",
      zh: "女士向店员提出想坐窗边座位，选2。",
      en: "The woman asks the staff for a window seat (Option 2).",
      ja: "女性が窓側の席を希望しているため、2番が正解です。",
      vi: "Người phụ nữ yêu cầu chỗ ngồi cạnh cửa sổ (Đáp án 2).",
      my: "အမျိုးသမီးက ပြတင်းပေါက်ဘေးခုံ တောင်းဆိုနေသဖြင့် အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 470, correctRate: 92.6, optionSelectionCounts: [12, 435, 13, 10] },
  },
  {
    itemId: 'item_prep_04_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 15~16번·중심 행동 파악',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 15~16번 유형] 다음 대화를 듣고 남자가 주문할 음식을 고르십시오.\n\n여자: "민수 씨, 오늘 점심에 매운 떡볶이 먹을래요?"\n남자: "어제 매운 음식을 먹어서 속이 좀 안 좋아요. 오늘은 안 매운 갈비탕을 먹을래요."',
    options: ['떡볶이', '김치찌개', '갈비탕', '비빔냉면'],
    correctIndex: 2,
    explanationKo:
      "남자가 속이 안 좋아서 '오늘은 안 매운 갈비탕을 먹을래요'라고 선택 의지를 밝혔으므로 3번 갈비탕이 정답입니다.",
    explanationZh:
      "男士表示肠胃不适，今天要点不辣的排骨汤（갈비탕），选3。",
    multilingualExplanations: {
      ko: "남자가 '안 매운 갈비탕을 먹을래요'라고 했으므로 3번이 정답입니다.",
      zh: "男士明确选择吃不辣的排骨汤（갈비탕），选3。",
      en: "The man says he will eat non-spicy galbitang (Option 3).",
      ja: "男性は辛くないカルビタンを食べると言っているため、3番が正解です。",
      vi: "Người đàn ông nói hôm nay sẽ ăn canh sườn bò không cay (Đáp án 3).",
      my: "အမျိုးသားက မစပ်သော ဂယ်လ်ဘီထန် စားမည်ဟု ပြော၍ အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 455, correctRate: 95.2, optionSelectionCounts: [10, 6, 433, 6] },
  },

  // =========================================================================
  // 제5회: 취미·여가 활동과 주말 보내기 (듣기 17~21번 / 읽기 43~45번)
  // =========================================================================
  {
    itemId: 'item_prep_05_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 43~45번·세부 내용 일치',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 43~45번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"저는 평일에 회사가 바빠서 운동할 시간이 없습니다. 그래서 주말마다 집 근처 공원에서 자전거를 탑니다. 지난주에는 동호회 사람들과 한강까지 다녀왔는데 정말 상쾌했습니다."',
    options: [
      '이 사람은 평일에 매일 운동합니다.',
      '이 사람은 주말에 집 근처 공원에서 자전거를 탑니다.',
      '이 사람은 지난주에 혼자 한강에 갔습니다.',
      '이 사람은 자전거 타는 것을 좋아하지 않습니다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'주말마다 집 근처 공원에서 자전거를 탑니다'라고 직접 서술되어 있으므로 2번이 정답입니다.",
    explanationZh:
      "原文明确写道“每逢周末都在家附近公园骑自行车”，与选项2完全一致。",
    multilingualExplanations: {
      ko: "주말마다 집 근처 공원에서 자전거를 탄다는 2번이 글의 내용과 일치합니다.",
      zh: "选项2与原文“周末在公园骑车”完全一致。",
      en: "Option 2 directly matches 'rides a bicycle at the nearby park every weekend'.",
      ja: "毎週末に家の近くの公園で自転車に乗るとあるため、2番が一致します。",
      vi: "Đáp án 2 khớp trực tiếp với nội dung cuối tuần đi xe đạp ở công viên gần nhà.",
      my: "စနေတနင်္ဂနွေတိုင်း အိမ်အနီးပန်းခြံတွင် စက်ဘီးစီးသည်ဟူသော အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 91.0, optionSelectionCounts: [12, 382, 16, 10] },
  },
  {
    itemId: 'item_prep_05_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 43~45번·경험 내용 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 43~45번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"저는 사진 찍는 것이 취미입니다. 예전에는 휴대폰으로만 찍었지만, 작년부터 카메라를 배워서 풍경 사진을 찍기 시작했습니다. 다음 달에는 친구들과 작은 사진 전시회를 열 계획입니다."',
    options: [
      '이 사람은 작년부터 카메라를 배웠습니다.',
      '이 사람은 지금도 휴대폰으로만 사진을 찍습니다.',
      '이 사람은 지난달에 사진 전시회를 열었습니다.',
      '이 사람은 인물 사진만 찍습니다.',
    ],
    correctIndex: 0,
    explanationKo:
      "'작년부터 카메라를 배워서'라고 했으므로 1번이 일치합니다. 전시회는 지난달이 아니라 '다음 달'입니다.",
    explanationZh:
      "原文提到“从去年开始学相机(작년부터 카메라를 배워서)”，选项1正确；展览在下个月而非上个月。",
    multilingualExplanations: {
      ko: "작년부터 카메라를 배웠다는 1번이 글과 일치합니다.",
      zh: "原文明确提到“去年起学习相机”，选1。",
      en: "The text says they started learning camera photography last year (Option 1).",
      ja: "「昨年からカメラを習った」と明記されているため1番が正解です。",
      vi: "Đoạn văn ghi bắt đầu học máy ảnh từ năm ngoái (Đáp án 1).",
      my: "မနှစ်ကတည်းက ကင်မရာ သင်ယူခဲ့သည်ဟု ဖော်ပြထားသဖြင့် အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 405, correctRate: 87.9, optionSelectionCounts: [356, 18, 20, 11] },
  },
  {
    itemId: 'item_prep_05_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 17~21번·대화 세부 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 17~21번 유형] 다음 대화를 듣고 대화 내용과 같은 것을 고르십시오.\n\n남자: "유진 씨, 한국에서 캠핑해 본 적이 있어요?"\n여자: "네, 지난달에 가족들과 강원도에 가서 처음 해 봤어요. 밤에 별을 보면서 바비큐를 먹었는데 정말 좋았어요."\n남자: "저도 다음 주말에 가 보려고 하는데 장비 빌리는 곳 좀 알려 주세요."',
    options: [
      '여자는 캠핑을 해 본 적이 없다.',
      '여자는 지난달에 친구들과 캠핑을 갔다.',
      '남자는 다음 주말에 캠핑을 갈 계획이다.',
      '남자는 이미 캠핑 장비를 모두 가지고 있다.',
    ],
    correctIndex: 2,
    explanationKo:
      "남자가 '저도 다음 주말에 가 보려고 하는데'라고 했으므로 3번이 일치합니다. 여자는 가족과 갔으며, 남자는 장비를 빌릴 곳을 묻고 있습니다.",
    explanationZh:
      "男士说“我也打算下周末去试试”，故选项3正确；女士是和家人去的，男士需要租装备。",
    multilingualExplanations: {
      ko: "남자가 다음 주말에 캠핑을 가려고 계획 중이므로 3번이 정답입니다.",
      zh: "男士计划下周末去露营，选项3一致。",
      en: "The man says he plans to go camping next weekend (Option 3).",
      ja: "男性は来週末にキャンプへ行く予定なので3番が正解です。",
      vi: "Người đàn ông dự định đi cắm trại vào cuối tuần tới (Đáp án 3).",
      my: "အမျိုးသားက နောက်အပတ် စနေတနင်္ဂနွေတွင် စခန်းချရန် စီစဉ်နေသဖြင့် အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 415, correctRate: 86.7, optionSelectionCounts: [14, 23, 360, 18] },
  },
  {
    itemId: 'item_prep_05_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 17~21번·동시 동작 파악',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 17~21번 유형] 다음 대화를 듣고 대화 내용과 같은 것을 고르십시오.\n\n여자: "민호 씨는 시간이 날 때 보통 뭐 해요?"\n남자: "저는 집에서 커피를 마시면서 한국 드라마를 봐요. 드라마를 보면 듣기 공부도 되고 재미있어요."\n여자: "좋은 방법이네요. 저도 오늘부터 그렇게 해 봐야겠어요."',
    options: [
      '남자는 카페에서 드라마를 보는 것을 좋아한다.',
      '남자는 드라마를 보는 것이 듣기 공부에 도움이 된다고 생각한다.',
      '여자는 이미 매일 한국 드라마를 보고 있다.',
      '남자는 커피를 전혀 마시지 않는다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자가 '드라마를 보면 듣기 공부도 되고 재미있어요'라고 말했으므로 2번이 대화 내용과 일치합니다.",
    explanationZh:
      "男士说“看剧既能练听力又有趣”，与选项2内容完全一致。",
    multilingualExplanations: {
      ko: "남자가 드라마 시청이 듣기 공부에 도움이 된다고 말했으므로 2번이 정답입니다.",
      zh: "男士认为看韩剧有助于听力学习，选2。",
      en: "The man thinks watching dramas helps with listening study (Option 2).",
      ja: "男性はドラマ視聴が聞き取りの勉強になると考えているため2番が正解です。",
      vi: "Người đàn ông cho rằng xem phim giúp ích cho việc luyện nghe (Đáp án 2).",
      my: "ဒရာမာကြည့်ခြင်းသည် နားထောင်မှုလေ့ကျင့်ရန် အထောက်အကူပြုသည်ဟု ဆို၍ အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 400, correctRate: 90.0, optionSelectionCounts: [16, 360, 14, 10] },
  },

  // =========================================================================
  // 제6회: 날씨·계절과 자연·환경 이야기 (듣기 22~24번 / 읽기 46~48번)
  // =========================================================================
  {
    itemId: 'item_prep_06_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 46~48번·중심 생각',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 46~48번 유형] 다음 글의 중심 생각을 고르십시오.\n\n"요즘 한국은 미세먼지가 심한 날이 많아졌습니다. 미세먼지가 많은 날에는 외출할 때 마스크를 꼭 써야 합니다. 그리고 집에 돌아오면 손과 얼굴을 깨끗하게 씻는 것이 좋습니다."',
    options: [
      '한국의 봄 날씨는 항상 따뜻하고 맑다.',
      '미세먼지가 심한 날에는 건강을 지키는 습관이 필요하다.',
      '마스크는 겨울에만 사용하는 것이 좋다.',
      '집에서는 창문을 항상 열어 두어야 한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "미세먼지가 심한 날 마스크 착용과 손·얼굴 씻기 등 건강 관리 방법을 강조하고 있으므로 중심 생각은 2번입니다.",
    explanationZh:
      "文章强调雾霾严重时戴口罩和洗脸洗手等护卫健康的习惯，中心思想为选项2。",
    multilingualExplanations: {
      ko: "미세먼지 날의 마스크 착용과 세안 등 건강 습관을 강조하는 2번이 중심 생각입니다.",
      zh: "文章核心是雾霾天需要养成保护健康的习惯，选2。",
      en: "The main idea is that protective health habits are needed on fine-dust days (Option 2).",
      ja: "PM2.5が多い日は健康を守る習慣が必要だという2番が中心思想です。",
      vi: "Ý chính là cần có thói quen bảo vệ sức khỏe vào những ngày bụi mịn nhiều (Đáp án 2).",
      my: "ဖုန်မှုန့်များသောနေ့များတွင် ကျန်းမာရေးကာကွယ်သည့် အလေ့အကျင့် လိုအပ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 91.5, optionSelectionCounts: [10, 357, 13, 10] },
  },
  {
    itemId: 'item_prep_06_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 46~48번·환경 보호 중심 생각',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 46~48번 유형] 다음 글의 중심 생각을 고르십시오.\n\n"카페에서 일회용 컵을 쓰면 편리하지만 쓰레기가 너무 많이 생깁니다. 조금 불편하더라도 개인 텀블러를 가지고 다니면 환경도 지키고 음료 할인도 받을 수 있습니다. 작은 실천이 지구를 바꿉니다."',
    options: [
      '카페 음료 가격이 너무 비싸졌다.',
      '일회용 컵은 재활용이 매우 쉽다.',
      '환경을 위해 개인 텀블러를 사용하는 것이 좋다.',
      '카페에서는 따뜻한 음료만 마셔야 한다.',
    ],
    correctIndex: 2,
    explanationKo:
      "일회용 컵 대신 개인 텀블러를 사용하는 작은 실천으로 환경을 지키자는 주장이므로 3번이 중심 생각입니다.",
    explanationZh:
      "文章呼吁随身携带保温杯以减少一次性杯子垃圾、保护环境，中心思想为选项3。",
    multilingualExplanations: {
      ko: "환경 보호를 위해 개인 텀블러 사용을 권장하는 3번이 글의 중심 생각입니다.",
      zh: "文章倡导为了环保使用个人随行杯，选3。",
      en: "The passage encourages using a personal tumbler to protect the environment (Option 3).",
      ja: "環境のためにマイタンブラーを使うべきだという3番が中心思想です。",
      vi: "Bài viết khuyên nên dùng bình cá nhân để bảo vệ môi trường (Đáp án 3).",
      my: "သဘာဝပတ်ဝန်းကျင်အတွက် ကိုယ်ပိုင်ခွက် သုံးသင့်သည်ဟူသော အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 93.2, optionSelectionCounts: [9, 10, 359, 7] },
  },
  {
    itemId: 'item_prep_06_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 22~24번·담화 화제 파악',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 22~24번 유형] 다음을 듣고 무엇에 대한 이야기인지 고르십시오.\n\n여자: "오늘 오후부터 기온이 갑자기 내려가서 밤에는 영하 5도까지 떨어질 것 같습니다. 내일 아침에는 길도 미끄러울 수 있으니까 따뜻한 옷을 입고 조심해서 다니시기 바랍니다."',
    options: ['교통사고', '일기 예보', '등산 방법', '겨울 여행지'],
    correctIndex: 1,
    explanationKo:
      "'기온이 내려가다', '영하 5도', '내일 아침 길' 등은 날씨를 미리 알려 주는 '일기 예보'입니다.",
    explanationZh:
      "气温骤降、零下5度、提醒穿暖和等均为天气预报（일기 예보）的内容。",
    multilingualExplanations: {
      ko: "기온 변화와 추위 대비를 안내하는 '일기 예보(2번)'에 대한 담화입니다.",
      zh: "播报降温与防寒提醒，属于天气预报（일기 예보）。",
      en: "Temperature drop to -5°C and clothing advice indicate a weather forecast ('일기 예보').",
      ja: "気温低下や防寒の注意を呼びかける「天気予報（일기 예보）」です。",
      vi: "Thông báo nhiệt độ giảm xuống -5°C là bản tin dự báo thời tiết ('일기 예보').",
      my: "အပူချိန်ကျဆင်းမှု ကြေညာချက်ဖြစ်၍ မိုးလေဝသခန့်မှန်းချက် (အဖြေ ၂) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 92.7, optionSelectionCounts: [12, 380, 9, 9] },
  },
  {
    itemId: 'item_prep_06_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 22~24번·남자의 중심 생각',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 22~24번 유형] 다음 대화를 듣고 남자의 중심 생각을 고르십시오.\n\n여자: "여름에 에어컨을 계속 틀어 놓으니까 방이 아주 시원하네요."\n남자: "맞아요. 그런데 에어컨 온도를 너무 낮게 하면 전기도 많이 쓰고 냉방병에 걸리기 쉬워요. 실내 온도는 26도 정도로 맞추는 게 좋아요."',
    options: [
      '여름에는 에어컨을 20도 이하로 켜야 한다.',
      '에어컨은 적정한 온도로 조절해서 쓰는 것이 좋다.',
      '여름에는 창문을 닫고 선풍기만 써야 한다.',
      '냉방병은 겨울에 자주 걸리는 병이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자는 전기 절약과 건강을 위해 '실내 온도는 26도 정도로 맞추는 게 좋아요'라고 주장하므로 2번이 중심 생각입니다.",
    explanationZh:
      "男士认为空调开太低既费电又易得空调病，建议保持26度左右，即合理调节温度（选项2）。",
    multilingualExplanations: {
      ko: "에어컨을 적정 온도(26도)로 맞춰 쓰자는 2번이 남자의 중심 생각입니다.",
      zh: "男士主张将空调调至适宜温度使用，选2。",
      en: "The man believes air conditioning should be set to a moderate temperature (Option 2).",
      ja: "エアコンは適正温度に調整して使うのがよいという2番が正解です。",
      vi: "Người đàn ông cho rằng nên điều chỉnh điều hòa ở nhiệt độ thích hợp (Đáp án 2).",
      my: "လေအေးပေးစက်ကို သင့်တင့်သော အပူချိန်တွင် ချိန်ညှိသုံးသင့်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 395, correctRate: 88.6, optionSelectionCounts: [16, 350, 15, 14] },
  },

  // =========================================================================
  // 제7회: 집들이·초대와 감사·사과 표현 (듣기 11~14번 / 읽기 40~42번)
  // =========================================================================
  {
    itemId: 'item_prep_07_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 40~42번·초대장 내용 파악',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 40~42번 유형] 다음 초대장의 내용과 같은 것을 고르십시오.\n\n<지민이의 집들이 초대장>\n새 집으로 이사했어요! 친구들을 초대하고 싶습니다.\n• 날짜: 5월 18일 토요일 저녁 6시\n• 장소: 연희동 푸른아파트 102동 504호\n• 안내: 맛있는 음식을 준비할 테니 빈손으로 편하게 오세요.',
    options: [
      '집들이는 일요일 점심에 합니다.',
      '초대받은 친구들은 꼭 비싼 선물을 사 가야 합니다.',
      '지민 씨는 최근에 새 집으로 이사했습니다.',
      '음식은 초대받은 친구들이 각자 만들어 옵니다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'새 집으로 이사했어요!'라고 명시되어 있으므로 3번이 일치합니다. 날짜는 토요일 저녁 6시이며, 음식은 지민 씨가 준비합니다.",
    explanationZh:
      "邀请函开头写明“搬进了新家(새 집으로 이사했어요)”，选项3正确；聚会在周六晚上且主人准备食物。",
    multilingualExplanations: {
      ko: "지민 씨가 새 집으로 이사해서 집들이에 초대하므로 3번이 일치합니다.",
      zh: "智敏刚搬新家并举办乔迁宴，选3。",
      en: "Jimin recently moved into a new home (Option 3).",
      ja: "ジミンさんが新しい家に引っ越したため3番が正解です。",
      vi: "Jimin mới chuyển sang nhà mới nên đáp án 3 đúng.",
      my: "ဂျီမင် အိမ်အသစ် ပြောင်းသွားသဖြင့် အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 93.0, optionSelectionCounts: [11, 10, 400, 9] },
  },
  {
    itemId: 'item_prep_07_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'vocabHanja',
    skillNameKo: '읽기 40~42번·감사 카드 파악',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 40~42번 유형] 다음 카드의 내용과 같은 것을 고르십시오.\n\n"선생님, 지난 한 학기 동안 친절하게 한국어를 가르쳐 주셔서 정말 감사합니다. 선생님 덕분에 한국어 말하기에 자신감이 생겼습니다. 방학 동안 건강하게 지내시고 다음 학기에 또 뵙겠습니다. - 학생 린 드림"',
    options: [
      '린 씨는 선생님께 감사의 마음을 전하고 있다.',
      '린 씨는 다음 학기에 한국어를 그만 공부할 것이다.',
      '선생님이 린 씨에게 보낸 편지이다.',
      '린 씨는 한국어 말하기가 아직도 너무 두렵다.',
    ],
    correctIndex: 0,
    explanationKo:
      "학생 린 씨가 한 학기 동안 가르쳐 주신 선생님께 감사 인사를 전하는 카드이므로 1번이 정답입니다.",
    explanationZh:
      "这是学生林同学写给老师的感谢卡片，表达一学期的谢意，选1。",
    multilingualExplanations: {
      ko: "학생 린 씨가 선생님께 감사 인사를 전하는 카드(1번)입니다.",
      zh: "学生向老师表达感谢，选项1正确。",
      en: "Rin is expressing gratitude to her teacher (Option 1).",
      ja: "リンさんが先生へ感謝の気持ちを伝えている1番が正解です。",
      vi: "Rin đang gửi lời cảm ơn đến thầy/cô giáo (Đáp án 1).",
      my: "ရင်းက ဆရာ/ဆရာမအား ကျေးဇူးတင်ကြောင်း ပြောနေသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 94.6, optionSelectionCounts: [388, 8, 8, 6] },
  },
  {
    itemId: 'item_prep_07_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 11~14번·대화 화제 파악',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 11~14번 유형] 다음 대화를 듣고 무엇에 대해 이야기하고 있는지 고르십시오.\n\n남자: "이번 토요일에 수진 씨 집들이에 가는데 뭘 사 가면 좋을까요?"\n여자: "한국에서는 보통 휴지나 세제를 많이 선물해요. 일이 술술 잘 풀리고 거품처럼 복이 많이 생기라는 뜻이에요."',
    options: ['이사 날짜', '집들이 선물', '청소 방법', '아파트 위치'],
    correctIndex: 1,
    explanationKo:
      "집들이에 무엇을 사 가면 좋을지 묻고 휴지·세제의 의미를 설명하고 있으므로 화제는 '집들이 선물(2번)'입니다.",
    explanationZh:
      "两人在讨论乔迁宴该买什么礼物（卫生纸、洗涤剂），主题为“乔迁礼物（집들이 선물）”。",
    multilingualExplanations: {
      ko: "집들이에 사 갈 선물(휴지·세제)에 대해 이야기하므로 2번이 정답입니다.",
      zh: "对话围绕乔迁礼物展开，选2。",
      en: "They are discussing housewarming gifts (Option 2).",
      ja: "引っ越し祝いのプレゼントについて話しているため2番が正解です。",
      vi: "Họ đang nói về quà tân gia (Đáp án 2).",
      my: "အိမ်တက်လက်ဆောင်အကြောင်း ပြောနေသဖြင့် အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 440, correctRate: 94.3, optionSelectionCounts: [8, 415, 9, 8] },
  },
  {
    itemId: 'item_prep_07_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 11~14번·사과 이유 파악',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 11~14번 유형] 다음 대화를 듣고 남자가 사과하는 이유를 고르십시오.\n\n남자: "팀장님, 정말 죄송합니다. 어제 말씀하신 보고서를 조금 늦게 보내 드리게 될 것 같습니다. 자료 확인이 예상보다 오래 걸려서요."\n여자: "괜찮아요. 오늘 오후 3시까지만 정확하게 정리해서 보내 주세요."',
    options: [
      '회의 시간에 지각해서',
      '보고서 제출이 늦어져서',
      '자료를 잃어버려서',
      '팀장님과 약속을 잊어버려서',
    ],
    correctIndex: 1,
    explanationKo:
      "남자가 '어제 말씀하신 보고서를 조금 늦게 보내 드리게 될 것 같습니다'라고 말했으므로 사과 이유는 2번입니다.",
    explanationZh:
      "男士因报告书提交比预期晚而向组长道歉，故选项2正确。",
    multilingualExplanations: {
      ko: "보고서를 늦게 보내게 되어 사과하고 있으므로 2번이 정답입니다.",
      zh: "因提交报告推迟而道歉，选2。",
      en: "The man apologizes because his report submission will be late (Option 2).",
      ja: "報告書の提出が遅れることを謝罪しているため2番が正解です。",
      vi: "Người đàn ông xin lỗi vì nộp báo cáo muộn (Đáp án 2).",
      my: "အစီရင်ခံစာ နောက်ကျမည်ဖြစ်၍ တောင်းပန်နေသဖြင့် အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 425, correctRate: 91.8, optionSelectionCounts: [13, 390, 12, 10] },
  },

  // =========================================================================
  // 제8회: 병원·약국 이용과 증상 설명하기 (듣기 5~6번 / 읽기 43~45번)
  // =========================================================================
  {
    itemId: 'item_prep_08_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 43~45번·복약 안내문 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 43~45번 유형] 다음 약 봉투 안내의 내용과 같은 것을 고르십시오.\n\n<감기약 복용 안내>\n• 먹는 법: 하루 3번, 식사 후 30분에 1봉지씩 드세요.\n• 주의 사항: 이 약을 드시면 졸릴 수 있으니 운전하지 마세요.\n• 보관 방법: 직사광선을 피해 서늘한 곳에 보관하세요.',
    options: [
      '이 약은 밥을 먹기 전에 바로 먹어야 합니다.',
      '이 약은 하루에 두 번만 먹습니다.',
      '이 약을 먹고 나면 운전을 하면 안 됩니다.',
      '이 약은 햇빛이 잘 드는 따뜻한 곳에 두어야 합니다.',
    ],
    correctIndex: 2,
    explanationKo:
      "주의 사항에 '졸릴 수 있으니 운전하지 마세요'라고 되어 있으므로 3번이 일치합니다.",
    explanationZh:
      "注意事项写明“服药后可能犯困，请勿驾驶(운전하지 마세요)”，与选项3相符。",
    multilingualExplanations: {
      ko: "약을 먹으면 졸릴 수 있으니 운전하지 말라는 3번이 안내문과 일치합니다.",
      zh: "服药后可能嗜睡禁止驾车，选3。",
      en: "The warning states not to drive after taking this medicine as it may cause drowsiness (Option 3).",
      ja: "服用後は眠くなるため運転してはいけないとある3番が正解です。",
      vi: "Lưu ý ghi không được lái xe sau khi uống thuốc vì có thể gây buồn ngủ (Đáp án 3).",
      my: "ဆေးသောက်ပြီး အိပ်ငိုက်နိုင်သဖြင့် ကားမမောင်းရန် သတိပေးထားသည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 450, correctRate: 92.4, optionSelectionCounts: [12, 10, 416, 12] },
  },
  {
    itemId: 'item_prep_08_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 43~45번·병원 진료 안내',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 43~45번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"한국에서 병원에 갈 때는 외국인등록증이나 여권을 꼭 가져가야 합니다. 진료를 받은 뒤에는 병원에서 주는 처방전을 가지고 가까운 약국에 가면 약을 살 수 있습니다. 주말에는 문을 닫는 병원이 많으니 미리 전화해 보는 것이 좋습니다."',
    options: [
      '병원에 갈 때는 신분증이 필요 없다.',
      '약은 병원이 아니라 처방전을 가지고 약국에서 산다.',
      '주말에는 모든 병원이 24시간 문을 연다.',
      '처방전은 약국에서 만들어 준다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'병원에서 주는 처방전을 가지고 가까운 약국에 가면 약을 살 수 있습니다'라고 명시되어 있으므로 2번이 일치합니다.",
    explanationZh:
      "原文说明拿到医院开的处方笺(처방전)后去药店买药，故选项2正确。",
    multilingualExplanations: {
      ko: "병원 처방전을 가지고 약국에서 약을 산다는 2번이 정확합니다.",
      zh: "凭医院处方笺去药店取药，选项2一致。",
      en: "You buy medicine at a pharmacy using the prescription from the hospital (Option 2).",
      ja: "病院の処方箋を持って薬局で薬を買うという2番が一致します。",
      vi: "Mang đơn thuốc từ bệnh viện ra hiệu thuốc mua thuốc (Đáp án 2).",
      my: "ဆေးရုံမှ ဆေးညွှန်းစာဖြင့် ဆေးဆိုင်တွင် ဆေးဝယ်ရသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 435, correctRate: 90.8, optionSelectionCounts: [10, 395, 16, 14] },
  },
  {
    itemId: 'item_prep_08_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 5~6번·상황별 이어질 말',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 5~6번 유형] 다음을 듣고 이어질 말로 가장 알맞은 것을 고르십시오.\n\n의사: "어디가 불편해서 오셨어요?"\n환자: "어제부터 열이 나고 목이 너무 아파요."',
    options: [
      '네, 어제 저녁에 맛있게 먹었어요.',
      '목감기에 걸리셨군요. 입을 크게 벌려 보세요.',
      '약국은 1층 출구 옆에 있어요.',
      '내일 다시 예약하지 마세요.',
    ],
    correctIndex: 1,
    explanationKo:
      "환자가 열이 나고 목이 아프다는 증상을 말했으므로 의사가 진찰을 이어 가는 '목감기에 걸리셨군요. 입을 크게 벌려 보세요'가 자연스럽습니다.",
    explanationZh:
      "患者描述发烧、喉咙痛的症状后，医生接着诊断并请患者张大嘴（选项2）最自然。",
    multilingualExplanations: {
      ko: "증상을 들은 의사의 진찰 발화(2번)가 가장 자연스럽게 이어집니다.",
      zh: "医生听完症状后进行检查的选项2最贴切。",
      en: "The doctor's diagnostic response asking the patient to open wide (Option 2) fits naturally.",
      ja: "症状を聞いた医師の診察台詞である2番が最も自然です。",
      vi: "Câu phản hồi khám bệnh của bác sĩ ở đáp án 2 là tự nhiên nhất.",
      my: "ရောဂါလက္ခဏာနားထောင်ပြီး ဆရာဝန်စစ်ဆေးသည့် အဖြေ ၂ သည် အသင့်တော်ဆုံးဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 460, correctRate: 94.8, optionSelectionCounts: [8, 436, 10, 6] },
  },
  {
    itemId: 'item_prep_08_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 5~6번·약국 이어질 말',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 5~6번 유형] 다음을 듣고 이어질 말로 가장 알맞은 것을 고르십시오.\n\n여자: "계단에서 넘어져서 발목을 삐었어요. 파스 좀 주세요."',
    options: [
      '네, 여기 시원한 붙이는 파스 드릴게요.',
      '축하해요, 정말 잘됐네요.',
      '열이 나면 찬물을 마시지 마세요.',
      '이 약은 밥을 먹기 전에 드세요.',
    ],
    correctIndex: 0,
    explanationKo:
      "발목을 삐어서 파스를 달라고 요청했으므로 파스를 건네며 답하는 1번이 가장 알맞습니다.",
    explanationZh:
      "女士扭伤脚踝要买膏药(파스)，药师递上清凉贴膏（选项1）最自然。",
    multilingualExplanations: {
      ko: "파스 요청에 맞춰 붙이는 파스를 건네는 1번이 정답입니다.",
      zh: "回应购买膏药的请求，选项1正确。",
      en: "Handing over cooling pain-relief patches (Option 1) directly answers the request.",
      ja: "湿布の注文に応じる1番が最も自然です。",
      vi: "Đưa miếng dán giảm đau theo yêu cầu ở đáp án 1 là đúng.",
      my: "ပလာစတာတောင်းဆိုမှုအတွက် ပေးလိုက်သော အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 445, correctRate: 95.5, optionSelectionCounts: [425, 6, 7, 7] },
  },

  // =========================================================================
  // 제9회: 학교생활·수업과 간접화법 (듣기 25~26번 / 읽기 49~50번)
  // =========================================================================
  {
    itemId: 'item_prep_09_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 49~50번·괄호 문맥(접속어)',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 49~50번 유형] 다음 ( )에 들어갈 가장 알맞은 접속어를 고르십시오.\n\n"이번 학기 전공 수업은 발표가 많아서 조금 힘듭니다. ( ) 조별 친구들과 함께 준비하면서 한국어 실력이 많이 늘어서 보람을 느낍니다."',
    options: ['그래서', '하지만', '그러면', '따라서'],
    correctIndex: 1,
    explanationKo:
      "앞 문장은 '조금 힘듭니다(부정/어려움)', 뒤 문장은 '실력이 늘어 보람을 느낍니다(긍정)'로 서로 대조되므로 역접 접속어 '하지만(2번)'이 정답입니다.",
    explanationZh:
      "前句说“有点辛苦”，后句说“韩语提高很有成就感”，前后构成转折关系，应填“하지만（但是）”。",
    multilingualExplanations: {
      ko: "앞의 어려움과 뒤의 보람이 대조되므로 역접 접속어 '하지만'이 알맞습니다.",
      zh: "前后语义转折，填入“하지만（但是）”最恰当。",
      en: "The contrast between difficulty and reward calls for '하지만' (However).",
      ja: "前の「大変」と後の「やりがい」が対比されるため逆接の「하지만」が正解です。",
      vi: "Hai vế tương phản giữa khó khăn và bổ ích nên dùng '하지만' (Tuy nhiên).",
      my: "ရှေ့နှင့်နောက် ဆန့်ကျင်ဘက်ဖြစ်၍ '하지만' (သို့သော်) သည် မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 85.4, optionSelectionCounts: [24, 350, 18, 18] },
  },
  {
    itemId: 'item_prep_09_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 49~50번·평서형 -다고 하다 인지',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 49~50번 유형] 다음 글을 읽고 내용과 같은 것을 고르십시오.\n\n"오늘 수업이 끝난 뒤에 교수님께서 다음 주 월요일에 쪽지 시험을 본다고 하셨습니다. 그리고 시험 범위는 1과부터 4과까지라고 하셨습니다."',
    options: [
      '오늘 쪽지 시험을 이미 보았다.',
      '다음 주 월요일에 1~4과 범위로 쪽지 시험을 본다.',
      '교수님께서 다음 주 월요일 수업을 취소하셨다.',
      '시험 범위는 5과부터 8과까지이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "평서형 간접화법 '-ㄴ다고 하셨습니다(본다고 하셨습니다)'와 '-(이)라고 하셨습니다'는 들은 사실을 그대로 전달하는 표현이므로 2번이 정확합니다.",
    explanationZh:
      "陈述句间接引语“-ㄴ다고 하다 / -(이)라고 하다”用于转述听到的事实：下周一小测，范围为1至4课（选项2）。",
    multilingualExplanations: {
      ko: "평서형 간접화법 '-ㄴ다고 하셨습니다'로 전달된 시험 일정과 범위(2번)가 정확합니다.",
      zh: "通过间接引语转述下周一考1~4课，选项2正确。",
      en: "The declarative reported speech '-ㄴ다고 하셨습니다' relays that the quiz is next Monday on Units 1–4 (Option 2).",
      ja: "平叙形間接話法「-ㄴ다고 하다」から、来週月曜に1〜4課の小テストがあると分かる2番が正解です。",
      vi: "Câu tường thuật '-ㄴ다고 하셨습니다' cho biết thứ Hai tuần sau kiểm tra bài 1–4 (Đáp án 2).",
      my: "တစ်ဆင့်ပြောစကား '-ㄴ다고 하다' အရ နောက်တနင်္လာနေ့ အခန်း ၁~၄ စာမေးပွဲရှိသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 395, correctRate: 88.9, optionSelectionCounts: [12, 351, 17, 15] },
  },
  {
    itemId: 'item_prep_09_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 25~26번·음성 메시지 목적',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 25~26번 유형 · 1지문 2문항 ①] 다음 음성 메시지를 듣고 여자가 연락한 이유를 고르십시오.\n\n여자: "민준 씨, 저 지수예요. 방금 학과 사무실에서 연락이 왔는데, 내일 2시에 예정된 특강 장소가 301호에서 502호 대강당으로 바뀌었다고 해요. 신청한 학생이 아주 많아서 큰 강의실로 옮겼대요. 내일 헷갈리지 말고 502호로 바로 오세요."',
    options: [
      '특강이 취소되었다고 알리려고',
      '특강 장소가 바뀐 것을 알려 주려고',
      '민준 씨에게 특강 신청을 부탁하려고',
      '특강 시간을 오후 5시로 바꾸려고',
    ],
    correctIndex: 1,
    explanationKo:
      "'특강 장소가 301호에서 502호 대강당으로 바뀌었다고 해요'라는 평서형 간접화법 전달이 핵심이므로 2번이 정답입니다.",
    explanationZh:
      "语音留言的核心目的是通知特讲地点从301室变更至502室大礼堂，选2。",
    multilingualExplanations: {
      ko: "특강 장소 변경(301호 ➔ 502호)을 알리려는 목적(2번)입니다.",
      zh: "留言目的是通知特讲教室变更，选2。",
      en: "She is calling to inform him that the special lecture room has changed (Option 2).",
      ja: "特別講義の会場変更を知らせる目的（2番）です。",
      vi: "Cô ấy gọi để báo địa điểm buổi học đặc biệt đã thay đổi (Đáp án 2).",
      my: "အထူးဟောပြောပွဲ အခန်းပြောင်းသွားကြောင်း အကြောင်းကြားခြင်းဖြစ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 87.4, optionSelectionCounts: [16, 332, 18, 14] },
  },
  {
    itemId: 'item_prep_09_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 25~26번·음성 메시지 세부 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 25~26번 유형 · 1지문 2문항 ②] 위 음성 메시지의 내용과 같은 것을 고르십시오.\n\n(참고: 내일 2시 특강 장소가 신청 학생이 많아 301호에서 502호 대강당으로 변경됨)',
    options: [
      '특강을 신청한 학생이 적어서 작은 방으로 옮겼다.',
      '내일 특강은 오후 5시에 시작한다.',
      '내일 민준 씨는 502호로 가야 한다.',
      '장소 변경 연락은 도서관에서 왔다.',
    ],
    correctIndex: 2,
    explanationKo:
      "502호 대강당으로 옮겼으므로 내일 502호로 가야 한다는 3번이 일치합니다.",
    explanationZh:
      "因报名人数众多改至502室，故明天应去502室（选项3）。",
    multilingualExplanations: {
      ko: "바뀐 장소인 502호로 가야 한다는 3번이 정답입니다.",
      zh: "明天需直接前往502室，选3。",
      en: "Minjun should go to Room 502 tomorrow (Option 3).",
      ja: "明日は変更後の502号室へ行く必要があるため3番が正解です。",
      vi: "Ngày mai Minjun phải đến phòng 502 (Đáp án 3).",
      my: "မနက်ဖြန် အခန်း ၅၀၂ သို့ သွားရမည်ဖြစ်၍ အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 375, correctRate: 90.1, optionSelectionCounts: [14, 12, 338, 11] },
  },

  // =========================================================================
  // 제10회: 공공기관 이용과 생활 규칙 (듣기 27~28번 / 읽기 51~54번)
  // =========================================================================
  {
    itemId: 'item_prep_10_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 51~54번·게시문 괄호(2문항 ①)',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 51~54번 유형 · 1지문 2문항 ①] 다음 글의 ( ㉠ )에 들어갈 알맞은 표현을 고르십시오.\n\n"외국인 유학생이 한국에서 기숙사를 떠나 새 집으로 이사하면, 이사한 날부터 14일 안에 주민센터나 하이코리아에 새 주소를 ( ㉠ ). 기간 안에 신고하지 않으면 벌금을 낼 수 있으므로 주의해야 합니다."',
    options: ['신고해야 합니다', '신고하면 안 됩니다', '신고하지 않아도 됩니다', '신고할 수 없습니다'],
    correctIndex: 0,
    explanationKo:
      "뒤 문장에 '기간 안에 신고하지 않으면 벌금을 낼 수 있다'고 했으므로 의무 표현 '-아/어야 합니다(신고해야 합니다)'가 정답입니다.",
    explanationZh:
      "后句提到“未在期限内申报可能被罚款”，故此处必选表示义务的“신고해야 합니다（必须申报）”。",
    multilingualExplanations: {
      ko: "신고하지 않으면 벌금이 부과되므로 의무 표현 '신고해야 합니다(1번)'가 정답입니다.",
      zh: "逾期不申报会罚款，应选义务表达“신고해야 합니다”。",
      en: "Because failing to report incurs a fine, the obligation form '신고해야 합니다' (must report) is required.",
      ja: "期限内に申告しないと罰金があるため、義務表現「신고해야 합니다」が正解です。",
      vi: "Nếu không khai báo sẽ bị phạt nên phải dùng biểu hiện nghĩa vụ '신고해야 합니다'.",
      my: "မတိုင်ကြားပါက ဒဏ်ငွေဆောင်ရမည်ဖြစ်၍ '신고해야 합니다' (တိုင်ကြားရမည်) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 89.2, optionSelectionCounts: [348, 16, 15, 11] },
  },
  {
    itemId: 'item_prep_10_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 51~54번·게시문 일치(2문항 ②)',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 51~54번 유형 · 1지문 2문항 ②] 위 글의 내용과 같은 것을 고르십시오.\n\n(참고: 이사한 날부터 14일 안에 주민센터나 하이코리아에 새 주소 신고 필수, 미신고 시 벌금)',
    options: [
      '이사한 뒤 한 달 안에만 주소를 신고하면 된다.',
      '하이코리아를 통해서도 새 주소를 신고할 수 있다.',
      '기숙사에서 나가면 주소 신고를 하지 않아도 된다.',
      '주소 신고를 늦게 해도 아무런 문제가 없다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'주민센터나 하이코리아에 새 주소를 신고해야 합니다'라고 되어 있으므로 2번이 일치합니다.",
    explanationZh:
      "原文说明可通过居民中心或HiKorea申报新地址，故选项2一致。",
    multilingualExplanations: {
      ko: "주민센터 외에 하이코리아에서도 신고 가능하다는 2번이 일치합니다.",
      zh: "可通过HiKorea申报新地址，选2。",
      en: "You can also report your new address via HiKorea (Option 2).",
      ja: "ハイコリアを通じても新住所を申告できるという2番が正解です。",
      vi: "Có thể khai báo địa chỉ mới qua HiKorea (Đáp án 2).",
      my: "HiKorea မှတစ်ဆင့်လည်း လိပ်စာအသစ် တင်ပြနိုင်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 90.4, optionSelectionCounts: [15, 348, 12, 10] },
  },
  {
    itemId: 'item_prep_10_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 27~28번·안내 방송 장소',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 27~28번 유형 · 안내 방송 2문항 ①] 다음 안내 방송을 듣고 이곳이 어디인지 고르십시오.\n\n안내: "이용객 여러분께 안내 말씀 드립니다. 열람실 안에서는 휴대전화를 진동으로 바꾸어 주시고, 음식물은 반입하시면 안 됩니다. 빌린 책은 반납 기한 안에 1층 무인 반납기에 넣어 주시기 바랍니다."',
    options: ['우체국', '도서관', '은행', '영화관'],
    correctIndex: 1,
    explanationKo:
      "'열람실', '빌린 책', '반납 기한', '무인 반납기' 등의 핵심 어휘를 통해 '도서관(2번)'임을 바로 파악할 수 있습니다.",
    explanationZh:
      "从“阅览室、借阅书籍、还书期限、自助还书机”等关键词可判断为图书馆（도서관）。",
    multilingualExplanations: {
      ko: "열람실과 도서 반납 안내가 나오므로 장소는 '도서관(2번)'입니다.",
      zh: "关键词为阅览室、还书机，场所为图书馆（2）。",
      en: "Keywords like reading room and book return machine identify a library ('도서관').",
      ja: "閲覧室・図書返却の案内から「図書館（도서관）」が正解です。",
      vi: "Các từ khóa phòng đọc, trả sách cho thấy đây là thư viện ('도서관').",
      my: "စာဖတ်ခန်းနှင့် စာအုပ်ပြန်အပ်စက် ပါဝင်သဖြင့် စာကြည့်တိုက် (အဖြေ ၂) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 96.3, optionSelectionCounts: [5, 414, 5, 6] },
  },
  {
    itemId: 'item_prep_10_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 27~28번·안내 방송 규칙 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 27~28번 유형 · 안내 방송 2문항 ②] 위 안내 방송의 내용과 같은 것을 고르십시오.',
    options: [
      '열람실 안에서 간단한 간식을 먹을 수 있다.',
      '열람실에서는 휴대전화 소리가 울리지 않게 진동으로 해야 한다.',
      '무인 반납기는 2층 출구 앞에 있다.',
      '책은 반납 기한이 지나도 상관없다.',
    ],
    correctIndex: 1,
    explanationKo:
      "열람실 안에서 휴대전화를 진동으로 바꾸고 음식물 반입은 금지('안 됩니다')라고 했으므로 2번이 정답입니다.",
    explanationZh:
      "广播要求阅览室内手机调成震动、禁止带入食物，且自助还书机在1楼，故选项2正确。",
    multilingualExplanations: {
      ko: "열람실에서 휴대전화를 진동으로 바꾸라는 2번이 방송 내용과 일치합니다.",
      zh: "阅览室内手机需调为震动，选2。",
      en: "Phones must be set to vibrate inside the reading room (Option 2).",
      ja: "閲覧室では携帯電話をマナーモード（振動）にする必要がある2番が正解です。",
      vi: "Trong phòng đọc cần chuyển điện thoại sang chế độ rung (Đáp án 2).",
      my: "စာဖတ်ခန်းအတွင်း ဖုန်းကို တုန်ခါမှုပြောင်းထားရမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 415, correctRate: 91.6, optionSelectionCounts: [13, 380, 12, 10] },
  },

  // =========================================================================
  // 제11회: 한국 문화·명절과 생활 예절 (듣기 29~30번 / 읽기 55~56번)
  // =========================================================================
  {
    itemId: 'item_prep_11_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 55~56번·문장 순서 배열 ①',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 55~56번 유형] 다음을 순서대로 맞게 배열한 것을 고르십시오.\n\n(가) 그래서 설날 아침에는 온 가족이 모여 떡국을 먹습니다.\n(나) 한국 사람들은 떡국을 한 그릇 먹으면 나이를 한 살 더 먹는다고 생각합니다.\n(다) 설날은 한국의 가장 큰 명절 중 하나입니다.\n(라) 떡국을 먹은 후에는 어른들께 세배를 드리고 덕담을 듣습니다.',
    options: [
      '(다)-(나)-(가)-(라)',
      '(가)-(다)-(나)-(라)',
      '(다)-(라)-(가)-(나)',
      '(나)-(가)-(라)-(다)',
    ],
    correctIndex: 0,
    explanationKo:
      "도입(다: 설날 소개) ➔ 이유 설명(나: 떡국의 의미) ➔ 결과 접속어 '그래서'(가: 떡국을 먹음) ➔ 시간 순서 '먹은 후에는'(라: 세배) 순으로 (다)-(나)-(가)-(라)가 완벽합니다.",
    explanationZh:
      "引入(다) ➔ 解释年糕汤寓意(나) ➔ 因果连接“그래서”(가) ➔ 时间顺序“먹은 후에는”(라)，正确顺序为(다)-(나)-(가)-(라)。",
    multilingualExplanations: {
      ko: "도입(다) ➔ 이유(나) ➔ '그래서'(가) ➔ '먹은 후에는'(라)의 논리적 순서인 1번이 정답입니다.",
      zh: "按照引入(다)→理由(나)→结果“그래서”(가)→后续(라)排列，选1。",
      en: "Intro (다) → Meaning (나) → 'Therefore' (가) → 'After eating' (라) gives Option 1.",
      ja: "導入(다)→理由(나)→「だから」(가)→「食べた後」(라)の順で1番が正解です。",
      vi: "Mở đầu (다) → Ý nghĩa (나) → 'Vì vậy' (가) → 'Sau khi ăn' (라) là đáp án 1.",
      my: "(다)→(나)→(가)→(라) အစီအစဉ်သည် ယုတ္တိအမှန်ကန်ဆုံးဖြစ်သည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 83.2, optionSelectionCounts: [316, 20, 26, 18] },
  },
  {
    itemId: 'item_prep_11_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 55~56번·문장 순서 배열 ②',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 55~56번 유형] 다음을 순서대로 맞게 배열한 것을 고르십시오.\n\n(가) 그때는 두 손으로 물건을 드리거나 받는 것이 예의입니다.\n(나) 한국에서는 어른들과 함께 생활할 때 지켜야 할 예절이 있습니다.\n(다) 또한 식사할 때도 어른이 먼저 숟가락을 드신 다음에 먹기 시작합니다.\n(라) 먼저 어른께 물건을 드릴 때 한 손으로만 주지 않습니다.',
    options: [
      '(나)-(라)-(가)-(다)',
      '(나)-(다)-(라)-(가)',
      '(라)-(가)-(나)-(다)',
      '(가)-(나)-(라)-(다)',
    ],
    correctIndex: 0,
    explanationKo:
      "주제 도입(나: 예절이 있다) ➔ 첫째 예절 '먼저'(라) ➔ 지시어 '그때는'(가: 두 손 사용) ➔ 추가 연결 '또한'(다: 식사 예절) 순으로 1번이 정답입니다.",
    explanationZh:
      "总起(나) ➔ 首先“먼저”(라) ➔ 承接指示“그때는”(가) ➔ 递进补充“또한”(다)，正确顺序为1。",
    multilingualExplanations: {
      ko: "도입(나) ➔ '먼저'(라) ➔ '그때는'(가) ➔ '또한'(다) 순서인 1번이 정답입니다.",
      zh: "遵循总起(나)→首先(라)→那时(가)→此外(다)的衔接线索，选1。",
      en: "Topic (나) → 'First' (라) → 'At that time' (가) → 'Also' (다) yields Option 1.",
      ja: "導入(나)→「まず」(라)→「その時は」(가)→「また」(다)の順で1番が正解です。",
      vi: "Mở đầu (나) → 'Trước tiên' (라) → 'Khi đó' (가) → 'Ngoài ra' (다) là đáp án 1.",
      my: "(나)→(라)→(가)→(다) အစီအစဉ်သည် ဆက်စပ်စကားလုံးများနှင့် ကိုက်ညီသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 365, correctRate: 81.9, optionSelectionCounts: [299, 25, 22, 19] },
  },
  {
    itemId: 'item_prep_11_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 29~30번·장문 대화 화제',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 29~30번 유형 · 장문 대화 2문항 ①] 다음 대화를 듣고 두 사람이 주로 이야기하는 명절을 고르십시오.\n\n남자: "다음 주가 벌써 추석 연휴네요. 미나 씨는 연휴에 뭐 할 계획이에요?"\n여자: "친한 한국 친구 집에 초대받아서 송편을 직접 만들어 보기로 했어요. 한복도 입어 볼 수 있어서 정말 기대돼요."\n남자: "와, 좋은 경험이 되겠네요! 추석에는 보름달을 보면서 소원을 비는 풍습도 있으니까 꼭 해 보세요."',
    options: ['설날', '추석', '어린이날', '한글날'],
    correctIndex: 1,
    explanationKo:
      "'추석 연휴', '송편 만들기', '보름달을 보며 소원 빌기'를 통해 추석(2번)임을 알 수 있습니다.",
    explanationZh:
      "对话围绕中秋连休、做松饼(송편)、赏满月许愿展开，故为“추석（中秋节）”。",
    multilingualExplanations: {
      ko: "송편과 보름달 풍습이 나오는 '추석(2번)'에 대한 대화입니다.",
      zh: "提到松饼和满月许愿，主题为中秋节（2）。",
      en: "Songpyeon and wishing upon the full moon are Chuseok traditions (Option 2).",
      ja: "ソンピョンや満月の風習から「秋夕（추석）」が正解です。",
      vi: "Bánh songpyeon và ngắm trăng rằm là nét đặc trưng của lễ Chuseok (Đáp án 2).",
      my: "ဆုန်းဖြောင်းမုန့်နှင့် လပြည့်ဝန်းဆုတောင်းခြင်းသည် ချူဆော့ပွဲတော် (အဖြေ ၂) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 95.1, optionSelectionCounts: [9, 390, 6, 5] },
  },
  {
    itemId: 'item_prep_11_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 29~30번·장문 대화 세부 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 29~30번 유형 · 장문 대화 2문항 ②] 위 대화의 내용과 같은 것을 고르십시오.',
    options: [
      '여자는 이번 연휴에 고향으로 여행을 떠난다.',
      '여자는 한국 친구 집에서 송편을 만들어 볼 계획이다.',
      '남자는 한복을 입고 싶지 않다고 말했다.',
      '여자는 이미 송편을 여러 번 만들어 보았다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자가 '친한 한국 친구 집에 초대받아서 송편을 직접 만들어 보기로 했어요'라고 말했으므로 2번이 일치합니다.",
    explanationZh:
      "女士受韩国朋友邀请打算亲手做松饼，故选项2一致。",
    multilingualExplanations: {
      ko: "여자가 한국 친구 집에서 송편을 만들 계획이라는 2번이 정답입니다.",
      zh: "女士计划去韩国朋友家做松饼，选2。",
      en: "The woman plans to make songpyeon at her Korean friend's house (Option 2).",
      ja: "女性は韓国人の友人の家でソンピョンを作る予定なので2番が正解です。",
      vi: "Người phụ nữ dự định làm bánh songpyeon tại nhà bạn Hàn Quốc (Đáp án 2).",
      my: "အမျိုးသမီးက ကိုရီးယားသူငယ်ချင်းအိမ်တွင် ဆုန်းဖြောင်းလုပ်ရန် စီစဉ်ထားသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 400, correctRate: 91.8, optionSelectionCounts: [12, 367, 10, 11] },
  },

  // =========================================================================
  // 제12회: TOPIK I 실전 모의평가 & 취약 유형 총정리 (파이널 종합 4문항)
  // =========================================================================
  {
    itemId: 'item_prep_12_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '파이널·읽기 57~70번 장문 종합',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 종합 · 읽기 장문] 다음 글을 읽고 내용과 같은 것을 고르십시오.\n\n"서울시는 외국인 주민들의 생활을 돕기 위해 매달 무료 한국어 교실과 문화 체험 행사를 열고 있습니다. 참가를 원하는 사람은 시청 누리집에서 미리 신청하기만 하면 됩니다. 특히 일요일에도 수업이 있어서 평일에 회사나 학교에 다니는 사람들에게 큰 인기를 얻고 있습니다."',
    options: [
      '서울시 한국어 교실은 참가비를 내야 들을 수 있다.',
      '신청하지 않고 당일에 그냥 가면 참가할 수 있다.',
      '평일에 바쁜 사람들도 일요일 수업을 들을 수 있다.',
      '이 행사는 일 년에 한 번만 열린다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'일요일에도 수업이 있어서 평일에 회사나 학교에 다니는 사람들에게 큰 인기를 얻고 있습니다'라고 했으므로 3번이 정답입니다.",
    explanationZh:
      "原文指出周日也开课，方便平日上班或上学的外国人，与选项3完全相符。",
    multilingualExplanations: {
      ko: "일요일 수업이 있어 평일에 바쁜 사람도 참여 가능하다는 3번이 일치합니다.",
      zh: "周日也开设课程，平时忙碌者也能听课，选3。",
      en: "Sunday classes allow people busy on weekdays to attend (Option 3).",
      ja: "日曜日にも授業があるため平日忙しい人も受講できるという3番が正解です。",
      vi: "Có lớp vào Chủ nhật nên người bận ngày thường vẫn học được (Đáp án 3).",
      my: "တနင်္ဂနွေနေ့ အတန်းရှိသဖြင့် အလုပ်ရှုပ်သူများလည်း တက်နိုင်သည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 360, correctRate: 88.6, optionSelectionCounts: [14, 15, 319, 12] },
  },
  {
    itemId: 'item_prep_12_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '파이널·읽기 핵심 문법 총정리',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 종합 · 읽기 문법] 다음 ( )에 들어갈 문법 표현으로 가장 알맞은 것을 고르십시오.\n\n"한국에 처음 왔을 때는 지하철 타는 것이 복잡해서 길을 자주 ( ). 하지만 지금은 환승도 혼자서 잘합니다."',
    options: ['잃어버렸습니다', '잃어버릴 겁니다', '잃어버리고 싶습니다', '잃어버리면 안 됩니다'],
    correctIndex: 0,
    explanationKo:
      "'처음 왔을 때는(과거)'과 '하지만 지금은(현재 대조)'의 시제 흐름상 과거형 '잃어버렸습니다(1번)'가 정확합니다.",
    explanationZh:
      "前句“刚来韩国时(과거)”与后句“但现在”形成时态对比，应选过去时“잃어버렸습니다”。",
    multilingualExplanations: {
      ko: "'처음 왔을 때는 ~ 하지만 지금은'의 과거-현재 대조이므로 과거 시제 '잃어버렸습니다(1번)'가 정답입니다.",
      zh: "“刚来时”对应过去时态，选“잃어버렸습니다”。",
      en: "'When I first arrived' requires the past tense '잃어버렸습니다' (Option 1).",
      ja: "「初めて来た時は〜だが今は」の時制対比から過去形「잃어버렸습니다」が正解です。",
      vi: "'Khi mới đến' cần dùng thì quá khứ '잃어버렸습니다' (Đáp án 1).",
      my: "ပထမဆုံးရောက်စဉ်က ဖြစ်၍ အတိတ်ကာလ '잃어버렸습니다' (အဖြေ ၁) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 350, correctRate: 92.0, optionSelectionCounts: [322, 10, 9, 9] },
  },
  {
    itemId: 'item_prep_12_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '파이널·듣기 화자 의도 추론',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 종합 · 듣기] 다음 대화를 듣고 여자가 앞으로 할 행동을 고르십시오.\n\n남자: "수빈 씨, 내일 TOPIK 시험 보지요? 수험표는 출력했어요?"\n여자: "아, 맞다! 신분증은 지갑에 챙겨 뒀는데 수험표를 아직 안 뽑았어요. 지금 바로 학교 도서관에 가서 출력해야겠어요."',
    options: [
      '신분증을 새로 만든다.',
      '도서관에서 수험표를 출력한다.',
      '남자에게 수험표를 빌린다.',
      '내일 시험 접수를 취소한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자가 마지막에 '지금 바로 학교 도서관에 가서 출력해야겠어요'라고 다음 행동을 밝혔으므로 2번이 정답입니다.",
    explanationZh:
      "女士最后说“现在马上要去学校图书馆打印准考证”，选2。",
    multilingualExplanations: {
      ko: "여자가 바로 도서관에 가서 수험표를 출력하겠다고 했으므로 2번이 정답입니다.",
      zh: "女士接下来要去图书馆打印准考证，选2。",
      en: "The woman says she will go to the library right now to print her exam slip (Option 2).",
      ja: "女性はこれから図書館で受験票を印刷すると言っているため2番が正解です。",
      vi: "Cô ấy nói sẽ đến thư viện ngay để in phiếu dự thi (Đáp án 2).",
      my: "စာကြည့်တိုက်သို့သွား၍ စာမေးပွဲဖြေဆိုခွင့်ကတ် ပရင့်ထုတ်မည်ဖြစ်၍ အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 370, correctRate: 94.3, optionSelectionCounts: [7, 349, 8, 6] },
  },
  {
    itemId: 'item_prep_12_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '파이널·듣기 담화 핵심 요약',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 종합 · 듣기] 다음을 듣고 남자가 말하려는 중심 생각을 고르십시오.\n\n남자: "외국어를 잘하려면 어려운 단어를 하루에 백 개씩 외우는 것보다, 매일 15분이라도 소리 내어 읽고 짧은 문장을 직접 써 보는 것이 훨씬 효과적입니다. 조금씩이라도 꾸준히 하는 습관이 가장 중요합니다."',
    options: [
      '외국어는 하루에 어려운 단어를 백 개씩 외워야 한다.',
      '외국어 공부에서는 매일 조금씩 꾸준히 연습하는 습관이 중요하다.',
      '읽기와 쓰기보다 문법 책만 보는 것이 효과적이다.',
      '하루에 15분 공부하는 것은 시간이 너무 짧다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'조금씩이라도 꾸준히 하는 습관이 가장 중요합니다'라는 마지막 결론 문장이 남자의 중심 생각(2번)입니다.",
    explanationZh:
      "男士最后总结“哪怕一点点，每天坚持的习惯最重要”，与选项2完全一致。",
    multilingualExplanations: {
      ko: "매일 조금씩 꾸준히 연습하는 습관이 가장 중요하다는 2번이 중심 생각입니다.",
      zh: "每天坚持一点点练习的习惯最重要，选2。",
      en: "Building a consistent daily practice habit is most important (Option 2).",
      ja: "毎日少しずつでも継続する習慣が一番重要だという2番が中心思想です。",
      vi: "Thói quen luyện tập đều đặn mỗi ngày dù ít là quan trọng nhất (Đáp án 2).",
      my: "နေ့စဉ် အနည်းငယ်စီ မှန်မှန်လေ့ကျင့်သည့် အလေ့အကျင့်သည် အရေးအကြီးဆုံးဖြစ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 365, correctRate: 93.7, optionSelectionCounts: [8, 342, 8, 7] },
  },
];
