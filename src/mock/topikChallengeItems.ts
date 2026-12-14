import { ItemBankQuestion } from '../types/hanup';

/**
 * 🥉 [3순위 완성] 한업 TOPIK 도전편 (TOPIK II · 3–4급 · 12강)
 * 실전 문항 번호 매핑 확인 문제 36선 (각 강 읽기 2문항 + 듣기 1문항 = 총 36문항)
 * - 수정 확정된 TOPIK II 실제 출제 문항 번호 엄격 반영
 *   (읽기 1–2, 3–4, 5–8, 9–12, 13–15, 16–18, 19–20, 21–22, 23–24, 25–27, 39–41 /
 *    듣기 1–3, 4–8, 9–12, 13–16, 17–20, 21–24, 25–28)
 */
export const TOPIK_CHALLENGE_ITEMS: ItemBankQuestion[] = [
  // =========================================================================
  // 01강: 공공시설 이용과 행사 안내 (읽기 5~8번 / 듣기 1~3번)
  // =========================================================================
  {
    itemId: 'item_chal_01_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 5~8번·광고/안내문 추론',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 5~8번 유형] 다음은 무엇에 대한 글인지 고르십시오.\n\n"계절이 바뀌어도 처음 같은 신선함!\n식재료에 맞춰 온도를 스스로 조절하여\n마지막 한 잎까지 아삭하게 지켜 드립니다."',
    options: ['공기청정기', '냉장고', '전자레인지', '세탁기'],
    correctIndex: 1,
    explanationKo:
      "'식재료', '온도를 스스로 조절', '신선함·아삭하게 지켜 드립니다' 등의 핵심 어휘를 통해 '냉장고(2번)' 광고임을 바로 알 수 있습니다.",
    explanationZh:
      "从“食材、自动调节温度、保持新鲜脆嫩”等关键词可判断为冰箱（냉장고）广告。",
    multilingualExplanations: {
      ko: "식재료의 온도를 조절해 신선함을 유지하는 제품이므로 '냉장고(2번)'입니다.",
      zh: "关键词为食材保鲜与自动调温，对应冰箱（2）。",
      en: "Keeping ingredients fresh via automatic temperature control describes a refrigerator (Option 2).",
      ja: "食材の温度を自動調節し鮮度を保つ「冷蔵庫（냉장고）」の広告です。",
      vi: "Điều chỉnh nhiệt độ giữ thực phẩm tươi ngon là tủ lạnh ('냉장고').",
      my: "အစားအစာ လတ်ဆတ်အောင် အပူချိန်ထိန်းသည့် ရေခဲသေတ္တာ (အဖြေ ၂) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 520, correctRate: 93.5, optionSelectionCounts: [12, 486, 14, 8] },
  },
  {
    itemId: 'item_chal_01_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 5~8번·공고문 격식 표현',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 5~8번 유형] 다음 안내문의 내용과 같은 것을 고르십시오.\n\n<시립미술관 야간 개장 안내>\n• 기간: 7월~8월 매주 금·토요일 (밤 9시까지 연장)\n• 입장료: 오후 6시 이후 무료 입장 (단, 특별 기획전 제외)\n• 준수 사항: 전시장 내 사진 촬영 시 플래시 사용을 삼가도록 하십시오.',
    options: [
      '7월과 8월에는 매일 밤 9시까지 문을 연다.',
      '오후 6시 이후에는 특별 기획전도 무료로 볼 수 있다.',
      '전시장 안에서는 플래시를 켜고 사진을 찍으면 안 된다.',
      '야간 개장은 9월부터 시작될 예정이다.',
    ],
    correctIndex: 2,
    explanationKo:
      "준수 사항에 '플래시 사용을 삼가도록 하십시오(자제/금지)'라고 되어 있으므로 3번이 일치합니다. 2번은 '(단, 특별 기획전 제외)' 함정에 주의해야 합니다.",
    explanationZh:
      "遵守事项注明“请勿使用闪光灯”，选项3一致；选项2落入了“特别企划展除外”的陷阱。",
    multilingualExplanations: {
      ko: "플래시 사용을 삼가라는 3번이 일치하며, 특별 기획전은 무료 제외 조건에 유의하세요.",
      zh: "展厅内禁止开闪光灯拍照，选3。",
      en: "Visitors must refrain from using camera flash inside the gallery (Option 3).",
      ja: "フラッシュ撮影を控えるよう記載された3番が正解です。",
      vi: "Không được bật đèn flash khi chụp ảnh trong phòng triển lãm (Đáp án 3).",
      my: "ပြခန်းအတွင်း ဖလက်ရှ်မီး မသုံးရန် ဖော်ပြထားသဖြင့် အဖြေ ၃ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 495, correctRate: 86.1, optionSelectionCounts: [20, 34, 426, 15] },
  },
  {
    itemId: 'item_chal_01_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 1~3번·안내 방송/상황 파악',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 1~3번 유형] 다음 대화를 듣고 대화의 상황과 일치하는 것을 고르십시오.\n\n여자: "손님, 죄송하지만 전시실 안에는 커피 같은 음료를 가지고 들어가실 수 없습니다."\n남자: "아, 몰랐네요. 그럼 이 음료는 어디에 두면 될까요?"\n여자: "입구 오른쪽에 있는 무료 보관대에 올려 두신 뒤 관람하도록 하십시오."',
    options: [
      '남자가 음료 보관대에 커피를 올려두고 있다.',
      '여자가 남자에게 커피를 건네고 있다.',
      '남자가 전시실 안에서 음료를 마시고 있다.',
      '두 사람이 카페에서 전시회 표를 사고 있다.',
    ],
    correctIndex: 0,
    explanationKo:
      "전시실 내 음료 반입이 금지되어 입구 오른쪽 보관대에 음료를 두도록 안내받는 상황이므로 1번이 일치합니다.",
    explanationZh:
      "展厅禁止带入饮料，工作人员引导男士将咖啡放到入口右侧寄存台，选1。",
    multilingualExplanations: {
      ko: "전시실 입장 전 음료를 보관대에 두는 상황(1번)이 정확합니다.",
      zh: "男士把咖啡放到入口寄存台，选1。",
      en: "The man is placing his coffee on the storage stand before entering (Option 1).",
      ja: "男性が入口の保管台にコーヒーを置く状況（1番）が正解です。",
      vi: "Người đàn ông đặt cà phê lên kệ gửi đồ trước khi vào phòng trưng bày (Đáp án 1).",
      my: "အမျိုးသားက ကော်ဖီကို ပစ္စည်းထားစင်ပေါ် တင်ထားသည့် အခြေအနေ (အဖြေ ၁) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 480, correctRate: 91.2, optionSelectionCounts: [438, 14, 18, 10] },
  },

  // =========================================================================
  // 02강: 거절과 사과, 일정 변경 요청 (읽기 1~2번 / 듣기 4~8번)
  // =========================================================================
  {
    itemId: 'item_chal_02_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 1~2번·괄호 문법(-느라고)',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 1~2번 유형] 다음 ( )에 들어갈 가장 알맞은 것을 고르십시오.\n\n"어젯밤 발표 자료를 급하게 ( ) 잠을 한숨도 못 잤습니다."',
    options: ['수정하느라고', '수정했느라고', '수정하는 덕분에', '수정할 텐데'],
    correctIndex: 0,
    explanationKo:
      "'-느라고'는 앞뒤 주어가 같고 의도적 행동 때문에 부정적 결과가 생길 때 쓰며, 절대 과거 시제('-았/었느라고')와 결합할 수 없으므로 1번 '수정하느라고'가 정답입니다.",
    explanationZh:
      "“-느라고”前面绝不能加过去时“-았/었-”，故“수정하느라고”（选项1）正确。",
    multilingualExplanations: {
      ko: "'-느라고' 앞에는 과거 선어말어미('-았/었-')를 쓸 수 없으므로 '수정하느라고(1번)'가 정확합니다.",
      zh: "“-느라고”前不可接过去时，选“수정하느라고”。",
      en: "'-느라고' cannot take past tense markers, so '수정하느라고' (Option 1) is correct.",
      ja: "「-느라고」の前には過去形を付けられないため「수정하느라고（1番）」が正解です。",
      vi: "Trước '-느라고' không dùng thì quá khứ nên chọn '수정하느라고' (Đáp án 1).",
      my: "'-느라고' ရှေ့တွင် အတိတ်ကာလ မတွဲရသဖြင့် '수정하느라고' (အဖြေ ၁) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 510, correctRate: 84.5, optionSelectionCounts: [431, 45, 20, 14] },
  },
  {
    itemId: 'item_chal_02_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 1~2번·괄호 문법(-는 바람에)',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 1~2번 유형] 다음 ( )에 들어갈 가장 알맞은 것을 고르십시오.\n\n"갑자기 폭설이 ( ) 고속도로가 마비되어 출근길에 큰 차질을 빚었다."',
    options: ['내리느라고', '내리는 바람에', '내린 덕분에', '내리려면'],
    correctIndex: 1,
    explanationKo:
      "앞 절 주어('폭설')와 뒤 절 주어('고속도로/출근길')가 다르고 예상치 못한 외부 사건 때문에 부정적 결과가 발생했으므로 '-는 바람에(2번)'가 정답입니다.",
    explanationZh:
      "前后主语不同且由突发暴雪导致负面后果，不能用“-느라고”，必须选“-는 바람에”（选项2）。",
    multilingualExplanations: {
      ko: "외부 돌발 사건(폭설)으로 부정적 결과가 생겼으므로 '내리는 바람에(2번)'가 정확합니다.",
      zh: "突发外部原因导致不良后果，应选“내리는 바람에”。",
      en: "An unexpected external event causing a negative outcome requires '-는 바람에' (Option 2).",
      ja: "予想外の外的要因による否定結果には「-는 바람에（2番）」を使います。",
      vi: "Sự cố bất ngờ bên ngoài dẫn đến kết quả xấu dùng '-는 바람에' (Đáp án 2).",
      my: "မမျှော်လင့်သော ပြင်ပအကြောင်းကြောင့် ဆိုးကျိုးဖြစ်၍ '내리는 바람에' (အဖြေ ၂) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 485, correctRate: 87.2, optionSelectionCounts: [28, 423, 18, 16] },
  },
  {
    itemId: 'item_chal_02_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 4~8번·이어질 말 고르기',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 4~8번 유형] 다음을 듣고 이어질 말로 가장 알맞은 것을 고르십시오.\n\n남자: "팀장님, 오늘 오후 3시 거래처 미팅 말인데요. 상대방 담당자가 급한 일이 생기는 바람에 내일 오전으로 미루자고 연락이 왔습니다."',
    options: [
      '그래요? 그럼 회의실 예약 시간도 내일 오전으로 변경해야겠네요.',
      '잘됐네요. 오늘 오후 3시에 바로 출발하도록 하세요.',
      '아니요, 미팅 장소는 아직 결정되지 않았어요.',
      '벌써 미팅을 끝내고 돌아오셨군요. 수고 많으셨습니다.',
    ],
    correctIndex: 0,
    explanationKo:
      "미팅이 내일 오전으로 연기되었다는 보고에 대해 회의실 예약도 내일 오전으로 변경하겠다는 1번이 가장 자연스럽게 이어집니다.",
    explanationZh:
      "听到会议推迟到明天上午的汇报，回应“那会议室预约时间也得改到明天上午”的选项1最自然。",
    multilingualExplanations: {
      ko: "일정 연기 보고에 맞춰 회의실 예약을 변경하겠다는 1번이 정답입니다.",
      zh: "针对改期通知调整会议室预约，选1。",
      en: "Adjusting the meeting room reservation to tomorrow morning (Option 1) naturally follows the reschedule notice.",
      ja: "延期連絡を受けて会議室予約を変更する1番が最も自然です。",
      vi: "Thay đổi lịch đặt phòng họp sang sáng mai (Đáp án 1) là phản hồi tự nhiên nhất.",
      my: "အစည်းအဝေးခန်း ကြိုတင်စာရင်းကို မနက်ဖြန်မနက်သို့ ပြောင်းမည်ဟူသော အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 470, correctRate: 92.3, optionSelectionCounts: [434, 12, 14, 10] },
  },

  // =========================================================================
  // 03강: 프로그램 신청·예약과 문의 (읽기 3~4번 / 듣기 9~12번)
  // =========================================================================
  {
    itemId: 'item_chal_03_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 3~4번·비슷한 문법 표현 ①',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 3~4번 유형] 다음 밑줄 친 부분과 의미가 비슷한 것을 고르십시오.\n\n"무료 특강에 <u>참여하려면</u> 접수 기한 안에 신청서를 제출해야 합니다."',
    options: ['참여하고 싶으면', '참여하는 바람에', '참여했더니', '참여할 뿐 아니라'],
    correctIndex: 0,
    explanationKo:
      "'-(으)려면'은 '-(으)려고 하면 / -고 싶으면'과 같이 의도·목적의 조건을 나타내므로 1번 '참여하고 싶으면'이 의미가 같습니다.",
    explanationZh:
      "“-(으)려면”表示意图条件，等同于“-고 싶으면 / -(으)려고 하면”，选1。",
    multilingualExplanations: {
      ko: "'-(으)려면'은 의도 조건을 나타내므로 '참여하고 싶으면(1번)'과 치환 가능합니다.",
      zh: "“-(으)려면”与“-고 싶으면”含义一致，选1。",
      en: "'-(으)려면' (if you intend to) corresponds to '-고 싶으면' (Option 1).",
      ja: "「-(으)려면」は意図の条件を表すため「참여하고 싶으면（1番）」と同義です。",
      vi: "'-(으)려면' mang nghĩa điều kiện ý định, tương đương với '참여하고 싶으면' (Đáp án 1).",
      my: "'-(으)려면' သည် ရည်ရွယ်ချက်အခြေအနေဖြစ်၍ '참여하고 싶으면' (အဖြေ ၁) နှင့် အဓိပ္ပာယ်တူသည်။",
    },
    liveAnalytics: { totalAttempts: 460, correctRate: 90.4, optionSelectionCounts: [416, 16, 15, 13] },
  },
  {
    itemId: 'item_chal_03_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 3~4번·비슷한 문법 표현 ②',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 3~4번 유형] 다음 밑줄 친 부분과 의미가 비슷한 것을 고르십시오.\n\n"선착순 마감이니 관심이 있는 학생들은 서둘러 <u>신청하기 바랍니다</u>."',
    options: ['신청할 줄 압니다', '신청해 주십시오', '신청한 적이 있습니다', '신청할 뻔했습니다'],
    correctIndex: 1,
    explanationKo:
      "'-기 바랍니다'는 공고문에서 청자에게 정중하게 요청·권유하는 표현으로, '-아/어 주십시오(신청해 주십시오)'와 의미가 같습니다.",
    explanationZh:
      "“-기 바랍니다”用于正式通知中委婉请求，与“-아/어 주십시오”同义，选2。",
    multilingualExplanations: {
      ko: "공고문 요청 표현 '-기 바랍니다'는 '-아/어 주십시오(2번)'와 의미가 같습니다.",
      zh: "“-기 바랍니다”与请求表达“-아/어 주십시오”含义相同，选2。",
      en: "'-기 바랍니다' politely requests an action, matching '-아/어 주십시오' (Option 2).",
      ja: "「-기 바랍니다」は丁寧な依頼表現で「신청해 주십시오（2番）」と同じ意味です。",
      vi: "'-기 바랍니다' là lời đề nghị trang trọng, tương đương '신청해 주십시오' (Đáp án 2).",
      my: "'-기 바랍니다' သည် ယဉ်ကျေးစွာ တောင်းဆိုခြင်းဖြစ်၍ '신청해 주십시오' (အဖြေ ၂) နှင့် တူညီသည်။",
    },
    liveAnalytics: { totalAttempts: 445, correctRate: 92.1, optionSelectionCounts: [12, 410, 12, 11] },
  },
  {
    itemId: 'item_chal_03_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 9~12번·이어질 행동 고르기',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 9~12번 유형] 다음 대화를 듣고 여자가 이어서 할 행동으로 알맞은 것을 고르십시오.\n\n여자: "선배님, 이번 한국 문화 체험 프로그램 신청 마감일이 오늘까지 맞지요?"\n남자: "응, 그런데 정원이 40명 선착순이라 금방 마감될 수도 있어. 홈페이지에서 빨리 접수해."\n여자: "아, 정말요? 지금 바로 스마트폰으로 홈페이지에 들어가서 신청서를 써야겠네요."',
    options: [
      '국제교류처에 직접 방문해서 환불을 요청한다.',
      '스마트폰으로 홈페이지에 접속해 참가 신청서를 작성한다.',
      '친구에게 프로그램 일정을 물어본다.',
      '내일 아침에 신청서를 출력해서 제출한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자가 마지막 발화에서 '지금 바로 스마트폰으로 홈페이지에 들어가서 신청서를 써야겠네요'라고 말했으므로 2번이 정답입니다.",
    explanationZh:
      "女士最后说“现在马上用手机登录官网填写申请表”，选2。",
    multilingualExplanations: {
      ko: "여자가 스마트폰으로 홈페이지에 접속해 신청서를 작성하겠다고 했으므로 2번입니다.",
      zh: "女士接下来将用手机登录网站填表，选2。",
      en: "The woman says she will open the website on her phone right now to fill out the form (Option 2).",
      ja: "女性がスマホでホームページにアクセスし申込書を書くと言っている2番が正解です。",
      vi: "Cô ấy nói sẽ mở trang web trên điện thoại để điền đơn đăng ký ngay (Đáp án 2).",
      my: "အမျိုးသမီးက ဖုန်းဖြင့် ဝက်ဘ်ဆိုက်ဝင်ပြီး လျှောက်လွှာဖြည့်မည်ဟု ပြော၍ အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 455, correctRate: 94.1, optionSelectionCounts: [9, 428, 10, 8] },
  },

  // =========================================================================
  // 04강: 소비 생활과 현명한 구매 (읽기 13~15번 / 듣기 1~3번 그래프)
  // =========================================================================
  {
    itemId: 'item_chal_04_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 13~15번·문장 순서 배열 ①',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 13~15번 유형] 다음을 순서대로 맞게 배열한 것을 고르십시오.\n\n(가) 이러한 충동구매를 줄이려면 장을 보기 전에 필요한 물건 목록을 미리 적어 두는 것이 좋다.\n(나) 요즘 할인 행사나 광고를 보고 계획에 없던 물건을 사는 사람들이 많다.\n(다) 목록에 적힌 물건만 구매하면 불필요한 지출을 크게 막을 수 있기 때문이다.\n(라) 하지만 집으로 돌아오면 꼭 필요하지 않은 물건이라 후회하는 경우가 적지 않다.',
    options: [
      '(나)-(라)-(가)-(다)',
      '(나)-(가)-(다)-(라)',
      '(가)-(다)-(나)-(라)',
      '(라)-(나)-(가)-(다)',
    ],
    correctIndex: 0,
    explanationKo:
      "현상 도입(나: 계획 없는 구매 증가) ➔ 역접 '하지만'(라: 후회함) ➔ 지시어 '이러한 충동구매를 줄이려면'(가: 목록 작성) ➔ 이유 '때문이다'(다: 지출 방지) 순으로 1번이 완벽합니다.",
    explanationZh:
      "现象引入(나) ➔ 转折“하지만”(라) ➔ 指示语承接“이러한 충동구매”(가) ➔ 解释原因(다)，正确顺序为1。",
    multilingualExplanations: {
      ko: "도입(나) ➔ '하지만'(라) ➔ '이러한 충동구매'(가) ➔ '목록~때문이다'(다) 순인 1번이 정답입니다.",
      zh: "按引入(나)→转折(라)→指示承接(가)→原因(다)排列，选1。",
      en: "Intro (나) → 'However' (라) → 'Such impulse buying' (가) → 'Because' (다) gives Option 1.",
      ja: "導入(나)→「しかし」(라)→「このような衝動買い」(가)→「理由」(다)の1番が正解です。",
      vi: "Mở đầu (나) → 'Tuy nhiên' (라) → 'Việc mua bốc đồng này' (가) → 'Vì' (다) là đáp án 1.",
      my: "(나)→(라)→(가)→(다) အစီအစဉ်သည် ဆက်စပ်စကားလုံးများနှင့် အတိအကျ ကိုက်ညီသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 440, correctRate: 83.6, optionSelectionCounts: [368, 30, 24, 18] },
  },
  {
    itemId: 'item_chal_04_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 13~15번·문장 순서 배열 ②',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 13~15번 유형] 다음을 순서대로 맞게 배열한 것을 고르십시오.\n\n(가) 물가가 오를수록 새 제품을 사는 대신 중고 거래를 이용하는 소비자가 늘고 있다.\n(나) 그러나 물건 상태를 직접 확인하지 않고 거래하면 사기 피해를 입을 위험도 있다.\n(다) 저렴한 가격에 상태가 좋은 물건을 구할 수 있다는 점이 가장 큰 매력이다.\n(라) 따라서 거래할 때는 안전한 결제 시스템을 활용하고 제품 상태를 꼼꼼히 확인해야 한다.',
    options: [
      '(가)-(다)-(나)-(라)',
      '(가)-(나)-(다)-(라)',
      '(다)-(가)-(나)-(라)',
      '(가)-(라)-(나)-(다)',
    ],
    correctIndex: 0,
    explanationKo:
      "도입(가: 중고 거래 증가) ➔ 장점 설명(다: 저렴한 가격·매력) ➔ 역접 '그러나'(나: 사기 위험) ➔ 결론 '따라서'(라: 주의사항) 순으로 1번이 정답입니다.",
    explanationZh:
      "引入(가) ➔ 优点(다) ➔ 转折风险“그러나”(나) ➔ 结论建议“따라서”(라)，选1。",
    multilingualExplanations: {
      ko: "도입(가) ➔ 장점(다) ➔ '그러나' 위험(나) ➔ '따라서' 해결책(라) 순인 1번이 정확합니다.",
      zh: "遵循引入(가)→优点(다)→风险(나)→对策(라)结构，选1。",
      en: "Intro (가) → Benefit (다) → 'However' risk (나) → 'Therefore' advice (라) yields Option 1.",
      ja: "導入(가)→長所(다)→「しかし」危険(나)→「したがって」対策(라)の1番が正解です。",
      vi: "Mở đầu (가) → Ưu điểm (다) → 'Tuy nhiên' rủi ro (나) → 'Do đó' giải pháp (라) là đáp án 1.",
      my: "(가)→(다)→(나)→(라) အစီအစဉ်သည် ယုတ္တိအမှန်ကန်ဆုံးဖြစ်သည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 425, correctRate: 85.2, optionSelectionCounts: [362, 26, 21, 16] },
  },
  {
    itemId: 'item_chal_04_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 1~3번·소비 그래프 파악',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 1~3번 유형 · 그래프] 다음 설명에 가장 잘 맞는 그래프 수치 변화를 고르십시오.\n\n여자: "소비자연구원이 최근 5년간 중고 거래 이용률을 조사한 결과, 2020년 22%에 불과했던 이용률이 해마다 꾸준히 상승하여 2025년에는 58%로 두 배 이상 크게 증가한 것으로 나타났습니다."',
    options: [
      '2020년 22% ➔ 2025년 58% (지속 상승)',
      '2020년 58% ➔ 2025년 22% (지속 하락)',
      '2020년 22% ➔ 2023년 60% ➔ 2025년 30% (상승 후 하락)',
      '2020년 40% ➔ 2025년 40% (변화 없음)',
    ],
    correctIndex: 0,
    explanationKo:
      "'2020년 22%에서 해마다 꾸준히 상승하여 2025년 58%로 두 배 이상 증가'했으므로 1번이 정확히 일치합니다.",
    explanationZh:
      "听力明确播报从2020年22%逐年持续上升至2025年58%，与选项1一致。",
    multilingualExplanations: {
      ko: "2020년 22%에서 2025년 58%로 꾸준히 상승한 1번이 정답입니다.",
      zh: "数据从22%持续增至58%，选1。",
      en: "A steady climb from 22% in 2020 to 58% in 2025 matches Option 1.",
      ja: "2020年22%から2025年58%へ継続上昇した1番が正解です。",
      vi: "Tăng liên tục từ 22% (2020) lên 58% (2025) khớp với đáp án 1.",
      my: "၂၀၂၀ တွင် ၂၂% မှ ၂၀၂၅ တွင် ၅၈% သို့ တောက်လျှောက် တိုးတက်သွားသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 94.9, optionSelectionCounts: [408, 8, 9, 5] },
  },

  // =========================================================================
  // 05강: 건강 관리와 운동 습관 (읽기 16~18번 / 듣기 13~16번)
  // =========================================================================
  {
    itemId: 'item_chal_05_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 16~18번·빈칸 핵심 표현 ①',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 16~18번 유형] 다음 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.\n\n"건강을 위해 무리하게 하루에 두세 시간씩 격렬한 운동을 시작하는 사람들이 많다. 하지만 처음부터 지나치게 무리하면 근육통이나 부상으로 이어져 ( ). 따라서 자신의 체력에 맞는 가벼운 운동부터 꾸준히 늘려 가는 것이 바람직하다."',
    options: [
      '금방 운동을 포기하기 마련이다',
      '며칠 만에 체력이 두 배로 강해진다',
      '별도의 휴식 시간이 전혀 필요 없다',
      '영양 섭취를 줄여도 건강이 좋아진다',
    ],
    correctIndex: 0,
    explanationKo:
      "처음부터 무리해 근육통·부상이 생기면 '금방 운동을 포기하기 마련이다(1번)'라는 흐름이 뒤의 '가벼운 운동부터 꾸준히 늘려 가는 것이 바람직하다'와 완벽히 호응합니다.",
    explanationZh:
      "一开始过度运动导致拉伤，必然容易很快放弃（금방 운동을 포기하기 마련이다），与后句“循序渐进坚持”呼应，选1。",
    multilingualExplanations: {
      ko: "부상으로 이어져 '금방 운동을 포기하기 마련이다(1번)'가 뒤 문장의 '꾸준히'와 정확히 대조·호응합니다.",
      zh: "过度运动易受伤进而放弃，与后文“循序渐进坚持”呼应，选1。",
      en: "Overexertion causes injuries, inevitably leading people to quit early (Option 1).",
      ja: "怪我につながり「すぐ運動を諦めがちだ（1番）」が後文の「継続」と対比されます。",
      vi: "Tập quá sức gây chấn thương khiến người ta dễ bỏ cuộc sớm (Đáp án 1).",
      my: "အလွန်အကျွံလေ့ကျင့်ပါက ဒဏ်ရာရပြီး လက်လျှော့သွားတတ်သည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 435, correctRate: 88.0, optionSelectionCounts: [383, 18, 17, 17] },
  },
  {
    itemId: 'item_chal_05_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 16~18번·빈칸 핵심 표현 ②',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 16~18번 유형] 다음 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.\n\n"밤늦게 스마트폰 화면에서 나오는 푸른 빛에 오래 노출되면 수면을 돕는 호르몬 분비가 줄어든다. 결국 잠들기 어려워지고 수면의 질도 크게 떨어진다. 그러므로 깊은 잠을 자려면 ( )."',
    options: [
      '잠자기 전에는 스마트폰 사용을 줄이는 것이 좋다',
      '침실의 조명을 최대한 밝게 켜 두어야 한다',
      '자기 직전에 카페인이 든 음료를 마셔야 한다',
      '주말에 몰아서 열두 시간 이상 자야 한다',
    ],
    correctIndex: 0,
    explanationKo:
      "앞 문장에서 취침 전 스마트폰의 푸른 빛이 수면의 질을 떨어뜨린다고 했으므로, '그러므로' 뒤 결론은 '잠자기 전 스마트폰 사용을 줄이는 것이 좋다(1번)'입니다.",
    explanationZh:
      "前文指出睡前看手机蓝光会降低睡眠质量，因此“그러므로”之后必选“睡前减少使用手机”（选项1）。",
    multilingualExplanations: {
      ko: "스마트폰 빛이 수면을 방해하므로 취침 전 스마트폰 사용을 줄여야 한다는 1번이 정답입니다.",
      zh: "手机蓝光影响睡眠，因此睡前应减少看手机，选1。",
      en: "Since blue light harms sleep quality, reducing smartphone use before bed (Option 1) follows logically.",
      ja: "就寝前のスマホ使用を控えるべきだという1番が論理的結論です。",
      vi: "Vì ánh sáng xanh ảnh hưởng giấc ngủ nên cần hạn chế dùng điện thoại trước khi ngủ (Đáp án 1).",
      my: "အိပ်ရာမဝင်မီ ဖုန်းအသုံးပြုမှု လျှော့ချသင့်သည်ဟူသော အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 93.8, optionSelectionCounts: [394, 9, 8, 9] },
  },
  {
    itemId: 'item_chal_05_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 13~16번·대화 세부 일치',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 13~16번 유형] 다음 대화를 듣고 대화의 내용과 같은 것을 고르십시오.\n\n남자: "유리 씨, 요즘 안색이 아주 좋아 보이네요. 따로 비결이 있어요?"\n여자: "지난달부터 아침마다 30분씩 가볍게 달리고 인스턴트음식을 끊었거든요. 그랬더니 피로도 덜하고 면역력도 좋아진 것 같아요."\n남자: "정말 대단하네요. 저는 아침잠이 많은 편이라 일찍 일어나기가 쉽지 않던데, 저도 저녁에라도 걸어 봐야겠어요."',
    options: [
      '여자는 지난달부터 저녁마다 두 시간씩 달리고 있다.',
      '여자는 인스턴트음식을 줄인 뒤 덜 피곤하다고 느낀다.',
      '남자는 매일 아침 일찍 일어나 조깅을 하고 있다.',
      '남자는 저녁 운동을 할 생각이 전혀 없다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자가 아침 달리기와 인스턴트음식 중단 후 '피로도 덜하고 면역력도 좋아진 것 같아요'라고 했으므로 2번이 일치합니다.",
    explanationZh:
      "女士戒掉速食并晨跑后觉得没那么疲劳了，与选项2一致。",
    multilingualExplanations: {
      ko: "여자가 인스턴트음식을 끊고 피로가 줄었다고 말한 2번이 일치합니다.",
      zh: "女士减少速食后感觉疲劳减轻，选2。",
      en: "The woman feels less fatigued after cutting out instant food and jogging (Option 2).",
      ja: "女性はインスタント食品をやめて疲れにくくなったと言っている2番が正解です。",
      vi: "Người phụ nữ cảm thấy đỡ mệt mỏi hơn sau khi bỏ đồ ăn nhanh (Đáp án 2).",
      my: "အသင့်စားအစားအစာ ဖြတ်ပြီးနောက် ပင်ပန်းမှု လျော့သွားသည်ဟူသော အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 91.0, optionSelectionCounts: [13, 373, 14, 10] },
  },

  // =========================================================================
  // 06강: 여행 트렌드와 여가 문화 (읽기 19~20번 / 듣기 17~20번)
  // =========================================================================
  {
    itemId: 'item_chal_06_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 19번·접속부사 추론',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 19번 유형] 다음 ( )에 들어갈 접속부사로 가장 알맞은 것을 고르십시오.\n\n"과거에는 짧은 기간에 최대한 많은 유명 관광지를 둘러보는 패키지 여행이 인기였다. ( ) 최근에는 한 지역에 오래 머물며 현지인의 일상을 느끼고 쉬어 가는 힐링 여행을 선호하는 경향이 뚜렷해지고 있다."',
    options: ['따라서', '게다가', '반면', '즉'],
    correctIndex: 2,
    explanationKo:
      "과거의 '빠르게 둘러보는 패키지 여행'과 최근의 '한 지역에 오래 머무는 힐링 여행'이 서로 대조되므로 대조 접속부사 '반면(3번)'이 정답입니다.",
    explanationZh:
      "过去的“走马观花跟团游”与现在的“慢节奏疗愈游”形成鲜明对比，应填“반면（相反）”。",
    multilingualExplanations: {
      ko: "과거와 현재의 상반된 여행 방식을 대조하므로 '반면(3번)'이 정확합니다.",
      zh: "对比过去与现在的旅游方式，选“반면”。",
      en: "Contrasting past rushed tours with modern slow vacations calls for '반면' (On the other hand).",
      ja: "過去と現在の旅行スタイルを対比しているため「반면（3番）」が正解です。",
      vi: "Đối lập giữa du lịch trọn gói trước đây và du lịch nghỉ dưỡng hiện nay nên dùng '반면'.",
      my: "အတိတ်နှင့် ယခု ခရီးသွားပုံစံ ဆန့်ကျင်ဘက်ဖြစ်၍ '반면' (တစ်ဖက်တွင်) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 90.0, optionSelectionCounts: [16, 15, 387, 12] },
  },
  {
    itemId: 'item_chal_06_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 20번·글의 중심 내용',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 20번 유형] 위 19번 지문의 중심 내용으로 가장 알맞은 것을 고르십시오.\n\n(참고: 과거 빠르게 둘러보는 패키지 여행 ➔ 최근 한 지역에 오래 머물며 쉬는 힐링·체험 여행 선호 경향)',
    options: [
      '패키지 여행 상품의 가격이 해마다 비싸지고 있다.',
      '여행 문화가 관광지 중심에서 휴식과 체험 중심으로 변하고 있다.',
      '해외여행객이 줄어들어 항공업계가 어려움을 겪고 있다.',
      '유명 관광지일수록 숙박 시설이 부족한 편이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "글 전체가 과거의 관광지 중심 패키지 여행에서 최근의 휴식·체험 중심 여행으로의 트렌드 변화를 다루고 있으므로 2번이 정답입니다.",
    explanationZh:
      "文章核心在于阐述旅游方式从赶景点转向注重休息与体验，选2。",
    multilingualExplanations: {
      ko: "관광지 중심에서 휴식·체험 중심으로 변한 여행 트렌드(2번)가 글의 중심 내용입니다.",
      zh: "旅游文化正转向以休息和体验为中心，选2。",
      en: "The main idea is the shift from sightseeing tours to relaxation and experience-based travel (Option 2).",
      ja: "観光地中心から休息・体験中心へと変化する旅行文化を述べる2番が正解です。",
      vi: "Ý chính là xu hướng du lịch chuyển sang nghỉ dưỡng và trải nghiệm (Đáp án 2).",
      my: "ခရီးသွားယဉ်ကျေးမှုသည် အပန်းဖြေနှင့် အတွေ့အကြုံကို ဦးစားပေးလာသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 91.9, optionSelectionCounts: [12, 386, 11, 11] },
  },
  {
    itemId: 'item_chal_06_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 17~20번·남자의 중심 생각',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 17~20번 유형] 다음 대화를 듣고 남자의 중심 생각을 고르십시오.\n\n여자: "휴가 때 유명 관광지에 갔는데 사람이 너무 많아서 사진만 찍고 지쳐서 돌아왔어요."\n남자: "맞아요. 남들이 다 가는 곳을 쫓아다니는 것보다, 조금 한적한 소도시에서 맛있는 음식을 먹고 천천히 쉬는 게 진짜 휴가라고 생각해요. 그래야 일상으로 돌아갈 힘도 생기거든요."',
    options: [
      '휴가에는 반드시 유명한 관광지를 모두 가 보아야 한다.',
      '여유롭게 쉬면서 재충전할 수 있는 여행이 진정한 휴가이다.',
      '소도시 여행은 교통이 불편해서 추천하지 않는다.',
      '여행에서는 사진을 많이 남기는 것이 가장 중요하다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자는 '한적한 소도시에서 천천히 쉬는 게 진짜 휴가라고 생각해요. 그래야 일상으로 돌아갈 힘도 생기거든요'라고 말하므로 2번이 중심 생각입니다.",
    explanationZh:
      "男士认为在安静小城慢慢休息、为日常生活充电才是真正的假期，选2。",
    multilingualExplanations: {
      ko: "여유롭게 쉬며 재충전하는 여행이 진짜 휴가라는 2번이 남자의 중심 생각입니다.",
      zh: "能放松身心、重新充电的旅行才是真假期，选2。",
      en: "The man believes a true vacation means relaxing and recharging at a leisurely pace (Option 2).",
      ja: "ゆったり休んで充電できる旅こそ本当の休暇だという2番が正解です。",
      vi: "Kỳ nghỉ thực sự là chuyến đi giúp thư giãn và nạp lại năng lượng (Đáp án 2).",
      my: "အေးအေးဆေးဆေး အနားယူအားဖြည့်နိုင်သော ခရီးသည်သာ အားလပ်ရက်အစစ်ဖြစ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 405, correctRate: 92.8, optionSelectionCounts: [10, 376, 11, 8] },
  },

  // =========================================================================
  // 07강: 직장 생활과 대인 관계 (읽기 21~22번 / 듣기 17~20번)
  // =========================================================================
  {
    itemId: 'item_chal_07_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'vocabHanja',
    skillNameKo: '읽기 21번·관용 표현 추론',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 21번 유형] 다음 ( )에 들어갈 관용 표현으로 가장 알맞은 것을 고르십시오.\n\n"신입 사원인 민수 씨는 성격이 활발하고 동료들과 잘 어울려서 입사한 지 석 달 만에 회사에서 모르는 사람이 없을 정도로 ( )."',
    options: ['발이 넓다', '귀가 얇다', '입이 무겁다', '손이 크다'],
    correctIndex: 0,
    explanationKo:
      "'모르는 사람이 없을 정도로' 아는 사람(인맥)이 많다는 뜻의 관용 표현은 '발이 넓다(1번)'입니다.",
    explanationZh:
      "形容交际广泛、人脉广的惯用语是“발이 넓다（交际广）”，选1。",
    multilingualExplanations: {
      ko: "인맥이 넓고 아는 사람이 많음을 뜻하는 관용어는 '발이 넓다(1번)'입니다.",
      zh: "“발이 넓다”意为人脉广、认识的人多，选1。",
      en: "'발이 넓다' literally 'wide feet' means having a wide social network (Option 1).",
      ja: "顔が広い・人脈が広いことを表す慣用句は「발이 넓다（1番）」です。",
      vi: "'발이 넓다' có nghĩa là có mối quan hệ rộng rãi (Đáp án 1).",
      my: "အသိမိတ်ဆွေ ပေါများသည်ကို '발이 넓다' (အဖြေ ၁) ဟု ခေါ်သည်။",
    },
    liveAnalytics: { totalAttempts: 460, correctRate: 89.6, optionSelectionCounts: [412, 18, 16, 14] },
  },
  {
    itemId: 'item_chal_07_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 22번·속담 기반 중심 생각',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 22번 유형] 다음 글의 중심 생각으로 가장 알맞은 것을 고르십시오.\n\n"직장에서 의견 충돌이 생겼을 때 감정을 앞세워 거칠게 말하면 상대방도 방어적인 태도를 취하게 된다. ‘가는 말이 고와야 오는 말이 곱다’는 속담처럼, 상대를 존중하는 말투를 먼저 보여 줄 때 비로소 원만한 협력과 문제 해결이 가능해진다."',
    options: [
      '직장에서는 자신의 의견을 절대 말하지 않는 것이 좋다.',
      '상대방을 존중하는 따뜻한 말투가 원만한 소통과 협력을 이끈다.',
      '업무 갈등은 시간이 지나면 저절로 해결된다.',
      '속담을 자주 인용하면 보고서 점수가 높아진다.',
    ],
    correctIndex: 1,
    explanationKo:
      "속담 '가는 말이 고와야 오는 말이 곱다'를 근거로, 상대방을 존중하는 말투가 원만한 소통과 협력의 출발점이라는 2번이 중심 생각입니다.",
    explanationZh:
      "文章借俗语“言善则答善”强调尊重对方的说话方式能促成良好沟通与合作，选2。",
    multilingualExplanations: {
      ko: "상대를 존중하는 말투가 원만한 소통과 협력을 이끈다는 2번이 중심 생각입니다.",
      zh: "尊重对方的温和言辞才能促进顺畅合作，选2。",
      en: "Respectful speech fosters smooth communication and collaboration (Option 2).",
      ja: "相手を尊重する言葉遣いが円満な協力につながるという2番が正解です。",
      vi: "Lời nói tôn trọng đối phương sẽ dẫn đến giao tiếp và hợp tác thuận lợi (Đáp án 2).",
      my: "လေးစားသော စကားပြောဆိုမှုသည် ကောင်းမွန်သော ပူးပေါင်းဆောင်ရွက်မှုကို ဖြစ်စေသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 435, correctRate: 93.3, optionSelectionCounts: [9, 406, 12, 8] },
  },
  {
    itemId: 'item_chal_07_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 17~20번·여자의 중심 생각',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 17~20번 유형] 다음 대화를 듣고 여자의 중심 생각을 고르십시오.\n\n남자: "이번 프로젝트에서 후배가 실수를 했는데, 제가 그냥 조용히 고쳐 주는 게 낫겠지요?"\n여자: "글쎄요, 당장 고쳐 주면 빠르긴 하겠지만 후배가 왜 틀렸는지 모르고 지나갈 수 있어요. 시간이 조금 걸리더라도 구체적으로 이유를 설명해 주어야 다음에는 같은 실수를 반복하지 않을 거예요."',
    options: [
      '후배의 실수는 선배가 말없이 대신 고쳐 주어야 한다.',
      '후배가 성장할 수 있도록 실수의 원인을 구체적으로 알려 주는 것이 좋다.',
      '프로젝트 기한을 맞추려면 후배에게 일을 맡기면 안 된다.',
      '실수를 한 후배에게는 엄격하게 책임을 물어야 한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자는 대신 고쳐 주기보다 '구체적으로 이유를 설명해 주어야 다음에는 같은 실수를 반복하지 않을 거예요'라고 조언하므로 2번이 중심 생각입니다.",
    explanationZh:
      "女士主张向后辈具体说明出错原因以便其成长、避免重犯，选2。",
    multilingualExplanations: {
      ko: "후배에게 실수의 이유를 구체적으로 설명해 주는 것이 성장에 도움이 된다는 2번이 정답입니다.",
      zh: "应向后辈具体说明错误原因以助其成长，选2。",
      en: "Explaining the reason behind the mistake helps the junior grow and avoid repeating it (Option 2).",
      ja: "理由を具体的に説明して後輩の成長を促すべきだという2番が正解です。",
      vi: "Nên giải thích cụ thể nguyên nhân lỗi sai để hậu bối rút kinh nghiệm (Đáp án 2).",
      my: "အမှား၏ အကြောင်းရင်းကို ရှင်းပြပေးမှ နောက်တစ်ကြိမ် မမှားတော့မည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 415, correctRate: 91.6, optionSelectionCounts: [14, 380, 12, 9] },
  },

  // =========================================================================
  // 08강: 환경 오염과 분리배출 (읽기 9~12번 / 듣기 13~16번)
  // =========================================================================
  {
    itemId: 'item_chal_08_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 9~12번·도표 세부 일치',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 9~12번 유형 · 도표 일치] 다음 <다회용 컵 이용 이유 설문> 결과와 같은 것을 고르십시오.\n\n• 환경 보호에 동참하려고: 52%\n• 카페 음료 할인을 받으려고: 28%\n• 보온·보냉 효과가 좋아서: 14%\n• 디자인이 예뻐서: 6%',
    options: [
      '응답자의 절반 이상이 환경 보호를 위해 다회용 컵을 이용한다.',
      '음료 할인 때문에 이용한다는 응답이 가장 높았다.',
      '보온·보냉 효과보다 디자인 때문에 이용하는 사람이 더 많다.',
      '환경 보호 응답률은 음료 할인 응답률의 세 배가 넘는다.',
    ],
    correctIndex: 0,
    explanationKo:
      "'환경 보호에 동참하려고'가 52%로 절반(50%) 이상이므로 1번이 일치합니다. (4번: 28%×3=84%이므로 세 배가 넘지 않음!)",
    explanationZh:
      "“参与环保”占52%，超过半数（50%），故选项1正确；选项4中28%的三倍为84%，错误。",
    multilingualExplanations: {
      ko: "환경 보호 응답이 52%로 절반(50%)을 넘으므로 1번이 정확합니다.",
      zh: "环保理由占52%超过半数，选1。",
      en: "52% is more than half of respondents choosing reusable cups for environmental protection (Option 1).",
      ja: "環境保護が52%で過半数を超えているため1番が一致します。",
      vi: "52% là hơn một nửa số người trả lời vì bảo vệ môi trường (Đáp án 1).",
      my: "သဘာဝပတ်ဝန်းကျင် ထိန်းသိမ်းရန် ၅၂% ဖြစ်၍ ထက်ဝက်ကျော်သည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 445, correctRate: 90.1, optionSelectionCounts: [401, 14, 12, 18] },
  },
  {
    itemId: 'item_chal_08_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 9~12번·기사 내용 일치',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 9~12번 유형 · 기사 일치] 다음 글의 내용과 같은 것을 고르십시오.\n\n"최근 투명 페트병을 일반 플라스틱과 따로 분리배출하는 제도가 전국으로 확대되었다. 투명 페트병은 내용물을 비우고 라벨을 제거한 뒤 찌그러뜨려 배출해야 고품질 의류나 가방의 원료로 재활용될 수 있다. 만약 이물질이 묻어 있으면 재활용이 어려워 일반 쓰레기로 버려야 한다."',
    options: [
      '투명 페트병은 라벨을 붙인 채로 배출해도 재활용된다.',
      '투명 페트병은 일반 플라스틱과 함께 섞어서 버려야 한다.',
      '깨끗하게 분리배출된 투명 페트병은 의류나 가방 원료로 쓰일 수 있다.',
      '이물질이 묻은 페트병도 모두 의류 원료로 재활용된다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'내용물을 비우고 라벨을 제거한 뒤 찌그러뜨려 배출해야 고품질 의류나 가방의 원료로 재활용될 수 있다'라고 명시되어 있으므로 3번이 일치합니다.",
    explanationZh:
      "原文指出干净分类投放的透明塑料瓶可再生为高品质衣物或包袋原料，选3。",
    multilingualExplanations: {
      ko: "깨끗이 분리배출된 투명 페트병이 의류·가방 원료로 재활용된다는 3번이 일치합니다.",
      zh: "正确分类的透明塑料瓶可制成服装和箱包原料，选3。",
      en: "Cleanly sorted clear PET bottles can be recycled into fabric for clothes or bags (Option 3).",
      ja: "正しく分別された透明ペットボトルは衣類やバッグの原料になる3番が正解です。",
      vi: "Chai nhựa trong suốt phân loại sạch có thể tái chế làm nguyên liệu quần áo, túi xách (Đáp án 3).",
      my: "သန့်ရှင်းစွာ ခွဲခြားစွန့်ပစ်သော ပလတ်စတစ်ဘူးများကို အဝတ်အထည်နှင့် အိတ်ကုန်ကြမ်းအဖြစ် ပြန်သုံးနိုင်သည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 93.0, optionSelectionCounts: [10, 10, 400, 10] },
  },
  {
    itemId: 'item_chal_08_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 13~16번·환경 대화 일치',
    difficultyLevel: 3,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 13~16번 유형] 다음 대화를 듣고 대화의 내용과 같은 것을 고르십시오.\n\n여자: "민수 씨, 커피 마실 때 매번 텀블러를 들고 다니네요. 씻기 귀찮지 않아요?"\n남자: "처음에는 조금 번거로웠는데, 습관이 되니까 괜찮아요. 게다가 카페마다 300원에서 500원씩 할인도 해 줘서 한 달이면 커피 한두 잔 값은 아낄 수 있더라고요."',
    options: [
      '남자는 텀블러를 사용하는 것이 아직도 너무 불편하다고 생각한다.',
      '남자는 텀블러 할인 덕분에 한 달에 커피 값을 꽤 절약하고 있다.',
      '여자는 매일 텀블러를 가지고 다니며 할인을 받고 있다.',
      '카페에서는 텀블러를 가져와도 할인 혜택을 주지 않는다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자가 카페 할인 덕분에 '한 달이면 커피 한두 잔 값은 아낄 수 있더라고요'라고 말했으므로 2번이 일치합니다.",
    explanationZh:
      "男士说靠随行杯折扣一个月能省下一两杯咖啡钱，与选项2一致。",
    multilingualExplanations: {
      ko: "텀블러 할인으로 커피 값을 절약하고 있다는 2번이 정확합니다.",
      zh: "男士因自带杯折扣节省了咖啡费，选2。",
      en: "The man saves enough money via tumbler discounts to cover one or two coffees a month (Option 2).",
      ja: "タンブラー割引でコーヒー代を節約しているという2番が正解です。",
      vi: "Người đàn ông tiết kiệm được tiền cà phê nhờ ưu đãi mang bình cá nhân (Đáp án 2).",
      my: "ကိုယ်ပိုင်ခွက် လျှော့ဈေးကြောင့် တစ်လလျှင် ကော်ဖီဖိုး ချွေတာနိုင်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 94.0, optionSelectionCounts: [9, 395, 10, 6] },
  },

  // =========================================================================
  // 09강: 대중문화와 한류 열풍 (읽기 23~24번 / 듣기 25~28번)
  // =========================================================================
  {
    itemId: 'item_chal_09_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 23번·필자의 심정·태도',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 23번 유형] 다음 글에서 밑줄 친 부분에 나타난 필자의 태도로 가장 알맞은 것을 고르십시오.\n\n"한국 드라마가 세계적인 인기를 얻으며 콘텐츠 수출이 크게 늘었다. <u>하지만 단기 흥행에만 치중해 비슷한 소재를 반복한다면 해외 팬들의 관심이 금세 식을 수도 있어 걱정이 앞선다.</u>"',
    options: ['우려하고 있다', '안도하고 있다', '만족하고 있다', '무관심하다'],
    correctIndex: 0,
    explanationKo:
      "'비슷한 소재를 반복한다면 관심이 금세 식을 수도 있어 걱정이 앞선다'는 앞으로의 부정적 가능성을 걱정하는 '우려하고 있다(1번)'가 정확합니다.",
    explanationZh:
      "“担心热度迅速消退(걱정이 앞선다)”明确表达了作者的“担忧(우려하고 있다)”态度，选1。",
    multilingualExplanations: {
      ko: "소재 반복으로 인기가 식을까 봐 걱정하는 태도는 '우려하고 있다(1번)'입니다.",
      zh: "担心题材雷同导致人气下降，态度为“担忧(우려하고 있다)”。",
      en: "Expressing worry that global interest may fade corresponds to '우려하고 있다' (concerned).",
      ja: "人気低下を心配しているため「懸念している（우려하고 있다）」が正解です。",
      vi: "Lo ngại sự quan tâm sẽ giảm sút tương ứng với '우려하고 있다' (Đáp án 1).",
      my: "စိတ်ဝင်စားမှု လျော့သွားမည်ကို စိုးရိမ်နေသဖြင့် '우려하고 있다' (အဖြေ ၁) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 88.8, optionSelectionCounts: [382, 16, 18, 14] },
  },
  {
    itemId: 'item_chal_09_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 24번·한류 지문 세부 일치',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 24번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"과거에 비해 온라인 동영상 플랫폼이 보편화되었으므로, 이제 해외 시청자들도 자막을 통해 한국 콘텐츠를 시차 없이 접한다. 이러한 문화적 파급력은 한국 음식과 화장품 구매, 나아가 한국어 학습 열풍으로까지 이어지고 있다."',
    options: [
      '온라인 플랫폼 확산 이후에도 해외 시청자는 한국 콘텐츠를 몇 달 뒤에야 본다.',
      '한류의 인기는 드라마 시청을 넘어 한국어 학습과 소비로 확산되고 있다.',
      '자막 기술 부족으로 해외 시청자의 접근성이 낮아졌다.',
      '한국 콘텐츠는 아시아 지역에서만 소비되고 있다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'한국 음식과 화장품 구매, 나아가 한국어 학습 열풍으로까지 이어지고 있다'라고 명시되어 있으므로 2번이 일치합니다.",
    explanationZh:
      "原文指出韩流影响力已延伸至韩餐、美妆消费及韩语学习热潮，选2。",
    multilingualExplanations: {
      ko: "한류가 한국 음식·화장품 소비와 한국어 학습 열풍으로 확산되고 있다는 2번이 일치합니다.",
      zh: "韩流影响力正向消费和韩语学习扩散，选2。",
      en: "Hallyu's ripple effect extends to Korean food, cosmetics, and learning Korean (Option 2).",
      ja: "韓流が食品・化粧品購入や韓国語学習へと広がっている2番が正解です。",
      vi: "Sức lan tỏa Hallyu mở rộng sang tiêu dùng và học tiếng Hàn (Đáp án 2).",
      my: "ကိုရီးယားယဉ်ကျေးမှုသည် စားသောက်ကုန်၊ အလှကုန်နှင့် ကိုရီးယားဘာသာ သင်ယူမှုအထိ ပျံ့နှံ့လာသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 415, correctRate: 92.5, optionSelectionCounts: [10, 384, 11, 10] },
  },
  {
    itemId: 'item_chal_09_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 25~28번·인터뷰 화자 태도',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 25~28번 유형] 다음 인터뷰를 듣고 남자의 태도로 가장 알맞은 것을 고르십시오.\n\n진행자: "최근 한국 영화의 해외 수상 소식이 잇따르고 있는데요, 앞으로의 전망을 어떻게 보십니까?"\n남자(영화 평론가): "매우 고무적입니다. 다만 대작 영화에만 투자가 쏠리는 현상은 시급히 개선되어야 합니다. 신인 감독들의 참신한 독립 영화에 대한 지원이 뒷받침되어야 한류의 저력이 오래 유지될 것입니다."',
    options: [
      '현재의 성과를 긍정하면서도 창작 생태계 편중 문제를 지적하고 있다.',
      '한국 영화의 해외 수상 실적을 전혀 인정하지 않고 있다.',
      '대작 영화에만 모든 예산을 집중 투자해야 한다고 주장하고 있다.',
      '독립 영화에 대한 정부의 지원이 너무 많다고 비판하고 있다.',
    ],
    correctIndex: 0,
    explanationKo:
      "'매우 고무적입니다(성과 긍정)'라고 평가하면서도 '다만 대작 영화에만 투자가 쏠리는 현상은 시급히 개선되어야 합니다(편중 문제 지적)'라고 균형 있게 말하고 있으므로 1번이 정답입니다.",
    explanationZh:
      "影评人先肯定海外获奖令人鼓舞，接着指出投资过度集中于商业大片的弊端，态度对应选项1。",
    multilingualExplanations: {
      ko: "성과를 긍정('고무적')하면서도 투자 편중 문제를 지적('시급히 개선')하는 1번이 정확합니다.",
      zh: "既肯定成绩又指出投资失衡问题，选1。",
      en: "He praises recent success ('고무적') while critiquing investment bias toward blockbusters (Option 1).",
      ja: "成果を評価しつつ投資偏重の問題点を指摘する1番が正解です。",
      vi: "Vừa ghi nhận thành quả vừa chỉ ra sự mất cân bằng đầu tư (Đáp án 1).",
      my: "အောင်မြင်မှုကို ချီးကျူးရင်း ရင်းနှီးမြှုပ်နှံမှု မညီမျှခြင်းကို ထောက်ပြနေသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 395, correctRate: 86.3, optionSelectionCounts: [341, 18, 20, 16] },
  },

  // =========================================================================
  // 10강: 사건·사고와 기상 뉴스 (읽기 9~12번 / 듣기 21~24번 뉴스 보도)
  // =========================================================================
  {
    itemId: 'item_chal_10_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 9~12번·기상 안전 기사 일치',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 9~12번 유형] 다음 기사의 내용과 같은 것을 고르십시오.\n\n"올여름 중부 지방에 이례적인 폭우가 사흘째 이어지는 가운데, 하천 주변 산책로와 지하차도 일부가 통제되고 있다. 행정안전부는 침수가 시작된 지하 공간에는 절대 진입하지 말고, 재난 문자 안내에 따라 신속히 높은 곳으로 대피할 것을 당부했다."',
    options: [
      '중부 지방에는 한 달 동안 비가 전혀 오지 않았다.',
      '하천 주변 산책로는 폭우에도 정상적으로 개방되어 있다.',
      '침수가 시작된 지하 공간에는 들어가지 말고 높은 곳으로 피해야 한다.',
      '행정안전부는 재난 문자 발송을 중단하기로 결정했다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'침수가 시작된 지하 공간에는 절대 진입하지 말고 높은 곳으로 대피할 것을 당부했다'와 3번이 일치합니다.",
    explanationZh:
      "报道明确提醒切勿进入积水地下空间，应迅速转移至高处，选3。",
    multilingualExplanations: {
      ko: "침수된 지하 공간 진입을 피하고 높은 곳으로 대피하라는 3번이 기사 내용과 일치합니다.",
      zh: "勿入积水地下空间并向高处避险，选3。",
      en: "Avoid flooded underground areas and evacuate to higher ground (Option 3).",
      ja: "浸水した地下空間に入らず高所へ避難すべきだという3番が一致します。",
      vi: "Không vào không gian ngầm bị ngập và sơ tán lên nơi cao (Đáp án 3).",
      my: "ရေဝင်နေသော မြေအောက်ခန်းသို့ မဝင်ဘဲ မြင့်ရာသို့ တိမ်းရှောင်ရမည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 94.5, optionSelectionCounts: [6, 9, 397, 8] },
  },
  {
    itemId: 'item_chal_10_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기·뉴스 문형(-는 가운데/-다 보면)',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 문법 점검] 다음 ( )에 들어갈 표현이 순서대로 바르게 짝지어진 것을 고르십시오.\n\n"기후 위기가 심화( ㉠ ) 각국 정부가 탄소 중립 정책을 서두르고 있다. 지금처럼 화석 연료를 계속 사용( ㉡ ) 미래 세대가 감당할 환경 피해는 더욱 커질 것이다."',
    options: [
      '㉠ 되는 가운데 / ㉡ 하다 보면',
      '㉠ 되느라고 / ㉡ 하는 바람에',
      '㉠ 될수록 / ㉡ 하기 마련이면',
      '㉠ 된 덕분에 / ㉡ 하려면',
    ],
    correctIndex: 0,
    explanationKo:
      "㉠은 진행 중인 배경 상황을 나타내는 '-는 가운데(되는 가운데)', ㉡은 행동 반복에 따른 결과·경고를 나타내는 '-다 보면(하다 보면)'이 정확합니다.",
    explanationZh:
      "㉠表示进行中的大背景“되는 가운데”，㉡表示持续如此导致的后果“하다 보면”，选1。",
    multilingualExplanations: {
      ko: "배경 상황 '되는 가운데'와 반복 결과 경고 '하다 보면'의 1번이 정확합니다.",
      zh: "大背景“되는 가운데”与持续后果“하다 보면”搭配最准确，选1。",
      en: "Ongoing backdrop ('되는 가운데') and cumulative warning ('하다 보면') make Option 1 correct.",
      ja: "背景状況「되는 가운데」と継続の結果「하다 보면」の1番が正解です。",
      vi: "Bối cảnh '되는 가운데' và hệ quả lặp lại '하다 보면' khớp với đáp án 1.",
      my: "အခြေအနေ '되는 가운데' နှင့် အကျိုးဆက် '하다 보면' တွဲထားသော အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 400, correctRate: 87.5, optionSelectionCounts: [350, 20, 18, 12] },
  },
  {
    itemId: 'item_chal_10_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 21~24번·뉴스·보도 담화',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 21~24번 유형 · 뉴스 보도] 다음 뉴스를 듣고 보도 내용과 같은 것을 고르십시오.\n\n아나운서: "서울시가 여름철 집중 호우에 대비해 인공지능 기반 침수 예측 시스템을 도입했습니다. 도로 곳곳에 설치된 센서가 실시간으로 수위를 측정해 위험이 감지되면 곧바로 인근 주민에게 대피 알림을 전송합니다. 시 관계자는 초기 대응 시간을 기존보다 절반 이상 단축할 수 있을 것으로 기대했습니다."',
    options: [
      '서울시는 겨울철 폭설을 막기 위해 인공지능 시스템을 폐지했다.',
      '도로 센서가 수위를 실시간으로 측정해 위험 시 주민에게 알림을 보낸다.',
      '새 시스템 도입으로 초기 대응 시간이 기존보다 두 배 더 길어졌다.',
      '대피 알림은 침수가 완전히 끝난 뒤에 전송된다.',
    ],
    correctIndex: 1,
    explanationKo:
      "도로 센서가 실시간 수위를 측정해 위험 감지 시 곧바로 대피 알림을 전송한다고 보도했으므로 2번이 일치합니다.",
    explanationZh:
      "新闻播报道路传感器实时监测水位，发现险情立即向居民推送避险提醒，选2。",
    multilingualExplanations: {
      ko: "도로 센서가 수위를 실시간 측정해 대피 알림을 보낸다는 2번이 보도 내용과 일치합니다.",
      zh: "传感器实时测水位并发送避险通知，选2。",
      en: "Road sensors measure water levels in real time and alert nearby residents of danger (Option 2).",
      ja: "道路センサーが水位をリアルタイム計測し避難通知を送る2番が正解です。",
      vi: "Cảm biến đường bộ đo mực nước theo thời gian thực và gửi cảnh báo sơ tán (Đáp án 2).",
      my: "လမ်းပေါ်ရှိ ဆင်ဆာများက ရေအမြင့်ကို တိုင်းတာပြီး သတိပေးချက် ပို့ပေးသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 92.2, optionSelectionCounts: [8, 378, 14, 10] },
  },

  // =========================================================================
  // 11강: 심리와 인간 행동의 이해 (읽기 39~41번 / 듣기 25~28번)
  // =========================================================================
  {
    itemId: 'item_chal_11_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 39~41번·주어진 문장 삽입 ①',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 39~41번 유형] 다음 <보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.\n\n<보기> 그러나 단 한 사람이라도 자신의 편을 들어주면 동조 현상은 급격히 줄어들었다.\n\n사람들은 집단 안에서 다수의 의견에 무비판적으로 따르는 경향이 있다. ( ㉠ ) 애쉬의 실험에서도 참가자 대부분이 명백한 오답을 말한 다수를 따라 답을 바꾸었다. ( ㉡ ) 이처럼 다수의 압력은 개인의 판단을 쉽게 흔든다. ( ㉢ ) 이는 소수라도 지지자가 있을 때 개인이 용기를 내어 소신을 지킬 수 있음을 보여 준다. ( ㉣ )',
    options: ['㉠', '㉡', '㉢', '㉣'],
    correctIndex: 2,
    explanationKo:
      "㉢ 앞에서는 다수의 압력으로 판단이 흔들린다고 했고, ㉢ 뒤의 '이는 소수라도 지지자가 있을 때 소신을 지킬 수 있음'의 '이는'이 바로 <보기>의 '단 한 사람이라도 자신의 편을 들어주면 동조 현상이 줄어들었다'를 가리키므로 ㉢(3번)이 정답입니다.",
    explanationZh:
      "㉢后句“이는 소수라도 지지자가 있을 때…”中的“이는”正指代例句“只要有一个人站在自己这边，从众现象便骤减”，故选㉢(3)。",
    multilingualExplanations: {
      ko: "㉢ 뒤 문장의 '이는 소수라도 지지자가 있을 때'가 <보기>의 '단 한 사람이라도 편을 들어주면'을 받으므로 ㉢(3번)이 정확합니다.",
      zh: "㉢后句的“이는”承接例句内容，故插入㉢位置最准确。",
      en: "The sentence after ㉢ ('This shows that even with a minority supporter...') directly refers back to the given sentence, so ㉢ (Option 3) fits.",
      ja: "㉢直後の「これは少数でも支持者がいれば〜」が例文を受けるため㉢（3番）が正解です。",
      vi: "Câu sau ㉢ ('Điều này cho thấy khi có dù chỉ ít người ủng hộ...') nối trực tiếp với câu cho sẵn nên chọn ㉢.",
      my: "㉢ နောက်ရှိ စာကြောင်းက ပေးထားသော စာကြောင်းကို တိုက်ရိုက်ညွှန်းဆိုနေသဖြင့် ㉢ (အဖြေ ၃) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 79.5, optionSelectionCounts: [20, 38, 306, 21] },
  },
  {
    itemId: 'item_chal_11_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 39~41번·주어진 문장 삽입 ②',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 39~41번 유형] 다음 <보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.\n\n<보기> 하지만 이러한 자기 합리화가 반복되면 잘못된 습관을 고칠 기회를 잃기 일쑤이다.\n\n사람은 자신의 행동과 신념이 어긋날 때 심리적 불편함을 느낀다. ( ㉠ ) 이때 행동을 바꾸기보다 그럴듯한 변명을 만들어 스스로를 위로하는 경우가 많다. ( ㉡ ) 예를 들어 운동을 거른 뒤 “오늘은 피곤하니까 쉬는 게 건강에 좋아”라고 생각하는 것이다. ( ㉢ ) 따라서 불편함을 피하려 변명하기보다 문제를 직시하는 태도가 필요하다. ( ㉣ )',
    options: ['㉠', '㉡', '㉢', '㉣'],
    correctIndex: 2,
    explanationKo:
      "㉡ 뒤에서 자기 합리화의 구체적 예시('예를 들어~')를 제시한 직후인 ㉢에 '하지만 이러한 자기 합리화가 반복되면~'이 들어가야 뒤의 결론('따라서~ 문제를 직시하는 태도가 필요하다')으로 매끄럽게 연결됩니다.",
    explanationZh:
      "㉡后举出自我合理化的具体例子，接着在㉢处用“하지만 이러한 자기 합리화가 반복되면”转折引出弊端，再衔接“따라서”结论，选㉢(3)。",
    multilingualExplanations: {
      ko: "예시 문장 뒤이자 결론('따라서') 앞인 ㉢에 <보기>의 역접 경고 문장이 들어가야 논리가 완결됩니다.",
      zh: "置于例子之后、结论“따라서”之前的㉢处衔接最紧密。",
      en: "Placing the warning after the example and right before the 'Therefore' conclusion puts it at ㉢ (Option 3).",
      ja: "具体例の後で結論「따라서」の前に当たる㉢（3番）が最適です。",
      vi: "Đặt sau ví dụ và ngay trước kết luận '따라서' tại vị trí ㉢ (Đáp án 3).",
      my: "ဥပမာနောက်နှင့် နိဂုံး '따라서' ရှေ့ဖြစ်သော ㉢ (အဖြေ ၃) သည် အမှန်ကန်ဆုံးဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 375, correctRate: 81.3, optionSelectionCounts: [18, 32, 305, 20] },
  },
  {
    itemId: 'item_chal_11_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 25~28번·심리 강연 요지',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 25~28번 유형] 다음 심리학 강연을 듣고 강연자의 핵심 주장을 고르십시오.\n\n여자(교수): "아이에게 공부를 잘할 때마다 돈이나 선물을 주는 외적 보상 체계는 단기적으로는 효과가 있어 보입니다. 그러나 보상이 사라지면 아이는 공부 자체에 흥미를 잃기 일쑤입니다. 결국 스스로 성취감을 느끼는 내적 동기를 길러 주는 것이 장기적으로 훨씬 효과적이라는 점에서 부모의 칭찬 방식도 바뀌어야 합니다."',
    options: [
      '돈이나 선물 같은 외적 보상은 평생 학습 동기를 유지해 준다.',
      '외적 보상보다 스스로 성취감을 느끼는 내적 동기를 키우는 것이 중요하다.',
      '아이에게는 어떠한 칭찬이나 격려도 하지 말아야 한다.',
      '단기적인 학습 효과를 높이려면 선물을 계속 늘려야 한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "외적 보상은 사라지면 흥미를 잃기 일쑤이므로 '스스로 성취감을 느끼는 내적 동기를 길러 주는 것이 장기적으로 훨씬 효과적'이라는 2번이 핵심 주장입니다.",
    explanationZh:
      "教授指出外在奖励消失后易丧失兴趣，长远来看培养内在成就感与内驱力更重要，选2。",
    multilingualExplanations: {
      ko: "단기적 외적 보상보다 장기적 내적 동기를 길러 주는 것이 중요하다는 2번이 핵심 주장입니다.",
      zh: "培养内在成就动机比外在物质奖励更重要，选2。",
      en: "Cultivating intrinsic motivation is far more effective long-term than external rewards (Option 2).",
      ja: "外的報酬より内発的動機を育てることが重要だという2番が核心主張です。",
      vi: "Nuôi dưỡng động lực nội tại hiệu quả lâu dài hơn phần thưởng bên ngoài (Đáp án 2).",
      my: "ပြင်ပဆုလာဘ်ထက် အတွင်းစိတ်လှုံ့ဆော်မှု မွေးမြူခြင်းက ပိုမိုအရေးကြီးသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 90.8, optionSelectionCounts: [12, 354, 12, 12] },
  },

  // =========================================================================
  // 12강: 신문 표제어 & 3·4급 파이널 (읽기 25~27번 / 듣기 21~24번 파이널)
  // =========================================================================
  {
    itemId: 'item_chal_12_read_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'vocabHanja',
    skillNameKo: '읽기 25~27번·신문 기사 제목 추론 ①',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 25~27번 유형] 다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.\n\n<전기차 수출 ‘호조’… 올해 사상 최대 실적 눈앞>',
    options: [
      '전기차 수출이 부진하여 올해 목표 달성이 어려워졌다.',
      '전기차 수출이 순조롭게 잘 되어 올해 역대 최고 기록을 세울 전망이다.',
      '전기차 가격 폭등으로 해외 판매가 전면 중단되었다.',
      '전기차 생산 공장이 협상 난항으로 문을 닫았다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'호조'는 흐름이 매우 순조롭고 좋다는 뜻이고, '사상 최대 실적 눈앞'은 역대 최고 기록 달성이 곧 이루어질 전망이라는 뜻이므로 2번이 정답입니다.",
    explanationZh:
      "“호조”指势头良好，“사상 최대 실적 눈앞”指即将创历史最高业绩，对应选项2。",
    multilingualExplanations: {
      ko: "'호조(순조로움)'와 '사상 최대 실적 눈앞(역대 최고 전망)'을 정확히 풀이한 2번이 정답입니다.",
      zh: "“호조”意为良好，“사상 최대”意为历史最高，选2。",
      en: "'호조' (strong trend) and '사상 최대 눈앞' (nearing an all-time record) match Option 2.",
      ja: "「好調（호조）」と「史上最高実績目前」を正しく言い換えた2番が正解です。",
      vi: "'호조' (tích cực) và '사상 최대' (kỷ lục cao nhất lịch sử) khớp với đáp án 2.",
      my: "'호조' (အခြေအနေကောင်း) နှင့် '사상 최대' (သမိုင်းတစ်လျှောက် အမြင့်ဆုံး) ဖြစ်၍ အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 430, correctRate: 91.4, optionSelectionCounts: [14, 393, 12, 11] },
  },
  {
    itemId: 'item_chal_12_read_02',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'vocabHanja',
    skillNameKo: '읽기 25~27번·신문 기사 제목 추론 ②',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 25~27번 유형] 다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.\n\n<노사 임금 협상 ‘난항’… 끝내 합의 실패, 파업 제동 걸리나>',
    options: [
      '회사와 노동조합이 임금 협상을 순조롭게 마무리했다.',
      '회사와 노동조합의 임금 협상이 큰 어려움을 겪으며 합의에 이르지 못했다.',
      '노동조합이 임금 인상을 포기하고 즉시 업무에 복귀했다.',
      '회사가 직원들의 임금을 두 배로 폭등시키기로 결정했다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'노사(노동조합과 회사)', '난항(진행이 매우 어려움)', '합의 실패'를 정확히 풀이한 2번이 정답입니다.",
    explanationZh:
      "“노사”指劳资双方，“난항”指陷入僵局、进展艰难，与选项2完全一致。",
    multilingualExplanations: {
      ko: "노사 임금 협상이 어려움('난항')을 겪어 합의에 실패했다는 2번이 정확합니다.",
      zh: "劳资薪资谈判陷入困境未能达成协议，选2。",
      en: "'난항' (hitting rough waters) and '합의 실패' (failed agreement) match Option 2.",
      ja: "労使交渉が「難航」し合意に至らなかった2番が正解です。",
      vi: "Đàm phán lương giữa công ty và công đoàn gặp bế tắc ('난항') và bất thành (Đáp án 2).",
      my: "လစာညှိနှိုင်းမှု အခက်အခဲကြုံပြီး သဘောတူညီမှု မရရှိခဲ့ (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 89.8, optionSelectionCounts: [14, 377, 15, 14] },
  },
  {
    itemId: 'item_chal_12_listen_01',
    seriesId: 'hanup_topik_challenge',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 21~24번·파이널 경제 뉴스 종합',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 21~24번 파이널 종합] 다음 뉴스를 듣고 보도 내용과 같은 것을 고르십시오.\n\n아나운서: "디지털 전환이 가속화되는 가운데, 지난해 국내 온라인 뉴스 이용률은 64%로 5년 전보다 크게 늘어난 반면 종이 신문 구독률은 12%로 절반 이상 줄어들었습니다. 언론계는 단순 속보 경쟁에서 벗어나 깊이 있는 심층 기획 기사로 독자들의 신뢰를 회복하기 위해 팔을 걷어붙이고 있습니다."',
    options: [
      '지난해 종이 신문 구독률은 5년 전보다 두 배 이상 늘었다.',
      '온라인 뉴스 이용률은 12%에 불과한 것으로 조사되었다.',
      '언론계는 신뢰 회복을 위해 심층 기획 기사를 강화하려고 적극 나서고 있다.',
      '언론계는 심층 기사보다 단순 속보 경쟁에 집중하기로 결정했다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'깊이 있는 심층 기획 기사로 독자들의 신뢰를 회복하기 위해 팔을 걷어붙이고 있습니다(적극 나서고 있다)'와 3번이 완벽히 일치합니다.",
    explanationZh:
      "新闻结尾指出媒体正积极（팔을 걷어붙이다）通过深度企划报道挽回读者信任，选3。",
    multilingualExplanations: {
      ko: "심층 기획 기사로 신뢰 회복에 적극 나서고 있다('팔을 걷어붙이다')는 3번이 정확합니다.",
      zh: "媒体界正积极加强深度报道以重塑信任，选3。",
      en: "News organizations are actively stepping up ('팔을 걷어붙이다') in-depth reporting to rebuild trust (Option 3).",
      ja: "深層企画記事で信頼回復に積極的に取り組んでいる3番が正解です。",
      vi: "Giới báo chí đang tích cực đẩy mạnh bài viết chuyên sâu để lấy lại niềm tin (Đáp án 3).",
      my: "သတင်းမီဒီယာများသည် ယုံကြည်မှုပြန်ရရန် နက်နဲသော ဆောင်းပါးများ အားစိုက်ရေးသားနေသည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 405, correctRate: 92.6, optionSelectionCounts: [9, 10, 375, 11] },
  },
];
