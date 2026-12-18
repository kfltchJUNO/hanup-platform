import {
  CorpusTopic,
  SentenceErrorTagCode,
  CorpusProficiencyBand,
} from '../../types/corpus';

/**
 * 1. 국적 선택 및 패스코드 앞 3자리 영문 약어 매핑 (예: JAP2918vf)
 */
export const CORPUS_NATIONALITIES = [
  { code: 'KOR', label: '대한민국 (한국어 모어 화자 · L1)', defaultL1: '한국어' },
  { code: 'CHN', label: '중국 (China)', defaultL1: '중국어' },
  { code: 'VNM', label: '베트남 (Vietnam)', defaultL1: '베트남어' },
  { code: 'JAP', label: '일본 (Japan)', defaultL1: '일본어' },
  { code: 'MMR', label: '미얀마 (Myanmar)', defaultL1: '미얀마어' },
  { code: 'MNG', label: '몽골 (Mongolia)', defaultL1: '몽골어' },
  { code: 'UZB', label: '우즈베키스탄 (Uzbekistan)', defaultL1: '우즈베크어/러시아어' },
  { code: 'THA', label: '태국 (Thailand)', defaultL1: '태국어' },
  { code: 'IDN', label: '인도네시아 (Indonesia)', defaultL1: '인도네시아어' },
  { code: 'USA', label: '미국 (USA)', defaultL1: '영어' },
  { code: 'RUS', label: '러시아 (Russia)', defaultL1: '러시아어' },
  { code: 'KAZ', label: '카자흐스탄 (Kazakhstan)', defaultL1: '카자흐어/러시아어' },
  { code: 'TWN', label: '대만 (Taiwan)', defaultL1: '중국어(번체)' },
  { code: 'FRA', label: '프랑스 (France)', defaultL1: '프랑스어' },
  { code: 'DEU', label: '독일 (Germany)', defaultL1: '독일어' },
  { code: 'IND', label: '인도 (India)', defaultL1: '힌디어/영어' },
  { code: 'ETC', label: '기타 국가 (Other)', defaultL1: '기타 언어' },
] as const;

export const CORPUS_L1_EDUCATION_OPTIONS = [
  { id: 'high_school' as const, label: '고등학생 / 고졸' },
  { id: 'undergraduate' as const, label: '대학교 재학 (학부)' },
  { id: 'graduate' as const, label: '대학원 재학 / 수료 (석·박사)' },
  { id: 'bachelor_plus' as const, label: '대학교 졸업 이상 (직장인·일반)' },
] as const;

export const CORPUS_L1_MAJOR_OPTIONS = [
  { id: 'humanities_social' as const, label: '인문·사회계열 (경영·법학·어문 등)' },
  { id: 'stem' as const, label: '이공·자연계열 (공학·IT·의약·자연)' },
  { id: 'education_korean' as const, label: '교육·국어/한국어학계열' },
  { id: 'arts_sports' as const, label: '예체능계열 (디자인·음악·체육)' },
  { id: 'other' as const, label: '기타 / 해당 없음' },
] as const;

export const CORPUS_LEARNING_CONTEXT_OPTIONS = [
  { id: 'university_institute' as const, label: '대학 어학원 (어학당)' },
  { id: 'undergrad_grad' as const, label: '대학 학부 및 대학원' },
  { id: 'sejong_institute' as const, label: '세종학당' },
  { id: 'private_academy' as const, label: '사설 학원' },
  { id: 'self_study' as const, label: '독학 (혼자 공부)' },
] as const;

export const CORPUS_LEARNING_PURPOSE_OPTIONS = [
  { id: 'academic' as const, label: '학문 목적 (대학·대학원 진학)' },
  { id: 'employment' as const, label: '취업 및 비즈니스' },
  { id: 'hobby' as const, label: '취미 및 한국 문화 관심' },
  { id: 'marriage_migration' as const, label: '결혼 및 한국 정착' },
] as const;

