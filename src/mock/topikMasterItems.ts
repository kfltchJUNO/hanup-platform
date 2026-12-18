import { ItemBankQuestion } from '../types/hanup';

/**
 * 🏅 [4순위 완성] 한업 TOPIK 완성편 (TOPIK II · 5–6급 · 12강)
 * 고난도 실전 문항 번호 매핑 확인 문제 36선 (각 강 읽기 2문항 + 듣기 1문항 = 총 36문항)
 * - 읽기 28–31, 32–34, 35–38, 39–41, 42–43, 44–47, 48–50 / 듣기 33–36, 37–40, 41–44, 45–48, 49–50 전 유형 완비
 */
export const TOPIK_MASTER_ITEMS: ItemBankQuestion[] = [
  // =========================================================================
  // 01강: 환경 보호와 경제 발전의 양립 (읽기 32~34번 / 듣기 33~36번)
  // =========================================================================
  {
    itemId: 'item_mast_01_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 32~34번·고급 논설문 내용 일치',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 32~34번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"유럽연합의 탄소국경조정제도 도입은 환경 규제가 더 이상 도덕적 권고가 아니라 국제 무역의 실질적 장벽으로 작동하고 있음을 보여 준다. 단기적으로는 친환경 공정 전환 비용이 기업에 부담을 주는 반면, 이를 선제적으로 충족하지 못한 기업은 수출 판로 자체를 잃을 수밖에 없다. 따라서 녹색 전환은 선택이 아닌 생존 전략으로 인식되어야 한다."',
    options: [
      '환경 규제는 국제 무역에서 여전히 도덕적 권고 수준에 머물러 있다.',
      '친환경 전환에 선제 대응하지 못하면 수출 시장에서 경쟁력을 잃게 된다.',
      '친환경 공정 전환은 기업에 단기적인 비용 부담을 전혀 주지 않는다.',
      '녹색 전환은 대기업보다 소비자에게만 요구되는 선택 사항이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'선제적으로 충족하지 못한 기업은 수출 판로 자체를 잃을 수밖에 없다'고 명시되어 있으므로 2번이 정확히 일치합니다.",
    explanationZh:
      "原文明确指出“未能抢先满足环保标准的企业势必丧失出口销路”，与选项2完全一致。",
    multilingualExplanations: {
      ko: "친환경 기준을 선제적으로 충족하지 못하면 수출 판로를 잃게 된다는 2번이 일치합니다.",
      zh: "未提前完成绿色转型的企业将失去出口市场，选2。",
      en: "Firms that fail to adapt proactively risk losing export markets altogether (Option 2).",
      ja: "先制的に対応できない企業は輸出販路を失わざるを得ないという2番が正解です。",
      vi: "Doanh nghiệp không chủ động chuyển đổi xanh sẽ mất thị trường xuất khẩu (Đáp án 2).",
      my: "ကြိုတင်မပြင်ဆင်သော ကုမ္ပဏီများသည် ပို့ကုန်ဈေးကွက် ဆုံးရှုံးမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 86.3, optionSelectionCounts: [18, 354, 22, 16] },
  },
  {
    itemId: 'item_mast_01_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'writing54Logic',
    skillNameKo: '읽기 32~34번·논설문 핵심 주제',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 32~34번 유형] 다음 글의 주제로 가장 알맞은 것을 고르십시오.\n\n"과거에는 환경 보호와 경제 성장이 서로 상충하는 제로섬 관계로 여겨졌다. 그러나 재생에너지와 순환경제 산업이 급성장하면서 환경 친화적 혁신이 오히려 새로운 일자리와 부가가치를 창출하는 사례가 늘고 있다. 이제 환경 보호는 성장을 가로막는 족쇄가 아니라 지속 가능한 발전의 핵심 동력으로 재평가되고 있다."',
    options: [
      '환경 규제가 국가 경제 성장을 가로막는 구조적 한계',
      '환경 보호와 경제 성장이 상호 시너지를 내는 패러다임 전환',
      '재생에너지 산업의 수익성 악화와 투자 위축 실태',
      '개발도상국의 산업화 과정에서 나타난 환경 파괴 사례',
    ],
    correctIndex: 1,
    explanationKo:
      "환경 보호가 성장을 막는 족쇄에서 '지속 가능한 발전의 핵심 동력'으로 바뀌어 경제 성장과 양립·시너지를 내는 패러다임 전환(2번)이 주제입니다.",
    explanationZh:
      "文章阐述环保从“增长枷锁”转变为“可持续发展新动力”的范式转换，选2。",
    multilingualExplanations: {
      ko: "환경 보호와 경제 성장이 양립·시너지를 내는 패러다임 전환(2번)이 핵심 주제입니다.",
      zh: "环保与经济增长形成协同的新范式转变，选2。",
      en: "The theme is the paradigm shift where environmental protection drives economic growth (Option 2).",
      ja: "環境保護と経済成長が相乗効果を生むパラダイム転換を述べる2番が主題です。",
      vi: "Chủ đề là sự chuyển đổi mô hình khi bảo vệ môi trường tạo động lực tăng trưởng (Đáp án 2).",
      my: "သဘာဝပတ်ဝန်းကျင် ထိန်းသိမ်းမှုနှင့် စီးပွားရေးတိုးတက်မှု အပြန်အလှန် အကျိုးပြုမှု (အဖြေ ၂) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 395, correctRate: 88.1, optionSelectionCounts: [18, 348, 16, 13] },
  },
  {
    itemId: 'item_mast_01_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 33~36번·전문가 강연 요지',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 33~36번 유형] 다음 강연을 듣고 강연자의 핵심 주장을 고르십시오.\n\n남자(경제학자): "기업에 일률적인 탄소세만 부과하면 영세 중소기업은 설비를 바꿀 여력이 없어 도산할 위험이 큽니다. 규제의 실효성을 높이려면 단순히 처벌 수위를 올릴 것이 아니라, 친환경 기술 전환에 필요한 장기 저리 금융 지원과 세제 혜택이 반드시 뒷받침되어야 합니다."',
    options: [
      '중소기업 보호를 위해 모든 탄소 규제를 전면 폐지해야 한다.',
      '환경 규제가 실효를 거두려면 처벌과 함께 전환 지원 정책이 병행되어야 한다.',
      '탄소세는 대기업보다 영세 중소기업에 더 높게 부과해야 한다.',
      '친환경 기술 전환은 정부의 개입 없이 시장에만 맡겨 두어야 한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'단순히 처벌 수위를 올릴 것이 아니라, 장기 저리 금융 지원과 세제 혜택이 반드시 뒷받침되어야 한다'고 강조하므로 2번이 핵심 주장입니다.",
    explanationZh:
      "学者强调不能只靠罚款惩戒，必须配套金融与税收扶持政策才能让环保规制落地生效，选2。",
    multilingualExplanations: {
      ko: "단순 처벌을 넘어 금융·세제 전환 지원이 뒷받침되어야 한다는 2번이 핵심 주장입니다.",
      zh: "环保规制需与转型扶持政策并行方可见效，选2。",
      en: "Effective green regulation requires pairing penalties with financial and tax support for transition (Option 2).",
      ja: "罰則だけでなく転換支援政策を並行すべきだという2番が核心主張です。",
      vi: "Quy định môi trường cần đi kèm chính sách hỗ trợ chuyển đổi mới hiệu quả (Đáp án 2).",
      my: "အပြစ်ပေးမှုအပြင် အသွင်ကူးပြောင်းရေး ထောက်ပံ့မှုမူဝါဒများ ပူးတွဲလိုအပ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 89.2, optionSelectionCounts: [16, 339, 13, 12] },
  },

  // =========================================================================
  // 02강: 초고령화 사회와 세대 간 갈등 (읽기 35~38번 / 듣기 37~40번)
  // =========================================================================
  {
    itemId: 'item_mast_02_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 35~38번·필자의 주장 추론',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 35~38번 유형] 다음 글에서 필자가 주장하는 바로 가장 알맞은 것을 고르십시오.\n\n"초고령화 사회로 진입함에 따라 정년 연장 요구가 거세지고 있다. 그러나 연공서열형 임금 체계를 그대로 둔 채 정년만 연장하면 기업의 인건비 부담이 급증해 신규 청년 채용이 위축될 위험이 크다. 따라서 정년 연장이 세대 간 갈등으로 번지지 않으려면 직무와 성과에 기반한 합리적 임금 개편이 선행되어야 한다."',
    options: [
      '청년 일자리 보호를 위해 정년 연장 논의 자체를 중단해야 한다.',
      '정년 연장은 연공서열형 임금 체계를 더욱 강화하는 방향으로 추진해야 한다.',
      '정년 연장의 부작용을 막기 위해 직무·성과 중심의 임금 개편이 선행되어야 한다.',
      '기업의 인건비 부담은 고령 근로자의 자발적 퇴직으로만 해결할 수 있다.',
    ],
    correctIndex: 2,
    explanationKo:
      "마지막 문장의 '따라서 ~ 직무와 성과에 기반한 합리적 임금 개편이 선행되어야 한다'가 필자의 핵심 주장(3번)입니다.",
    explanationZh:
      "尾句“따라서…必须先行推进基于职务与绩效的薪酬改革”即作者核心主张，选3。",
    multilingualExplanations: {
      ko: "마지막 문장의 당위 표현('직무·성과 기반 임금 개편 선행')과 일치하는 3번이 정답입니다.",
      zh: "作者主张推行延退前必须先改革薪酬体系，选3。",
      en: "Reforming pay toward job/performance-based systems must precede retirement-age extension (Option 3).",
      ja: "職務・成果中心の賃金改革が先行すべきだという3番が筆者の主張です。",
      vi: "Cần cải cách lương theo năng lực trước khi tăng tuổi nghỉ hưu (Đáp án 3).",
      my: "အငြိမ်းစားအသက် မတိုးမီ အလုပ်တာဝန်အခြေခံ လစာစနစ် ပြုပြင်ရမည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 400, correctRate: 90.5, optionSelectionCounts: [14, 12, 362, 12] },
  },
  {
    itemId: 'item_mast_02_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 35~38번·글의 집필 목적',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 35~38번 유형] 필자가 이 글을 쓴 목적으로 가장 알맞은 것을 고르십시오.\n\n"노년층을 단순히 복지의 수혜자나 부양의 대상으로만 바라보는 시선은 세대 간 위화감을 키우는 법이다. 실제로 건강하고 전문성을 갖춘 은퇴 인력이 지역사회 멘토링과 사회적 기업에 참여해 높은 가치를 창출하는 사례가 늘고 있다. 이제 고령층을 사회의 짐이 아닌 적극적 생산 주체로 재인식하는 사회적 전환이 필요하다."',
    options: [
      '노년층에 대한 고정관념을 깨고 적극적 사회 참여 주체로 인식할 것을 촉구하려고',
      '고령층 대상 복지 예산의 비효율적 집행 내역을 고발하려고',
      '은퇴 후 노후 자금을 모으는 개인 재테크 방법을 안내하려고',
      '청년층의 해외 취업 확대 방안을 홍보하려고',
    ],
    correctIndex: 0,
    explanationKo:
      "노년층을 부양 대상으로만 보지 말고 '적극적 생산 주체로 재인식하는 사회적 전환이 필요하다'고 촉구하는 1번이 집필 목적입니다.",
    explanationZh:
      "文章呼吁打破对老年人的刻板印象，将其重新认识为积极的社会生产主体，选1。",
    multilingualExplanations: {
      ko: "고령층을 부양 대상이 아닌 적극적 참여 주체로 재인식하자는 1번이 목적입니다.",
      zh: "呼吁将高龄群体视为积极的社会参与主体，选1。",
      en: "The author urges society to move past stereotypes and view seniors as active contributors (Option 1).",
      ja: "高齢者を積極的な生産主体として再認識するよう促す1番が目的です。",
      vi: "Kêu gọi thay đổi định kiến và nhìn nhận người cao tuổi là chủ thể đóng góp tích cực (Đáp án 1).",
      my: "သက်ကြီးရွယ်အိုများကို တက်ကြွသော ပါဝင်သူများအဖြစ် ပြန်လည်ရှုမြင်ရန် တိုက်တွန်းခြင်း (အဖြေ ၁) ဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 91.4, optionSelectionCounts: [352, 13, 11, 9] },
  },
  {
    itemId: 'item_mast_02_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 37~40번·대담 핵심 논지',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 37~40번 유형] 다음 대담을 듣고 여자의 의견으로 가장 알맞은 것을 고르십시오.\n\n남자: "디지털 키오스크 확산으로 고령층이 일상생활에서 큰 불편을 겪고 있습니다."\n여자: "맞습니다. 그런데 어르신 대상 스마트폰 교육만 늘려서는 한계가 있습니다. 애초에 기기 설계 단계부터 큰 글씨와 음성 안내를 의무화하는 ‘모두를 위한 디자인’을 제도화해야 진정한 디지털 포용이 가능합니다."',
    options: [
      '고령층의 디지털 소외는 어르신 교육만 확대하면 완전히 해소된다.',
      '기기 설계 단계부터 고령층 친화적 인터페이스를 제도화해야 한다.',
      '매장의 모든 키오스크를 철거하고 현금 결제만 허용해야 한다.',
      '디지털 기기 사용법은 젊은 세대에게만 필수적인 역량이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "여자는 교육만으로는 한계가 있으며 '설계 단계부터 큰 글씨·음성 안내를 의무화하는 모두를 위한 디자인을 제도화해야 한다'고 주장하므로 2번이 정답입니다.",
    explanationZh:
      "女士主张仅靠培训不够，必须从设备设计阶段就制度化适老化界面（大字体、语音引导），选2。",
    multilingualExplanations: {
      ko: "설계 단계부터 고령층 친화 디자인을 제도화해야 한다는 2번이 여자의 핵심 의견입니다.",
      zh: "应从设计阶段制度化适老化交互界面，选2。",
      en: "She argues inclusive design must be mandated from the device design stage (Option 2).",
      ja: "設計段階から高齢者配慮デザインを制度化すべきだという2番が正解です。",
      vi: "Cần thể chế hóa thiết kế thân thiện với người cao tuổi ngay từ khâu thiết kế (Đáp án 2).",
      my: "ဒီဇိုင်းအဆင့်မှစ၍ သက်ကြီးရွယ်အို အဆင်ပြေသော စနစ်ကို ဥပဒေပြုရမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 90.8, optionSelectionCounts: [12, 354, 14, 10] },
  },

  // =========================================================================
  // 03강: 경쟁과 협력의 가치 (읽기 35~38번 / 듣기 33~36번 입장 비교)
  // =========================================================================
  {
    itemId: 'item_mast_03_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 35~38번·협력의 시너지 논지',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 35~38번 유형] 다음 글의 중심 내용으로 가장 알맞은 것을 고르십시오.\n\n"과거 산업화 시대에는 개인의 역량을 극대화하는 무한 경쟁이 효율을 높이는 지름길로 여겨졌다. 그러나 문제의 복잡성이 커진 오늘날에는 한 분야의 전문가 혼자서 해법을 찾기 어렵다. 서로 다른 배경을 지닌 구성원들이 지식을 공유하며 협력할 때 비로소 단순한 합을 뛰어넘는 창의적 시너지 효과가 창출된다."',
    options: [
      '복잡한 현대 사회의 문제 해결에는 개인 경쟁보다 이질적 역량의 협력이 필수적이다.',
      '전문가 한 사람이 모든 의사결정을 단독으로 내리는 것이 가장 효율적이다.',
      '구성원들의 배경이 동일할수록 혁신적인 아이디어가 많이 나온다.',
      '경쟁이 완전히 사라지면 기업의 생산성이 즉시 절반으로 하락한다.',
    ],
    correctIndex: 0,
    explanationKo:
      "복잡해진 현대 문제 해결에는 개인 경쟁을 넘어 '서로 다른 배경을 지닌 구성원들의 협력을 통한 시너지 창출'이 핵심이라는 1번이 정답입니다.",
    explanationZh:
      "文章主旨在于复杂时代解决问题更需要多元背景成员的协作共创协同效应，选1。",
    multilingualExplanations: {
      ko: "복잡한 현대 문제 해결을 위해 다양한 역량의 협력이 필수적이라는 1번이 중심 내용입니다.",
      zh: "复杂问题需依靠多元背景成员的协作产生协同效应，选1。",
      en: "Solving complex modern problems requires cross-disciplinary collaboration over solo competition (Option 1).",
      ja: "複雑な現代課題の解決には異分野間の協力が不可欠だという1番が中心内容です。",
      vi: "Giải quyết vấn đề phức tạp hiện đại cần sự hợp tác đa ngành hơn cạnh tranh đơn lẻ (Đáp án 1).",
      my: "ရှုပ်ထွေးသော ခေတ်သစ်ပြဿနာများအတွက် နယ်ပယ်စုံ ပူးပေါင်းဆောင်ရွက်မှု မရှိမဖြစ်လိုအပ်သည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 91.9, optionSelectionCounts: [354, 12, 10, 9] },
  },
  {
    itemId: 'item_mast_03_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기·고급 연결(-는 데 그치지 않고)',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 고급 문법] 다음 ( )에 들어갈 가장 적절한 표현을 고르십시오.\n\n"상호 신뢰에 기반한 사내 멘토링 제도는 신입 사원의 적응을 돕는 ( ), 조직 전체의 이직률을 낮추고 업무 몰입도를 높이는 성과로 이어졌다."',
    options: ['데 그치지 않고', '바람에', '탓에', '나머지'],
    correctIndex: 0,
    explanationKo:
      "앞의 긍정적 효과('신입 사원 적응 지원')에서 멈추지 않고 뒤의 더 큰 성과('이직률 감소·몰입도 상승')로 확장되므로 '-는 데 그치지 않고(1번)'가 정확합니다.",
    explanationZh:
      "不仅停留在帮助新员工适应，更进一步降低离职率，递进扩展应选“데 그치지 않고”（选项1）。",
    multilingualExplanations: {
      ko: "앞의 성과에서 멈추지 않고 더 넓은 긍정 효과로 확장하므로 '데 그치지 않고(1번)'가 정답입니다.",
      zh: "表示不止于前项成果、进一步扩展，选1。",
      en: "Expanding from onboarding support to lower turnover requires '-는 데 그치지 않고' (Option 1).",
      ja: "前の効果に留まらず更なる成果へ広がる「데 그치지 않고（1番）」が正解です。",
      vi: "Không chỉ dừng lại ở hiệu quả trước mà còn mở rộng thêm nên chọn '데 그치지 않고' (Đáp án 1).",
      my: "ရှေ့အကျိုးကျေးဇူးတွင် မရပ်တန့်ဘဲ ပိုမိုကျယ်ပြန့်သွား၍ '데 그치지 않고' (အဖြေ ၁) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 395, correctRate: 89.6, optionSelectionCounts: [354, 16, 14, 11] },
  },
  {
    itemId: 'item_mast_03_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 33~36번·대담 화자 입장 비교',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 33~36번 유형] 다음 대담을 듣고 남자와 여자의 입장 차이로 알맞은 것을 고르십시오.\n\n남자: "기업 내 성과급 차등 지급은 직원들의 동기를 자극하고 우수 인재가 도태되지 않도록 이끄는 필수 장치입니다."\n여자: "물론 개인 성과 인정도 필요하지만, 지나친 차등 보상은 부서 간 정보 공유를 막고 단기 실적 경쟁만 부추깁니다. 개인 성과보다 팀 공동 목표 달성 비중을 높여야 합니다."',
    options: [
      '남자는 차등 성과급의 동기 부여 효과를, 여자는 공동 목표 기반 협업 보상을 강조한다.',
      '남자와 여자 모두 성과급 제도를 전면 폐지하자고 주장한다.',
      '남자는 팀 공동 보상을, 여자는 개인별 극단적 차등 보상을 지지한다.',
      '여자는 직원들의 정보 공유가 기업 경쟁력을 약화시킨다고 본다.',
    ],
    correctIndex: 0,
    explanationKo:
      "남자는 개인 차등 성과급의 동기 부여 순기능을, 여자는 과도한 차등의 폐해를 지적하며 팀 공동 목표 보상 강화를 주장하므로 1번이 정확합니다.",
    explanationZh:
      "男士强调差异化绩效奖金的激励作用，女士则主张提高团队共同目标的激励权重，选1。",
    multilingualExplanations: {
      ko: "남자는 차등 성과급의 동기 부여를, 여자는 팀 공동 목표 보상을 강조하므로 1번이 정확합니다.",
      zh: "男士支持个人绩效激励，女士强调团队协作激励，选1。",
      en: "The man emphasizes differentiated incentives for motivation; the woman stresses team-goal rewards (Option 1).",
      ja: "男性は個人成果給の動機付けを、女性はチーム共同目標報酬を強調する1番が正解です。",
      vi: "Nam nhấn mạnh thưởng cá nhân tạo động lực, nữ đề cao thưởng mục tiêu nhóm (Đáp án 1).",
      my: "အမျိုးသားက တစ်ဦးချင်းဆုကြေးကို အလေးပေးပြီး အမျိုးသမီးက အဖွဲ့လိုက်ပူးပေါင်းဆုကြေးကို အလေးပေးသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 375, correctRate: 88.5, optionSelectionCounts: [332, 14, 17, 12] },
  },

  // =========================================================================
  // 04강: 인공지능(AI) 발전과 기술 윤리 (읽기 28~31번 / 듣기 37~40번)
  // =========================================================================
  {
    itemId: 'item_mast_04_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 28~31번·과학·기술 장문 빈칸 ①',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 28~31번 유형] 다음 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.\n\n"인공지능 알고리즘은 방대한 과거 데이터를 학습해 미래를 예측한다. 그런데 학습 데이터 자체에 특정 성별이나 인종에 대한 사회적 편견이 내재되어 있다면, AI는 이를 객관적 진실로 받아들여 ( ). 따라서 알고리즘의 공정성을 확보하려면 기술 고도화보다 학습 데이터의 편향성 검증이 선행되어야 한다."',
    options: [
      '기존의 차별 구조를 오히려 확대 재생산하기 십상이다',
      '인간의 편견을 스스로 완벽하게 교정해 낸다',
      '과거 데이터와 무관하게 완전히 새로운 윤리를 창조한다',
      '데이터의 양이 적을수록 예측 정확도가 높아진다',
    ],
    correctIndex: 0,
    explanationKo:
      "편견이 내재된 데이터를 AI가 객관적 진실로 학습하면 '기존의 차별 구조를 오히려 확대 재생산하기 십상이다(1번)'가 뒤 문장의 '학습 데이터 편향성 검증 선행'과 완벽히 이어집니다.",
    explanationZh:
      "若训练数据本身包含偏见，AI极易将其放大再生产（확대 재생산하기 십상이다），与后文“必须先核查数据偏见”严密呼应，选1。",
    multilingualExplanations: {
      ko: "편향된 데이터를 학습한 AI가 차별을 확대 재생산하기 십상이라는 1번이 문맥상 완벽합니다.",
      zh: "带有偏见的训练数据极易导致AI放大既有歧视，选1。",
      en: "Biased training data easily causes AI to amplify and reproduce existing discrimination (Option 1).",
      ja: "偏見データにより既存差別を拡大再生産しがちだという1番が正解です。",
      vi: "Dữ liệu thiên vị dễ khiến AI khuếch đại và tái sản xuất sự phân biệt đối xử (Đáp án 1).",
      my: "ဘက်လိုက်သော အချက်အလက်ကြောင့် AI သည် ခွဲခြားဆက်ဆံမှုကို ပိုမိုချဲ့ထွင်တတ်သည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 410, correctRate: 85.4, optionSelectionCounts: [350, 22, 20, 18] },
  },
  {
    itemId: 'item_mast_04_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기 28~31번·고급 논술 문법(-(으)ㄹ 나위 없다)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 28~31번 유형] 다음 ( )에 들어갈 가장 알맞은 표현을 고르십시오.\n\n"생성형 AI는 외국어 자료를 신속히 번역하고 초안의 뼈대를 잡는 보조 도구로서는 ( ). 그러나 최종 판단과 논리적 책임까지 기계에 떠넘겨서는 안 된다."',
    options: [
      '더할 나위 없다',
      '종속되기 일쑤이다',
      '도태될 따름이다',
      '유보할 망정이다',
    ],
    correctIndex: 0,
    explanationKo:
      "앞 문장은 AI가 보조 도구로서 매우 훌륭함을 극찬하고 뒤 문장에서 '그러나'로 한계를 짚으므로, 완벽함을 뜻하는 고급 관용 문형 '더할 나위 없다(1번)'가 정확합니다.",
    explanationZh:
      "前句肯定AI作为辅助工具“再好不过（더할 나위 없다）”，后句用“그러나”转折强调责任在人，选1。",
    multilingualExplanations: {
      ko: "보조 도구로서 더 바랄 것이 없이 훌륭하다는 '더할 나위 없다(1번)'가 정확합니다.",
      zh: "表示作为辅助工具无可挑剔的“더할 나위 없다”，选1。",
      en: "'더할 나위 없다' (could not be better) accurately contrasts with the 'However' caveat that follows (Option 1).",
      ja: "補助ツールとして申し分ない「더할 나위 없다（1番）」が正解です。",
      vi: "'더할 나위 없다' (không thể tốt hơn) đối lập hoàn hảo với vế 'Tuy nhiên' phía sau (Đáp án 1).",
      my: "အကူအညီကိရိယာအဖြစ် အကောင်းဆုံးဖြစ်သည် ('더할 나위 없다', အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 84.9, optionSelectionCounts: [327, 22, 20, 16] },
  },
  {
    itemId: 'item_mast_04_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 37~40번·AI 윤리 다큐멘터리',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 37~40번 유형] 다음 다큐멘터리 해설을 듣고 내용과 같은 것을 고르십시오.\n\n여자(해설자): "자율주행 차량이나 의료 진단 AI가 오작동해 인명 피해가 발생했을 때, 법적 책임을 개발사·제조사·사용자 중 누구에게 물을 것인가는 여전히 뜨거운 쟁점입니다. 기술 상용화 속도를 법 제도가 따라가지 못하는 공백이 길어질수록 사회적 신뢰는 흔들릴 수밖에 없습니다."',
    options: [
      '의료 진단 AI 사고의 법적 책임 소재는 이미 전 세계적으로 완전히 합의되었다.',
      '기술 발전 속도에 비해 법·윤리 제도 정비가 뒤처지면 사회적 신뢰가 저하된다.',
      '자율주행 차량은 오작동 가능성이 전혀 없어 별도의 법 규제가 불필요하다.',
      'AI 사고가 발생하면 언제나 최종 사용자에게만 모든 법적 책임을 묻는다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'기술 상용화 속도를 법 제도가 따라가지 못하는 공백이 길어질수록 사회적 신뢰는 흔들릴 수밖에 없습니다'와 2번이 일치합니다.",
    explanationZh:
      "解说指出若法律制度滞后于技术商用速度，社会信任必将动摇，选2。",
    multilingualExplanations: {
      ko: "기술 속도를 법 제도가 못 따라가면 사회적 신뢰가 흔들린다는 2번이 정확합니다.",
      zh: "法律制度滞后于技术发展会削弱社会信任，选2。",
      en: "When legal frameworks lag behind rapid tech deployment, public trust erodes (Option 2).",
      ja: "法整備が技術商用化に追いつかないと社会的信頼が揺らぐという2番が正解です。",
      vi: "Khi luật pháp chậm hơn tốc độ công nghệ, niềm tin xã hội sẽ suy giảm (Đáp án 2).",
      my: "နည်းပညာအရှိန်ကို ဥပဒေက မလိုက်နိုင်ပါက လူမှုယုံကြည်မှု ကျဆင်းမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 90.0, optionSelectionCounts: [12, 351, 14, 13] },
  },

  // =========================================================================
  // 05강: 미디어 리터러시와 확증 편향 (읽기 32~34번 / 듣기 37~40번)
  // =========================================================================
  {
    itemId: 'item_mast_05_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 32~34번·확증 편향 메커니즘',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 32~34번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"확증 편향이란 자신의 기존 신념과 일치하는 정보는 적극 수용하고, 배치되는 정보는 의도적으로 외면하는 심리 경향을 말한다. 특히 SNS 알고리즘이 이용자가 선호할 만한 자극적 게시물만 반복 추천하는 탓에, 이용자는 마치 자신의 생각이 사회 전체의 다수 의견인 것처럼 착각하기 일쑤이다."',
    options: [
      '확증 편향은 자신의 신념과 반대되는 정보를 우선적으로 찾아보는 태도이다.',
      'SNS 알고리즘은 이용자에게 상반된 관점의 게시물을 균형 있게 노출한다.',
      '알고리즘 추천의 반복으로 이용자는 자신의 편향된 시각을 다수 의견으로 오인하기 쉽다.',
      '확증 편향은 SNS가 등장한 이후에야 인류에게 처음 나타난 현상이다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'이용자는 마치 자신의 생각이 사회 전체의 다수 의견인 것처럼 착각하기 일쑤이다'와 3번이 완벽히 일치합니다.",
    explanationZh:
      "算法反复推送符合偏好的内容，使用户容易误以为自己的观点代表社会主流，选3。",
    multilingualExplanations: {
      ko: "알고리즘 반복 추천으로 편향된 시각을 다수 의견으로 오인하기 쉽다는 3번이 일치합니다.",
      zh: "算法反复推荐易让用户把偏见误当成多数意见，选3。",
      en: "Repeated algorithmic curation tricks users into mistaking their bias for the majority view (Option 3).",
      ja: "アルゴリズム推薦の反復により自分の偏見を多数意見と誤認しやすい3番が正解です。",
      vi: "Thuật toán lặp lại khiến người dùng dễ nhầm quan điểm thiên lệch là ý kiến số đông (Đáp án 3).",
      my: "အယ်လ်ဂိုရီသမ်ကြောင့် မိမိ၏ ဘက်လိုက်အမြင်ကို အများစုအမြင်ဟု ထင်မှားတတ်သည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 400, correctRate: 91.5, optionSelectionCounts: [11, 12, 366, 11] },
  },
  {
    itemId: 'item_mast_05_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'writing54Logic',
    skillNameKo: '읽기 32~34번·미디어 리터러시 해법',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 32~34번 유형] 다음 글의 중심 생각으로 가장 알맞은 것을 고르십시오.\n\n"가짜뉴스를 원천 차단하겠다는 명분으로 정부가 모든 온라인 게시물을 사전 검열한다면 표현의 자유가 심각하게 위축될 수 있다. 따라서 법적 제재는 명백한 허위 사실에 의한 피해 구제에 한정하고, 근본적으로는 시민 개개인이 출처를 교차 검증하는 미디어 리터러시 역량을 기르는 데 주력해야 한다."',
    options: [
      '가짜뉴스 근절을 위해 정부의 전면적인 온라인 사전 검열을 도입해야 한다.',
      '사전 검열의 부작용을 피하면서 시민의 비판적 정보 판별 역량을 키우는 것이 근본 대책이다.',
      '허위 사실로 피해를 입더라도 온라인에서는 어떠한 법적 책임도 물어서는 안 된다.',
      '미디어 리터러시 교육은 언론인에게만 국한해 실시하면 충분하다.',
    ],
    correctIndex: 1,
    explanationKo:
      "전면 사전 검열 대신 피해 구제에 한정한 제재와 시민 개개인의 미디어 리터러시 역량 함양을 근본 해법으로 제시하는 2번이 중심 생각입니다.",
    explanationZh:
      "作者反对全面事前审查，主张将法律规制限定于救济，并着力提升公民的媒体素养，选2。",
    multilingualExplanations: {
      ko: "사전 검열을 지양하고 시민의 미디어 리터러시 역량을 키우자는 2번이 중심 생각입니다.",
      zh: "避免事前审查并提升公民媒体辨别力是根本之策，选2。",
      en: "Avoiding prior censorship while building citizens' media literacy is the core solution (Option 2).",
      ja: "事前検閲を避け市民のメディアリテラシーを高めるべきだという2番が中心思想です。",
      vi: "Tránh kiểm duyệt trước và nâng cao năng lực đánh giá thông tin của công dân là gốc rễ (Đáp án 2).",
      my: "ကြိုတင်ဆင်ဆာမဖြတ်ဘဲ ပြည်သူများ၏ သတင်းစိစစ်နိုင်စွမ်း မြှင့်တင်ခြင်းက အဓိကဖြစ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 88.9, optionSelectionCounts: [14, 338, 16, 12] },
  },
  {
    itemId: 'item_mast_05_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 37~40번·강연 핵심 논지',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 37~40번 유형] 다음 강연을 듣고 강연자가 강조하는 바를 고르십시오.\n\n남자(미디어학 교수): "왜 사람들은 명백한 거짓 뉴스도 쉽게 믿고 공유할까요? 연구 결과, 사실 여부보다 분노나 불안 같은 강한 감정을 자극하는 제목일수록 공유 속도가 여섯 배나 빨랐습니다. 결국 자극적 헤드라인을 접했을 때 곧바로 공유 버튼을 누르지 않고 10초만 멈춰 원문과 출처를 확인하는 습관이 여론 왜곡을 막는 가장 강력한 방패입니다."',
    options: [
      '감정을 자극하는 뉴스일수록 사실일 가능성이 여섯 배 높다.',
      '자극적인 제목에 즉각 반응해 공유하기보다 잠시 멈추어 출처를 검증해야 한다.',
      '모든 뉴스의 제목은 독자의 분노를 유발하도록 작성되어야 한다.',
      '가짜뉴스의 확산 속도는 원문 뉴스보다 훨씬 느린 편이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'곧바로 공유 버튼을 누르지 않고 10초만 멈춰 원문과 출처를 확인하는 습관'을 강조하므로 2번이 정답입니다.",
    explanationZh:
      "教授强调面对煽动情绪的标题不要立刻转发，停下10秒核实原文与出处才是最强防线，选2。",
    multilingualExplanations: {
      ko: "자극적 제목에 즉시 공유하지 말고 잠시 멈춰 출처를 확인하라는 2번이 핵심입니다.",
      zh: "面对情绪化标题应暂停转发并核查出处，选2。",
      en: "Pausing to verify the source rather than instantly sharing sensational headlines is key (Option 2).",
      ja: "刺激的な見出しにすぐ反応せず出所を確認する習慣を説く2番が正解です。",
      vi: "Nên dừng lại kiểm chứng nguồn thay vì chia sẻ ngay khi thấy tiêu đề giật gân (Đáp án 2).",
      my: "စိတ်လှုပ်ရှားဖွယ် ခေါင်းစီးတွေ့လျှင် ချက်ချင်းမမျှဝေဘဲ ရင်းမြစ်စစ်ဆေးရမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 92.2, optionSelectionCounts: [10, 355, 10, 10] },
  },

  // =========================================================================
  // 06강: 전통문화의 원형 보존과 상업화 (읽기 42~43번 / 듣기 41~44번)
  // =========================================================================
  {
    itemId: 'item_mast_06_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 42~43번·인문 지문 필자 태도',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 42~43번 유형] 다음 글에서 밑줄 친 부분에 나타난 화자(장인)의 심정으로 가장 알맞은 것을 고르십시오.\n\n"평생을 바쳐 지켜 온 전통 도자기 기법이 이제는 값싼 공장제 모조품에 밀려 설 자리를 잃고 있다. <u>관광객들이 천 원짜리 모조품 앞에서 전통의 멋을 칭찬하며 사진 찍는 모습을 볼 때마다, 묵묵히 가마 앞을 지켜 온 세월이 한순간에 부정당하는 듯한 씁쓸함을 지울 수 없다.</u>"',
    options: ['허탈하고 안타까워하고 있다', '뿌듯하고 자랑스러워하고 있다', '안도하며 만족해하고 있다', '무덤덤하고 무관심하다'],
    correctIndex: 0,
    explanationKo:
      "평생 지켜 온 전통이 모조품에 밀리고 '세월이 부정당하는 듯한 씁쓸함'을 토로하고 있으므로 '허탈하고 안타까워하고 있다(1번)'가 정확합니다.",
    explanationZh:
      "匠人面对廉价仿品取代一生守护的传统工艺，感到心酸失落（허탈하고 안타까워하고 있다），选1。",
    multilingualExplanations: {
      ko: "모조품에 밀린 전통을 보며 느끼는 씁쓸함과 상실감은 '허탈하고 안타까워하고 있다(1번)'입니다.",
      zh: "表达了匠人失落与惋惜的心境，选1。",
      en: "Feeling bitter as decades of craftsmanship are eclipsed by cheap imitations conveys despondency and regret (Option 1).",
      ja: "長年守った伝統が模造品に押される虚しさ・残念さを表す1番が正解です。",
      vi: "Cảm giác hụt hẫng, tiếc nuối khi nghề truyền thống bị hàng giả lấn át (Đáp án 1).",
      my: "တစ်သက်လုံး ထိန်းသိမ်းခဲ့သော ရိုးရာလက်မှုပညာ အတုများကြောင့် မှေးမှိန်သွားသဖြင့် ဝမ်းနည်းစိတ်ပျက်နေသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 92.6, optionSelectionCounts: [361, 10, 9, 10] },
  },
  {
    itemId: 'item_mast_06_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 42~43번·전통 계승 논지 일치',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 42~43번 유형] 다음 글의 내용과 같은 것을 고르십시오.\n\n"전통을 박물관 유리관 속에만 가두어 두면 다음 세대에게 잊히기 쉽다. 반면 상업적 흥행에만 매몰되어 역사적 맥락을 지워 버리면 그것은 더 이상 전통이 아니다. 진정한 계승은 원형의 미학과 정신을 깊이 이해한 바탕 위에서 현대인의 생활 양식에 맞게 창의적으로 재해석할 때 이루어진다."',
    options: [
      '전통문화는 대중의 접근을 막고 박물관 안에만 보관해야 온전히 계승된다.',
      '상업적 성공을 거두기만 하면 역사적 맥락은 생략해도 무방하다.',
      '전통의 본질을 존중하면서 현대 생활에 맞게 재해석하는 것이 바람직한 계승이다.',
      '전통문화는 현대인의 생활 양식과 결코 결합할 수 없다.',
    ],
    correctIndex: 2,
    explanationKo:
      "'원형의 미학과 정신을 깊이 이해한 바탕 위에서 현대인의 생활 양식에 맞게 창의적으로 재해석할 때 이루어진다'와 3번이 정확히 일치합니다.",
    explanationZh:
      "在尊重传统本质与精神的基础上结合现代生活进行创新再诠释才是真正的继承，选3。",
    multilingualExplanations: {
      ko: "원형의 정신을 이해하고 현대적으로 재해석하는 것이 진정한 계승이라는 3번이 일치합니다.",
      zh: "尊重本质并进行现代再诠释才是正确传承方式，选3。",
      en: "True preservation combines deep respect for original heritage with modern reinterpretation (Option 3).",
      ja: "本来の精神を尊重しつつ現代的に再解釈することが継承だという3番が正解です。",
      vi: "Kế thừa đúng đắn là tôn trọng bản chất truyền thống và diễn giải lại phù hợp đời sống hiện đại (Đáp án 3).",
      my: "ရိုးရာအနှစ်သာရကို လေးစားပြီး ခေတ်နှင့်အညီ ပြန်လည်ဖန်တီးခြင်းသည် စစ်မှန်သော ထိန်းသိမ်းမှုဖြစ်သည် (အဖြေ ၃)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 93.4, optionSelectionCounts: [8, 9, 355, 8] },
  },
  {
    itemId: 'item_mast_06_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 41~44번·문화유산 강연 요지',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 41~44번 유형] 다음 강연을 듣고 강연자의 견해와 일치하는 것을 고르십시오.\n\n여자(문화재 연구가): "최근 젊은 디자이너들이 한복의 선을 살려 일상복으로 재해석한 생활한복이 해외에서도 큰 호응을 얻고 있습니다. 일각에서는 원형 훼손을 우려하지만, 의복 문화는 시대마다 끊임없이 변화하며 살아남았습니다. 고유한 정체성을 잃지 않는 선에서의 변형은 전통의 생명력을 오히려 연장해 줍니다."',
    options: [
      '생활한복은 한복의 정체성을 완전히 파괴하므로 금지해야 한다.',
      '고유한 정체성을 유지하는 범위의 현대적 변형은 전통의 생명력을 높인다.',
      '한복은 역사상 단 한 번도 디자인이 바뀐 적이 없다.',
      '해외 소비자들은 생활한복에 전혀 관심을 보이지 않고 있다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'고유한 정체성을 잃지 않는 선에서의 변형은 전통의 생명력을 오히려 연장해 줍니다'와 2번이 정확히 일치합니다.",
    explanationZh:
      "学者认为在不失固有身份认同前提下的现代创新反而能延续传统生命力，选2。",
    multilingualExplanations: {
      ko: "정체성을 지키는 범위의 현대적 변형이 전통의 생명력을 높인다는 2번이 일치합니다.",
      zh: "保持固有特色前提下的现代创新有助于延续传统生命力，选2。",
      en: "Modern adaptations that preserve core identity actually extend a tradition's vitality (Option 2).",
      ja: "固有のアイデンティティを保った変容は伝統の生命力を延ばすという2番が正解です。",
      vi: "Sự biến tấu hiện đại giữ nguyên bản sắc giúp kéo dài sức sống truyền thống (Đáp án 2).",
      my: "မူလအနှစ်သာရ မပျောက်ဘဲ ခေတ်မီပြောင်းလဲခြင်းသည် ရိုးရာ၏ အသက်ရှည်မှုကို တိုးစေသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 375, correctRate: 91.7, optionSelectionCounts: [10, 344, 11, 10] },
  },

  // =========================================================================
  // 07강: 바람직한 교육: 지식 vs 창의성 (읽기 39~41번 심화 / 듣기 41~44번)
  // =========================================================================
  {
    itemId: 'item_mast_07_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 39~41번·심화 문장 삽입 ①',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 39~41번 유형 · 심화] 다음 <보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.\n\n<보기> 그러나 창의성은 아무런 지식도 없는 빈 머릿속에서 갑자기 솟아나는 것이 아니다.\n\n인공지능이 방대한 정보를 즉시 검색해 주는 시대가 되면서 암기식 교육에 대한 비판이 높다. ( ㉠ ) 이에 따라 지식 전달을 최소화하고 창의성 교육에 집중해야 한다는 주장이 힘을 얻고 있다. ( ㉡ ) 기존의 학문적 원리와 기초 지식을 깊이 체득해야만 서로 다른 개념을 연결해 새로운 해법을 떠올릴 수 있기 때문이다. ( ㉢ ) 따라서 미래 교육은 기초 지식과 창의적 탐구를 대립항이 아닌 상호 보완 관계로 설계해야 한다. ( ㉣ )',
    options: ['㉠', '㉡', '㉢', '㉣'],
    correctIndex: 1,
    explanationKo:
      "㉡ 앞에서는 '지식 전달 최소화·창의성 집중' 주장이 나오고, ㉡ 뒤에서는 '기초 지식을 깊이 체득해야만 새로운 해법을 떠올릴 수 있기 때문이다'로 이유를 밝히므로, 그 사이에 역접 반론인 <보기>가 들어가야 논리가 완벽히 연결됩니다(㉡, 2번).",
    explanationZh:
      "㉡前句主张弱化知识、专注创造力，㉡后句用“기 때문이다”解释必须掌握基础知识的原因，因此转折句<보기>必须置于㉡处（选项2）。",
    multilingualExplanations: {
      ko: "창의성 집중 주장(㉡ 앞)을 반박하고 기초 지식의 필요성 이유(㉡ 뒤 '~기 때문이다')를 연결하는 ㉡(2번)이 정답입니다.",
      zh: "置于弱化知识的主张之后、解释原因的“기 때문이다”之前的㉡处，选2。",
      en: "The sentence bridges the push to minimize knowledge (before ㉡) and the 'because foundational knowledge is needed' reason (after ㉡), fitting at ㉡ (Option 2).",
      ja: "知識最小化論（㉡前）に反論し理由文（㉡後）へつなぐ㉡（2番）が正解です。",
      vi: "Câu cho sẵn phản biện ý trước ㉡ và nối trực tiếp với lý do sau ㉡ nên chọn ㉡ (Đáp án 2).",
      my: "㉡ ရှေ့ရှိအဆိုကို ပြန်လည်ချေပပြီး နောက်ရှိအကြောင်းပြချက်နှင့် ဆက်စပ်ပေးသဖြင့် ㉡ (အဖြေ ၂) မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 365, correctRate: 78.6, optionSelectionCounts: [22, 287, 36, 20] },
  },
  {
    itemId: 'item_mast_07_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기·고급 대조/추가(-는 데 반해 / -(으)ㄹ 뿐더러)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 고급 문법] 다음 ( )에 들어갈 표현이 바르게 짝지어진 것을 고르십시오.\n\n"단일 정답만을 요구하는 객관식 평가는 채점의 공정성을 확보하기 쉬운 ( ㉠ ), 학생의 다양한 사고 과정을 담아내지 못한다. 더욱이 이러한 획일적 평가는 학습자의 호기심을 위축시( ㉡ ) 실패를 두려워하는 태도를 조장한다."',
    options: [
      '㉠ 데 반해 / ㉡ 킬 뿐더러',
      '㉠ 탓에 / ㉡ 킬 따름이다',
      '㉠ 나머지 / ㉡ 키기에 앞서',
      '㉠ 까닭에 / ㉡ 킬 망정',
    ],
    correctIndex: 0,
    explanationKo:
      "㉠은 장점(채점 공정성)과 단점(사고 과정 미반영)의 대조 '-는 데 반해', ㉡은 두 가지 부정적 영향을 점층적으로 연결하는 '-(으)ㄹ 뿐더러(위축시킬 뿐더러)'가 정확합니다.",
    explanationZh:
      "㉠对比客观题优缺点用“데 반해”，㉡递进列举弊端用“-(으)ㄹ 뿐더러”，选1。",
    multilingualExplanations: {
      ko: "장단점 대조 '데 반해'와 점층 추가 '-(으)ㄹ 뿐더러'가 결합된 1번이 정답입니다.",
      zh: "对比用“데 반해”，递进追加用“-(으)ㄹ 뿐더러”，选1。",
      en: "Contrast ('데 반해') paired with additive emphasis ('-(으)ㄹ 뿐더러') makes Option 1 exact.",
      ja: "対比「데 반해」と累加「-(으)ㄹ 뿐더러」の1番が正解です。",
      vi: "Đối lập '데 반해' kết hợp bổ sung tăng tiến '-(으)ㄹ 뿐더러' khớp với đáp án 1.",
      my: "နှိုင်းယှဉ်ချက် '데 반해' နှင့် ထပ်ပေါင်းချက် '-(으)ㄹ 뿐더러' တွဲသော အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 370, correctRate: 83.2, optionSelectionCounts: [308, 24, 20, 18] },
  },
  {
    itemId: 'item_mast_07_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 41~44번·미래 교육 강연',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 41~44번 유형] 다음 교육학 강연을 듣고 강연자의 생각과 같은 것을 고르십시오.\n\n남자(교육학자): "우리 교실에서는 학생이 오답을 말하면 곧바로 감점하고 부끄럽게 만드는 문화가 뿌리 깊습니다. 하지만 수많은 과학적 발견은 실패의 원인을 집요하게 분석하는 과정에서 탄생했습니다. 실패를 처벌의 대상이 아니라 탐구의 단서로 존중하는 ‘심리적 안전감’이 교실에 자리 잡을 때 비로소 융합형 인재가 자라납니다."',
    options: [
      '교실에서는 오답을 철저히 감점해야 학생의 집중력이 높아진다.',
      '실패를 탐구의 과정으로 포용하는 교실 문화가 창의적 인재 양성의 토대이다.',
      '과학적 발견은 단 한 번의 실패도 없이 완벽한 계획만으로 이루어진다.',
      '심리적 안전감이 높아지면 학생들의 학업 성취도가 크게 떨어진다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'실패를 처벌의 대상이 아니라 탐구의 단서로 존중하는 심리적 안전감이 자리 잡을 때 융합형 인재가 자라난다'와 2번이 정확히 일치합니다.",
    explanationZh:
      "学者指出将失败视为探索线索、营造心理安全感的课堂文化是培养创新人才的基石，选2。",
    multilingualExplanations: {
      ko: "실패를 탐구 과정으로 포용하는 심리적 안전감이 인재 양성의 토대라는 2번이 정답입니다.",
      zh: "包容失败的课堂心理安全感是培养创新人才的基础，选2。",
      en: "A classroom culture that treats failure as a clue for inquiry nurtures creative talent (Option 2).",
      ja: "失敗を探究の手掛かりとして包摂する心理的安全性が人材育成の土台である2番が正解です。",
      vi: "Văn hóa lớp học đón nhận thất bại như bước khám phá là nền tảng đào tạo nhân tài sáng tạo (Đáp án 2).",
      my: "ကျရှုံးမှုကို စူးစမ်းလေ့လာမှုအဖြစ် လက်ခံသော စာသင်ခန်းယဉ်ကျေးမှုသည် တီထွင်ဖန်တီးနိုင်သူများ မွေးထုတ်ပေးသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 92.1, optionSelectionCounts: [10, 350, 10, 10] },
  },

  // =========================================================================
  // 08강: 여가 생활과 행복의 기준(워라밸) (읽기 35~38번 / 듣기 41~44번)
  // =========================================================================
  {
    itemId: 'item_mast_08_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 35~38번·능동적 여가 주장',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 35~38번 유형] 다음 글에서 필자가 주장하는 바로 가장 알맞은 것을 고르십시오.\n\n"주 5일제와 연차 휴가가 정착되면서 여가 시간 자체는 늘었지만, 많은 현대인이 휴일 내내 침대에 누워 짧은 영상만 무의미하게 넘기다가 오히려 더 큰 피로감을 호소한다. 수동적인 시간 때우기는 진정한 휴식이 되지 못한다. 운동이나 독서, 창작 활동처럼 몸과 마음을 능동적으로 움직이는 여가를 실천할 때 비로소 삶의 활력과 자아실현을 얻을 수 있다."',
    options: [
      '여가 시간에는 아무것도 하지 않고 스마트폰 영상만 보는 것이 최선이다.',
      '단순히 시간을 보내는 수동적 휴식보다 능동적 여가 활동이 진정한 재충전을 돕는다.',
      '현대인은 여가 시간이 너무 많아 업무 효율이 떨어지고 있다.',
      '주 5일제 도입 이후 모든 직장인의 피로감이 완전히 사라졌다.',
    ],
    correctIndex: 1,
    explanationKo:
      "수동적 시간 때우기가 아닌 '몸과 마음을 능동적으로 움직이는 여가 실천'이 진정한 활력과 자아실현을 준다는 2번이 필자의 주장입니다.",
    explanationZh:
      "作者主张用积极主动的休闲活动取代消极刷屏，方能真正恢复活力，选2。",
    multilingualExplanations: {
      ko: "수동적 휴식 대신 능동적 여가를 실천해야 진정한 재충전이 된다는 2번이 정답입니다.",
      zh: "主动型休闲比消极消磨时间更能带来真正的充电，选2。",
      en: "Active leisure activities recharge life far better than passive scrolling (Option 2).",
      ja: "受動的な暇つぶしより能動的な余暇活動が真の再充電をもたらすという2番が正解です。",
      vi: "Hoạt động giải trí chủ động giúp tái tạo năng lượng tốt hơn nghỉ ngơi thụ động (Đáp án 2).",
      my: "တက်ကြွသော အားလပ်ချိန်လှုပ်ရှားမှုကသာ စစ်မှန်သော အားပြန်ဖြည့်မှုကို ပေးနိုင်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 390, correctRate: 92.8, optionSelectionCounts: [8, 362, 10, 10] },
  },
  {
    itemId: 'item_mast_08_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 35~38번·이스털린의 역설 이해',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 35~38번 유형] 다음 글의 내용과 일치하는 것을 고르십시오.\n\n"경제학자 이스털린은 일정 소득 수준에 도달하기 전까지는 소득이 늘수록 행복도가 높아지지만, 기본 욕구가 충족된 임계점을 넘어서면 소득 증가가 더 이상 행복을 비례적으로 높이지 못한다는 ‘이스털린의 역설’을 제시했다. 이는 물질적 풍요에 과도하게 몰두한 나머지 관계와 여가 같은 비물질적 가치를 소홀히 할 때 삶의 만족도가 정체됨을 시사한다."',
    options: [
      '소득이 많아질수록 인간의 행복도는 끝없이 비례해서 증가한다.',
      '기본 욕구 충족 수준을 넘으면 소득 증가만으로 행복도가 비례 상승하지 않는다.',
      '이스털린은 물질적 풍요만이 행복을 결정하는 유일한 요인이라고 보았다.',
      '빈곤층에게는 소득 증가가 행복도에 아무런 영향을 미치지 않는다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'기본 욕구가 충족된 임계점을 넘어서면 소득 증가가 더 이상 행복을 비례적으로 높이지 못한다'와 2번이 정확히 일치합니다.",
    explanationZh:
      "越过满足基本需求的临界点后，收入增长不再与幸福感成正比上升，选2。",
    multilingualExplanations: {
      ko: "임계점을 넘으면 소득 증가만으로 행복도가 비례 상승하지 않는다는 2번이 일치합니다.",
      zh: "达到临界点后收入增加不再线性提升幸福感，选2。",
      en: "Past the threshold of basic needs, higher income no longer raises happiness proportionally (Option 2).",
      ja: "基本欲求の臨界点を超えると所得増だけでは幸福度が比例上昇しない2番が正解です。",
      vi: "Vượt qua ngưỡng nhu cầu cơ bản, tăng thu nhập không còn làm tăng hạnh phúc theo tỷ lệ thuận (Đáp án 2).",
      my: "အခြေခံလိုအပ်ချက် ကျော်လွန်ပြီးနောက် ဝင်ငွေတိုးရုံဖြင့် ပျော်ရွှင်မှု တိုက်ရိုက်မတိုးတော့ (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 385, correctRate: 89.4, optionSelectionCounts: [16, 344, 14, 11] },
  },
  {
    itemId: 'item_mast_08_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 41~44번·유연근무제 사회·경제 강연',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 41~44번 유형] 다음 강연을 듣고 주 4일제 시범 도입 결과로 맞는 것을 고르십시오.\n\n남자(노동연구원 박사): "유럽과 국내 일부 기업이 임금 삭감 없는 주 4일제를 시범 도입한 결과, 당초 우려와 달리 매출과 업무 성과는 기존 수준을 유지하거나 소폭 상승했습니다. 불필요한 회의가 줄고 직원들의 업무 집중도와 이직 방지 효과가 커졌기 때문입니다. 다만 24시간 교대 근무가 필요한 제조·의료 현장에는 동일하게 적용하기 어려워 직종별 맞춤형 설계가 과제로 남았습니다."',
    options: [
      '시범 도입 기업들은 모두 매출이 절반 가까이 급감했다.',
      '불필요한 회의 감소와 집중도 향상으로 성과가 유지되거나 소폭 상승했다.',
      '제조업과 의료 현장에서도 별다른 어려움 없이 전면 도입이 완료되었다.',
      '주 4일제 도입으로 직원들의 이직률이 기존보다 크게 높아졌다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'불필요한 회의가 줄고 직원들의 업무 집중도가 커져 매출과 성과가 유지되거나 소폭 상승했다'와 2번이 일치합니다.",
    explanationZh:
      "试点企业因减少无效会议、提高专注度，业绩得以维持甚至小幅增长，选2。",
    multilingualExplanations: {
      ko: "회의 감소와 집중도 향상으로 성과가 유지·상승했다는 2번이 정확합니다.",
      zh: "减少无效会议并提升专注度使业绩维持或微升，选2。",
      en: "Cutting unnecessary meetings and boosting focus maintained or slightly raised performance (Option 2).",
      ja: "不要な会議削減と集中力向上により成果が維持・微増した2番が正解です。",
      vi: "Giảm họp thừa và tăng tập trung giúp hiệu suất duy trì hoặc tăng nhẹ (Đáp án 2).",
      my: "မလိုအပ်သော အစည်းအဝေးလျှော့ပြီး အာရုံစူးစိုက်မှုမြင့်လာသဖြင့် စွမ်းဆောင်ရည် တက်လာသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 91.1, optionSelectionCounts: [10, 346, 13, 11] },
  },

  // =========================================================================
  // 09강: 경제적 불평등과 복지의 역할 (읽기 44~47번 / 듣기 45~48번)
  // =========================================================================
  {
    itemId: 'item_mast_09_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 44~47번·시사 장문 ① (핵심 논점)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 44~47번 유형 · 장문 ①] 다음 글의 중심 내용으로 가장 알맞은 것을 고르십시오.\n\n"선별적 복지는 한정된 국가 재정을 저소득층에 집중 투입할 수 있어 재정 효율성이 높다는 평가를 받는다. 그러나 수혜 자격을 가려내는 과정에서 막대한 행정 비용이 소모되고, 서류 기준을 조금 넘겼다는 이유로 실질적 빈곤층이 지원에서 탈락하는 복지 사각지대가 발생하기 쉽다. 또한 수혜자에게 ‘가난한 사람’이라는 사회적 낙인을 찍어 신청 자체를 주저하게 만드는 부작용도 간과할 수 없다."',
    options: [
      '선별적 복지는 재정 효율성이라는 장점 이면에 사각지대와 낙인 효과라는 한계가 있다.',
      '선별적 복지는 행정 비용이 전혀 들지 않아 가장 완벽한 제도이다.',
      '복지 사각지대를 없애기 위해 저소득층의 수혜 자격을 더욱 까다롭게 제한해야 한다.',
      '보편적 복지는 선별적 복지보다 재정 부담이 훨씬 적다.',
    ],
    correctIndex: 0,
    explanationKo:
      "선별적 복지의 장점(재정 효율성)과 함께 행정 비용, 복지 사각지대, 낙인 효과라는 구조적 한계를 분석하고 있으므로 1번이 중심 내용입니다.",
    explanationZh:
      "文章在肯定选择性福利财政效率的同时，剖析了其盲区、行政成本与污名化效应等局限，选1。",
    multilingualExplanations: {
      ko: "선별적 복지의 재정 효율성 이면에 사각지대·낙인 효과 한계가 있다는 1번이 중심 내용입니다.",
      zh: "选择性福利兼具财政效率与盲区、污名化局限，选1。",
      en: "Targeted welfare is fiscally efficient yet suffers from coverage blind spots and social stigma (Option 1).",
      ja: "選別的福祉の効率性の裏にある死角地帯とスティグマ効果を指摘する1番が正解です。",
      vi: "Phúc lợi chọn lọc hiệu quả ngân sách nhưng có điểm mù và hiệu ứng kỳ thị (Đáp án 1).",
      my: "ရွေးချယ်ထောက်ပံ့မှုသည် ဘတ်ဂျက်ချွေတာသော်လည်း လစ်ဟာမှုနှင့် ခွဲခြားခံရမှု ကန့်သတ်ချက်ရှိသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 370, correctRate: 88.4, optionSelectionCounts: [327, 14, 15, 14] },
  },
  {
    itemId: 'item_mast_09_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 44~47번·시사 장문 ② (생산적 복지)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 44~47번 유형 · 장문 ②] 다음 글의 내용과 같은 것을 고르십시오.\n\n"현대 복지국가는 단순한 생계비 현금 지급에 머무르지 않고, 취약 계층이 스스로 노동 시장에 복귀할 수 있도록 돕는 ‘생산적 복지’를 지향한다. 직업 재교육과 돌봄 서비스, 주거 안정을 결합해 제공함으로써 복지 의존성을 낮추고 장기적으로는 세수 기반을 넓히는 선순환을 도모하는 것이다."',
    options: [
      '생산적 복지는 현금 생계비 지급 규모를 무한정 늘리는 정책만을 뜻한다.',
      '생산적 복지는 직업 재교육과 돌봄 등을 결합해 취약 계층의 자립과 노동 시장 복귀를 돕는다.',
      '생산적 복지가 확대되면 장기적으로 국가의 세수 기반이 사라진다.',
      '주거 안정과 돌봄 서비스는 생산적 복지와 무관한 영역이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'직업 재교육과 돌봄 서비스, 주거 안정을 결합해 제공함으로써 취약 계층이 노동 시장에 복귀하도록 돕는다'와 2번이 정확히 일치합니다.",
    explanationZh:
      "生产性福利结合职业再培训、照护与住房保障，助力弱势群体自立重返劳动力市场，选2。",
    multilingualExplanations: {
      ko: "직업 재교육·돌봄 등을 결합해 취약 계층의 자립과 노동 시장 복귀를 돕는다는 2번이 일치합니다.",
      zh: "通过职业培训与照护结合助弱势群体自立，选2。",
      en: "Productive welfare combines job retraining and care services to help vulnerable groups regain self-reliance (Option 2).",
      ja: "職業再教育とケアを組み合わせ自立・労働市場復帰を促す2番が正解です。",
      vi: "Phúc lợi sản xuất kết hợp đào tạo nghề và chăm sóc giúp người yếu thế tự lập (Đáp án 2).",
      my: "အသက်မွေးဝမ်းကျောင်း သင်တန်းနှင့် စောင့်ရှောက်မှုပေါင်းစပ်၍ ကိုယ်တိုင်ရပ်တည်နိုင်အောင် ကူညီသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 365, correctRate: 91.0, optionSelectionCounts: [11, 332, 12, 10] },
  },
  {
    itemId: 'item_mast_09_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 45~48번·복지 정책 토론',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 45~48번 유형] 다음 정책 토론을 듣고 남자의 반박 근거로 알맞은 것을 고르십시오.\n\n여자: "모든 시민에게 조건 없이 일정 금액을 지급하는 기본소득을 도입하면 복지 사각지대를 단번에 해소할 수 있습니다."\n남자: "취지에는 공감하지만, 전 국민에게 의미 있는 수준의 금액을 지급하려면 천문학적인 재원이 필요합니다. 기존 취약 계층 대상 맞춤형 복지 예산을 깎아 전 국민에게 똑같이 나누어 준다면, 오히려 가장 절박한 저소득층의 실질 혜택이 줄어드는 역효과가 날 수 있습니다."',
    options: [
      '기본소득은 복지 사각지대 해소 취지 자체에 전혀 의미가 없다.',
      '막대한 재원 조달 과정에서 기존 취약 계층의 실질 지원이 축소될 위험이 있다.',
      '전 국민에게 지급할 재원은 증세 없이도 이미 충분히 확보되어 있다.',
      '저소득층에게는 맞춤형 복지보다 일괄 현금 지급이 언제나 유리하다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자는 취지에는 공감하되 '기존 취약 계층 대상 맞춤형 복지 예산을 깎아 나누어 주면 저소득층의 실질 혜택이 줄어드는 역효과'를 반박 근거로 제시하므로 2번이 정답입니다.",
    explanationZh:
      "男士反驳称普发基本收入所需财政庞大，若削减原有定向福利反而会减少最困难低收入者的实际所得，选2。",
    multilingualExplanations: {
      ko: "재원 마련 과정에서 기존 취약 계층의 실질 혜택이 줄어들 역효과를 우려하는 2번이 반박 근거입니다.",
      zh: "反驳依据在于挤占原有定向预算反而不利于最困难群体，选2。",
      en: "His rebuttal warns that funding universal basic income could cut tailored support for the most vulnerable (Option 2).",
      ja: "財源確保の過程で脆弱層への実質支援が減る逆効果を指摘する2番が正解です。",
      vi: "Lập luận phản bác là ngân sách quá lớn có thể làm giảm hỗ trợ thực tế cho người nghèo nhất (Đáp án 2).",
      my: "ဘတ်ဂျက်ရှာဖွေရာတွင် အမှန်တကယ်လိုအပ်သူများ၏ ထောက်ပံ့မှု လျော့နည်းသွားနိုင်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 360, correctRate: 87.2, optionSelectionCounts: [16, 314, 15, 15] },
  },

  // =========================================================================
  // 10강: 익명성과 온라인 표현의 자유 (읽기 44~47번 / 듣기 45~48번 토론)
  // =========================================================================
  {
    itemId: 'item_mast_10_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 44~47번·익명성 논쟁 ①',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 44~47번 유형] 다음 글의 필자가 인터넷 실명제 전면 도입에 신중한 이유를 고르십시오.\n\n"악성 댓글을 뿌리 뽑기 위해 인터넷 실명제를 전면 도입하자는 여론이 높다. 그러나 과거 실명제 시행 사례를 분석한 연구에 따르면, 실명 확인이 악성 댓글 감소에 미친 효과는 미미한 반면 해외 플랫폼으로의 이용자 이탈과 표현의 자유 위축, 대규모 개인정보 유출 위험만 커진 것으로 나타났다. 따라서 사전적 실명 강제보다 사후 책임 강화와 플랫폼의 신속한 제재가 더 합리적이다."',
    options: [
      '악성 댓글이 사회적으로 전혀 문제가 되지 않기 때문이다.',
      '악성 댓글 억제 효과는 적은 반면 표현 위축과 개인정보 유출 위험이 크기 때문이다.',
      '해외 플랫폼이 이미 전 세계적으로 실명제를 의무화했기 때문이다.',
      '사후 법적 책임을 묻는 것이 기술적으로 완전히 불가능하기 때문이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'악성 댓글 감소 효과는 미미한 반면 표현의 자유 위축과 대규모 개인정보 유출 위험만 커졌다'는 2번이 신중한 이유입니다.",
    explanationZh:
      "实名制抑制恶评效果甚微，却带来言论受限与大规模个人信息泄露风险，选2。",
    multilingualExplanations: {
      ko: "억제 효과는 미미하고 표현 위축과 개인정보 유출 위험이 크다는 2번이 정답입니다.",
      zh: "抑制效果有限且伴随言论萎缩与隐私泄露风险，选2。",
      en: "Real-name mandates barely curb malicious comments while chilling speech and risking data breaches (Option 2).",
      ja: "抑制効果は小さく表現萎縮と個人情報流出リスクが大きいという2番が正解です。",
      vi: "Hiệu quả ngăn bình luận ác ý thấp nhưng rủi ro rò rỉ dữ liệu và thu hẹp tự do ngôn luận cao (Đáp án 2).",
      my: "မကောင်းသောမှတ်ချက် လျော့နည်းမှုနည်းပြီး ကိုယ်ရေးအချက်အလက် ပေါက်ကြားမှုအန္တရာယ် ကြီးမားသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 91.6, optionSelectionCounts: [8, 348, 12, 12] },
  },
  {
    itemId: 'item_mast_10_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기·6급 고급 문법(-(으)ㄹ 망정 / -는 한)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 6급 고급 문법] 다음 ( )에 들어갈 표현이 바르게 짝지어진 것을 고르십시오.\n\n"민주 사회는 소수의 불편한 비판을 감수( ㉠ ) 권력에 의한 사전 검열만큼은 결코 허용할 수 없다. 다만 허위 조작과 인신공격을 방치( ㉡ ) 건강한 공론장은 유지될 수 없다."',
    options: [
      '㉠ 할망정 / ㉡ 하는 한',
      '㉠ 하느라고 / ㉡ 한 덕분에',
      '㉠ 할수록 / ㉡ 하는 대신에',
      '㉠ 하자마자 / ㉡ 할 따름이다',
    ],
    correctIndex: 0,
    explanationKo:
      "㉠은 앞의 불편을 감수하더라도 뒤의 원칙만은 지킨다는 '-(으)ㄹ 망정(감수할망정)', ㉡은 방치가 지속되는 조건을 밝히는 '-는 한(방치하는 한)'이 정확합니다.",
    explanationZh:
      "㉠表示“宁可承受不便也绝不允许事前审查”的“-(으)ㄹ 망정”，㉡表示条件限度“只要放任……”的“-는 한”，选1。",
    multilingualExplanations: {
      ko: "강한 양보 원칙 '할망정'과 조건 한계 '하는 한'의 1번이 6급 정답입니다.",
      zh: "强让步“할망정”与条件限定“하는 한”搭配准确，选1。",
      en: "Concessive resolve ('할망정') and conditional limit ('하는 한') make Option 1 exact.",
      ja: "強い譲歩「할망정」と条件「하는 한」の1番が正解です。",
      vi: "Nhượng bộ mạnh '할망정' và điều kiện giới hạn '하는 한' khớp đáp án 1.",
      my: "ပြင်းထန်သော ဝန်ခံချက် '할망정' နှင့် ကန့်သတ်ချက် '하는 한' တွဲသော အဖြေ ၁ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 355, correctRate: 81.4, optionSelectionCounts: [289, 24, 24, 18] },
  },
  {
    itemId: 'item_mast_10_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 45~48번·고급 토론 화자 공통점/차이',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 45~48번 유형] 다음 토론을 듣고 두 토론자의 의견으로 맞는 것을 고르십시오.\n\n남자(법학자): "포털과 SNS 플랫폼은 악성 댓글을 통해 트래픽 수익을 얻으면서도 단순 중개자라는 이유로 책임을 회피해 왔습니다. 플랫폼에 징벌적 손해배상 책임을 물어야 자정 노력이 작동합니다."\n여자(IT 정책 연구원): "플랫폼의 신속한 삭제 의무 강화에는 동의합니다. 그러나 과도한 징벌적 배상을 부과하면 플랫폼이 소송을 피하려고 정당한 비판 게시물까지 기계적으로 삭제하는 ‘과잉 차단’을 낳을 수 있어 명확한 삭제 가이드라인이 우선되어야 합니다."',
    options: [
      '여자는 플랫폼의 삭제 의무를 전면 폐지해야 한다고 본다.',
      '남자는 플랫폼의 법적 책임 강화를, 여자는 과잉 차단을 막을 명확한 기준 선행을 강조한다.',
      '남자와 여자 모두 포털 플랫폼이 단순 중개자이므로 책임이 없다고 동의한다.',
      '남자는 정당한 비판 게시물도 모두 자동 삭제해야 한다고 주장한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자는 징벌적 손해배상 등 책임 강화를, 여자는 삭제 의무에는 동의하되 과잉 차단을 막을 명확한 가이드라인 선행을 강조하므로 2번이 정확합니다.",
    explanationZh:
      "男士主张加大平台法律追责，女士则担心过度屏蔽，主张先明确删除准则，选2。",
    multilingualExplanations: {
      ko: "남자는 플랫폼 책임 강화를, 여자는 과잉 차단 방지 기준 선행을 강조하는 2번이 정확합니다.",
      zh: "男士强调平台追责，女士强调先立明确标准防过度删除，选2。",
      en: "The man seeks stricter platform liability while the woman calls for clear guidelines to prevent over-censorship (Option 2).",
      ja: "男性は責任強化を、女性は過剰遮断を防ぐ明確な指針の先行を強調する2番が正解です。",
      vi: "Nam nhấn mạnh trách nhiệm pháp lý của nền tảng, nữ đề cao tiêu chí rõ ràng tránh chặn quá mức (Đáp án 2).",
      my: "အမျိုးသားက ပလက်ဖောင်းတာဝန်ယူမှု တိုးမြှင့်ရန်၊ အမျိုးသမီးက တိကျသောစံနှုန်း ဦးစွာသတ်မှတ်ရန် ပြောသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 365, correctRate: 87.9, optionSelectionCounts: [12, 321, 16, 16] },
  },

  // =========================================================================
  // 11강: 국제 사회의 협력과 기후·환경 연대 (읽기 48~50번 최고난도 / 듣기 49~50번)
  // =========================================================================
  {
    itemId: 'item_mast_11_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 48~50번·최고난도 장문 ① (목적/논지)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 48~50번 유형 · 최고난도 ①] 다음 글의 중심 논지로 가장 알맞은 것을 고르십시오.\n\n"국제 기후 협상에서 선진국은 개발도상국의 현재 탄소 배출 급증을 지적하고, 개발도상국은 선진국이 산업혁명 이후 누적 배출한 역사적 책임을 거론하며 맞선다. 그러나 책임 공방으로 시간을 허비하는 태도는 지구촌 전체의 기후 재앙을 앞당길 따름이다. 이제 상호 비난에 앞서, 선진국의 녹색 기술·재정 지원과 개도국의 단계적 감축 이행을 연계하는 ‘차별화된 공동 책임’ 원칙을 실질화해야 한다."',
    options: [
      '기후 위기의 책임은 오직 개발도상국에만 있으므로 개도국이 모든 비용을 부담해야 한다.',
      '선진국과 개도국은 책임 공방을 멈추고 기술 지원과 감축 이행을 연계한 공정한 분담을 실천해야 한다.',
      '기후 협상은 국가 간 이해관계가 달라 어떠한 합의도 도출할 필요가 없다.',
      '선진국은 자국 산업 보호를 위해 녹색 기술 이전을 전면 중단해야 한다.',
    ],
    correctIndex: 1,
    explanationKo:
      "상호 책임 공방을 멈추고 선진국의 기술·재정 지원과 개도국의 감축 이행을 결합한 '차별화된 공동 책임' 실질화를 촉구하는 2번이 중심 논지입니다.",
    explanationZh:
      "文章呼吁发达国家与发展中国家停止推诿，通过技术资金支持与减排挂钩落实“共同但有区别的责任”，选2。",
    multilingualExplanations: {
      ko: "책임 공방을 넘어 지원과 감축을 연계한 공정한 분담('차별화된 공동 책임')을 촉구하는 2번이 정답입니다.",
      zh: "停止相互指责、落实技术支持与减排挂钩的公平分担，选2。",
      en: "Nations must move past blame games to link green-tech support with phased reductions (Option 2).",
      ja: "責任の応酬をやめ技術支援と削減履行を結ぶ公正な分担を求める2番が正解です。",
      vi: "Cần ngừng đổ lỗi và thực thi chia sẻ trách nhiệm công bằng gắn hỗ trợ công nghệ với cắt giảm phát thải (Đáp án 2).",
      my: "အပြစ်တင်မှုရပ်ပြီး နည်းပညာထောက်ပံ့မှုနှင့် မျှတသော တာဝန်ခွဲဝေမှုကို လက်တွေ့လုပ်ဆောင်ရမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 360, correctRate: 90.6, optionSelectionCounts: [10, 326, 12, 12] },
  },
  {
    itemId: 'item_mast_11_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 48~50번·최고난도 장문 ② (밑줄 태도)',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[읽기 48~50번 유형 · 최고난도 ②] 위 글의 밑줄 친 "책임 공방으로 시간을 허비하는 태도는 지구촌 전체의 기후 재앙을 앞당길 따름이다"에 나타난 필자의 태도로 가장 알맞은 것은?',
    options: [
      '국가 간 책임 전가로 대응이 지연되는 현실을 강하게 비판하며 시급한 행동을 촉구하고 있다.',
      '국제 기후 협상이 순조롭게 타결될 것이라며 낙관적으로 전망하고 있다.',
      '선진국과 개발도상국 어느 쪽의 입장에도 관심을 두지 않고 방관하고 있다.',
      '기후 재앙은 자연 현상이므로 인간의 노력으로 막을 수 없다고 체념하고 있다.',
    ],
    correctIndex: 0,
    explanationKo:
      "'시간을 허비하는 태도는 재앙을 앞당길 따름이다'는 단호한 종결('-ㄹ 따름이다')로 지연 현실을 강하게 비판하고 시급한 연대를 촉구하는 1번이 정확합니다.",
    explanationZh:
      "用“앞당길 따름이다”严厉批评互相推诿导致延误的现状，并呼吁尽快行动，选1。",
    multilingualExplanations: {
      ko: "책임 전가로 인한 대응 지연을 비판하고 시급한 행동을 촉구하는 1번이 정확합니다.",
      zh: "严厉批评推诿延误现状并敦促立即行动，选1。",
      en: "The author sharply criticizes delay caused by blame-shifting and urges immediate cooperation (Option 1).",
      ja: "責任転嫁による対応遅延を批判し早急な行動を促す1番が正解です。",
      vi: "Phê phán gay gắt sự chậm trễ do đổ lỗi và kêu gọi hành động khẩn cấp (Đáp án 1).",
      my: "တာဝန်လွှဲချမှုကြောင့် နှောင့်နှေးနေမှုကို ပြင်းထန်စွာ ဝေဖန်ပြီး အမြန်လုပ်ဆောင်ရန် တိုက်တွန်းသည် (အဖြေ ၁)။",
    },
    liveAnalytics: { totalAttempts: 350, correctRate: 88.9, optionSelectionCounts: [311, 14, 13, 12] },
  },
  {
    itemId: 'item_mast_11_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 49~50번·국제 연대 최고난도 강연',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[듣기 49~50번 유형] 다음 국제기구 강연을 듣고 내용과 일치하는 것을 고르십시오.\n\n여자(국제보건 전문가): "팬데믹 상황에서 일부 부유한 국가가 백신을 자국 필요량 이상으로 독점했을 때, 변이 바이러스는 백신 접종률이 낮은 지역에서 발생해 다시 전 세계로 역유입되었습니다. 이는 국제 인도주의 지원이 단순한 자선이나 시혜가 아니라, 자국의 안전까지 지키는 가장 현실적인 투자임을 입증한 사건입니다."',
    options: [
      '백신 독점은 자국의 방역 안전을 영구적으로 보장해 주었다.',
      '국제 인도주의 보건 지원은 타국을 돕는 동시에 자국의 안전도 지키는 현실적 투자이다.',
      '변이 바이러스는 백신 접종률이 가장 높은 국가에서만 발생했다.',
      '강연자는 국제 보건 공조보다 자국 우선주의 방역이 더 효과적이라고 본다.',
    ],
    correctIndex: 1,
    explanationKo:
      "'국제 인도주의 지원이 단순한 자선이 아니라 자국의 안전까지 지키는 가장 현실적인 투자'라고 결론짓고 있으므로 2번이 정확합니다.",
    explanationZh:
      "专家指出国际人道医疗援助并非单纯慈善，而是守护本国安全的最现实投资，选2。",
    multilingualExplanations: {
      ko: "국제 보건 지원이 타국 원조를 넘어 자국 안전을 지키는 현실적 투자라는 2번이 정답입니다.",
      zh: "国际人道援助亦是保障本国安全的现实投资，选2。",
      en: "Global humanitarian health aid is not mere charity but a pragmatic investment in domestic safety too (Option 2).",
      ja: "国際人道支援は自国の安全も守る現実的投資であるという2番が正解です。",
      vi: "Hỗ trợ y tế nhân đạo quốc tế vừa giúp nước khác vừa là khoản đầu tư bảo vệ an toàn nước mình (Đáp án 2).",
      my: "နိုင်ငံတကာ ကျန်းမာရေးကူညီမှုသည် မိမိနိုင်ငံလုံခြုံရေးကိုပါ ကာကွယ်သည့် လက်တွေ့ရင်းနှီးမြှုပ်နှံမှုဖြစ်သည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 360, correctRate: 92.2, optionSelectionCounts: [8, 332, 10, 10] },
  },

  // =========================================================================
  // 12강: TOPIK II 6급 파이널 모의평가 (읽기 45~50번 / 듣기 45~50번 통합)
  // =========================================================================
  {
    itemId: 'item_mast_12_read_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'readingSkimming',
    skillNameKo: '파이널·읽기 45~50번 고난도 추론 ①',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 · 읽기 45~50번 유형] 다음 글의 중심 생각으로 가장 알맞은 것을 고르십시오.\n\n"초연결·초고속 사회에서 효율성은 모든 판단의 최상위 척도가 되었다. 그러나 기다림과 사색의 여백이 사라진 자리에는 즉각적 자극과 얕은 소비만 남기 십상이다. 속도의 쾌감에 취해 방향을 점검하지 않는다면 인류는 길을 잃을 따름이다. 기술이 열어 준 시간의 여유를 더 빠른 경쟁에 소모하기에 앞서, 인간다운 성찰과 관계의 깊이를 회복하는 데 써야 한다."',
    options: [
      '효율성과 속도 경쟁을 극대화하기 위해 모든 사색의 시간을 줄여야 한다.',
      '속도와 효율에만 매몰되지 말고 성찰과 인간적 관계의 깊이를 회복해야 한다.',
      '초고속 기술 발전은 인류에게 어떠한 편리함도 제공하지 못했다.',
      '현대 사회에서는 방향 점검보다 무조건 빠르게 실행하는 것이 최선이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "속도 경쟁에 매몰되지 말고 기술로 얻은 여유를 '인간다운 성찰과 관계의 깊이를 회복하는 데 써야 한다'는 2번이 중심 생각입니다.",
    explanationZh:
      "文章主旨在于切勿沉溺于速度效率竞争，而应找回省察与人际关系的深度，选2。",
    multilingualExplanations: {
      ko: "속도·효율 경쟁을 넘어 성찰과 관계의 깊이를 회복하자는 2번이 중심 생각입니다.",
      zh: "警惕盲目追求速度，找回深刻反思与人际温度，选2。",
      en: "Rather than chasing speed alone, society must reclaim reflection and deep human connection (Option 2).",
      ja: "速度競争に埋没せず省察と人間関係の深さを取り戻すべきだという2番が正解です。",
      vi: "Không nên đắm chìm trong tốc độ mà cần khôi phục sự chiêm nghiệm và chiều sâu quan hệ (Đáp án 2).",
      my: "အမြန်နှုန်းပြိုင်ဆိုင်မှုတွင်သာ မနစ်မြုပ်ဘဲ ဆင်ခြင်သုံးသပ်မှုနှင့် လူသားဆက်ဆံရေးကို ပြန်လည်တည်ဆောက်ရမည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 355, correctRate: 93.0, optionSelectionCounts: [8, 330, 9, 8] },
  },
  {
    itemId: 'item_mast_12_read_02',
    seriesId: 'hanup_topik_master',
    targetSkill: 'writing54Logic',
    skillNameKo: '파이널·54번 L1 번역투·문체 최종 점검',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 · 54번 6급 문체 점검] 다음 중 TOPIK II 쓰기 54번 결론 문장으로 문체 통일성·어휘 격식·논리성이 모두 가장 뛰어난 것을 고르십시오.',
    options: [
      '그래서 우리 모두 열심히 노력하는 것이 아주 중요한 일입니다.',
      '결론적으로 제도적 규범 마련과 시민 의식의 성숙이 병행되는 것이야말로 지속 가능한 상생을 위한 선결 과제라 할 수 있다.',
      '따라서 정부와 사람들이 빨리 문제를 고쳐야 한다고 생각해요!',
      '아무튼 기술은 좋은 점도 있고 나쁜 점도 있으니 잘 쓰면 그만이다.',
    ],
    correctIndex: 1,
    explanationKo:
      "2번은 학술 해라체('-라 할 수 있다') 통일, 고급 한자어('제도적 규범', '지속 가능한 상생', '선결 과제'), 균형 잡힌 결론 구조를 모두 충족한 6급 만점 문장입니다. 1·3번은 구어체/합쇼체·직역투, 4번은 비격식 표현입니다.",
    explanationZh:
      "选项2统一使用学术书面体“-라 할 수 있다”，并精准运用“제도적 규범”“선결 과제”等6级高级词汇，为满分结论句。",
    multilingualExplanations: {
      ko: "학술 해라체 통일과 고급 학술 어휘('선결 과제라 할 수 있다')를 완벽히 구사한 2번이 정답입니다.",
      zh: "书面体统一且高阶学术词汇精准的选项2为6级满分句。",
      en: "Option 2 uses consistent academic plain form ('-라 할 수 있다') and Level-6 collocations ('선결 과제').",
      ja: "学術断定体と高級語彙「선결 과제라 할 수 있다」を完璧に備えた2番が正解です。",
      vi: "Đáp án 2 thống nhất văn phong học thuật (-라 할 수 있다) và dùng từ vựng cấp 6 chuẩn xác.",
      my: "ပညာရပ်ဆိုင်ရာ အဆုံးသတ် (-라 할 수 있다) နှင့် အဆင့် ၆ ဝေါဟာရ ပြီးပြည့်စုံသော အဖြေ ၂ မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 375, correctRate: 94.7, optionSelectionCounts: [8, 355, 6, 6] },
  },
  {
    itemId: 'item_mast_12_listen_01',
    seriesId: 'hanup_topik_master',
    targetSkill: 'listeningInference',
    skillNameKo: '파이널·듣기 45~50번 고난도 통합 담화',
    difficultyLevel: 6,
    accessTier: 'free_daily_3',
    questionStem:
      '[파이널 · 듣기 45~50번 유형] 다음 대담을 듣고 남자의 최종 견해와 일치하는 것을 고르십시오.\n\n여자: "초고속 디지털 시대에 도서관이나 종이책 같은 아날로그 공간은 점점 설 자리를 잃고 있다는 전망이 많습니다."\n남자: "단순히 정보를 검색하는 기능만 놓고 보면 디지털이 압도적입니다. 하지만 깊이 있는 몰입과 사유, 그리고 우연히 서가를 거닐며 뜻밖의 지식과 마주치는 ‘우연한 발견’의 가치는 여전히 물리적 공간과 종이책이 독보적입니다. 도서관은 사라지는 것이 아니라 사색과 공동체 교류의 거점으로 진화하고 있습니다."',
    options: [
      '물리적 도서관은 정보 검색 기능이 약해 조만간 완전히 소멸할 것이다.',
      '도서관은 깊이 있는 사유와 우연한 발견, 공동체 교류의 공간으로 진화하고 있다.',
      '종이책은 디지털 매체보다 단순 정보 검색 속도가 훨씬 빠르다.',
      '남자는 디지털 기술의 효율성 자체를 전면 부정하고 있다.',
    ],
    correctIndex: 1,
    explanationKo:
      "남자는 디지털의 검색 효율을 인정하면서도 물리적 도서관·종이책이 지닌 몰입·사유·우연한 발견의 가치를 강조하며 '사색과 공동체 교류의 거점으로 진화하고 있다'고 결론지으므로 2번이 정확합니다.",
    explanationZh:
      "男士肯定数字检索效率的同时，指出实体图书馆正进化为深度思考、偶遇新知与社区交流的据点，选2。",
    multilingualExplanations: {
      ko: "도서관이 소멸하는 것이 아니라 사색과 교류의 거점으로 진화한다는 2번이 정답입니다.",
      zh: "实体图书馆正演变为思考与交流据点，选2。",
      en: "Libraries are not disappearing but evolving into hubs for deep reflection, serendipity, and community (Option 2).",
      ja: "図書館は消滅するのではなく思索と交流の拠点へ進化しているという2番が正解です。",
      vi: "Thư viện không biến mất mà đang tiến hóa thành không gian suy ngẫm và giao lưu cộng đồng (Đáp án 2).",
      my: "စာကြည့်တိုက်များသည် ပျောက်ကွယ်မသွားဘဲ နက်နဲစွာတွေးခေါ်မှုနှင့် လူမှုဆက်သွယ်ရေးဗဟိုအဖြစ် ပြောင်းလဲတိုးတက်နေသည် (အဖြေ ၂)။",
    },
    liveAnalytics: { totalAttempts: 365, correctRate: 93.4, optionSelectionCounts: [8, 341, 8, 8] },
  },
];