export const CORPUS_TOPIK_LEVEL_OPTIONS = [
  { level: 1, band: 'beginner' as CorpusProficiencyBand, label: 'TOPIK 1급 (또는 초급 입문)' },
  { level: 2, band: 'beginner' as CorpusProficiencyBand, label: 'TOPIK 2급 (초급 완성)' },
  { level: 3, band: 'intermediate' as CorpusProficiencyBand, label: 'TOPIK 3급 (중급 1)' },
  { level: 4, band: 'intermediate' as CorpusProficiencyBand, label: 'TOPIK 4급 (중급 2)' },
  { level: 5, band: 'advanced' as CorpusProficiencyBand, label: 'TOPIK 5급 (고급 1)' },
  { level: 6, band: 'advanced' as CorpusProficiencyBand, label: 'TOPIK 6급 (고급 2)' },
] as const;

/**
 * 2. 문장 단위 8대 표준 오류 주석 태그 정의
 */
export const SENTENCE_ERROR_TAGS: {
  code: SentenceErrorTagCode;
  label: string;
  shortLabel: string;
  desc: string;
  badgeClass: string;
}[] = [
  {
    code: 'ORT',
    label: '철자·띄어쓰기 오류 (ORT)',
    shortLabel: '철자·띄어쓰기',
    desc: '맞춤법 오타, 소리 나는 대로 적기, 띄어쓰기 및 문장부호 오류',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
  },
  {
    code: 'PRT',
    label: '조사 오류 (PRT)',
    shortLabel: '조사 오류',
    desc: '은/는, 이/가, 을/를, 에/에서, (으)로 등 조사 대치·누락·첨가',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
  },
  {
    code: 'END',
    label: '어미·시제·문체 오류 (END)',
    shortLabel: '어미·시제·문체',
    desc: '연결어미 오용, 시제 결합 오류, 문장 종결형(-어요/-다) 혼용',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    code: 'LEX',
    label: '어휘·연어 선택 오류 (LEX)',
    shortLabel: '어휘·연어',
    desc: '유의어 혼동, 자연스럽지 않은 명사+서술어 연어(Collocation) 결합',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  {
    code: 'SYN',
    label: '통사·어순·호응 오류 (SYN)',
    shortLabel: '통사·어순·호응',
    desc: '필수 성분 누락, 어순 도치, 부사-서술어 호응, 피동·사동 오용',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-300',
  },
  {
    code: 'HON',
    label: '높임법 오류 (HON)',
    shortLabel: '높임법',
    desc: '주체 높임(-(으)시-), 객체 높임(께/드리다), 상대 높임 오용',
    badgeClass: 'bg-pink-100 text-pink-800 border-pink-300',
  },
  {
    code: 'DSC',
    label: '담화·접속 오류 (DSC)',
    shortLabel: '담화·접속',
    desc: '앞뒤 문장 논리 비약, 접속부사(그러나/그래서) 및 지시어 오용',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  },
  {
    code: 'L1',
    label: '모국어 간섭·번역투 (L1)',
    shortLabel: '모국어 번역투',
    desc: '학습자의 모국어 어순·표현을 한국어로 직역하여 어색한 표현',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
];

/**
 * 3. 4대 영역 분석적 채점 루브릭 정의 (총 100점 = 각 25점)
 */
export const ANALYTIC_RUBRIC_DIMENSIONS = [
  {
    key: 'content_score' as const,
    title: '1. 과제 수행 및 내용 충실도',
    maxScore: 25,
    criteria:
      '제시된 3개 하위 질문 가이드의 요구사항을 빠짐없이 다루었으며, 주제가 명확하고 근거/경험이 구체적인가?',
  },
  {
    key: 'organization_score' as const,
    title: '2. 담화 구조 및 응집성',
    maxScore: 25,
    criteria:
      '도입-전개-마무리 구조가 안정적이며, 문장·문단 간 접속부사와 연결어미가 논리적으로 결속되어 있는가?',
  },
  {
    key: 'vocab_score' as const,
    title: '3. 어휘 사용의 다양성 및 적절성',
    maxScore: 25,
    criteria:
      '급수 수준에 맞는 어휘와 연어(Collocation)를 맥락에 맞게 선택하였으며 번역투나 격식 혼동이 없는가?',
  },
  {
    key: 'grammar_score' as const,
    title: '4. 문법 및 표기(철자·띄어쓰기) 정확성',
    maxScore: 25,
    criteria:
      '조사·어미·시제·높임·종결형 결합이 정확하며 맞춤법과 띄어쓰기 규칙을 준수하였는가?',
  },
] as const;

/**
 * 4. 급수별 어휘·문법 난이도를 통제한 기본 12대 표준 주제 풀
 * - 초급 (1~2급): 3개 (150~300자, 1급 기초 어휘·문형으로 지시문 구성)
 * - 중급 (3~4급): 5개 (300~500자, 3~4급 표준 어휘로 지시문 구성)
 * - 고급 (5~6급): 4개 (500~800자, 최신 학술·사회 논증 주제 4선)
 */
export const DEFAULT_CORPUS_TOPICS: CorpusTopic[] = [
  // =========================================================================
  // 🟢 초급 (1~2급 · 권장 150~300자 · 총 3개)
  // =========================================================================
  {
    topic_id: 'topic_beg_01',
    proficiency_band: 'beginner',
    target_levels_label: '초급 (1~2급)',
    genre: 'narrative_experience',
    genre_label: '[서사·경험]',
    title: '가장 좋았던 여행 이야기',
    context_intro:
      '여러분은 어디로 여행을 가 봤어요? 지금까지 가 본 여행 중에서 가장 재미있고 좋았던 여행을 써 주세요.',
    guiding_questions: [
      '언제, 누구하고 어디에 갔어요?',
      '거기에서 무엇을 봤어요? 무엇을 먹고 무엇을 했어요?',
      '그 여행이 왜 가장 좋았어요?',
    ],
    min_chars: 150,
    max_chars: 300,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_beg_02',
    proficiency_band: 'beginner',
    target_levels_label: '초급 (1~2급)',
    genre: 'description_daily',
    genre_label: '[묘사·일상]',
    title: '내가 쉬는 날에 하는 일',
    context_intro:
      '학교 수업이나 일이 없는 주말에 여러분은 보통 무엇을 해요? 여러분이 쉬는 날에 어떻게 보내는지 써 주세요.',
    guiding_questions: [
      '쉬는 날에는 보통 어디에서 누구하고 시간을 보내요?',
      '집이나 밖에서 주로 무엇을 하면서 쉬어요?',
      '그렇게 쉬고 나면 기분이 어때요?',
    ],
    min_chars: 150,
    max_chars: 300,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_beg_03',
    proficiency_band: 'beginner',
    target_levels_label: '초급 (1~2급)',
    genre: 'explanation_reason',
    genre_label: '[설명·이유]',
    title: '내가 한국어를 공부하는 이유와 나의 꿈',
    context_intro:
      '여러분은 지금 한국어를 열심히 공부하고 있어요. 왜 한국어 공부를 시작했는지, 앞으로 무엇을 하고 싶은지 써 주세요.',
    guiding_questions: [
      '처음에 왜 한국어를 공부하고 싶었어요?',
      '한국어를 공부할 때 무엇이 재미있어요? 무엇이 어려워요?',
      '나중에 한국어를 잘하면 한국에서나 고향에서 무엇을 하고 싶어요?',
    ],
    min_chars: 150,
    max_chars: 300,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },

  // =========================================================================
  // 🔵 중급 (3~4급 · 권장 300~500자 · 총 5개)
  // =========================================================================
  {
    topic_id: 'topic_int_01',
    proficiency_band: 'intermediate',
    target_levels_label: '중급 (3~4급)',
    genre: 'comparison_contrast',
    genre_label: '[비교·대조]',
    title: '내 고향과 한국의 생활 문화 비교',
    context_intro:
      '한국 문화를 알게 되거나 한국에서 살아 보면서 고향과 다르다고 느낀 적이 있을 것입니다. 고향과 한국의 문화를 비교해서 써 보세요.',
    guiding_questions: [
      '고향과 한국의 생활 문화(식사 예절, 대중교통, 사람들을 대하는 태도 등) 중에서 가장 다른 점은 무엇입니까?',
      '처음 그 차이를 경험했을 때 어떤 생각이 들었습니까?',
      '고향 문화와 한국 문화는 각각 어떤 좋은 점이 있다고 생각합니까?',
    ],
    min_chars: 300,
    max_chars: 500,
    target_quota: 40,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_int_02',
    proficiency_band: 'intermediate',
    target_levels_label: '중급 (3~4급)',
    genre: 'reflection_culture',
    genre_label: '[경험·성찰]',
    title: '한국어를 쓰면서 실수하거나 오해했던 경험',
    context_intro:
      '외국어를 배우다 보면 발음이나 단어, 높임말, 문화가 달라서 실수를 하거나 오해가 생길 때가 있습니다. 여러분이 겪은 경험을 써 보세요.',
    guiding_questions: [
      '언제, 누구와 이야기할 때 한국어나 한국 문화 때문에 실수하거나 오해한 적이 있습니까?',
      '그때 상대방은 어떻게 행동했고, 그 상황을 어떻게 해결했습니까?',
      '그 일을 겪은 뒤에 한국어나 한국 문화에 대해 새로 알게 된 점은 무엇입니까?',
    ],
    min_chars: 300,
    max_chars: 500,
    target_quota: 40,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_int_03',
    proficiency_band: 'intermediate',
    target_levels_label: '중급 (3~4급)',
    genre: 'opinion_pros_cons',
    genre_label: '[찬반·의견]',
    title: '공부할 때 인공지능(AI)을 사용하는 것에 대한 생각',
    context_intro:
      '요즘 한국어를 공부하거나 숙제를 할 때 번역기나 인공지능(AI)을 사용하는 학생들이 많습니다. 공부에 AI를 사용하는 것에 대해 어떻게 생각하는지 써 보세요.',
    guiding_questions: [
      '공부할 때 AI의 도움을 받으면 어떤 점이 편리하고 좋습니까?',
      '반대로 AI만 믿고 계속 사용하면 어떤 문제가 생길 수 있습니까?',
      '내 실력을 진짜로 높이려면 AI를 어떻게 사용하는 것이 좋다고 생각합니까?',
    ],
    min_chars: 300,
    max_chars: 500,
    target_quota: 40,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_int_04',
    proficiency_band: 'intermediate',
    target_levels_label: '중급 (3~4급)',
    genre: 'cause_solution',
    genre_label: '[원인·해결]',
    title: '요즘 사람들이 스트레스를 받는 이유와 푸는 방법',
    context_intro:
      '바쁘게 살아가는 요즘 사람들은 공부, 취업, 일, 인간관계 등 여러 가지 이유로 스트레스를 받습니다. 스트레스가 생기는 이유와 이를 건강하게 푸는 방법을 써 보세요.',
    guiding_questions: [
      '요즘 사람들이(또는 내가) 가장 크게 스트레스를 받는 이유는 무엇입니까?',
      '스트레스를 풀지 못하고 계속 쌓아 두면 건강이나 생활에 어떤 나쁜 영향이 있습니까?',
      '스트레스를 건강하게 풀고 즐겁게 생활하기 위해 어떤 노력이 필요합니까?',
    ],
    min_chars: 300,
    max_chars: 500,
    target_quota: 40,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_int_05',
    proficiency_band: 'intermediate',
    target_levels_label: '중급 (3~4급)',
    genre: 'trend_media',
    genre_label: '[트렌드·의견]',
    title: '짧은 영상(릴스·틱톡·쇼츠) 유행과 올바른 시청 습관',
    context_intro:
      '요즘 유튜브 쇼츠, 인스타 릴스, 틱톡처럼 1분보다 짧은 영상을 매일 보는 사람들이 매우 많아졌습니다. 짧은 영상이 우리 생활에 주는 영향에 대해 써 보세요.',
    guiding_questions: [
      '사람들이 긴 영상이나 책보다 짧은 영상을 더 좋아하게 된 이유는 무엇입니까?',
      '짧은 영상을 너무 오래, 자주 볼 때 우리 생활이나 집중력에 어떤 문제가 생길 수 있습니까?',
      '스마트폰 영상을 건강하고 현명하게 즐기려면 어떤 습관을 가져야 합니까?',
    ],
    min_chars: 300,
    max_chars: 500,
    target_quota: 40,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },

  // =========================================================================
  // 🟣 고급 (5~6급 · 권장 500~800자 · 최신 학술·논증 주제 4선)
  // =========================================================================
  {
    topic_id: 'topic_adv_01',
    proficiency_band: 'advanced',
    target_levels_label: '고급 (5~6급)',
    genre: 'academic_argument',
    genre_label: '[학술·논증 1 - 디지털·사회]',
    title: '알고리즘 맞춤형 추천 시스템과 확증 편향',
    context_intro:
      '유튜브와 SNS 등 디지털 플랫폼은 이용자의 취향을 분석해 관심 있는 정보만 골라 보여 주는 ‘알고리즘 추천 시스템’을 사용하고 있습니다. 이는 정보 탐색의 효율을 높인다는 긍정적 평가도 있지만, 자신이 보고 싶은 정보만 접하게 하여 사회적 소통 단절과 확증 편향을 심화시킨다는 비판도 큽니다.',
    guiding_questions: [
      '알고리즘 추천 기술이 개인의 정보 수용에 미치는 긍정적 영향과 부정적 영향은 무엇입니까?',
      '편향된 정보 소비가 사회 갈등과 여론 형성에 어떤 문제를 가져올 수 있습니까?',
      '기술의 편리함을 살리면서도 정보 편향을 막기 위해 플랫폼 기업과 이용자는 각각 어떤 노력을 해야 합니까?',
    ],
    min_chars: 500,
    max_chars: 800,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_adv_02',
    proficiency_band: 'advanced',
    target_levels_label: '고급 (5~6급)',
    genre: 'academic_argument',
    genre_label: '[학술·논증 2 - 교육·윤리]',
    title: '대학 교육 및 과제에서 생성형 AI 활용 허용 범위와 윤리',
    context_intro:
      '최근 대학에서 보고서 작성이나 자료 조사에 생성형 AI를 활용하는 사례가 보편화되면서, 이를 미래형 학습 도구로 적극 허용해야 한다는 입장과 학생의 비판적 사고력 저하 및 표절 등 연구 윤리 훼손을 우려하는 입장이 맞서고 있습니다.',
    guiding_questions: [
      '대학 학업 과정에서 생성형 AI 활용을 어디까지 정당한 ‘학습 보조’로 인정할 수 있습니까?',
      'AI 의존도가 높아질 때 발생하는 학습 주체성 상실과 평가 공정성 문제는 왜 심각합니까?',
      'AI 시대에 대학이 마련해야 할 윤리 기준과 바람직한 평가 방식은 무엇입니까?',
    ],
    min_chars: 500,
    max_chars: 800,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_adv_03',
    proficiency_band: 'advanced',
    target_levels_label: '고급 (5~6급)',
    genre: 'academic_argument',
    genre_label: '[학술·논증 3 - 노동·미래]',
    title: '유연 근무제(재택근무·주 4일제) 확산과 노동의 가치',
    context_intro:
      '디지털 기술의 발달로 재택·원격 근무나 주 4일제 등 유연한 근무 형태를 도입하는 기업이 늘고 있습니다. 삶의 질과 업무 몰입도를 높인다는 찬성 의견과, 대면 협업 약화 및 직종 간 새로운 불평등을 만든다는 반대 의견이 대립하고 있습니다.',
    guiding_questions: [
      '출근 시간 중심에서 성과 중심으로 일하는 방식이 변화하게 된 사회적 배경은 무엇입니까?',
      '유연 근무제를 확대할 때 기업의 생산성이나 직종 간 형평성 측면에서 어떤 부작용이 생길 수 있습니까?',
      '기업의 경쟁력과 근로자의 삶의 질이 조화를 이루기 위해 앞으로의 근무 제도는 어떻게 나아가야 합니까?',
    ],
    min_chars: 500,
    max_chars: 800,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
  {
    topic_id: 'topic_adv_04',
    proficiency_band: 'advanced',
    target_levels_label: '고급 (5~6급)',
    genre: 'academic_argument',
    genre_label: '[학술·논증 4 - 기술·안전]',
    title: '자율주행 자동차의 전면 도입과 안전·책임 윤리',
    context_intro:
      '인공지능 기술이 발전하면서 운전자가 직접 조작하지 않아도 스스로 달리는 ‘자율주행 자동차’의 상용화가 빨라지고 있습니다. 교통사고 감소와 이동 편의성을 들어 전면 도입을 서둘러야 한다는 입장과, 기술적 오류의 위험성 및 사고 발생 시 법적·윤리적 책임 기준이 불명확하다는 신중론이 맞서고 있습니다.',
    guiding_questions: [
      '자율주행 자동차의 도입이 교통 효율성과 사회적 약자(고령자 등)의 이동권에 주는 이점은 무엇입니까?',
      '위급 상황에서 인공지능의 윤리적 판단 문제와 사고 발생 시 책임 소재(운전자·제조사·소프트웨어) 갈등이 왜 중요합니까?',
      '자율주행 기술이 사회에 안전하게 정착하기 위해 기술적 보완 외에 어떤 법적·제도적 기준이 먼저 마련되어야 합니까?',
    ],
    min_chars: 500,
    max_chars: 800,
    target_quota: 30,
    current_count: 0,
    is_active: true,
    auto_close_on_quota: true,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  },
];

/**
 * 5. 무성의·오염 텍스트(자음 남발, 동일 글자 반복, 외국어 도배) 제출 전 0.1초 자동 검증기
 */
export function validateKoreanWritingText(
  text: string,
  minChars: number,
  maxChars: number
): {
  valid: boolean;
  reason?: string;
  hangulRatio: number;
  eojeolCount: number;
} {
  const trimmed = text.trim();
  if (trimmed.length < minChars) {
    return {
      valid: false,
      reason: `최소 글자 수(${minChars}자) 이상 작성해 주세요. (현재 ${trimmed.length}자)`,
      hangulRatio: 0,
      eojeolCount: 0,
    };
  }
  if (trimmed.length > maxChars + 200) {
    return {
      valid: false,
      reason: `권장 최대 글자 수(${maxChars}자)를 너무 많이 초과했습니다. 내용을 다듬어 주세요.`,
      hangulRatio: 0,
      eojeolCount: 0,
    };
  }

  // 공백·줄바꿈 제외한 실제 글자 중 완성형 한글 음절(가~힣) 비율 계산
  const nonSpaceChars = trimmed.replace(/\s+/g, '');
  const hangulSyllables = nonSpaceChars.match(/[가-힣]/g) || [];
  const hangulRatio =
    nonSpaceChars.length > 0 ? hangulSyllables.length / nonSpaceChars.length : 0;

  if (hangulRatio < 0.55) {
    return {
      valid: false,
      reason:
        '한국어(한글) 비율이 너무 낮습니다. 외국어나 기호 대신 한국어 문장으로 작성해 주세요.',
      hangulRatio,
      eojeolCount: 0,
    };
  }

  // 자모 단독 남발 (ㅋㅋㅋ, ㅎㅎㅎ, ㅇㅇㅇ 등 4회 이상 연속) 또는 동일 문자 6회 이상 연속 도배 검사
  if (/[ㄱ-ㅎㅏ-ㅣ]{4,}/.test(trimmed) || /(.)\1{5,}/.test(nonSpaceChars)) {
    return {
      valid: false,
      reason:
        '의미 없는 자모(ㅋㅋㅋ, ㅎㅎㅎ 등)나 같은 글자가 반복된 부분이 있습니다. 정상적인 문장으로 수정해 주세요.',
      hangulRatio,
      eojeolCount: 0,
    };
  }

  const eojeolCount = trimmed.split(/\s+/).filter(Boolean).length;
  return {
    valid: true,
    hangulRatio: Number(hangulRatio.toFixed(3)),
    eojeolCount,
  };
}

/**
 * 6. 한국어 작문 텍스트를 문장 단위(S1, S2, ...)로 분절하는 유틸리티
 */
export function splitKoreanSentences(rawText: string): string[] {
  const cleaned = rawText.replace(/\r\n/g, '\n').trim();
  if (!cleaned) return [];

  // 마침표(.), 물음표(?), 느낌표(!) 또는 줄바꿈 기준으로 문장 분리
  const rawChunks = cleaned
    .split(/(?<=[.?!。？！])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return rawChunks.length > 0 ? rawChunks : [cleaned];
}

/**
 * 7. 본문 내 개인정보(이메일, 전화번호, 대학교명, 자기소개 이름 패턴) 자동 비식별화 마스킹 도우미
 */
export function applyAutoPiiMasking(text: string): string {
  if (!text) return '';
  let masked = text;
  // 이메일 마스킹
  masked = masked.replace(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
    '[이메일]'
  );
  // 전화번호 마스킹
  masked = masked.replace(/\b01[016789]-?\d{3,4}-?\d{4}\b/g, '[연락처]');
  // OO대학교 / OO어학당 패턴 마스킹
  masked = masked.replace(/[가-힣A-Za-z]{2,10}(대학교|대학원|어학당|어학원)/g, '[학교명]');
  // "제 이름은 OOO입니다" / "저는 OOO이라고 합니다" 패턴 마스킹
  masked = masked.replace(
    /(제\s*이름은|내\s*이름은)\s*[가-힣A-Za-z\s]{2,12}?(입니다|이에요|예요)/g,
    '$1 [이름]$2'
  );
  return masked;
}
