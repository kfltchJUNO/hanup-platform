import {
  Organization,
  ClassGroup,
  UserProfile,
  AuthoringBlock,
  ItemBankQuestion,
  WritingSubmission,
  HanUpSeries,
  PhonologyErrorLog,
  AiEducationSurveyResponse,
  HomeworkTask,
  HomeworkCreditPack,
} from '../types/hanup';
import { TOPIK_PREP_BLOCKS_4_TO_12 } from './topikPrepData';
import { TOPIK_PREP_ITEMS_3_TO_12 } from './topikPrepItems';
import { TOPIK_CHALLENGE_BLOCKS } from './topikChallengeData';
import { TOPIK_CHALLENGE_ITEMS } from './topikChallengeItems';
import { TOPIK_MASTER_BLOCKS } from './topikMasterData';
import { TOPIK_MASTER_ITEMS } from './topikMasterItems';

// ==========================================
// 1. Series Master Definitions (A: TOPIK 4종, B: 생활한국어 4단계)
// ==========================================
export const MOCK_SERIES: HanUpSeries[] = [
  // A) '한업 TOPIK' 4종
  {
    seriesId: 'hanup_topik_prep',
    category: 'topik',
    code: 'hanup_topik_prep',
    stageName: '준비편 (1~2급)',
    titleKo: '한업 TOPIK 준비편 (1~2급)',
    titleZh: '韩升 TOPIK 准备篇 (1~2级)',
    descriptionKo: 'TOPIK I (1~2급) 듣기·읽기 전 유형 완전 정복 · 12강 실전 48문항 마스터',
    descriptionZh: '系统覆盖 TOPIK I 听力与阅读全题型，4周12课夯实初级核心词汇与日常句型',
    targetLevelText: '1~2급',
    durationWeeks: 4,
    schedulePace: '주3회 회당 40분 (4주 12강)',
    sessionMinutes: 40,
    price: { usd: 0, krw: 0, cny: 0, isFree: true, label: '무료 체험' },
    badgeText: '1~2회 무료 체험',
    accentColor: '#10b981',
    themeColor: 'mint',
    iconName: 'GraduationCap',
    chaptersCount: 12,
    surveyTriggerAfterChapters: 2,
  },
  {
    seriesId: 'hanup_topik_challenge',
    category: 'topik',
    code: 'hanup_topik_challenge',
    stageName: '도전편 (3~4급)',
    titleKo: '한업 TOPIK 도전편 (3~4급)',
    titleZh: '韩升 TOPIK 挑战篇 (3~4级)',
    descriptionKo: 'TOPIK II (3~4급) 전 유형 공략 · 51·52·53번 쓰기 공식 & 12강 실전 36문항 완비',
    descriptionZh: '系统覆盖 TOPIK II 中级全题型与 51·52·53 题写作公式，4周12课冲刺 4 级',
    targetLevelText: '3~4급',
    durationWeeks: 4,
    schedulePace: '주3회 회당 60분',
    sessionMinutes: 60,
    price: { usd: 19, krw: 25900, cny: 138, label: '단품 $19' },
    badgeText: '4주 완성 $19',
    accentColor: '#2563eb',
    themeColor: 'blue',
    iconName: 'Zap',
    chaptersCount: 12,
  },
  {
    seriesId: 'hanup_topik_master',
    category: 'topik',
    code: 'hanup_topik_master',
    stageName: '완성편 (5–6급)',
    titleKo: '한업 TOPIK 완성편 (5–6급)',
    titleZh: '韩升 TOPIK 强化完成篇 (5–6级)',
    descriptionKo: '최빈출 12대 논제 정예화 · 54번 전용 AI 정밀 첨삭 & 캠퍼스 학업 TIP 12편',
    descriptionZh: '精选12大高频大作文议题·54题专属AI深度批改·附赠名校学业求生秘籍',
    targetLevelText: '5–6급',
    durationWeeks: 4,
    schedulePace: '주3회 회당 90분',
    sessionMinutes: 90,
    price: { usd: 24, krw: 32900, cny: 168, label: '단품 $24' },
    badgeText: '4주 심화 $24',
    accentColor: '#4f46e5',
    themeColor: 'indigo',
    iconName: 'Award',
    chaptersCount: 12,
    hasCampusTip: true,
  },
  {
    seriesId: 'hanup_topik_writing53',
    category: 'topik',
    code: 'hanup_topik_writing53',
    stageName: '쓰기 53번 특강',
    titleKo: '쓰기 53번 공식집 특강 (4강)',
    titleZh: 'TOPIK 53题万能公式图表特训 (4讲)',
    descriptionKo: '실제 SVG 도표 4세트 + 200–300자 원고지 작성 공식 & 53번 전용 AI 첨삭',
    descriptionZh: '4套全真SVG图表速读模版与200–300字方格稿纸专属AI批改特训',
    targetLevelText: '3–6급 공통',
    durationWeeks: 2,
    schedulePace: '1–2주 단기 완성 (회당 50분)',
    sessionMinutes: 50,
    price: { usd: 9.9, krw: 13900, cny: 68, label: '단품 $9.9' },
    badgeText: '단기 특강 $9.9',
    accentColor: '#0284c7',
    themeColor: 'blue',
    iconName: 'FileEdit',
    chaptersCount: 4,
  },

  // B) '한업 생활한국어' 4단계
  {
    seriesId: 'hanup_life_step1',
    category: 'life',
    code: 'hanup_life_step1',
    stageName: '첫걸음 편 (자모 40자)',
    titleKo: '생활한국어 1: 첫걸음 편 (자모 40자)',
    titleZh: '生活韩语 1: 初见篇 · 字母40字',
    descriptionKo: '천지인 창제원리부터 40자 자모 완전 정복 및 소리튜터 발음 진단',
    descriptionZh: '天地人造字原理到40个字母全盘攻克，音位对比与口型精准纠音',
    targetLevelText: '입문 (Lv.0~1)',
    durationWeeks: 2,
    schedulePace: '2주 완성 (주 3회 · 20분)',
    sessionMinutes: 20,
    price: { usd: 0, krw: 0, cny: 0, isFree: true, label: '무료 ($0)' },
    badgeText: '자모 40자 무료 $0',
    accentColor: '#f43f5e',
    themeColor: 'coral',
    iconName: 'Smile',
    chaptersCount: 6,
  },
  {
    seriesId: 'hanup_life_step2',
    category: 'life',
    code: 'hanup_life_step2',
    stageName: '동네 한 바퀴',
    titleKo: '한업 생활한국어: 동네 한 바퀴 (식당·쇼핑)',
    titleZh: '韩升 生活韩语: 街区漫步 (餐厅·购物生存口语)',
    descriptionKo: '키오스크 주문, 편의점, 대중교통, 식당 주문 생존 회화 실전',
    descriptionZh: '点餐自助机、便利店、地铁公交、超市退换货全场景会话',
    targetLevelText: '1~2급',
    durationWeeks: 4,
    schedulePace: '주3회 회당 40분',
    sessionMinutes: 40,
    price: { usd: 19, krw: 25900, cny: 138, label: '단품 $19' },
    badgeText: '4주 생활 회화 $19',
    accentColor: '#f43f5e',
    themeColor: 'coral',
    iconName: 'ShoppingBag',
    chaptersCount: 12,
  },
  {
    seriesId: 'hanup_life_step3',
    category: 'life',
    code: 'hanup_life_step3',
    stageName: '단짝 친구 편',
    titleKo: '한업 생활한국어: 단짝 친구 편 (감정·K문화 수다)',
    titleZh: '韩升 生活韩语: 挚友畅谈 (情感·K-Culture畅聊)',
    descriptionKo: '감정 표현, 유행어, K-POP/드라마 감상 수다 및 친근한 반말 구사',
    descriptionZh: '细腻情绪表达、网络流行语、韩剧追星闲聊与地道半语运用',
    targetLevelText: '2~3급',
    durationWeeks: 4,
    schedulePace: '주3회 회당 45분',
    sessionMinutes: 45,
    price: { usd: 19, krw: 25900, cny: 138, label: '단품 $19' },
    badgeText: '4주 K수다 $19',
    accentColor: '#f43f5e',
    themeColor: 'coral',
    iconName: 'Heart',
    chaptersCount: 12,
  },
  {
    seriesId: 'hanup_life_step4',
    category: 'life',
    code: 'hanup_life_step4',
    stageName: '프로 한국살이',
    titleKo: '한업 생활한국어: 프로 한국살이 (캠퍼스·비즈니스)',
    titleZh: '韩升 生活韩语: 旅韩职场人 (校园学术与职场业务)',
    descriptionKo: '교수님 면담, 팀플 발표, 비즈니스 이메일과 한국 직장 문화',
    descriptionZh: '教授面谈、小组汇报展示、商务电邮书写与韩国职场礼仪',
    targetLevelText: '3~5급',
    durationWeeks: 6,
    schedulePace: '주3회 회당 60분',
    sessionMinutes: 60,
    price: { usd: 19, krw: 25900, cny: 138, label: '단품 $19' },
    badgeText: '6주 비즈니스 $19',
    accentColor: '#f43f5e',
    themeColor: 'coral',
    iconName: 'Briefcase',
    chaptersCount: 18,
  },
];

// ==========================================
// 2. Organizations (B2B Multi-tenancy)
// ==========================================
export const MOCK_ORGS: Organization[] = [
  {
    orgId: 'org_hanup_hq',
    orgName: '한업 직영 글로벌 본사 (HanUp HQ)',
    orgType: 'direct_b2c',
    planTier: 'enterprise',
    maxStudentSeats: 50000,
    usedStudentSeats: 1240,
    customBranding: {
      logoUrl: '/logos/hanup_hq.png',
      primaryColor: '#2563eb',
      subdomain: 'app',
    },
    licensedSeriesIds: ['hanup_topik', 'hanup_talk', 'hanup_vocab', 'hanup_pro'],
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    orgId: 'org_seoul_global',
    orgName: '서울글로벌한국어학원 (신촌본원)',
    orgType: 'academy',
    planTier: 'academy_biz',
    maxStudentSeats: 200,
    usedStudentSeats: 142,
    customBranding: {
      logoUrl: '/logos/seoul_global.png',
      primaryColor: '#059669',
      subdomain: 'seoul-global',
    },
    licensedSeriesIds: ['hanup_topik', 'hanup_vocab'],
    createdAt: '2024-03-15T09:00:00Z',
  },
  {
    orgId: 'org_minji_tutor',
    orgName: '김민지 한국어 1:1 과외 랩',
    orgType: 'solo_tutor',
    planTier: 'tutor_pro',
    maxStudentSeats: 30,
    usedStudentSeats: 18,
    customBranding: {
      logoUrl: '',
      primaryColor: '#7c3aed',
      subdomain: 'minji-korean',
    },
    licensedSeriesIds: ['hanup_topik'],
    createdAt: '2024-05-10T14:30:00Z',
  },
];

// ==========================================
// 3. Class Groups
// ==========================================
export const MOCK_CLASSES: ClassGroup[] = [
  {
    classId: 'class_topik_56_master',
    orgId: 'org_hanup_hq',
    instructorId: 'usr_instructor_01',
    className: 'TOPIK II 5·6급 달성 스파르타 주말반',
    inviteCode: 'UP5482',
    assignedSeriesIds: ['hanup_topik', 'hanup_vocab'],
    studentUids: ['usr_student_01', 'usr_student_02'],
    averageTopikScore: 194,
    createdAt: '2024-09-01T00:00:00Z',
  },
  {
    classId: 'class_biz_writing',
    orgId: 'org_seoul_global',
    instructorId: 'usr_instructor_02',
    className: '대학원 연구계획서 및 학술 작문반',
    inviteCode: 'SG9921',
    assignedSeriesIds: ['hanup_pro', 'hanup_topik'],
    studentUids: ['usr_student_03'],
    averageTopikScore: 218,
    createdAt: '2024-09-10T00:00:00Z',
  },
];

// ==========================================
// 4. Users (Profiles for 4 Roles)
// ==========================================
export const MOCK_USERS: Record<string, UserProfile> = {
  // Lv.1 Student: Wang Wei (중국인 유학생, 현 3급, 목표 5급)
  student: {
    uid: 'usr_student_01',
    name: '왕웨이 (王伟)',
    email: 'wangwei@hanup.edu',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    role: 'student',
    orgId: 'org_hanup_hq',
    classIds: ['class_topik_56_master'],
    nativeLanguage: 'zh-CN',
    studyDuration: '1y-2y',
    studyMethod: 'university_center',
    visitKoreaExperience: 'residing_student',
    currentTopikLevel: 3,
    targetTopikLevel: 5,
    learningPurpose: 'grad_school',
    subscriptionTier: 'free', // Freemium 상태 (약점 3제 무료, 120제 잠김)
    researchConsent: true,
    isAdultConfirmed: true,
    isWithdrawn: false,
    activeDevices: [
      { deviceType: 'desktop', deviceName: 'PC 데스크톱 (Chrome)', lastActiveAt: new Date().toISOString() },
    ],
    hasSoriTutorSub: false,
    unlockedSeriesIds: ['hanup_topik_prep', 'hanup_life_step1'],
    homeworkCredits: 0,
    dailyUsage: {
      date: new Date().toISOString().split('T')[0],
      aiGradeCount: 1, // 1회 사용함 (1/2 남음)
      ocrCount: 0,      // 0회 사용함 (2/2 남음)
    },
    skillRadar: {
      vocabHanja: 82,       // 한자어는 비교적 능통
      grammarConnective: 54, // 연결어미 약점
      listeningInference: 68,
      readingSkimming: 75,
      writing53Data: 60,     // 53번 그래프 도표 분석 보통
      writing54Logic: 42,    // 54번 논술 수사 구조 취약
    },
    scoreHistory: [
      { weekLabel: '1주차', totalScore: 135, listeningScore: 48, readingScore: 52, writingScore: 35, date: '2024-09-07' },
      { weekLabel: '2주차', totalScore: 148, listeningScore: 54, readingScore: 56, writingScore: 38, date: '2024-09-14' },
      { weekLabel: '3주차', totalScore: 162, listeningScore: 60, readingScore: 62, writingScore: 40, date: '2024-09-21' },
      { weekLabel: '4주차', totalScore: 174, listeningScore: 65, readingScore: 66, writingScore: 43, date: '2024-09-28' },
      { weekLabel: '5주차', totalScore: 186, listeningScore: 68, readingScore: 71, writingScore: 47, date: '2024-10-05' },
    ],
    seriesProgress: {
      hanup_topik_prep: 50,
      hanup_topik_challenge: 20,
      hanup_topik_master: 45,
      hanup_life_step1: 100,
    },
  },

  // Lv.2 Instructor: 최민서 강사 (Human-in-the-Loop 첨삭 담당)
  instructor: {
    uid: 'usr_instructor_01',
    name: '최민서 선생님',
    email: 'minseo.choi@hanup.kr',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
    role: 'instructor',
    orgId: 'org_hanup_hq',
    classIds: ['class_topik_56_master'],
    nativeLanguage: 'other',
    studyDuration: '2y+',
    studyMethod: 'university_center',
    visitKoreaExperience: 'residing_student',
    currentTopikLevel: 6,
    targetTopikLevel: 6,
    learningPurpose: 'employment',
    subscriptionTier: 'hanup_pro_pass',
    researchConsent: true,
    hasSoriTutorSub: true,
    unlockedSeriesIds: [
      'hanup_topik_prep',
      'hanup_topik_challenge',
      'hanup_topik_master',
      'hanup_topik_53_formula',
      'hanup_life_step1',
      'hanup_life_step2',
      'hanup_life_step3',
      'hanup_life_step4',
    ],
    homeworkCredits: 10, // 기본 10회 제공
    skillRadar: {
      vocabHanja: 98,
      grammarConnective: 99,
      listeningInference: 98,
      readingSkimming: 99,
      writing53Data: 97,
      writing54Logic: 99,
    },
    scoreHistory: [],
    seriesProgress: {},
  },

  // Lv.3 Org Admin: 박세진 원장 (서울글로벌학원 대표)
  org_admin: {
    uid: 'usr_orgadmin_01',
    name: '박세진 원장 (서울글로벌)',
    email: 'director.park@seoulglobal.ac.kr',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80',
    role: 'org_admin',
    orgId: 'org_seoul_global',
    classIds: ['class_biz_writing'],
    nativeLanguage: 'other',
    studyDuration: '2y+',
    studyMethod: 'private_academy',
    visitKoreaExperience: 'residing_student',
    currentTopikLevel: 6,
    targetTopikLevel: 6,
    learningPurpose: 'employment',
    subscriptionTier: 'hanup_pro_pass',
    researchConsent: true,
    hasSoriTutorSub: true,
    unlockedSeriesIds: [
      'hanup_topik_prep',
      'hanup_topik_challenge',
      'hanup_topik_master',
      'hanup_topik_53_formula',
      'hanup_life_step1',
      'hanup_life_step2',
      'hanup_life_step3',
      'hanup_life_step4',
    ],
    homeworkCredits: 50, // 기본 50회 제공
    skillRadar: {
      vocabHanja: 95,
      grammarConnective: 95,
      listeningInference: 95,
      readingSkimming: 95,
      writing53Data: 95,
      writing54Logic: 95,
    },
    scoreHistory: [],
    seriesProgress: {},
  },

  // Lv.4 Super Admin: 한업 총괄 디렉터 & 한국어교육학 연구책임자
  super_admin: {
    uid: 'usr_super_01',
    name: '닥터 한 (한업 총괄 & 연구소장)',
    email: 'dr.han@hanup.ai',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    role: 'super_admin',
    orgId: 'org_hanup_hq',
    classIds: [],
    nativeLanguage: 'other',
    studyDuration: '2y+',
    studyMethod: 'university_center',
    visitKoreaExperience: 'residing_student',
    currentTopikLevel: 6,
    targetTopikLevel: 6,
    learningPurpose: 'grad_school',
    subscriptionTier: 'vip_coaching',
    researchConsent: true,
    hasSoriTutorSub: true,
    unlockedSeriesIds: [
      'hanup_topik_prep',
      'hanup_topik_challenge',
      'hanup_topik_master',
      'hanup_topik_53_formula',
      'hanup_life_step1',
      'hanup_life_step2',
      'hanup_life_step3',
      'hanup_life_step4',
    ],
    homeworkCredits: 9999,
    skillRadar: {
      vocabHanja: 100,
      grammarConnective: 100,
      listeningInference: 100,
      readingSkimming: 100,
      writing53Data: 100,
      writing54Logic: 100,
    },
    scoreHistory: [],
    seriesProgress: {},
  },
};

// ==========================================
// 5. Authoring Blocks (Lv.4 Studio CMS Data)
// ==========================================
export const MOCK_AUTHORING_BLOCKS: AuthoringBlock[] = [
  {
    blockId: 'blk_topik_54_ai_ethics',
    seriesId: 'hanup_topik',
    chapterId: 'ch_writing_04',
    chapterTitle: '제4장: 논술 54번 인공지능 발전과 윤리적 과제',
    orderIndex: 1,
    blockType: 'writing_prompt',
    title: '54번 실전: AI 기술의 발전이 인간 사회에 미치는 영향과 윤리적 기준',
    koContent: `현대 사회에서 인공지능(AI) 기술은 산업 전반뿐만 아니라 일상생활에까지 깊숙이 자리 잡았습니다. 이에 따라 생산성이 비약적으로 증가하고 삶의 편의성이 향상된 반면, 일자리 감소와 개인정보 침해, 알고리즘 편향성과 같은 윤리적 문제 또한 끊임없이 제기되고 있습니다.

다음을 참고하여 'AI 기술 발전의 명암과 필요한 사회적 대응'에 대해 600~700자로 글을 쓰십시오.
1. AI 기술 발전이 가져온 긍정적인 변화는 무엇인가?
2. AI 도입으로 인해 발생하는 사회적·윤리적 문제점은 무엇인가?
3. 이러한 부작용을 극복하고 건전하게 공존하기 위해 어떠한 노력이 필요한가?`,
    zhExplanation: '【第54题大作文真题模板解析】此题属于典型的“双刃剑·辩证论述型”题目。写作核心要求：600~700字，段落必须严格按三段式展开：① 引言与积极作用（约150字） ② 伴随的社会/伦理危机（约250字） ③ 制度约束与个人素养对策（约250字）。切记避免口语体与中式思维生搬硬套。',
    multilingualExplanations: {
      ko: '【54번 실전 논술 3단 구성 심층 가이드】 이 문제는 기술의 명암을 변증법적으로 다루는 전형적인 양날의 검 유형입니다. 서론(도입 및 긍정적 효과 150자) -> 본론(일자리 감소, 알고리즘 편향성 등 부작용 250자) -> 결론(제도적 법률과 윤리적 선결 과제 250자) 3단 구성을 엄격히 지켜야 합니다.',
      en: '【TOPIK #54 Real Essay In-Depth Analysis & Writing Guide】 This prompt is a classic dialectical essay topic on "The Double-Edged Sword of AI Technology". Required structure: 600~700 words in 3 paragraphs: ① Introduction & positive impacts (~150 words), ② Negative societal & ethical issues (~250 words), ③ Legal/institutional & personal ethics countermeasures (~250 words). Avoid colloquial speech and English translation calques.',
      ja: '【TOPIK54番 論述課題の徹底解説と日韓対照学習ガイド】 この課題は典型的な「科学技術の両刃の剣・弁証法的論述」テーマです。600〜700字の字数制限で、①導入と技術発展の光（約150字）、②アルゴリズム偏向性や雇用喪失などの倫理的危機（約250字）、③法整備と先決課題（約250字）の3段構成で執筆します。日本語直訳調を避け、格式ある「〜ㄴ/는다」体で記述してください。',
      zh: '【第54题大作文真题模板解析】此题属于典型的“双刃剑·辩证论述型”题目。写作核心要求：600~700字，段落必须严格按三段式展开：① 引言与积极作用（约150字） ② 伴随的社会/伦理危机（约250字） ③ 制度约束与个人素养对策（约250字）。切记避免口语体与中式思维生搬硬套。',
      vi: '【Phân tích đề thi viết TOPIK câu 54 & Hướng dẫn đối chiếu Hàn - Việt】 Đề bài thuộc dạng nghị luận biện chứng về "Tính hai mặt của công nghệ AI". Yêu cầu chuẩn: 600~700 từ, chia 3 đoạn: ① Mở bài & mặt tích cực (khoảng 150 chữ), ② Vấn đề đạo đức và tác động tiêu cực (khoảng 250 chữ), ③ Biện pháp chế tài pháp luật và giải pháp tiên quyết (khoảng 250 chữ). Tránh lối dịch từng chữ (word-by-word) và thói quen ngắt âm tiết rời rạc.',
      my: '【TOPIK အမှတ် ၅၄ စာစီစာကုံး သရုပ်ခွဲလေ့လာချက်နှင့် လမ်းညွှန်】 ဤခေါင်းစဉ်သည် နည်းပညာ၏ ကောင်းကျိုးဆိုးကျိုး နှစ်ဖက်စလုံးကို ယှဉ်တွဲသုံးသပ်ရသော ပုံစံဖြစ်ပါသည်။ စာလုံးရေ ၆၀၀ မှ ၇၀၀ အတွင်း အပိုဒ် ၃ ပိုဒ်ဖြင့် ရေးသားရမည်ဖြစ်သည်- ① နိဒါန်းနှင့် အပြုသဘောဆောင်သော အကျိုးသက်ရောက်မှု (စာလုံးရေ ၁၅၀ ခန့်)၊ ② လူမှုရေးနှင့် ကျင့်ဝတ်ဆိုင်ရာ ပြဿနာများ (စာလုံးရေ ၂၅၀ ခန့်)၊ ③ အစိုးရ၏ ဥပဒေပြုမှုနှင့် ဦးစွာဆောင်ရွက်ရမည့် အစီအမံများ (စာလုံးရေ ၂၅၀ ခန့်)။',
    },
    vocabAnnotations: [
      {
        word: '비약적(飛躍的)',
        zhMeaning: '飞跃性的、突飞猛进的',
        enMeaning: 'rapid, dramatic, phenomenal (leap)',
        jaMeaning: '飛躍的（ひやくてき）- 急速で目覚ましい',
        viMeaning: 'nhảy vọt, vượt bậc, đột phá',
        myMeaning: 'အရှိန်အဟုန်ပြင်းသော၊ ခုန်ပျံကျော်လွှားသော (တိုးတက်မှု)',
        topikLevel: 5,
        commonChineseErrorNote: '“发展飞快”不要直译为‘발전이 빠르다’, 54번 작문에서는 ‘비약적으로 발전하다’를 써야 고급 점수를 받습니다.',
        l1ContrastiveNotes: {
          zh: '“发展飞快”不要直译为‘발전이 빠르다’, 54번 작문에서는 ‘비약적으로 발전하다’를 써야 고급 점수를 받습니다.',
          en: 'Instead of basic "very fast growth", use "비약적으로 발전하다" for formal TOPIK essays.',
          ja: '日本語の「飛躍的」と漢字・意味が同値で使いやすい高級表現です。',
          vi: 'Tránh dịch theo kiểu "phát triển nhanh" (발전이 빠르다), hãy dùng "비약적으로 발전하다" để đạt điểm cao.',
          my: 'သာမန် "အလွန်မြန်သည်" ဟု မသုံးဘဲ "비약적으로 발전하다" ကို သုံးစွဲခြင်းဖြင့် အဆင့်မြင့် အမှတ် ရရှိနိုင်ပါသည်။',
        },
      },
      {
        word: '편향성(偏向性)',
        zhMeaning: '偏向性、偏见倾向',
        enMeaning: 'bias, algorithmic slant, partiality',
        jaMeaning: '偏向性（へんこうせい）- 偏り、バイアス',
        viMeaning: 'tính thiên vị, khuynh hướng phiến diện (của thuật toán)',
        myMeaning: 'ဘက်လိုက်မှု၊ တစ်ဖက်စောင်းနင်းဖြစ်မှု',
        topikLevel: 5,
        commonChineseErrorNote: '‘편견(偏见)’보다 알고리즘이나 통계에는 ‘편향성’이라는 학술 어휘가 적합합니다.',
        l1ContrastiveNotes: {
          zh: '‘편견(偏见)’보다 알고리즘이나 통계에는 ‘편향성’이라는 학술 어휘가 적합합니다.',
          en: 'More precise than "편견 (prejudice)" when discussing algorithms or datasets.',
          ja: 'AIやデータ議論では「편견(偏見)」より「편향성(偏向性)」が学術的語彙として適切です。',
          vi: 'Dùng "편향성" chuẩn xác hơn "편견" khi nói về dữ liệu hoặc thuật toán AI.',
          my: 'ဒေတာနှင့် အယ်လဂိုရီသမ် ဆွေးနွေးရာတွင် "편견" ထက် "편향성" ဟူသော ပညာရပ်ဆိုင်ရာ စကားလုံးကို သုံးပါ။',
        },
      },
      {
        word: '선결 과제(先決課題)',
        zhMeaning: '首要解决的课题、先决任务',
        enMeaning: 'prerequisite task, primary imperative',
        jaMeaning: '先決課題（せんけつかだい）- 最優先課題',
        viMeaning: 'nhiệm vụ tiên quyết, vấn đề cần giải quyết trước mắt',
        myMeaning: 'ဦးစွာဖြေရှင်းရမည့် ကိစ္စရပ် (ကြိုတင်တာဝန်)',
        topikLevel: 6,
        commonChineseErrorNote: '대책을 제시할 때 ‘가장 중요한 일’ 대신 ‘선결 과제로서 ~해야 한다’로 문장을 맺으십시오.',
        l1ContrastiveNotes: {
          zh: '대책을 제시할 때 ‘가장 중요한 일’ 대신 ‘선결 과제로서 ~해야 한다’로 문장을 맺으십시오.',
          en: 'In conclusion paragraphs, replace "the most important thing" with "선결 과제이다".',
          ja: '結論文で「一番重要なこと」の代わりに「선결 과제이다」と結ぶと5・6級水準になります。',
          vi: 'Trong phần kết luận, thay vì viết "việc quan trọng nhất", hãy dùng cụm "선결 과제이다".',
          my: 'နိဂုံးချုပ်တွင် "အရေးအကြီးဆုံးအရာ" ဟု မရေးဘဲ "선결 과제이다" ဟု ရေးသားပါ။',
        },
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/ch04_prompt.mp3',
      dictationBlanks: ['비약적', '편향성', '선결 과제'],
      durationSec: 42,
    },
    writingRubric: {
      targetChars: [600, 700],
      requiredKeywords: ['비약적 발전', '알고리즘 편향성', '제도적 규제', '선결 과제'],
      rhetoricStructureGuide: '서론(현황 제시 및 논제 제기 15%) -> 본론 1(긍정적 변화 30%) -> 본론 2(윤리적 위협 30%) -> 결론(제도적·인식적 해법 25%)',
      modelAnswer: `오늘날 인공지능(AI) 기술은 인간의 지적 노동을 보조하며 생산성을 비약적으로 향상시키고 있다. 의료, 금융, 예술 등 다양한 분야에서 혁신을 견인하며 인류에게 유례없는 편의를 제공하고 있다는 점은 부인할 수 없다.

그러나 기술의 급속한 확산은 심각한 윤리적 딜레마를 동반한다. 첫째, 데이터의 불완전성으로 인한 알고리즘의 편향성이 사회적 차별을 심화시킬 수 있다. 둘째, 자동화로 인한 대규모 일자리 소멸은 노동 시장의 양극화를 가속화한다. 나아가 인간의 생명이나 권리를 침해할 수 있는 치명적 결정에 대해 책임 소재가 불분명하다는 점도 큰 우려를 낳는다.

이러한 부작용을 최소화하고 AI와 공존하기 위해서는 다각적인 노력이 요구된다. 우선 정부와 국제사회는 투명성과 공정성을 담보하는 법적·제도적 가이드라인을 수립해야 한다. 또한 개발자와 사용자는 기술 만능주의를 경계하고 인간 존엄성을 최우선 가치로 삼는 윤리 의식을 함양해야 할 것이다. 기술의 발전이 진정한 인류의 번영으로 이어지도록 하는 것은 결국 인간의 몫이다.`,
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik/ch_writing_04?qr=topik54_ai',
    osmuExport: {
      xiaohongshuTitle: '🔥TOPIK 54번 700자 논술 만점 치트키! “AI 윤리” 템플릿 공개',
      xiaohongshuSlides: [
        '【P1 표지】 한국어 5·6급 쓰기에서 40점 이상 받는 고득점 어휘 3대장',
        '【P2 문제분석】 AI 기술 발전 명암과 윤리적 과제: 3단 구성 비밀 공식',
        '【P3 고득점 어휘】 "발전이 빠르다" 쓰지 마세요 ❌ -> "비약적으로 발전하다" ⭕',
        '【P4 번역투 교정】 중국인이 자주 틀리는 “放心/안심” vs “안도/보장” 뉘앙스 차이',
        '【P5 모범답안】 650자 완벽 답안 & QR코드 스캔 시 AI 무료 실시간 첨삭',
      ],
      shortFormScript40s: '“토픽 54번 쓸 때마다 ‘발전이 빠르다’만 반복하시는 분들 주목! 6급 채점관을 사로잡는 마법의 어휘는 바로 ‘비약적’입니다. 지금 화면을 캡처하고 프로필 링크에서 3초 만에 AI 첨삭을 받아보세요!”',
    },
    updatedAt: '2024-10-12T11:20:00Z',
  },
  {
    blockId: 'blk_vocab_01_homonym',
    seriesId: 'hanup_vocab',
    chapterId: 'ch_vocab_01',
    chapterTitle: '제1장: 중국인이 90% 틀리는 동형이의 한자어',
    orderIndex: 2,
    blockType: 'reading_passage',
    title: '방심(放心) vs 안심(安心)의 치명적 뉘앙스 차이',
    koContent: `중국어에서 '放心(fàngxīn)'은 걱정을 덜고 마음을 놓는 긍정적인 의미로 쓰이지만, 한국어 '방심(放心)'은 '주의를 집중하지 않고 마음을 풀어놓아 실수를 저지름'을 뜻하는 부정적 단어입니다. 한국어에서 중국어의 放心에 해당하는 표현은 '안심(安心)' 또는 '마음을 놓다'입니다.`,
    zhExplanation: '在韩语中，“방심(放心)”是贬义词（对应中文的大意、粗心、掉以轻心），如果说“선생님, 방심하세요”会让老师非常震惊！正确的韩语表达必须使用“안심(安心)하세요”。',
    vocabAnnotations: [
      {
        word: '방심하다',
        zhMeaning: '大意、掉以轻心',
        enMeaning: 'to be careless, to let one\'s guard down',
        topikLevel: 4,
        commonChineseErrorNote: '放心(중국어) ≠ 방심(한국어). 한국어에서는 부정적 의미입니다.',
      },
      {
        word: '안심하다',
        zhMeaning: '放心、安心',
        enMeaning: 'to feel relieved, to rest assured',
        topikLevel: 3,
        commonChineseErrorNote: '“请放心”은 한국어로 “안심하십시오”라고 번역해야 합니다.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/vocab_01.mp3',
      dictationBlanks: ['방심', '안심'],
      durationSec: 25,
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_vocab/ch_vocab_01?qr=vocab_fangxin',
    updatedAt: '2024-10-10T09:15:00Z',
  },
  {
    blockId: 'blk_topik_prep_01',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_01',
    chapterTitle: '제1장: 하루 일과와 약속 정하기',
    orderIndex: 1,
    blockType: 'concept_note',
    title: 'TOPIK I 준비편 1회: 하루 일과와 약속 정하기',
    koContent: `[상황 1: 약속 시간 조정 대화]
민수: 수진 씨, 오늘 저녁 7시에 강남역에서 만나기로 했지요?
수진: 민수 씨, 정말 죄송해요. 회사에 급한 일이 생겨서 제시간에 도착하기 어려울 것 같아요. 혹시 약속을 주말로 미룰 수 있을까요?
민수: 네, 괜찮아요. 그럼 이번 주 토요일 오후 2시에 만나요. 제가 역 앞 카페에서 기다릴게요.

[상황 2: 마중과 장소 안내]
마이클: 수진 씨, 저 서울역에 도착했어요. 지금 어디에 있어요?
수진: 저는 지금 서울역 안 2층 시계탑 앞 커피숍에서 커피를 마시며 기다리고 있어요. 천천히 오세요, 제가 입구로 마중을 나갈게요!

[핵심 문법 클리닉: 장소 조사 '에' vs '에서']
1. '에': 정적 존재(있다/없다) 및 이동의 목적지/착점 (예: 서울역에 도착하다, 집에 있다)
2. '에서': 주어가 구체적인 동적 행위를 수행하는 장소 (예: 카페에서 커피를 마시다, 도서관에서 공부하다)`,
    zhExplanation: '【TOPIK I 准备篇 第1课：日常与约定】重点掌握日常突发推迟用语与场所助词辨析。场所助词“에”用于静态存在或行动目的地（如 서울역에 도착하다）；而“에서”用于具体动作发生的场所（如 카페에서 기다리다）。发音要点：“일이 생겨서요”中发生‘ㄴ添加与连音’ [그판 니리 생겨서요]。',
    multilingualExplanations: {
      ko: "【TOPIK I 준비편 1회: 일과와 약속】 약속 변경 및 시간 조율에 필수적인 어휘 4종과 장소 조사 '에' vs '에서'의 의미 차이를 집중 학습합니다. 정적 위치·착점에는 '에', 동적 행위 공간에는 '에서'를 씁니다. 발음 클리닉: '급한 일이 생겨서요' -> [그판 니리 생겨서요].",
      en: "【TOPIK I Prep Unit 1: Daily Routine & Making Appointments】 Master essential appointment rescheduling phrases and the critical distinction between location particles: '-에' (destination / static existence, e.g. 도착하다, 있다) vs '-에서' (location where dynamic actions take place, e.g. 기다리다, 마시다). Pronunciation note: '급한 일이' is pronounced with ㄴ-insertion as [그판 니리].",
      ja: "【TOPIK I 準備編 第1回：日課と約束の調整】 約束の延期や時間調整に必要な必須語彙と、場所の助詞「-에（行き先・静的存在）」vs「-에서（動作が行われる場所）」の違いを学びます。発音のポイント：「급한 일이」は連音・ㄴ添加により [그판 니리] と発音されます。",
      zh: '【TOPIK I 准备篇 第1课：日常与约定】重点掌握日常突发推迟用语与场所助词辨析。场所助词“에”用于静态存在或行动目的地（如 서울역에 도착하다）；而“에서”用于具体动作发生的场所（如 카페에서 기다리다）。发音要点：“일이 생겨서요”中发生‘ㄴ添加与连音’ [그판 니리 생겨서요]。',
      vi: "【TOPIK I Chuẩn bị Bài 1: Sinh hoạt hàng ngày & Hẹn gặp】 Nắm vững các cụm từ dời lịch hẹn và phân biệt hai tiểu từ nơi chốn: '-에' (chỉ điểm đến hoặc trạng thái tĩnh) vs '-에서' (nơi diễn ra hành động động). Lưu ý phát âm: '급한 일이' phát âm theo quy tắc thêm ㄴ là [그판 니리].",
      my: "【TOPIK I အခြေခံ အဆင့် ၁- နေ့စဉ်ဘဝနှင့် ရက်ချိန်းညှိနှိုင်းခြင်း】 ရက်ချိန်းရွှေ့ဆိုင်းရာတွင် သုံးသော စကားလုံးများနှင့် နေရာပြပစ္စည်း '-에' (တည်ရှိရာ/ဦးတည်ရာ) နှင့် '-에서' (လှုပ်ရှားမှုဖြစ်ပွားရာ) ခြားနားချက်ကို လေ့လာပါ။ အသံထွက်- '급한 일이' ကို [그판 니리] ဟု အသံထွက်ရပါမည်။",
    },
    vocabAnnotations: [
      {
        word: '약속을 미루다',
        zhMeaning: '推迟约定、改期',
        enMeaning: 'to postpone / reschedule an appointment',
        jaMeaning: '約束を延期する・先延ばしにする',
        viMeaning: 'hoãn hẹn, dời lịch hẹn',
        myMeaning: 'ရက်ချိန်းရွှေ့ဆိုင်းသည်',
        topikLevel: 1,
        commonChineseErrorNote: '‘약속을 취소하다(取消)’와 구별하세요. 미루다는 시간을 뒤로 늦추는 것입니다.',
        l1ContrastiveNotes: {
          zh: '‘약속을 취소하다(取消)’와 구별하세요. 미루다는 시간을 뒤로 늦추는 것입니다.',
          en: 'Means to postpone/reschedule, distinct from "취소하다" (to cancel entirely).',
          ja: '「취소하다（キャンセル）」とは異なり、日時を後日に延ばす意味です。',
          vi: 'Nghĩa là dời lịch hẹn sang thời gian khác, phân biệt với "취소하다" (hủy hẹn).',
          my: 'ရက်ချိန်းကို ဖျက်ခြင်း(취소) မဟုတ်ဘဲ နောက်သို့ရွှေ့ဆိုင်းခြင်းဖြစ်ပါသည်။',
        },
      },
      {
        word: '일이 생기다',
        zhMeaning: '有事、发生急事',
        enMeaning: 'something came up / a matter arose',
        jaMeaning: '用事ができる・急用ができる',
        viMeaning: 'có việc đột xuất, phát sinh việc bận',
        myMeaning: 'အရေးကိစ္စပေါ်လာသည်',
        topikLevel: 1,
        commonChineseErrorNote: '중국어 “我有事”를 ‘일이 있다’라고만 하지 말고, 돌발 상황에서는 ‘일이 생기다’를 씁니다.',
        l1ContrastiveNotes: {
          zh: '중국어 “我有事”를 ‘일이 있다’라고만 하지 말고, 돌발 상황에서는 ‘일이 생기다’를 씁니다.',
          en: 'Natural Korean idiom for "something unexpected came up".',
          ja: '突発的な用事が生じた際に「일이 생기다」を使うのが極めて自然です。',
          vi: 'Dùng "일이 생기다" tự nhiên hơn khi có việc bận đột xuất phát sinh.',
          my: 'မမျှော်လင့်ဘဲ ကိစ္စပေါ်လာသည့်အခါ "일이 생기다" ဟု သုံးစွဲပါသည်။',
        },
      },
      {
        word: '마중을 나가다',
        zhMeaning: '迎接、去接人',
        enMeaning: 'to go out to meet / greet someone arriving',
        jaMeaning: '出迎えに行く',
        viMeaning: 'đi đón người (ở ga, sân bay)',
        myMeaning: 'ကြိုဆိုရန် ထွက်သွားသည်',
        topikLevel: 2,
        commonChineseErrorNote: '오는 사람을 맞이하는 것은 ‘마중’, 떠나는 사람을 보내는 것은 ‘배웅(送行)’입니다.',
        l1ContrastiveNotes: {
          zh: '오는 사람을 맞이하는 것은 ‘마중’, 떠나는 사람을 보내는 것은 ‘배웅(送行)’입니다.',
          en: 'Meeting someone arriving is "마중"; seeing someone departing off is "배웅".',
          ja: '出迎えるのは「마중」、見送るのは「배웅」と対義語で対比して覚えましょう。',
          vi: 'Đi đón người đến là "마중", tiễn người đi xa là "배웅".',
          my: 'လာသူကို ကြိုဆိုခြင်းသည် "마중" ဖြစ်ပြီး ပြန်သွားသူကို လိုက်ပို့ခြင်းသည် "배웅" ဖြစ်သည်။',
        },
      },
      {
        word: '제시간에 도착하다',
        zhMeaning: '准时到达、按时到达',
        enMeaning: 'to arrive on time / punctually',
        jaMeaning: '時間通りに到着する',
        viMeaning: 'đến đúng giờ',
        myMeaning: 'အချိန်မီ ရောက်ရှိသည်',
        topikLevel: 1,
        commonChineseErrorNote: '‘정시에’ 또는 ‘시간에 맞춰’와 동의어이며 지각하지 않음을 나타냅니다.',
        l1ContrastiveNotes: {
          zh: '‘정시에’ 또는 ‘시간에 맞춰’와 동의어이며 지각하지 않음을 나타냅니다.',
          en: '"제시간에" directly translates to "on time / at the designated hour".',
          ja: '遅刻せず「指定された時間通りに」到着することを表します。',
          vi: '"제시간에" nghĩa là đến đúng thời gian đã hẹn, không bị trễ.',
          my: '"제시간에" သည် သတ်မှတ်ချိန်အတွင်း အချိန်မီ ရောက်ရှိခြင်းကို ဆိုလိုသည်။',
        },
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/prep_01_routine.mp3',
      dictationBlanks: ['일이 생겨서', '제시간에', '미룰 수', '마중을'],
      durationSec: 35,
    },
    writingRubric: {
      targetChars: [10, 50],
      requiredKeywords: ['만날까요'],
      rhetoricStructureGuide: '청유·제안형 어미 -ㄹ/을까요?를 활용하여 약속을 제안하는 문장을 완성하십시오.',
      modelAnswer: '우리 내일 만날까요?',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_01?qr=prep_routine',
    osmuExport: {
      xiaohongshuTitle: '⏰ TOPIK I 1~2급 필수! 한국인이 매일 쓰는 약속 어휘 4종',
      xiaohongshuSlides: [
        '【P1 표지】 한국 친구와 약속 잡을 때 100% 쓰는 실생활 회화',
        '【P2 핵심어휘】 약속 취소할 때 미안하다고만 하지 마세요 -> “약속을 미루다”',
        '【P3 발음주의】 “급한 일이 생겨서요” [그판 니리 생겨서요] ㄴ첨가 연음',
        '【P4 문법대조】 서울역에 가다(착점) vs 서울역에서 기다리다(행위)',
        '【P5 미니쓰기】 “우리 내일 만날까요?” 청유형 완성하고 AI 첨삭 받기',
      ],
      shortFormScript40s: '“한국 친구와 약속 잡을 때 ‘취소해요’만 쓰셨나요? 돌발 상황에는 ‘급한 일이 생겨서 다음 주로 미룰 수 있을까요?’라고 해보세요! 소리튜터로 정확한 발음까지 한 번에 완성됩니다!”',
    },
    updatedAt: '2024-10-15T18:00:00Z',
  },
  {
    blockId: 'blk_topik_prep_02',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_02',
    chapterTitle: '제2장: 쇼핑·교환과 건강 챙기기',
    orderIndex: 2,
    blockType: 'concept_note',
    title: 'TOPIK I 준비편 2회: 쇼핑·교환과 건강 챙기기',
    koContent: `[상황 1: 백화점 의류 교환 대화]
직원: 손님, 어제 구매하신 바지는 마음에 드십니까?
손님: 디자인은 정말 마음에 드는데, 입어 보니까 길이가 좀 짧아서요. 혹시 한 치수 큰 사이즈로 교환할 수 있을까요?
직원: 네, 손님! 결제하신 영수증을 챙겨 오셨으면 바로 같은 색상 큰 사이즈로 교환해 드리겠습니다. 환불을 원하시면 결제 카드를 제시해 주세요.

[상황 2: 건강한 생활 습관 의사 상담]
의사: 요즘 밤에 잠을 깊이 못 주무신다고요?
환자: 네, 침대에 누워서 스마트폰을 오래 보는 편이에요.
의사: 잠들기 전 스마트폰 사용을 줄이고 따뜻한 보리차를 한 잔 마시는 좋은 습관을 길러 보세요. 무릎 건강을 위해서는 계단 오르기 운동도 큰 도움이 됩니다.

[핵심 문법 클리닉: 이유 연결어미 '-아/어서' vs '-(으)니까']
1. 과거시제 제약:
   - '-아/어서' 앞에는 과거형 '-았/었-' 결합 불가 ❌ (예: 비가 왔어서 ❌ -> 비가 와서 ⭕)
   - '-(으)니까' 앞에는 과거형 결합 가능 ⭕ (예: 비가 왔으니까 ⭕)
2. 명령·청유문 제약:
   - '-아/어서' 뒤에는 명령문(-으세요), 청유문(-ㅂ시다, -ㄹ까요?) 결합 불가 ❌ (예: 날씨가 좋아서 산책합시다 ❌)
   - '-(으)니까' 뒤에는 명령·청유문 결합 권장 ⭕ (예: 날씨가 좋으니까 산책합시다 ⭕, 시간이 없으니까 서두르세요 ⭕)`,
    zhExplanation: '【TOPIK I 准备篇 第2课：购物退换与健康习惯】掌握两大核心：① 购物高频词汇（换货교환 vs 退款환불，保留发票영수증을 챙기다） ② 考试必考原因连词对比：“-아/어서”前不能接过去时-았/었-，后不能接命令/共动句；而“-(으)니까”无此限制。连音要点：“짧아서요”读作 [짤바서요]（ㄼ的连音）。',
    multilingualExplanations: {
      ko: "【TOPIK I 준비편 2회: 쇼핑·교환과 건강】 물건 교환/환불 필수 어휘와 한국어능력시험 초급 최빈출 문법인 '-아/어서' vs '-(으)니까' 제약 규칙을 완벽 정리합니다. 명령·청유문 뒤에는 반드시 '-(으)니까'를 써야 합니다. 발음 클리닉: '짧아서요' -> [짤바서요].",
      en: "【TOPIK I Prep Unit 2: Shopping Exchanges & Health Routines】 Learn vital retail vocabulary (교환 exchange vs 환불 refund, 영수증 receipt) and the golden grammar rules of causal connectives: '-아/어서' forbids past tense '-았/었-' and imperatives/propositives; '-(으)니까' freely combines with imperatives. Pronunciation: '짧아서요' [짤바서요].",
      ja: "【TOPIK I 準備編 第2回：買い物・交換と健康習慣】 買い物での交換・返金語彙と、初級必須の理由接続語尾「-아/어서」vs「-(으)니까」の制約ルールを学びます。命令・勧誘文の理由には「-(으)니까」を用います。重パッチム発音：「짧아서요」は [짤바서요] と連音化します。",
      zh: '【TOPIK I 准备篇 第2课：购物退换与健康习惯】掌握两大核心：① 购物高频词汇（换货교환 vs 退款환불，保留发票영수증을 챙기다） ② 考试必考原因连词对比：“-아/어서”前不能接过去时-았/었-，后不能接命令/共动句；而“-(으)니까”无此限制。连音要点：“짧아서요”读作 [짤바서요]（ㄼ的连音）。',
      vi: "【TOPIK I Chuẩn bị Bài 2: Mua sắm, Đổi trả & Giữ gìn sức khỏe】 Nắm bắt từ vựng mua sắm (đổi hàng, hoàn tiền, giữ hóa đơn) và quy tắc ngữ pháp bắt buộc: '-아/어서' không đi với thì quá khứ và câu mệnh lệnh/rủ rê; '-(으)니까' kết hợp tốt với câu mệnh lệnh. Phát âm: '짧아서요' [짤바서요].",
      my: "【TOPIK I အခြေခံ အဆင့် ၂- ဈေးဝယ်လဲလှယ်ခြင်းနှင့် ကျန်းမာရေးအလေ့အထ】 ပစ္စည်းလဲလှယ်ခြင်း/ငွေအမ်းခြင်း ဝေါဟာရများနှင့် အကြောင်းပြသဒ္ဒါ '-아/어서' နှင့် '-(으)니까' စည်းမျဉ်းများကို လေ့လာပါ။ အမိန့်ပေး/တိုက်တွန်းစကားအတွက် '-(으)니까' ကိုသာ သုံးရပါမည်။ အသံထွက်- '짧아서요' [짤바서요]။",
    },
    vocabAnnotations: [
      {
        word: '교환하다 / 환불하다',
        zhMeaning: '换货 / 退款',
        enMeaning: 'to exchange (item) / to get a refund (money back)',
        jaMeaning: '交換する / 払い戻す・返金する',
        viMeaning: 'đổi hàng / hoàn tiền',
        myMeaning: 'ပစ္စည်းလဲလှယ်သည် / ငွေပြန်အမ်းသည်',
        topikLevel: 2,
        commonChineseErrorNote: '물건을 다른 상품이나 사이즈로 바꾸는 것은 ‘교환’, 돈을 돌려받는 것은 ‘환불’입니다.',
        l1ContrastiveNotes: {
          zh: '물건을 다른 상품이나 사이즈로 바꾸는 것은 ‘교환’, 돈을 돌려받는 것은 ‘환불’입니다.',
          en: '교환 is product exchange; 환불 is getting monetary refund.',
          ja: '商品を替える「교환」とお金を返す「환불」の使い分けに注意。',
          vi: 'Đổi sản phẩm là "교환", trả lại lấy tiền là "환불".',
          my: 'ပစ္စည်းလဲခြင်းသည် "교환" ဖြစ်ပြီး ငွေပြန်အမ်းခြင်းသည် "환불" ဖြစ်သည်။',
        },
      },
      {
        word: '영수증을 챙기다',
        zhMeaning: '收好发票、保留小票',
        enMeaning: 'to keep the receipt',
        jaMeaning: 'レシートを保管する・忘れない',
        viMeaning: 'giữ lại hóa đơn',
        myMeaning: 'ပြေစာ (ဘောက်ချာ) ကို သေချာသိမ်းသည်',
        topikLevel: 1,
        commonChineseErrorNote: '‘챙기다’는 물건을 잃어버리지 않게 잘 보관하거나 준비할 때 쓰는 유용한 동사입니다.',
        l1ContrastiveNotes: {
          zh: '‘챙기다’는 물건을 잃어버리지 않게 잘 보관하거나 준비할 때 쓰는 유용한 동사입니다.',
          en: '"챙기다" implies actively holding onto, packing, or taking care of an item.',
          ja: '「챙기다」は忘れずに持参・保管する能動的な意味合いを持ちます。',
          vi: '"챙기다" có nghĩa là chủ động cất giữ hoặc mang theo chu đáo.',
          my: '"챙기다" သည် မမေ့မလျော့ သိမ်းဆည်းထားခြင်း သို့မဟုတ် ယူဆောင်လာခြင်းကို ဆိုလိုသည်။',
        },
      },
      {
        word: '마음에 들다',
        zhMeaning: '中意、合心意、喜欢',
        enMeaning: 'to be to one’s liking / to like',
        jaMeaning: '気に入る',
        viMeaning: 'vừa ý, ưng ý, thích',
        myMeaning: 'သဘောကျသည်၊ စိတ်ကြိုက်တွေ့သည်',
        topikLevel: 1,
        commonChineseErrorNote: '중국어 “我喜欢”를 ‘마음을 좋아하다’라고 하지 않고 관용구 ‘마음에 들다’를 씁니다.',
        l1ContrastiveNotes: {
          zh: '중국어 “我喜欢”를 ‘마음을 좋아하다’라고 하지 않고 관용구 ‘마음에 들다’를 씁니다.',
          en: 'Essential Korean idiom meaning "appeals to my heart / satisfies me".',
          ja: '「気に入る」に該当する最重要の慣用句表現です。',
          vi: 'Thành ngữ quen thuộc chỉ sự hài lòng, vừa ý. Không nói "마음을 좋아하다".',
          my: 'မိမိစိတ်ကြိုက်ဖြစ်သည် ဟု ပြောရာတွင် "마음에 들다" ဟု သုံးပါသည်။',
        },
      },
      {
        word: '습관을 기르다',
        zhMeaning: '养成习惯',
        enMeaning: 'to build a habit / cultivate a routine',
        jaMeaning: '習慣を身につける・育てる',
        viMeaning: 'rèn luyện thói quen, tập thói quen tốt',
        myMeaning: 'အလေ့အကျင့် မွေးမြူသည်',
        topikLevel: 2,
        commonChineseErrorNote: '습관과 함께 어울려 쓰이는 자연스러운 동사는 ‘기르다’ 또는 ‘만들다’입니다.',
        l1ContrastiveNotes: {
          zh: '습관과 함께 어울려 쓰이는 자연스러운 동사는 ‘기르다’ 또는 ‘만들다’입니다.',
          en: 'Collocates with "기르다" (nurture / grow a positive habit).',
          ja: '習慣は「기르다（育てる）」という動詞と自然に結びつきます。',
          vi: 'Kết hợp từ tự nhiên: "습관을 기르다" nghĩa là xây dựng thói quen tốt.',
          my: 'အလေ့အကျင့်ကောင်းကို ပျိုးထောင်သည် ဟု ပြောရာတွင် "기르다" ကို သုံးပါသည်။',
        },
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/prep_02_shopping.mp3',
      dictationBlanks: ['마음에', '짧아서요', '영수증을', '습관을'],
      durationSec: 38,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['준비했으니까'],
      rhetoricStructureGuide: '명령·권유문(-으세요)과 결합할 수 있는 이유 어미 -(으)니까의 과거형을 사용하여 문장을 완성하십시오.',
      modelAnswer: '맛있는 한국 음식을 많이 준비했으니까 꼭 놀러 오세요.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_02?qr=prep_shopping',
    osmuExport: {
      xiaohongshuTitle: '🛍️ 쇼핑할 때 100% 쓰는 한국어! “교환/환불 & 영수증 챙기기”',
      xiaohongshuSlides: [
        '【P1 표지】 한국 옷가게/백화점에서 당황하지 않고 교환하는 법',
        '【P2 핵심어휘】 교환하다(换货) vs 환불하다(退钱) 정확한 구분',
        '【P3 발음주의】 “길이가 짧아서요” [짤바서요] ㄼ 겹받침 연음 공식',
        '【P4 문법함정】 왜 “비가 왔어서”는 틀리고 “비가 와서”가 맞을까?',
        '【P5 미니쓰기】 “음식을 많이 준비했으니까 놀러 오세요” 완성하기',
      ],
      shortFormScript40s: '“옷 샀는데 사이즈가 작아서 당황하셨죠? ‘바꿔주세요’ 대신 ‘길이가 짧아서 한 사이즈 큰 걸로 교환해 주세요’라고 말해보세요! 영수증 챙기셨다면 1분 만에 교환 완료!”',
    },
    updatedAt: '2024-10-15T18:00:00Z',
  },
  {
    blockId: 'blk_topik_prep_03',
    seriesId: 'hanup_topik_prep',
    chapterId: 'ch_prep_03',
    chapterTitle: '제3장: 교통·길 찾기와 여행 계획',
    orderIndex: 3,
    blockType: 'concept_note',
    title: 'TOPIK I 준비편 3회: 교통·길 찾기와 여행 계획',
    koContent: `[상황 1: 지하철 환승 및 길 묻기]
지우: 실례합니다, 경복궁에 가려면 몇 호선으로 갈아타야 하나요?
시민: 여기서 3호선으로 갈아타신 후 경복궁역 5번 출구로 나가시면 바로 앞에 보입니다. 약 15분 정도 걸려요.
지우: 감사합니다! 교통카드로 버스 환승 할인도 되나요?
시민: 네, 지하철에서 하차하신 후 30분 이내에 버스를 타시면 환승 할인이 적용됩니다.

[상황 2: 제주도 여행 일정 계획하기]
민지: 이번 휴가에 제주도로 2박 3일 여행을 가기로 했어요.
친구: 와, 정말 부러워요! 비행기 표와 숙소 예약은 이미 끝냈나요?
민지: 네, 첫날에는 해안 도로를 드라이브하고 둘째 날에는 한라산 성판악 코스를 등산할 계획이에요.

[핵심 문법 클리닉: 수단·방법의 조사 '-(으)로' vs 이동의 '-(으)로']
1. 도구 및 수단: 지하철로 가다, 연필로 쓰다, 카드로 결제하다
2. 방향 및 목적지: 오른쪽으로 돌다, 서울역으로 향하다`,
    zhExplanation: '【TOPIK I 准备篇 第3课：交通换乘与旅行计划】掌握交通高频词汇（환승/갈아타다换乘，하차하다下车）与多功能助词“-(으)로”（工具手段 vs 方向）。',
    multilingualExplanations: {
      ko: "【TOPIK I 준비편 3회: 교통·길 찾기와 여행】 대중교통 환승 및 길 묻기 표현과 조사 '-(으)로'의 수단 및 방향 용법을 마스터합니다.",
      en: '【TOPIK I Prep Unit 3: Transit, Directions & Travel Plans】 Master public transportation transfers and the versatile particle "-(으)로" for means/methods and directions.',
      ja: '【TOPIK I 準備編 第3回：交通・道案内と旅行計画】 公共交通の乗り換え表現と助詞「-(으)로」の手段・方向の使い分けを学びます。',
      zh: '【TOPIK I 准备篇 第3课：交通换乘与旅行计划】掌握交通高频词汇（환승/갈아타다换乘，하차하다下车）与多功能助词“-(으)로”（工具手段 vs 方向）。',
      vi: '【TOPIK I Chuẩn bị Bài 3: Giao thông & Kế hoạch du lịch】 Làm quen với các từ vựng chuyển tuyến phương tiện công cộng và tiểu từ "-(으)로".',
      my: '【TOPIK I အခြေခံ အဆင့် ၃- သွားလာရေးနှင့် ခရီးသွားအစီအစဉ်】 အများသုံး သယ်ယူပို့ဆောင်ရေးနှင့် နေရာညွှန်သဒ္ဒါ "-(으)로" ကို လေ့လာပါ။',
    },
    vocabAnnotations: [
      {
        word: '갈아타다 / 환승하다',
        zhMeaning: '换乘、倒车',
        enMeaning: 'to transfer / switch lines',
        jaMeaning: '乗り換える',
        viMeaning: 'chuyển tuyến, đổi xe',
        myMeaning: 'လိုင်းပြောင်းစီးသည်',
        topikLevel: 1,
        commonChineseErrorNote: '‘갈아타다’는 고유어 표현이고, ‘환승하다(換乘)’는 한자어 격식 표현입니다.',
      },
      {
        word: '길을 묻다',
        zhMeaning: '问路',
        enMeaning: 'to ask for directions',
        jaMeaning: '道を尋ねる',
        viMeaning: 'hỏi đường',
        myMeaning: 'လမ်းမေးသည်',
        topikLevel: 1,
        commonChineseErrorNote: '‘묻다’의 ㄷ불규칙 활용에 주의하세요: 물어보다, 물으니.',
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: 'https://cdn.hanup.ai/audio/prep_03_traffic.mp3',
      dictationBlanks: ['갈아타야', '하차하신', '환승 할인'],
      durationSec: 40,
    },
    writingRubric: {
      targetChars: [15, 60],
      requiredKeywords: ['지하철로'],
      rhetoricStructureGuide: '수단/방법을 나타내는 조사 -(으)로를 활용하여 이동 방법을 서술하십시오.',
      modelAnswer: '경복궁까지는 지하철 3호선으로 이동하는 것이 가장 빠릅니다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_prep/ch_prep_03?qr=prep_traffic',
    updatedAt: '2024-10-15T18:00:00Z',
  },
  // [2순위 완성] TOPIK I 준비편 제4회 ~ 제12회 출판급 원고 9개 (총 12강 완비)
  ...TOPIK_PREP_BLOCKS_4_TO_12,

  // [3순위 완성] TOPIK II 도전편 (3~4급) 제01강 ~ 제12강 출판급 원고 12개 완비
  ...TOPIK_CHALLENGE_BLOCKS,

  // [4순위 완성] TOPIK II 완성편 (5~6급) 제01강 ~ 제12강 출판급 원고 12개 완비
  ...TOPIK_MASTER_BLOCKS,

  // =========================================================================
  // [1순위 완성] 쓰기 53번 공식집 특강 4강 (ch_w53_01 ~ ch_w53_04) + SVG 도표 연동
  // =========================================================================
  {
    blockId: 'blk_w53_01',
    seriesId: 'hanup_topik_writing53',
    chapterId: 'ch_w53_01',
    chapterTitle: '특강 1: 도입부 공식 & 숫자 뒤 조사 완벽 정복 (%로 vs 명/원/건으로)',
    orderIndex: 1,
    blockType: 'writing_prompt',
    title: '특강 1: 53번 도입부 만능 공식 & 단위 조사(%로 vs 명/원/건으로) 감점 0점 전략',
    koContent: `【STEP 1. 쓰기 53번 도입부 황금 공식】
TOPIK II 쓰기 53번(30점)에서 첫 문장(도입부)은 전체 인상을 결정하는 핵심 구간입니다. 아래 공식을 그대로 대입하면 어떤 도표가 나와도 15초 만에 감점 없는 첫 문장을 완성할 수 있습니다.

• 공식 A (조사 기관 + 대상이 있을 때):
  "[조사 기관]에서 [조사 대상]을 대상으로 '[도표 제목]'에 대해 조사하였다. 그 결과, ~ 것으로 나타났다."
• 공식 B (간결형 도입):
  "[조사 기관]의 '[도표 제목]' 조사 결과에 따르면, ~ 것으로 조사되었다."

──────────────────────────────────
【STEP 2. 수험생 80%가 감점당하는 ‘숫자·단위 뒤 조사’ 공식】
1. '%' (퍼센트) 뒤에는 반드시 '-로' 결합 (받침 없음):
   • 24%에서 48%로 증가했다. (⭕)  /  48%으로 증가했다. (❌)
2. '명 / 원 / 건 / 천 / 만 / 억' 등 받침 있는 단위 명사 뒤에는 반드시 '-으로' 결합:
   • 120명에서 240명으로 두 배 늘었다. (⭕)  /  240명로 늘었다. (❌)
3. 숫자와 단위 명사 사이 원고지 띄어쓰기 주의:
   • '500명', '120명' (숫자+단위는 붙여 쓰거나 1칸 띄어도 허용되나, '100만 명'처럼 만/억 뒤는 반드시 띄어 씀)

──────────────────────────────────
【STEP 3. 실전 과제 ([SVG 도표 1] 보고 200–300자 작성하기)】
위 <인주시 외국인 유학생 한국어 학습 방식 변화> 표를 보고, 아래 조건을 모두 포함하여 200–300자로 서술하십시오.
1. 조사 기관(인주시 교육연구소)과 조사 대상(외국인 유학생 500명)을 도입부에 명시할 것
2. 대학 어학원 대면 수업(62%→38%)과 온라인·AI 앱 학습(24%→48%, 120명→240명)의 수치 변화를 '%로'와 '명으로' 조사를 정확히 구분해 쓸 것
3. 독학 및 스터디(14%)의 유지 경향을 기본형 평서체(-ㄴ다/-는다/-다)로 마무리할 것`,
    zhExplanation: '【53题特训第1讲：导入万能公式与单位助词(%로 vs 명으로)】\n1. 导入公式：[调查机构]에서 [调查对象]을 대상으로 \'[主题]\'에 대해 조사하였다. 그 결과 ~ 것으로 나타났다.\n2. 必考扣分点：“%”读作퍼센트，无收音，必须接“-로”（如48%로）；“명/원/건”有收音，必须接“-으로”（如240명으로）。\n3. 严禁使用“-습니다/-어요”和“생각한다”等主观表达，必须统一使用基本阶书面体“-ㄴ다/-는다/-다”。',
    multilingualExplanations: {
      ko: '【특강 1 핵심 요약】 53번 도입부는 "[기관]에서 [대상]을 대상으로 [주제]에 대해 조사하였다" 공식을 사용하고, 받침 없는 % 뒤에는 "-로", 받침 있는 명·원·건 뒤에는 "-으로"를 결합하는 것이 30점 만점의 출발점입니다.',
      zh: '【53题特训第1讲】导入公式：[机构]에서 [对象]을 대상으로 [主题]에 대해 조사하였다。“%”无收音接“-로”，“명/원/건”有收音接“-으로”。全文统一用书面体“-ㄴ다/-는다/-다”。',
      en: '【Writing #53 Lesson 1】 Use the standard intro formula "[Org]에서 [Target]을 대상으로 [Topic]에 대해 조사하였다." Always attach "-로" after "%" (no final consonant) and "-으로" after "명/원/건" (with final consonant). Keep objective plain form (-ㄴ다/-는다/-다).',
      ja: '【53番特訓 第1講】導入公式「[機関]에서 [対象]을 대상으로 [主題]에 대해 조사하였다」を活用し、パッチムのない「%」には「-로」、パッチムのある「명/원/건」には「-으로」を正確に結合させましょう。',
      vi: '【Bài 1 - Câu 53】 Dùng công thức mở bài "[Cơ quan]에서 [Đối tượng]을 대상으로 [Chủ đề]에 대해 조사하였다". Lưu ý gắn "-로" sau "%" và "-으로" sau "명/원/건".',
      my: '【အမှတ် ၅၃ သင်ခန်းစာ ၁】 နိဒါန်းပုံသေနည်း "[အဖွဲ့အစည်း]에서 [ဦးတည်သူ]을 대상으로..." ကို အသုံးပြုပြီး "%" နောက်တွင် "-로"၊ "명/원/건" နောက်တွင် "-으로" တိကျစွာ တွဲသုံးပါ။',
    },
    vocabAnnotations: [
      {
        word: '조사 기관 / 조사 대상',
        zhMeaning: '调查机构 / 调查对象',
        enMeaning: 'survey institute / survey subjects',
        topikLevel: 4,
        commonChineseErrorNote: "'조사 기관에서 조사 대상을 대상으로' 어순을 고정 템플릿으로 암기하세요.",
      },
      {
        word: '24%에서 48%로',
        zhMeaning: '从24%增加到48%',
        enMeaning: 'from 24% to 48%',
        topikLevel: 4,
        commonChineseErrorNote: "'%'는 '퍼센트'(받침 없음)로 읽으므로 '48%으로(❌)'가 아니라 '48%로(⭕)'를 써야 합니다.",
      },
      {
        word: '120명에서 240명으로',
        zhMeaning: '从120人增加到240人',
        enMeaning: 'from 120 to 240 people',
        topikLevel: 4,
        commonChineseErrorNote: "'명'에는 ㅇ 받침이 있으므로 '240명로(❌)'가 아니라 '240명으로(⭕)'가 정확합니다.",
      },
      {
        word: '나타나다 / 조사되다',
        zhMeaning: '显示出 / 调查显示',
        enMeaning: 'to be shown / to be surveyed',
        topikLevel: 4,
        commonChineseErrorNote: "통계 서술에서는 '생각한다' 대신 피동 객관 표현 '~것으로 나타났다/조사되었다'를 사용합니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['48%로', '240명으로', '나타났다'],
      durationSec: 35,
    },
    writingRubric: {
      targetChars: [200, 300],
      requiredKeywords: ['인주시 교육연구소', '500명', '48%로', '240명으로', '38%로'],
      rhetoricStructureGuide: '도입(조사 기관·대상·주제 1문장) ➔ 어학원 감소(62%→38%로) vs 온라인·AI 급증(24%→48%로, 240명으로) ➔ 독학 유지(14%) 마무리',
      modelAnswer:
        '인주시 교육연구소에서 외국인 유학생 500명을 대상으로 한국어 학습 방식의 변화에 대해 조사하였다. 그 결과, 대학 어학원 대면 수업의 비율은 2020년 62%(310명)에서 2025년 38%(190명)로 크게 감소한 것으로 나타났다. 반면 온라인·AI 앱 학습은 같은 기간 24%(120명)에서 48%(240명)로 두 배 급증하였다. 한편 교재 독학 및 스터디 방식은 14%(70명)로 5년간 변화 없이 일정한 수준을 유지하였다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_writing53/ch_w53_01',
    updatedAt: '2026-12-04T22:45:00Z',
  },
  {
    blockId: 'blk_w53_02',
    seriesId: 'hanup_topik_writing53',
    chapterId: 'ch_w53_02',
    chapterTitle: '특강 2: 증감 추이 분석 (연도별 꺾은선·막대그래프)',
    orderIndex: 2,
    blockType: 'writing_prompt',
    title: '특강 2: 꺾은선·막대그래프 증감 추이 4대 패턴 & 배수·대조 연결어미 공식',
    koContent: `【STEP 1. 연도별 증감 추이 4대 필수 표현 공식】
꺾은선·막대그래프가 2개 나란히 나올 때는 ‘단순 나열’보다 증가와 감소의 대조('-(으)ㄴ 반면')와 배수 표현('2배 이상 늘었다')을 써야 25점 이상의 고득점을 받을 수 있습니다.

1. 꾸준한 상승: "2020년 A에서 2022년 B로 증가한 데 이어, 2025년에는 C로 꾸준히/크게 증가했다."
2. 급격한 상승(배수): "5년 만에 약 2.4배(두 배 이상) 급증한 것으로 나타났다."
3. 상반된 하락 대조: "A가 급증한 반면, B는 68%에서 45%로 지속적인 감소세를 보였다."
4. 방향 전환(참고): "2022년까지 증가하다가 이후 감소세로 돌아섰다."

──────────────────────────────────
【STEP 2. 원고지 띄어쓰기 주의 포인트】
• '320만 명', '760만 명'처럼 '만/억' 단위와 의존명사 '명' 사이는 반드시 1칸 띄어 씁니다.
• '증가한 반면,' 뒤에는 쉼표를 찍어 대조의 흐름을 명확히 구분하면 가독성이 높아집니다.

──────────────────────────────────
【STEP 3. 실전 과제 ([SVG 도표 2] 보고 200–300자 작성하기)】
위 <국내 전자책(e-book) 이용자 수 및 종이책 구매 비율 추이> 그래프를 보고, 아래 내용을 포함하여 200–300자로 서술하십시오.
1. 한국독서문화진흥원의 2020년–2025년 조사임을 도입부에 밝힐 것
2. 전자책 이용자 수 변화(320만 명 → 480만 명 → 760만 명, 2배 이상 증가)를 정확히 기술할 것
3. '-(으)ㄴ 반면'을 활용하여 종이책 구매 비율 감소(68% → 57% → 45%)와 대조할 것`,
    zhExplanation: '【53题特训第2讲：折线图与柱状图增减趋势公式】\n1. 连续增长：2020년 A에서 2022년 B로 늘어난 데 이어, 2025년에는 C로 크게 증가했다.\n2. 对比连接词：用“-(으)ㄴ 반면”（相反）将电子书用户的上升与纸质书购买率的下降形成鲜明对比。\n3. 空格规范：“320만 명 / 760만 명”中，“만”与“명”之间必须空格！',
    multilingualExplanations: {
      ko: '【특강 2 핵심 요약】 두 개의 시계열 그래프가 상반된 방향(상승 vs 하락)을 보일 때는 "-에서 -으로 증가한 데 이어"와 "-(으)ㄴ 반면, 지속적인 감소세를 보였다" 공식을 결합하면 30점 만점에 가까운 깔끔한 단락이 완성됩니다.',
      zh: '【53题特训第2讲】双图表呈现相反趋势时，结合“-에서 -으로 증가한 데 이어”与“-(으)ㄴ 반면”进行对比叙述，并注意“만 명”中间空格。',
      en: '【Writing #53 Lesson 2】 When comparing rising vs falling trends across years, connect them using "-(으)ㄴ 반면" (whereas) and multiplier expressions ("두 배 이상 급증했다"). Always add a space in "760만 명".',
      ja: '【53番特訓 第2講】年別の増加と減少を対比する際は「-(으)ㄴ 반면」と倍数表現「두 배 이상」を使い、「760만 명」の分かち書きを正確に守りましょう。',
      vi: '【Bài 2 - Câu 53】 Khi mô tả xu hướng tăng/giảm trái chiều theo năm, dùng cấu trúc "-(으)ㄴ 반면" và nhớ viết cách ở "760만 명".',
      my: '【အမှတ် ၅၃ သင်ခန်းစာ ၂】 နှစ်အလိုက် အတက်အကျ နှိုင်းယှဉ်ရာတွင် "-(으)ㄴ 반면" ကို အသုံးပြုပြီး "760만 명" တွင် စာလုံးခြားရန် ဂရုပြုပါ။',
    },
    vocabAnnotations: [
      {
        word: '꾸준히 증가하다 / 급증하다',
        zhMeaning: '持续增长 / 急剧增长',
        enMeaning: 'to increase steadily / to surge',
        topikLevel: 4,
        commonChineseErrorNote: "2배 이상 크게 올랐을 때는 단순 '많아졌다' 대신 '급증했다/두 배 이상 늘었다'를 쓰면 어휘 점수가 올라갑니다.",
      },
      {
        word: '-(으)ㄴ 반면',
        zhMeaning: '相反、而……',
        enMeaning: 'whereas / on the other hand',
        topikLevel: 4,
        commonChineseErrorNote: "동사 과거/상태 대조 시 '증가한 반면', 형용사 대조 시 '높은 반면' 형태로 정확히 활용하세요.",
      },
      {
        word: '감소세를 보이다',
        zhMeaning: '呈现下降趋势',
        enMeaning: 'to show a downward trend',
        topikLevel: 5,
        commonChineseErrorNote: "'줄어들었다'의 반복을 피하기 위해 '감소세를 보였다'와 번갈아 쓰면 고급 문장이 됩니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['760만 명으로', '증가한 반면', '감소세를 보였다'],
      durationSec: 38,
    },
    writingRubric: {
      targetChars: [200, 300],
      requiredKeywords: ['한국독서문화진흥원', '320만 명', '760만 명으로', '반면', '45%로'],
      rhetoricStructureGuide: '도입(한국독서문화진흥원 조사) ➔ 전자책 이용자 급증(320만→480만→760만 명으로 2배 이상) ➔ -(으)ㄴ 반면 종이책 구매 비율 하락(68%→57%→45%로)',
      modelAnswer:
        '한국독서문화진흥원에서 2020년부터 2025년까지 국내 전자책 이용자 수와 종이책 구매 비율의 변화를 조사하였다. 그 결과, 전자책 이용자 수는 2020년 320만 명에서 2022년 480만 명으로 늘어난 데 이어, 2025년에는 760만 명으로 5년 만에 두 배 이상 급증하였다. 이와 같이 전자책 이용이 크게 확대된 반면, 종이책 구매 비율은 2020년 68%에서 2022년 57%, 2025년 45%로 꾸준한 감소세를 보였다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_writing53/ch_w53_02',
    updatedAt: '2026-12-04T22:45:00Z',
  },
  {
    blockId: 'blk_w53_03',
    seriesId: 'hanup_topik_writing53',
    chapterId: 'ch_w53_03',
    chapterTitle: '특강 3: 비율·순위 비교 & 집단 대조 (원그래프 2종)',
    orderIndex: 3,
    blockType: 'writing_prompt',
    title: '특강 3: 원그래프(파이차트) 순위 비교 공식 — 1위 차지, 뒤를 잇다, -에 그쳤다',
    koContent: `【STEP 1. 원그래프(비율·순위) 4단 필승 공식】
원그래프 2개가 세대별·성별·국가별로 비교 출제될 때는 1위 → 2·3위 → 최하위('-에 그쳤다') → 두 집단 간 핵심 격차('-에 비해') 순서로 서술하면 감점 없는 완벽한 구성이 됩니다.

1. 1위 표현: "A가 44%로 가장 높은 비중을 차지했다 / 1위를 차지했다."
2. 2·3위 연결: "그 뒤를 이어 B가 30%, C가 18%로 나타났다."
3. 최하위(소수) 표현: "D는 8%에 그쳤다 / 불과했다."
4. 두 집단 비교 대조: "20대는 OTT·영상 시청(44%)을 가장 선호한 데 반해, 50대는 등산·운동(46%)이 1위를 차지해 뚜렷한 세대 격차를 보였다."

──────────────────────────────────
【STEP 2. 주의할 표현 오용 체크】
• '가장 높은 비중을 차지했다(⭕)' vs '가장 많은 비중을 가졌다(❌ L1 번역투)'
• '10%에 그쳤다(⭕)' vs '10%만 남았다(❌ 의미 왜곡)'

──────────────────────────────────
【STEP 3. 실전 과제 ([SVG 도표 3] 보고 200–300자 작성하기)】
위 <연령대별 주말 여가 활동 선호 비율 비교 (20대 vs 50대)> 원그래프 2종을 보고, 200–300자로 비교 서술하십시오.
1. 국민여가생활연구소의 성인 남녀 1,000명 대상 조사 결과를 도입할 것
2. 20대 순위(OTT·영상 44% → 여행·맛집 30% → 운동 18% → 독서 8%에 그침)를 제시할 것
3. 50대 순위(등산·운동 46% → 가족 모임 28% → 여행 16% → 영상 시청 10%)와 대조하여 마무리할 것`,
    zhExplanation: '【53题特训第3讲：饼状图占比与排名对比公式】\n1. 第1名：~가 44%로 가장 높은 비중을 차지했다（切勿直译成비중을 가졌다）。\n2. 紧随其后：그 뒤를 이어 B가 30%, C가 18%로 나타났다。\n3. 占比最低：~는 8%에 그쳤다（仅停留在8%）。\n4. 群体对比：用“-ㄴ 데 반해 / -에 비해”突出20代与50代的鲜明差异。',
    multilingualExplanations: {
      ko: '【특강 3 핵심 요약】 원그래프 비교에서는 "가장 높은 비중을 차지하다", "그 뒤를 이어", "-에 그쳤다" 세 가지 핵심 연어와 "-ㄴ 데 반해" 대조 문형을 결합하면 250자 안팎의 완벽한 비교 문단이 됩니다.',
      zh: '【53题特训第3讲】饼状图核心搭配：가장 높은 비중을 차지하다（占最高比重）、그 뒤를 이어（紧随其后）、-에 그쳤다（仅止于）。',
      en: '【Writing #53 Lesson 3】 For pie chart comparisons, master the collocations "가장 높은 비중을 차지하다" (account for the highest share), "그 뒤를 이어" (followed by), and "-에 그쳤다" (remained at only ~%).',
      ja: '【53番特訓 第3講】円グラフの順位比較では「가장 높은 비중을 차지하다」「그 뒤를 이어」「-에 그쳤다」の3大定型表現をセットで使いましょう。',
      vi: '【Bài 3 - Câu 53】 Với biểu đồ tròn, sử dụng chuẩn cụm từ "가장 높은 비중을 차지하다", "그 뒤를 이어", và "-에 그쳤다".',
      my: '【အမှတ် ၅၃ သင်ခန်းစာ ၃】 စက်ဝိုင်းဂရပ် နှိုင်းယှဉ်ရာတွင် "가장 높은 비중을 차지하다" နှင့် "-에 그쳤다" အသုံးအနှုန်းများကို တိကျစွာ သုံးပါ။',
    },
    vocabAnnotations: [
      {
        word: '가장 높은 비중을 차지하다',
        zhMeaning: '占最高比重',
        enMeaning: 'to account for the highest proportion',
        topikLevel: 4,
        commonChineseErrorNote: "'비중'은 반드시 동사 '차지하다'와 연어로 결합합니다 ('가지다' 사용 금지).",
      },
      {
        word: '그 뒤를 이어',
        zhMeaning: '紧随其后',
        enMeaning: 'followed by',
        topikLevel: 4,
        commonChineseErrorNote: "2위와 3위 항목을 자연스럽게 연결하는 53번 필수 담화 표지입니다.",
      },
      {
        word: '-에 그쳤다',
        zhMeaning: '仅止于……、只有……',
        enMeaning: 'stopped at only ~ / remained at ~',
        topikLevel: 5,
        commonChineseErrorNote: "가장 낮은 수치(예: 8%, 10%)를 강조할 때 쓰면 고급 어휘 점수를 확보할 수 있습니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['비중을 차지했다', '그 뒤를 이어', '8%에 그쳤다'],
      durationSec: 40,
    },
    writingRubric: {
      targetChars: [200, 300],
      requiredKeywords: ['국민여가생활연구소', '44%', '46%', '비중을 차지', '그쳤다'],
      rhetoricStructureGuide: '도입(국민여가생활연구소 1,000명 조사) ➔ 20대(OTT·영상 44% 1위 → 여행·맛집 30% → 운동 18% → 독서 8%에 그침) ➔ 50대 대조(등산·운동 46% 1위 → 가족 모임 28% → 여행 16% → 영상 10%)',
      modelAnswer:
        '국민여가생활연구소에서 성인 남녀 1,000명을 대상으로 연령대별 주말 여가 활동 선호 비율을 조사하였다. 그 결과, 20대는 OTT·영상 시청이 44%로 가장 높은 비중을 차지했으며, 여행·맛집(30%)과 운동(18%)이 그 뒤를 이었고 독서는 8%에 그쳤다. 반면 50대는 등산·운동이 46%로 1위를 차지했고, 가족 모임(28%), 여행(16%) 순으로 나타났으며 영상 시청은 10%에 불과해 뚜렷한 세대 차이를 보였다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_writing53/ch_w53_03',
    updatedAt: '2026-12-04T22:45:00Z',
  },
  {
    blockId: 'blk_w53_04',
    seriesId: 'hanup_topik_writing53',
    chapterId: 'ch_w53_04',
    chapterTitle: '특강 4: 원인 분석·향후 전망 & 280자 실전 풀세트',
    orderIndex: 4,
    blockType: 'writing_prompt',
    title: '특강 4: 실제 시험 최빈출 복합 도표(그래프 + 원인/전망) 10분 완성 파이널',
    koContent: `【STEP 1. 복합 도표(그래프 + 원인 + 전망) 3단 풀세트 공식】
최근 TOPIK II 53번의 90% 이상은 **[그래프 변화 + 원인 2가지 + 향후 전망]**이 결합된 복합 도표로 출제됩니다. 명사형 키워드로 주어진 원인과 전망을 **완전한 서술 문장으로 전환**하는 것이 핵심입니다.

1. [1단: 도입 + 그래프 수치 (100자)]
   • "[기관]의 조사에 따르면, A는 2021년 15만 원에서 2023년 24만 원, 2025년 36만 원으로 꾸준히 증가했다."
2. [2단: 원인 2가지 문장화 (100자)]
   • "이러한 증가의 원인은 첫째, [원인 ①]이(가) 확산되었기 때문이다. 둘째, [원인 ②]이(가) 확대된 것도 주요 원인으로 작용하였다."
3. [3단: 향후 전망 마무리 (70자)]
   • "이에 따라 향후 2028년에는 월평균 50만 원 이상으로 지속 확대되며, 1인 가구 중심의 가치 소비 시장이 더욱 성장할 것으로 전망된다."

──────────────────────────────────
【STEP 2. 최종 모의평가 주의사항 (53번 AI 루브릭 4대 체크)】
• 원고지 띄어쓰기: '15만 원', '36만 원', '50만 원' (만과 원 사이 띄어쓰기!)
• 단위 조사: '36만 원으로(⭕)', '50만 원 이상으로(⭕)'
• 문체 통일: 처음부터 끝까지 객관적 기본형(-ㄴ다/-는다/-다)만 사용!

──────────────────────────────────
【STEP 3. 파이널 실전 과제 ([SVG 도표 4] 보고 200–300자 작성하기)】
위 <1인 가구 친환경 제품 월평균 소비 지출 변화와 원인 및 전망> 복합 도표를 보고, 그래프 수치·증가 원인 2가지·향후 전망을 빠짐없이 포함하여 200–300자로 완성하십시오.`,
    zhExplanation: '【53题特训第4讲：复合图表（柱状图+原因+展望）终极全真公式】\n1. 图表数值：15만 원 → 24만 원 → 36만 원으로 꾸준히 증가했다（注意“만 원”之间空格且接“-으로”）。\n2. 原因句型：이러한 증가의 원인은 첫째, ~기 때문이다. 둘째, ~도 주요 원인으로 작용하였다.\n3. 展望句型：이에 따라 향후 ~ 이상으로 확대될 것으로 전망된다.',
    multilingualExplanations: {
      ko: '【특강 4 핵심 요약】 복합 도표는 "도입·수치(100자) ➔ 원인 ①·② 문장화(100자) ➔ 향후 전망(70자)" 3단 조립 공식으로 10분 안에 270자 내외를 완성할 수 있습니다. "만 원으로" 띄어쓰기와 조사, 객관적 기본형(-다)을 마지막까지 점검하세요.',
      zh: '【53题特训第4讲】复合图表按“数据趋势(100字) ➔ 原因一二(100字) ➔ 未来展望(70字)”三步组装，注意“만 원으로”空格与助词。',
      en: '【Writing #53 Lesson 4】 Assemble composite charts in 3 blocks: Trend Data (~100 chars) ➔ Causes 1 & 2 ("~기 때문이다 / 원인으로 작용하였다", ~100 chars) ➔ Future Outlook ("~것으로 전망된다", ~70 chars).',
      ja: '【53番特訓 第4講】複合図表は「数値推移➔原因2点➔今後の展望(-것으로 전망된다)」の3段構成で270字前後を10分以内に仕上げましょう。',
      vi: '【Bài 4 - Câu 53】 Biểu đồ kết hợp gồm 3 phần: Số liệu tăng trưởng ➔ 2 Nguyên nhân ("~기 때문이다") ➔ Triển vọng tương lai ("~것으로 전망된다").',
      my: '【အမှတ် ၅၃ သင်ခန်းစာ ၄】 ပေါင်းစပ်ဇယားကို ကိန်းဂဏန်းအတက်အကျ၊ အကြောင်းရင်း ၂ ချက်နှင့် အနာဂတ်ခန့်မှန်းချက် (-것으로 전망된다) ၃ ပိုင်းခွဲ၍ ရေးသားပါ။',
    },
    vocabAnnotations: [
      {
        word: '원인으로 작용하다',
        zhMeaning: '起到……原因的作用',
        enMeaning: 'to act as a contributing cause',
        topikLevel: 5,
        commonChineseErrorNote: "'~때문이다'를 두 번 반복하는 대신 두 번째 원인은 '~도 원인으로 작용하였다'로 변주하면 고득점을 받습니다.",
      },
      {
        word: '-(으)ㄹ 것으로 전망된다',
        zhMeaning: '预计将会……',
        enMeaning: 'is projected/expected to ~',
        topikLevel: 4,
        commonChineseErrorNote: "전망 박스의 명사형 키워드('성장 전망')는 반드시 서술어 '성장할 것으로 전망된다'로 바꾸어 쓰세요.",
      },
      {
        word: '36만 원으로 / 50만 원 이상으로',
        zhMeaning: '达到36万韩元 / 扩大到50万韩元以上',
        enMeaning: 'to 360,000 KRW / to over 500,000 KRW',
        topikLevel: 4,
        commonChineseErrorNote: "'만'과 '원' 사이를 띄어 쓰고, 받침이 있는 '원/이상' 뒤에는 '-으로'를 결합합니다.",
      },
    ],
    audioConfig: {
      voiceId: 'eleven_ko_pro_kr',
      mp3Url: '',
      dictationBlanks: ['36만 원으로', '원인으로 작용하였다', '전망된다'],
      durationSec: 42,
    },
    writingRubric: {
      targetChars: [200, 300],
      requiredKeywords: ['한국소비자경제연구원', '15만 원', '36만 원으로', '원인', '전망된다'],
      rhetoricStructureGuide: '1단(지출 15만→24만→36만 원으로 급증) ➔ 2단(원인 ① 환경 의식 확산 ② 합리적 소포장 제품 확대) ➔ 3단(2028년 50만 원 이상 확대 및 가치 소비 시장 성장 전망)',
      modelAnswer:
        '한국소비자경제연구원의 조사에 따르면, 1인 가구의 친환경 제품 월평균 소비 지출은 2021년 15만 원에서 2023년 24만 원, 2025년에는 36만 원으로 두 배 이상 증가하였다. 이러한 증가의 원인은 기후 위기에 따른 환경 보호 의식이 확산되었기 때문이다. 또한 합리적인 가격의 소포장 친환경 제품이 확대된 것도 주요 원인으로 작용하였다. 이에 따라 2028년에는 지출이 50만 원 이상으로 확대되며 1인 가구 중심의 가치 소비 시장이 더욱 성장할 것으로 전망된다.',
    },
    qrBridgeUrl: 'https://hanup.ai/study/hanup_topik_writing53/ch_w53_04',
    updatedAt: '2026-12-04T22:45:00Z',
  },
];

// ==========================================
// 6. Item Bank (Clinic Questions: Free 3 & Paid 120)
// ==========================================
export const MOCK_ITEM_BANK: ItemBankQuestion[] = [
  // Free Daily 3: Question 1 (Target: grammarConnective)
  {
    itemId: 'item_daily_01',
    targetSkill: 'grammarConnective',
    skillNameKo: '연결어미·문법',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '다음 밑줄 친 부분과 의미가 가장 비슷한 것을 고르십시오.\n\n"이번 학술제는 <u>비가 오는 바람에</u> 야외 행사가 취소되었다."',
    options: [
      '비가 오는 탓에',
      '비가 오는 김에',
      '비가 오는 셈 치고',
      '비가 오는 한편',
    ],
    correctIndex: 0,
    explanationKo: "'-는 바람에'는 예상치 못한 부정적 원인으로 뒷결과가 발생했음을 나타냅니다. 이와 동의어로 쓰이는 표현은 부정적 결과의 원인을 탓하는 '-는 탓에'입니다.",
    explanationZh: "“-는 바람에”表示因突发的不可抗力导致消极负面后果，与表示归咎于消极原因的“-는 탓에”互为同义替换。而“-는 김에”表示顺便，“-는 셈 치고”表示就当做，“-는 한편”表示一方面另一方面。",
    multilingualExplanations: {
      ko: "'-는 바람에'는 예상치 못한 부정적 원인으로 뒷결과가 발생했음을 나타냅니다. 이와 동의어로 쓰이는 표현은 부정적 결과의 원인을 탓하는 '-는 탓에'입니다.",
      en: "'-는 바람에' expresses an unexpected external cause leading to a negative consequence, which is equivalent to '-는 탓에' (due to/blaming the cause).",
      ja: "「-는 바람에」は予期せぬ不測の原因によって好ましくない結果が起きたことを表します。同じく消極的・否定的理由を表す「-는 탓에」と言い換え可能です。",
      zh: "“-는 바람에”表示因突发的不可抗力导致消极负面后果，与表示归咎于消极原因的“-는 탓에”互为同义替换。而“-는 김에”表示顺便，“-는 셈 치고”表示就当做，“-는 한편”表示一方面另一方面。",
      vi: "'-는 바람에' diễn tả nguyên nhân bất ngờ, bất khả kháng dẫn đến kết quả tiêu cực. Cụm từ đồng nghĩa chỉ nguyên nhân tiêu cực là '-는 탓에'.",
      my: "'-는 바람에' သည် မမျှော်လင့်ထားသော အကြောင်းရင်းကြောင့် မကောင်းသော ရလဒ် ဖြစ်ပေါ်ခြင်းကို ဖော်ပြပြီး အလားတူ အဆိုးဘက် အကြောင်းပြချက် '-는 탓에' ဖြင့် အစားထိုးနိုင်ပါသည်။",
    },
    liveAnalytics: {
      totalAttempts: 1240,
      correctRate: 64.5,
      optionSelectionCounts: [800, 180, 120, 140],
    },
  },
  // Free Daily 3: Question 2 (Target: writing54Logic)
  {
    itemId: 'item_daily_02',
    targetSkill: 'writing54Logic',
    skillNameKo: '54번 논술 수사 구조',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem: '논술문에서 자신의 주장에 대한 해결 방안이나 대책을 제시할 때 가장 격식 있고 자연스러운 종결 표현은?',
    options: [
      '사회적 제도를 마련해야 될 수도 있습니다.',
      '사회적 제도를 마련하는 것이 선결 과제라 할 수 있다.',
      '사회적 제도를 마련해 보면 좋을 것 같습니다.',
      '사회적 제도를 마련하기를 간절히 원합니다.',
    ],
    correctIndex: 1,
    explanationKo: "54번 논술문은 학술적 격식체(해라체)를 사용해야 하며, 추측이나 감정적 호소('-할 것 같다', '-원한다') 대신 '-(으)ㄹ 수 있다', '-선결 과제라 할 수 있다'와 같은 객관적 당위 표현을 써야 합니다.",
    explanationZh: "TOPIK 54题论述文严禁使用해요体或主观情绪化表达（如-원합니다, -좋을 것 같습니다）。必须使用规范的해라체以及客观严谨的学术论据句式（如“-선결 과제라 할 수 있다”）。",
    multilingualExplanations: {
      ko: "54번 논술문은 학술적 격식체(해라체)를 사용해야 하며, 추측이나 감정적 호소('-할 것 같다', '-원한다') 대신 '-(으)ㄹ 수 있다', '-선결 과제라 할 수 있다'와 같은 객관적 당위 표현을 써야 합니다.",
      en: "TOPIK 54 essays require the formal academic plain style (해라체). Instead of subjective desires ('-원한다') or weak hedges ('-할 것 같다'), use objective academic assertions like '-선결 과제라 할 수 있다' (prerequisite task).",
      ja: "54番小論文では客観的なヘラ体を使用し、主観的な感情（-원합니다、-좋을 것 같습니다）を避け、「-선결 과제라 할 수 있다（先決課題と言える）」などの学術的当為表現を用います。",
      zh: "TOPIK 54题论述文严禁使用해요体或主观情绪化表达（如-원합니다, -좋을 것 같습니다）。必须使用规范的해라체以及客观严谨的学术论据句式（如“-선결 과제라 할 수 있다”）。",
      vi: "Bài luận câu 54 yêu cầu dùng đuôi câu học thuật (해라체), tránh các biểu cảm cảm tính ('-원한다', '-좋을 것 같다') và nên dùng các mẫu câu khách quan như '-선결 과제라 할 수 있다'.",
      my: "ပုစ္ဆာ ၅၄ စာစီစာကုံးတွင် ပညာရပ်ဆိုင်ရာ 해라체 ကို သုံးရမည်ဖြစ်ပြီး မိမိဆန္ဒ ('-원한다') မဟုတ်ဘဲ ခိုင်မာသော အဆိုပြုချက် '-선결 과제라 할 수 있다' ကို သုံးရပါမည်။",
    },
    liveAnalytics: {
      totalAttempts: 980,
      correctRate: 72.4,
      optionSelectionCounts: [50, 710, 160, 60],
    },
  },
  // Free Daily 3: Question 3 (Target: vocabHanja)
  {
    itemId: 'item_daily_03',
    targetSkill: 'vocabHanja',
    skillNameKo: '한자어·고급어휘',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '문맥상 빈칸에 들어가기에 가장 알맞은 어휘를 고르십시오.\n\n"수술이 성공적으로 끝났다는 의사의 말을 듣고서야 가족들은 비로소 (      )할 수 있었다."',
    options: [
      '방심(放心)',
      '안심(安心)',
      '의심(疑心)',
      '관심(關心)',
    ],
    correctIndex: 1,
    explanationKo: "걱정을 덜고 평온을 찾는 것은 '안심(安心)'입니다. 한국어 '방심(放心)'은 경계를 늦추어 실수를 한다는 뜻이므로 정반대의 오답입니다.",
    explanationZh: "消除担忧、放下心来在韩语中是“안심(安心)”。切勿因中文直译而错选“방심(放心，韩语意为粗心大意)”。",
    multilingualExplanations: {
      ko: "걱정을 덜고 평온을 찾는 것은 '안심(安心)'입니다. 한국어 '방심(放心)'은 경계를 늦추어 실수를 한다는 뜻이므로 정반대의 오답입니다.",
      en: "Relieving anxiety and regaining peace of mind is '안심(安心)'. In Korean, '방심(放心)' means carelessness or dropping one's guard, which has the opposite negative meaning.",
      ja: "不安を取り除き心を落ち着かせるのは「안심（安心）」です。韓国語の「방심（放心）」は油断・不注意を意味するため正反対の誤りです。",
      zh: "消除担忧、放下心来在韩语中是“안심(安心)”。切勿因中文直译而错选“방심(放心，韩语意为粗心大意)”。",
      vi: "Thở phào nhẹ nhõm, bớt lo lắng là '안심(安心)'. Trong tiếng Hàn, '방심(放心)' có nghĩa là lơ là, bất cẩn, mang nghĩa tiêu cực hoàn toàn trái ngược.",
      my: "စိတ်အေးချမ်းသွားခြင်းကို '안심(安心)' ဟု သုံးသည်။ ကိုရီးယားစကားတွင် '방심(放心)' သည် သတိလက်လွတ်ဖြစ်ခြင်းကို ဆိုလိုသဖြင့် ဆန့်ကျင်ဘက် အမှားဖြစ်ပါသည်။",
    },
    liveAnalytics: {
      totalAttempts: 1530,
      correctRate: 58.2,
      optionSelectionCounts: [480, 890, 80, 80], // 방심을 480명이나 선택함 (중국인 취약점)
    },
  },

  // Paid Clinic 120 Items (Locked or Unlocked via pass)
  {
    itemId: 'item_paid_preview_01',
    targetSkill: 'writing53Data',
    skillNameKo: '53번 도표·자료 분석',
    difficultyLevel: 5,
    accessTier: 'paid_clinic_120',
    questionStem: '53번 그래프 도표 서술 시 ‘증가 원인’을 서술하는 표현 중 채점 기준에 가장 적합한 문장은?',
    options: [
      '이러한 증가의 원인은 1인 가구가 많아졌기 때문이다.',
      '이러한 증가의 원인은 1인 가구의 증가에 기인한 것으로 나타났다.',
      '이러한 증가는 1인 가구가 많아져서 그런 것이다.',
      '이러한 원인은 바로 1인 가구의 탓이라고 본다.',
    ],
    correctIndex: 1,
    explanationKo: "53번에서 원인을 분석할 때는 '-에 기인한 것으로 나타났다/조사되었다'와 같은 객관적 분석 어휘를 사용할 때 최고점을 획득합니다.",
    explanationZh: "53题图表描述原因时，使用“-에 기인한 것으로 나타났다（归因于……）”可获得满分档高分表达评分。",
    multilingualExplanations: {
      ko: "53번에서 원인을 분석할 때는 '-에 기인한 것으로 나타났다/조사되었다'와 같은 객관적 분석 어휘를 사용할 때 최고점을 획득합니다.",
      en: "In Q53 data analysis, using '-에 기인한 것으로 나타났다' (is shown to be attributable to) secures the highest score for academic tone.",
      ja: "53番の図表記述では「-에 기인한 것으로 나타났다（～に起因することが明らかになった）」のような客観的語彙を使うことで最高得点区分に入ります。",
      zh: "53题图表描述原因时，使用“-에 기인한 것으로 나타났다（归因于……）”可获得满分档高分表达评分。",
      vi: "Khi miêu tả nguyên nhân ở câu 53, dùng mẫu '-에 기인한 것으로 나타났다' (được cho là bắt nguồn từ...) sẽ đạt điểm tối đa về văn phong học thuật.",
      my: "မေးခွန်း ၅၃ အချက်အလက်ဖော်ပြရာတွင် '-에 기인한 것으로 나타났다' (ဖြစ်ပေါ်လာရခြင်းကြောင့်ဟု ဖော်ပြထားသည်) ဟူသော စကားလုံးကို သုံးခြင်းဖြင့် အမှတ်ပြည့် ရရှိနိုင်ပါသည်။",
    },
    liveAnalytics: {
      totalAttempts: 412,
      correctRate: 81.0,
      optionSelectionCounts: [50, 334, 18, 10],
    },
  },
  {
    itemId: 'item_paid_02',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기 속독·논리',
    difficultyLevel: 5,
    accessTier: 'paid_clinic_120',
    questionStem: '다음 글의 중심 생각으로 가장 알맞은 것을 고르십시오.\n\n"현대 사회에서 정보의 홍수는 개인에게 비판적 사고력을 요구한다. 단순히 많은 정보를 수용하는 것보다 정보의 진위와 숨은 의도를 분별해 내는 능력이야말로 지식 사회를 살아가는 필수 생존 전략이다."',
    options: [
      '빠른 정보 습득 능력이 가장 중요하다.',
      '정보를 수용할 때 비판적으로 분별하는 태도가 필요하다.',
      '지식 사회에서는 정보의 양을 줄여야 한다.',
      '정보의 홍수는 개인의 사고력을 저하시킨다.',
    ],
    correctIndex: 1,
    explanationKo: "지문 후반부의 '정보의 진위와 숨은 의도를 분별해 내는 능력이야말로 필수 생존 전략이다'가 핵심 주제문입니다.",
    explanationZh: "核心主题句在句尾：“진위와 숨은 의도를 분별해 내는 능력이야말로 필수 생존 전략이다”（辨别真伪和意图的能力才是必备生存策略），故选2。",
    multilingualExplanations: {
      ko: "지문 후반부의 '정보의 진위와 숨은 의도를 분별해 내는 능력이야말로 필수 생존 전략이다'가 핵심 주제문입니다.",
      en: "The sentence at the end, 'the ability to discern the veracity and hidden intentions of information is the essential survival strategy', states the main idea.",
      ja: "本文後半の「真偽と隠された意図を見分ける能力こそが必須の生存戦略である」が中核的主題文です。",
      zh: "核心主题句在句尾：“진위와 숨은 의도를 분별해 내는 능력이야말로 필수 생존 전략이다”（辨别真伪和意图的能力才是必备生存策略），故选2。",
      vi: "Câu chủ đề nằm ở cuối đoạn: 'năng lực phân biệt thật giả và ý đồ ẩn giấu của thông tin chính là chiến lược sinh tồn thiết yếu'.",
      my: "စာပိုဒ်အဆုံးရှိ 'သတင်းအချက်အလက်၏ အမှားအမှန်နှင့် ဖုံးကွယ်ထားသော ရည်ရွယ်ချက်ကို ခွဲခြားနိုင်စွမ်းသည် မရှိမဖြစ် ရှင်သန်ရေး မဟာဗျူဟာဖြစ်သည်' ဟူသော စာကြောင်းမှာ အဓိက အချက်ဖြစ်ပါသည်။",
    },
    liveAnalytics: {
      totalAttempts: 520,
      correctRate: 74.2,
      optionSelectionCounts: [40, 386, 30, 64],
    },
  },
  {
    itemId: 'item_paid_03',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기 추론·연음',
    difficultyLevel: 6,
    accessTier: 'paid_clinic_120',
    questionStem: '[듣기 대화 추론] 남자가 이어서 할 행동으로 가장 알맞은 것은?\n\n(여): "박 대리님, 오늘 3시 이사회 회의록 초안 다 작성하셨나요?"\n(남): "네, 부장님. 방금 1차 출력 마쳤는데, 재무제표 수치만 한 번 더 대조해 본 뒤 결재 올려드리겠습니다."',
    options: [
      '회의록을 파쇄한다.',
      '재무제표 수치를 확인하고 결재를 올린다.',
      '부장님에게 회의 일정을 연기하자고 건의한다.',
      '이사회에 직접 참석하여 발언한다.',
    ],
    correctIndex: 1,
    explanationKo: "남자의 마지막 발언 '재무제표 수치만 한 번 더 대조해 본 뒤 결재 올려드리겠습니다'를 통해 이어질 행동을 직접 유추할 수 있습니다.",
    explanationZh: "男士最后一句话明确表明：“재무제표 수치만 한 번 더 대조해 본 뒤 결재 올려드리겠습니다”（核对完财报数字后提交审批），故选2。",
    multilingualExplanations: {
      ko: "남자의 마지막 발언 '재무제표 수치만 한 번 더 대조해 본 뒤 결재 올려드리겠습니다'를 통해 이어질 행동을 직접 유추할 수 있습니다.",
      en: "The man's closing remark 'I will cross-check the financial figures once more before submitting for approval' directly indicates the next action.",
      ja: "男性の最後のセリフ「財務諸表の数値のみもう一度照合した上で決済を上げます」から次に取る行動が推論できます。",
      zh: "男士最后一句话明确表明：“재무제표 수치만 한 번 더 대조해 본 뒤 결재 올려드리겠습니다”（核对完财报数字后提交审批），故选2。",
      vi: "Câu nói cuối của người nam 'sau khi đối chiếu lại các số liệu trên báo cáo tài chính thì tôi sẽ trình ký' cho biết hành động tiếp theo.",
      my: "အမျိုးသား၏ နောက်ဆုံးစကား 'ဘဏ္ဍာရေးရှင်းတမ်း ကိန်းဂဏန်းများကို နောက်တစ်ကြိမ် တိုက်ဆိုင်စစ်ဆေးပြီးမှ ခွင့်ပြုချက် တင်ပြပါမည်' မှတစ်ဆင့် နောက်ဆက်တွဲ ပြုလုပ်မည့် လုပ်ဆောင်ချက်ကို တိုက်ရိုက် သိရှိနိုင်ပါသည်။",
    },
    liveAnalytics: {
      totalAttempts: 680,
      correctRate: 85.5,
      optionSelectionCounts: [10, 581, 40, 49],
    },
  },
  // TOPIK I 준비편 1회 듣기 1
  {
    itemId: 'item_prep_01_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기·담화 목적 추론',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem: '다음을 듣고 여자가 전화를 건 주된 목적을 고르십시오.',
    passageOrAudioText: '남자: 수진 씨, 오늘 저녁에 약속 있었죠?\n여자: 네, 그런데 오늘 회사에 급한 일이 생겨서요. 이번 주말에 만날 수 있을까요?\n남자: 네, 괜찮아요. 주말에 봐요.',
    options: [
      '저녁 식사를 예약하려고',
      '약속 시간을 미루려고',
      '회사를 옮기려고',
      '주말 약속을 취소하려고',
    ],
    correctIndex: 1,
    explanationKo: "여자가 '회사에 급한 일이 생겨서 이번 주말에 만날 수 있을까요?'라며 약속 시간을 주말로 연기하고 있으므로 정답은 2번 '약속 시간을 미루려고'입니다.",
    explanationZh: "女士因为公司突发急事（급한 일이 생겨서요），询问能否改到周末见面（이번 주말에 만날 수 있을까요），主要目的是“推迟约定（약속 시간을 미루려고）”，故选2。",
    multilingualExplanations: {
      ko: "여자가 '회사에 급한 일이 생겨서 이번 주말에 만날 수 있을까요?'라며 약속 시간을 주말로 연기하고 있으므로 정답은 2번 '약속 시간을 미루려고'입니다.",
      en: "The woman states that an urgent issue came up at work and asks if they can meet over the weekend instead. The primary purpose is to reschedule/postpone the appointment (Option 2).",
      ja: "女性が「会社で急用ができて、今週末に会えますか？」と時間を延期したい旨を伝えているため、正解は2番「約束の時間を先延ばしにするため」です。",
      zh: "女士因为公司突发急事（급한 일이 생겨서요），询问能否改到周末见面（이번 주말에 만날 수 있을까요），主要目的是“推迟约定（약속 시간을 미루려고）”，故选2。",
      vi: "Người nữ nói do công ty có việc gấp nên hỏi có thể gặp vào cuối tuần được không, mục đích là dời lịch hẹn (Đáp án 2).",
      my: "အမျိုးသမီးက အလုပ်ကိစ္စပေါ်လာသဖြင့် ရက်ချိန်းကို စနေတနင်္ဂနွေသို့ ရွှေ့ဆိုင်းလိုကြောင်း ပြောနေသောကြောင့် အဖြေမှန်မှာ (၂) 'ရက်ချိန်းရွှေ့ဆိုင်းရန်' ဖြစ်သည်။",
    },
    liveAnalytics: {
      totalAttempts: 512,
      correctRate: 88.2,
      optionSelectionCounts: [15, 452, 20, 25],
    },
  },
  // TOPIK I 준비편 1회 듣기 2
  {
    itemId: 'item_prep_01_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기·담화 장소 파악',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem: '다음을 듣고 여자가 지금 있는 장소를 고르십시오.',
    passageOrAudioText: '남자: 민우 씨 어디예요? 저 서울역에 도착했어요.\n여자: 저는 지금 서울역 안 2층 시계탑 앞 커피숍에서 커피를 마시며 기다리고 있어요. 천천히 오세요, 제가 입구로 마중을 나갈게요!',
    options: [
      '지하철 승강장',
      '서울역 안 2층 커피숍',
      '버스 정류장 매표소',
      '호텔 로비 라운지',
    ],
    correctIndex: 1,
    explanationKo: "여자의 대사 '서울역 안 2층 시계탑 앞 커피숍에서 기다리고 있어요'를 통해 현재 위치를 정확히 알 수 있습니다.",
    explanationZh: "女士直接回答自己在“首尔站内2层钟楼前的咖啡馆（서울역 안 2층 시계탑 앞 커피숍）”，故选2。",
    multilingualExplanations: {
      ko: "여자의 대사 '서울역 안 2층 시계탑 앞 커피숍에서 기다리고 있어요'를 통해 현재 위치를 정확히 알 수 있습니다.",
      en: "The woman clearly states she is waiting at the coffee shop in front of the clock tower on the 2nd floor inside Seoul Station (Option 2).",
      ja: "女性が「ソウル駅の中の2階時計台の前のカフェで待っています」と述べているため、正解は2番です。",
      zh: "女士直接回答自己在“首尔站内2层钟楼前的咖啡馆（서울역 안 2층 시계탑 앞 커피숍）”，故选2。",
      vi: "Người nữ nói rõ ràng đang đợi ở quán cà phê trước tháp đồng hồ tầng 2 bên trong ga Seoul (Đáp án 2).",
      my: "အမျိုးသမီးက ဆိုးလ်ဘူတာ ၂ ထပ် နာရီစင်ရှေ့ရှိ ကော်ဖီဆိုင်တွင် စောင့်နေကြောင်း ရှင်းလင်းစွာ ပြောကြားထားပါသည် (အဖြေ ၂)။",
    },
    liveAnalytics: {
      totalAttempts: 480,
      correctRate: 91.5,
      optionSelectionCounts: [10, 439, 15, 16],
    },
  },
  // TOPIK I 준비편 1회 읽기 1
  {
    itemId: 'item_prep_01_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기·메시지 정보 파악',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem: '다음 문자 메시지를 읽고 마이클 씨가 약속 장소에 도착하는 시간을 고르십시오.',
    passageOrAudioText: '민수 씨, 미안해요. 지하철을 잘못 타서 원래 약속 시간인 4시까지 제시간에 도착하기 어려워요. 30분 늦은 4시 30분에 도착할 것 같아요.',
    options: [
      '3시 30분',
      '4시',
      '4시 30분',
      '5시',
    ],
    correctIndex: 2,
    explanationKo: "지하철을 잘못 타서 원래 시간인 4시보다 30분 늦은 '4시 30분'에 도착한다고 명시되어 있습니다.",
    explanationZh: "短信中写道因为坐错地铁，比原定的4点迟到30分钟，将于“4点30分（4시 30분）”到达，故选3。",
    multilingualExplanations: {
      ko: "지하철을 잘못 타서 원래 시간인 4시보다 30분 늦은 '4시 30분'에 도착한다고 명시되어 있습니다.",
      en: "Michael states that due to taking the wrong subway, he will be 30 minutes late and arrive at 4:30 PM (Option 3).",
      ja: "メッセージ内で地下鉄を乗り間違えたため、30分遅れた「4時30分」に到着すると明記されています。",
      zh: "短信中写道因为坐错地铁，比原定的4点迟到30分钟，将于“4点30分（4시 30분）”到达，故选3。",
      vi: "Tin nhắn nêu rõ do đi nhầm tàu điện ngầm nên trễ 30 phút và sẽ đến lúc 4 giờ 30 phút (Đáp án 3).",
      my: "မိုက်ကယ်သည် ရထားမှားစီးမိသဖြင့် မိနစ် ၃၀ နောက်ကျပြီး ၄ နာရီခွဲတွင် ရောက်ရှိမည်ဟု ရှင်းလင်းစွာ ဖော်ပြထားပါသည် (အဖြေ ၃)။",
    },
    liveAnalytics: {
      totalAttempts: 590,
      correctRate: 94.0,
      optionSelectionCounts: [8, 12, 555, 15],
    },
  },
  // TOPIK I 준비편 1회 읽기 2
  {
    itemId: 'item_prep_01_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '읽기·접속부사 빈칸 완성',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem: '다음 빈칸에 들어갈 가장 알맞은 접속사를 고르십시오.\n\n"처음 한국에 왔을 때는 한국어를 잘 못해서 시장에서 물건을 살 때 많이 긴장했습니다. (      ) 가게 아주머니께서 따뜻하게 웃으며 친절하게 한국어 이름을 가르쳐 주셔서 큰 용기를 얻었습니다."',
    options: [
      '그리고',
      '그러나',
      '그래서',
      '그러면',
    ],
    correctIndex: 1,
    explanationKo: "앞 문장은 '긴장했다'는 부정적 상황이고 뒷 문장은 친절 덕분에 '용기를 얻었다'는 긍정적 전환이므로 상반된 내용을 연결하는 역접 접속사 '그러나'가 알맞습니다.",
    explanationZh: "前句说最初因为韩语不好去市场“很紧张（긴장했습니다）”，后句说店里阿姨热情微笑教名字从而“获得了极大的勇气（용기를 얻었습니다）”。属于前后意义转折，故选“然而/但是（그러나）”。",
    multilingualExplanations: {
      ko: "앞 문장은 '긴장했다'는 부정적 상황이고 뒷 문장은 친절 덕분에 '용기를 얻었다'는 긍정적 전환이므로 상반된 내용을 연결하는 역접 접속사 '그러나'가 알맞습니다.",
      en: "The first sentence describes nervousness, while the second sentence describes gaining courage through kindness. A contrastive conjunction '그러나 (however / but)' is required (Option 2).",
      ja: "前文は「緊張した」、後文は親切のおかげで「勇気を得た」という転換関係にあるため、逆接の「그러나（しかし）」が適切です。",
      zh: "前句说最初因为韩语不好去市场“很紧张（긴장했습니다）”，后句说店里阿姨热情微笑教名字从而“获得了极大的勇气（용기를 얻었습니다）”。属于前后意义转折，故选“然而/但是（그러나）”。",
      vi: "Câu trước diễn tả sự lo lắng, câu sau diễn tả sự ấm áp và có thêm dũng khí. Cần dùng liên từ chỉ sự tương phản '그러나' (Tuy nhiên) (Đáp án 2).",
      my: "ရှေ့စာကြောင်းတွင် စိုးရိမ်စိတ်ရှိခဲ့သော်လည်း နောက်စာကြောင်းတွင် သတ္တိရရှိခဲ့သဖြင့် ဆန့်ကျင်ဘက် အဓိပ္ပာယ်ဖော်ပြသော '그러나' (သို့သော်လည်း) ကို ရွေးချယ်ရပါမည် (အဖြေ ၂)။",
    },
    liveAnalytics: {
      totalAttempts: 520,
      correctRate: 86.5,
      optionSelectionCounts: [30, 450, 25, 15],
    },
  },
  // TOPIK I 준비편 2회 듣기 1
  {
    itemId: 'item_prep_02_listen_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기·쇼핑 교환 대화',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem: '다음을 듣고 두 사람의 대화 주제로 알맞은 것을 고르십시오.',
    passageOrAudioText: '직원: 손님, 어제 구매하신 바지는 마음에 드십니까?\n손님: 디자인은 마음에 드는데 길이가 좀 짧아서요. 혹시 한 치수 큰 사이즈로 교환할 수 있을까요?\n직원: 네, 영수증 챙겨 오셨으면 바로 교환해 드리겠습니다.',
    options: [
      '의류 수선 요청',
      '옷 사이즈 교환',
      '영수증 재발급',
      '바지 가격 환불',
    ],
    correctIndex: 1,
    explanationKo: "손님이 '길이가 좀 짧아서 한 치수 큰 사이즈로 교환할 수 있을까요?'라고 묻고 있으므로 대화 주제는 '옷 사이즈 교환'입니다.",
    explanationZh: "顾客说明裤子设计中意但长度偏短，询问能否换大一码（한 치수 큰 사이즈로 교환），店员确认凭小票即可更换，核心主题是“衣服换尺码（옷 사이즈 교환）”，故选2。",
    multilingualExplanations: {
      ko: "손님이 '길이가 좀 짧아서 한 치수 큰 사이즈로 교환할 수 있을까요?'라고 묻고 있으므로 대화 주제는 '옷 사이즈 교환'입니다.",
      en: "The customer asks if the trousers can be exchanged for a larger size because the current ones are too short. The topic is exchanging clothes size (Option 2).",
      ja: "客が「丈が少し短いのでワンサイズ大きいものに交換できますか」と尋ねているため、正解は2番「服のサイズ交換」です。",
      zh: "顾客说明裤子设计中意但长度偏短，询问能否换大一码（한 치수 큰 사이즈로 교환），店员确认凭小票即可更换，核心主题是“衣服换尺码（옷 사이즈 교환）”，故选2。",
      vi: "Khách hàng muốn đổi kích cỡ quần sang cỡ lớn hơn do bị ngắn, chủ đề cuộc hội thoại là đổi kích cỡ quần áo (Đáp án 2).",
      my: "ဝယ်ယူသူက ဘောင်းဘီတိုနေသဖြင့် ပိုကြီးသော အရွယ်အစားသို့ လဲလှယ်လိုကြောင်း ပြောဆိုနေသဖြင့် အဝတ်အစားဆိုက်လဲလှယ်ခြင်း ဖြစ်ပါသည် (အဖြေ ၂)။",
    },
    liveAnalytics: {
      totalAttempts: 460,
      correctRate: 89.1,
      optionSelectionCounts: [15, 410, 18, 17],
    },
  },
  // TOPIK I 준비편 2회 듣기 2
  {
    itemId: 'item_prep_02_listen_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'listeningInference',
    skillNameKo: '듣기·건강 습관 조언',
    difficultyLevel: 1,
    accessTier: 'free_daily_3',
    questionStem: '다음을 듣고 의사가 권장하는 올바른 수면 습관은 무엇입니까?',
    passageOrAudioText: '의사: 밤에 잠이 깊이 안 오실 때는 침대에서 스마트폰을 보지 마시고, 자기 전 따뜻한 보리차를 한 잔 마시는 좋은 습관을 길러 보세요.',
    options: [
      '자기 전 따뜻한 차 마시기',
      '잠들기 전 스마트폰으로 뉴스 보기',
      '밤마다 격렬하게 계단 오르기',
      '저녁 식사를 늦게 먹기',
    ],
    correctIndex: 0,
    explanationKo: "의사가 '스마트폰을 보지 말고 자기 전 따뜻한 보리차를 한 잔 마시는 습관을 기르라'고 권장하고 있습니다.",
    explanationZh: "医生建议睡不着时不要看手机，养成睡前喝一杯温大麦茶的健康习惯，故选1。",
    multilingualExplanations: {
      ko: "의사가 '스마트폰을 보지 말고 자기 전 따뜻한 보리차를 한 잔 마시는 습관을 기르라'고 권장하고 있습니다.",
      en: "The doctor explicitly advises drinking a cup of warm barley tea before sleeping instead of looking at smartphones (Option 1).",
      ja: "医師が「寝る前に温かい麦茶を一杯飲む習慣を身につけてみてください」と助言しているため、正解は1番です。",
      zh: "医生建议睡不着时不要看手机，养成睡前喝一杯温大麦茶的健康习惯，故选1。",
      vi: "Bác sĩ khuyên không nên xem điện thoại mà nên tập thói quen uống một cốc trà lúa mạch ấm trước khi đi ngủ (Đáp án 1).",
      my: "ဆရာဝန်က အိပ်ရာမဝင်မီ စမတ်ဖုန်းမကြည့်ဘဲ ရေနွေးနွေးတစ်ခွက် သောက်သော အလေ့အကျင့် မွေးမြူရန် အကြံပြုထားပါသည် (အဖြေ ၁)။",
    },
    liveAnalytics: {
      totalAttempts: 495,
      correctRate: 93.3,
      optionSelectionCounts: [462, 12, 11, 10],
    },
  },
  // TOPIK I 준비편 2회 읽기 1
  {
    itemId: 'item_prep_02_read_01',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'grammarConnective',
    skillNameKo: '문법·이유 어미 결합 제약',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem: '다음 중 문법적으로 올바른 문장을 고르십시오.',
    options: [
      '어제는 비가 왔어서 우산을 샀습니다.',
      '날씨가 추워서 따뜻한 옷을 입으세요.',
      '내일 시험이 있으니까 오늘 밤에 열심히 공부합시다.',
      '배가 고파서 밥을 같이 먹을까요?',
    ],
    correctIndex: 2,
    explanationKo: "'-아/어서' 뒤에는 명령문(-으세요) 및 청유문(-ㅂ시다, -ㄹ까요?)이 올 수 없고 앞에는 과거형(-았/었-)이 올 수 없습니다. 따라서 청유형과 올바르게 결합한 3번 '내일 시험이 있으니까 오늘 밤에 열심히 공부합시다'가 정답입니다.",
    explanationZh: "“-아/어서”的两大语法禁忌：① 前面不可接过去时“-았/었-”（1句비가 왔어서错误）；② 后面不可接命令句“-으세요”（2句错误）与共动句“-ㅂ시다/-ㄹ까요”（4句错误）。而“-(으)니까”完全可以和共动句结合，故3句正确。",
    multilingualExplanations: {
      ko: "'-아/어서' 뒤에는 명령문(-으세요) 및 청유문(-ㅂ시다, -ㄹ까요?)이 올 수 없고 앞에는 과거형(-았/었-)이 올 수 없습니다. 따라서 청유형과 올바르게 결합한 3번 '내일 시험이 있으니까 오늘 밤에 열심히 공부합시다'가 정답입니다.",
      en: "'-아/어서' cannot take past tense ('-았/었-') before it, nor can it combine with imperatives (-으세요) or propositives (-ㅂ시다 / -ㄹ까요). '-(으)니까' freely combines with propositives, making Option 3 correct.",
      ja: "「-아/어서」は過去形や命令文・勧誘文と結合できないという文法規則があります。勧誘文「-ㅂ시다」と正しく結合しているのは3番「시험이 있으니까 공부합시다」です。",
      zh: "“-아/어서”的两大语法禁忌：① 前面不可接过去时“-았/었-”（1句비가 왔어서错误）；② 后面不可接命令句“-으세요”（2句错误）与共动句“-ㅂ시다/-ㄹ까요”（4句错误）。而“-(으)니까”完全可以和共动句结合，故3句正确。",
      vi: "'-아/어서' không đi với thì quá khứ và không đi với câu mệnh lệnh/rủ rê. Chỉ có '-(으)니까' kết hợp đúng với đuôi rủ rê '-ㅂ시다' ở câu 3.",
      my: "'-아/어서' သည် အတိတ်ကာလနှင့် အမိန့်ပေး/တိုက်တွန်းစကားများနှင့် တွဲသုံး၍ မရပါ။ '-(으)니까' ဖြင့် တိုက်တွန်းစကား သုံးထားသော နံပါတ် ၃ သာ မှန်ကန်ပါသည် (အဖြေ ၃)။",
    },
    liveAnalytics: {
      totalAttempts: 610,
      correctRate: 71.8,
      optionSelectionCounts: [85, 52, 438, 35],
    },
  },
  // TOPIK I 준비편 2회 읽기 2
  {
    itemId: 'item_prep_02_read_02',
    seriesId: 'hanup_topik_prep',
    targetSkill: 'readingSkimming',
    skillNameKo: '읽기·건강 지문 일치',
    difficultyLevel: 2,
    accessTier: 'free_daily_3',
    questionStem: '다음 글의 내용과 같은 것을 고르십시오.\n\n"계단 오르기는 심폐 기능을 향상시키는 좋은 운동입니다. 하지만 무릎 관절이 약한 사람은 계단을 내려올 때 무릎에 큰 부담이 갈 수 있습니다. 따라서 무릎이 약한 분들은 계단을 올라갈 때는 계단을 이용하고, 내려올 때는 엘리베이터를 타는 것이 바람직합니다."',
    options: [
      '무릎이 약한 사람은 계단 오르기 운동을 전혀 하면 안 된다.',
      '무릎이 약한 사람은 계단을 내려올 때 엘리베이터를 타는 것이 좋다.',
      '계단 내려오기는 무릎 관절에 아무런 부담을 주지 않는다.',
      '계단 오르기 운동은 심폐 기능 향상에 도움이 되지 않는다.',
    ],
    correctIndex: 1,
    explanationKo: "지문 마지막 문장에서 '무릎이 약한 분들은 올라갈 때는 계단을 이용하고, 내려올 때는 엘리베이터를 타는 것이 바람직하다'고 명시되어 있으므로 2번이 일치합니다.",
    explanationZh: "文章最后一句明确建议：“膝关节弱的人，上楼时可以爬楼梯，下楼时建议乘坐电梯（내려올 때는 엘리베이터를 타는 것이 바람직합니다）”，与选项2完全吻合。",
    multilingualExplanations: {
      ko: "지문 마지막 문장에서 '무릎이 약한 분들은 올라갈 때는 계단을 이용하고, 내려올 때는 엘리베이터를 타는 것이 바람직하다'고 명시되어 있으므로 2번이 일치합니다.",
      en: "The passage explicitly advises people with weak knees to use the elevator when coming down (Option 2).",
      ja: "本文末尾で「膝が弱い人は降りる時はエレベーターに乗ることが望ましい」と記載されているため、正解は2番です。",
      zh: "文章最后一句明确建议：“膝关节弱的人，上楼时可以爬楼梯，下楼时建议乘坐电梯（내려올 때는 엘리베이터를 타는 것이 바람직합니다）”，与选项2完全吻合。",
      vi: "Đoạn văn nêu rõ những người khớp gối yếu khi đi xuống thì nên đi thang máy (Đáp án 2).",
      my: "ဒူးဆစ်အားနည်းသူများသည် လှေကားဆင်းသည့်အခါ ဓာတ်လှေကားကို စီးသင့်သည်ဟု စာပိုဒ်တွင် တိုက်ရိုက် ဖော်ပြထားပါသည် (အဖြေ ၂)။",
    },
    liveAnalytics: {
      totalAttempts: 540,
      correctRate: 91.2,
      optionSelectionCounts: [15, 492, 18, 15],
    },
  },

  // =========================================================================
  // [1순위 완성] 쓰기 53번 공식집 특강 4강 확인 문항 (각 강 3문항 · 총 12문항)
  // =========================================================================
  {
    itemId: 'item_w53_01_01',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·단위 조사(%로 vs 명으로)',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 1 확인 문제 ①] 다음 53번 문장에서 숫자 뒤 조사와 띄어쓰기가 모두 옳은 것을 고르십시오.',
    options: [
      '온라인 학습 비율은 24%에서 48%으로 증가했다.',
      '온라인 학습 인원은 120명에서 240명로 두 배 늘었다.',
      '온라인 학습 비율은 24%에서 48%로, 인원은 120명에서 240명으로 늘었다.',
      '온라인 학습 인원은 120명에서 240명으로 두 배 늘었다고 생각한다.',
    ],
    correctIndex: 2,
    explanationKo: "'%'는 받침이 없으므로 '48%로', '명'은 받침이 있으므로 '240명으로'가 정확하며, 4번처럼 주관적 견해('생각한다')는 53번에서 감점 요인입니다.",
    explanationZh: "“%”无收音应接“-로”，“명”有收音应接“-으로”；选项4含有主观表述“생각한다”，在53题中属于扣分项。",
    multilingualExplanations: {
      ko: "'%'는 받침이 없으므로 '48%로', '명'은 받침이 있으므로 '240명으로'가 정확하며, 4번처럼 주관적 견해('생각한다')는 53번에서 감점 요인입니다.",
      zh: "“%”无收音接“-로”，“명”有收音接“-으로”，且53题严禁出现“생각한다”等主观表述。",
      en: "Attach '-로' after '%' (no final consonant) and '-으로' after '명' (final consonant), and avoid subjective verbs like '생각한다'.",
      ja: "「%」には「-로」、「명」には「-으로」を結合し、主観表現「생각한다」は避けます。",
      vi: "Gắn '-로' sau '%' và '-으로' sau '명', không dùng biểu hiện chủ quan '생각한다'.",
      my: "'%' နောက်တွင် '-로' နှင့် '명' နောက်တွင် '-으로' တိကျစွာ သုံးရမည်။",
    },
    liveAnalytics: { totalAttempts: 420, correctRate: 81.4, optionSelectionCounts: [45, 22, 342, 11] },
  },
  {
    itemId: 'item_w53_01_02',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·도입부 공식 완성',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 1 확인 문제 ②] <인주시 교육연구소 / 유학생 500명 / 한국어 학습 방식 변화> 자료의 53번 도입부 문장으로 가장 적절한 것은?',
    options: [
      '요즘 외국인 유학생들은 한국어를 열심히 공부하고 있습니다.',
      '인주시 교육연구소에서 외국인 유학생 500명을 대상으로 한국어 학습 방식의 변화에 대해 조사하였다.',
      '인주시 교육연구소는 외국인 유학생 500명에게 한국어 학습 방식을 물어보았다고 생각합니다.',
      '외국인 유학생 500명이 인주시 교육연구소를 조사하였다.',
    ],
    correctIndex: 1,
    explanationKo: "53번 도입부는 '[조사 기관]에서 [조사 대상]을 대상으로 [주제]에 대해 조사하였다' 공식으로 간결하고 객관적인 기본형(-다)으로 써야 합니다.",
    explanationZh: "53题导入句必须使用“[机构]에서 [对象]을 대상으로 [主题]에 대해 조사하였다”客观书面体公式。",
    multilingualExplanations: {
      ko: "53번 도입부는 '[조사 기관]에서 [조사 대상]을 대상으로 [주제]에 대해 조사하였다' 공식으로 간결하고 객관적인 기본형(-다)으로 써야 합니다.",
      zh: "53题导入句应严格套用“[机构]에서 [对象]을 대상으로 [主题]에 대해 조사하였다”公式。",
      en: "Use the objective formula '[Org]에서 [Target]을 대상으로 [Topic]에 대해 조사하였다.'",
      ja: "「[機関]에서 [対象]을 대상으로 [主題]에 대해 조사하였다」の客観公式が最適です。",
      vi: "Dùng công thức chuẩn '[Cơ quan]에서 [Đối tượng]을 대상으로 [Chủ đề]에 대해 조사하였다'.",
      my: "တရားဝင် နိဒါန်းပုံသေနည်း (အဖြေ ၂) သည် အသင့်တော်ဆုံးဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 380, correctRate: 88.0, optionSelectionCounts: [20, 334, 16, 10] },
  },
  {
    itemId: 'item_w53_01_03',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·수치 유지 표현',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 1 확인 문제 ③] [SVG 도표 1]에서 2020년(14%)과 2025년(14%) 수치가 동일한 "교재 독학 및 스터디"를 객관적으로 서술한 문장은?',
    options: [
      '교재 독학은 14%로 5년간 변화 없이 일정한 수준을 유지하였다.',
      '교재 독학은 14%로 아주 지루하게 똑같았다.',
      '교재 독학은 14%에서 14%로 급증하였다.',
      '교재 독학은 아무도 관심이 없어서 14%였다.',
    ],
    correctIndex: 0,
    explanationKo: "수치 변동이 없을 때는 '변화 없이 일정한 수준을 유지하였다' 또는 '큰 변화가 없었다'처럼 객관적 통계 표현을 사용합니다.",
    explanationZh: "数据保持不变时，应使用“변화 없이 일정한 수준을 유지하였다”（无变化并维持一定水平）。",
    multilingualExplanations: {
      ko: "수치 변동이 없을 때는 '변화 없이 일정한 수준을 유지하였다' 또는 '큰 변화가 없었다'처럼 객관적 통계 표현을 사용합니다.",
      zh: "无变化时使用客观表达“변화 없이 일정한 수준을 유지하였다”。",
      en: "For unchanged figures, use objective expressions like '변화 없이 일정한 수준을 유지하였다'.",
      ja: "変化がない数値は「변화 없이 일정한 수준을 유지하였다」と客観的に記述します。",
      vi: "Khi số liệu không đổi, dùng '변화 없이 일정한 수준을 유지하였다'.",
      my: "ကိန်းဂဏန်း မပြောင်းလဲပါက '변화 없이 일정한 수준을 유지하였다' ဟု ရေးသားပါ။",
    },
    liveAnalytics: { totalAttempts: 350, correctRate: 92.3, optionSelectionCounts: [323, 10, 8, 9] },
  },
  {
    itemId: 'item_w53_02_01',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·원고지 수사 띄어쓰기',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 2 확인 문제 ①] [SVG 도표 2]의 전자책 이용자 수(760만 명)를 원고지 띄어쓰기와 조사에 맞게 바르게 표기한 것은?',
    options: [
      '760만명로 급증하였다.',
      '760만 명으로 급증하였다.',
      '760 만명으로 급증하였다.',
      '760만 명로 급증하였다.',
    ],
    correctIndex: 1,
    explanationKo: "한글 맞춤법상 '760만'과 단위 명사 '명' 사이는 띄어 쓰고('760만 명'), 받침 있는 '명' 뒤에는 '-으로'를 붙여 '760만 명으로'라고 적습니다.",
    explanationZh: "按韩语正字法，“760만”与“명”之间必须空格，且“명”有收音接“-으로”，故“760만 명으로”正确。",
    multilingualExplanations: {
      ko: "한글 맞춤법상 '760만'과 단위 명사 '명' 사이는 띄어 쓰고('760만 명'), 받침 있는 '명' 뒤에는 '-으로'를 붙여 '760만 명으로'라고 적습니다.",
      zh: "“760만 명으로”的空格与助词均完全符合TOPIK原稿纸评分标准。",
      en: "Insert a space between '760만' and '명', and attach '-으로' after '명': '760만 명으로'.",
      ja: "「760만」と「명」の間を空け、「명」には「-으로」を付ける「760만 명으로」が正解です。",
      vi: "Viết cách giữa '760만' và '명', gắn '-으로': '760만 명으로'.",
      my: "'760만' နှင့် '명' ကြား ခြားပြီး '-으로' တွဲသော '760만 명으로' သည် မှန်ကန်သည်။",
    },
    liveAnalytics: { totalAttempts: 310, correctRate: 76.5, optionSelectionCounts: [28, 237, 30, 15] },
  },
  {
    itemId: 'item_w53_02_02',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·상반 추이 대조 연결',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 2 확인 문제 ②] 빈칸에 들어갈 가장 자연스러운 연결어미는?\n\n"전자책 이용자 수가 5년 만에 두 배 이상 (          ), 종이책 구매 비율은 68%에서 45%로 감소세를 보였다."',
    options: [
      '증가한 반면',
      '증가하기 때문에',
      '증가하려고',
      '증가하는 바람에',
    ],
    correctIndex: 0,
    explanationKo: "앞 절의 상승(전자책 급증)과 뒤 절의 하락(종이책 감소)이라는 상반된 추이를 대조할 때는 '-(으)ㄴ 반면'이 가장 정확합니다.",
    explanationZh: "前句增长与后句下降形成鲜明对比，应选表示对比转折的“증가한 반면”。",
    multilingualExplanations: {
      ko: "앞 절의 상승(전자책 급증)과 뒤 절의 하락(종이책 감소)이라는 상반된 추이를 대조할 때는 '-(으)ㄴ 반면'이 가장 정확합니다.",
      zh: "前后趋势相反（增 vs 减），使用对比连接词“증가한 반면”。",
      en: "Use '증가한 반면' (whereas it increased) to contrast opposite upward and downward trends.",
      ja: "上昇と下降という相反する推移の対比には「증가한 반면」が最適です。",
      vi: "Dùng '증가한 반면' để đối chiếu hai xu hướng tăng và giảm trái ngược nhau.",
      my: "အတက်နှင့်အကျ ဆန့်ကျင်ဘက် နှိုင်းယှဉ်ရာတွင် '증가한 반면' ကို သုံးပါ။",
    },
    liveAnalytics: { totalAttempts: 295, correctRate: 85.4, optionSelectionCounts: [252, 18, 10, 15] },
  },
  {
    itemId: 'item_w53_02_03',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·배수 정확도 확인',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 2 확인 문제 ③] [SVG 도표 2]에서 2020년(320만 명) 대비 2025년(760만 명)의 변화 배수를 가장 정확하게 표현한 것은?',
    options: [
      '절반 이하로 줄어들었다.',
      '약 10배 가까이 폭증하였다.',
      '5년 만에 두 배 이상 급증하였다.',
      '소폭 상승하는 데 그쳤다.',
    ],
    correctIndex: 2,
    explanationKo: "320만 명에서 760만 명은 약 2.37배이므로 '두 배 이상 급증하였다'가 도표 팩트에 가장 정확합니다.",
    explanationZh: "320万人增至760万人约为2.37倍，表述为“5년 만에 두 배 이상 급증하였다”最准确。",
    multilingualExplanations: {
      ko: "320만 명에서 760만 명은 약 2.37배이므로 '두 배 이상 급증하였다'가 도표 팩트에 가장 정확합니다.",
      zh: "从320万增至760万超过两倍，选项3准确无误。",
      en: "3.2M to 7.6M is ~2.37x, so '두 배 이상 급증하였다' (surged more than twofold) is factually accurate.",
      ja: "320万人から760万人は約2.4倍なので「두 배 이상 급증하였다」が正確です。",
      vi: "Từ 3,2 triệu lên 7,6 triệu là hơn 2 lần nên đáp án 3 chính xác nhất.",
      my: "၃၂၀ သိန်းမှ ၇၆၀ သိန်းသို့ ၂ ဆကျော် မြင့်တက်ခဲ့သဖြင့် အဖြေ ၃ မှန်သည်။",
    },
    liveAnalytics: { totalAttempts: 280, correctRate: 90.0, optionSelectionCounts: [10, 8, 252, 10] },
  },
  {
    itemId: 'item_w53_03_01',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·원그래프 1위 연어',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 3 확인 문제 ①] 원그래프에서 1위 항목(44%)을 서술할 때 자연스러운 한국어 연어(Collocation)를 고르십시오.',
    options: [
      'OTT·영상 시청이 44%로 가장 높은 비중을 가졌다.',
      'OTT·영상 시청이 44%로 가장 높은 비중을 차지했다.',
      'OTT·영상 시청이 44%로 가장 큰 비율을 만들었다.',
      'OTT·영상 시청이 44%로 제일 많이 올라갔다.',
    ],
    correctIndex: 1,
    explanationKo: "'비중'은 반드시 동사 '차지하다'와 결합하여 '가장 높은 비중을 차지했다'로 써야 번역투 감점을 피할 수 있습니다.",
    explanationZh: "“비중（比重）”在韩语中必须与“차지하다（占据）”搭配，切忌受中文影响直译为“가지다/만들다”。",
    multilingualExplanations: {
      ko: "'비중'은 반드시 동사 '차지하다'와 결합하여 '가장 높은 비중을 차지했다'로 써야 번역투 감점을 피할 수 있습니다.",
      zh: "固定搭配：가장 높은 비중을 차지하다。",
      en: "'비중' naturally collocates with '차지하다' (to account for/occupy).",
      ja: "「비중」は「차지하다」と共起します。",
      vi: "'비중' đi cố định với động từ '차지하다'.",
      my: "'비중' သည် '차지하다' နှင့်သာ တွဲဖက်သုံးရသည်။",
    },
    liveAnalytics: { totalAttempts: 270, correctRate: 83.7, optionSelectionCounts: [28, 226, 10, 6] },
  },
  {
    itemId: 'item_w53_03_02',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·최하위 비율 표현',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem: '[특강 3 확인 문제 ②] [SVG 도표 3]에서 20대 최하위 항목인 "독서(8%)"를 고급스럽게 마무리하는 표현은?',
    options: [
      '독서는 8%에 그쳤다.',
      '독서는 8%로 1위를 차지했다.',
      '독서는 8%로 급격히 상승했다.',
      '독서는 8%로 절반 이상을 넘었다.',
    ],
    correctIndex: 0,
    explanationKo: "가장 낮은 비율을 강조할 때는 '-에 그쳤다' 또는 '-에 불과했다'를 사용하면 53번 고급 표현 가산점을 받습니다.",
    explanationZh: "强调占比最低时使用“-에 그쳤다 / -에 불과했다”。",
    multilingualExplanations: {
      ko: "가장 낮은 비율을 강조할 때는 '-에 그쳤다' 또는 '-에 불과했다'를 사용하면 53번 고급 표현 가산점을 받습니다.",
      zh: "最低占比句型：-에 그쳤다。",
      en: "Use '-에 그쳤다' (stopped at only ~%) to highlight the lowest figure.",
      ja: "最小割合の強調には「-에 그쳤다」を使います。",
      vi: "Dùng '-에 그쳤다' để nhấn mạnh tỷ lệ thấp nhất.",
      my: "အနည်းဆုံး ရာခိုင်နှုန်းကို ဖော်ပြရန် '-에 그쳤다' ကို သုံးပါ။",
    },
    liveAnalytics: { totalAttempts: 260, correctRate: 93.1, optionSelectionCounts: [242, 6, 6, 6] },
  },
  {
    itemId: 'item_w53_03_03',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·집단 간 대조 파악',
    difficultyLevel: 4,
    accessTier: 'free_daily_3',
    questionStem: '[특강 3 확인 문제 ③] [SVG 도표 3]의 20대와 50대 여가 활동 비교 내용으로 옳은 것은?',
    options: [
      '20대와 50대 모두 OTT·영상 시청이 1위이다.',
      '50대는 등산·운동이 46%로 1위이며, 20대는 OTT·영상 시청이 44%로 1위이다.',
      '20대에서 독서가 여행·맛집보다 높은 비율을 보였다.',
      '50대에서 영상 시청이 가족 모임보다 높은 비중을 차지했다.',
    ],
    correctIndex: 1,
    explanationKo: "도표 3에서 20대는 OTT·영상 시청(44%) 1위, 50대는 등산·운동(46%) 1위로 세대 간 뚜렷한 차이를 보입니다.",
    explanationZh: "图表3显示20代首位是OTT视频(44%)，50代首位是登山运动(46%)。",
    multilingualExplanations: {
      ko: "도표 3에서 20대는 OTT·영상 시청(44%) 1위, 50대는 등산·운동(46%) 1위로 세대 간 뚜렷한 차이를 보입니다.",
      zh: "20代首选视频(44%)，50代首选登山运动(46%)。",
      en: "In Chart 3, 20s rank OTT/video #1 (44%) while 50s rank hiking/exercise #1 (46%).",
      ja: "20代は動画視聴(44%)、50代は登山・運動(46%)がそれぞれ1位です。",
      vi: "Ở biểu đồ 3, nhóm 20 tuổi đứng đầu là xem OTT (44%), nhóm 50 tuổi là leo núi/thể dục (46%).",
      my: "၂၀ ကျော်များတွင် OTT (44%) နှင့် ၅၀ ကျော်များတွင် တောင်တက်/အားကစား (46%) သည် ပထမဖြစ်သည်။",
    },
    liveAnalytics: { totalAttempts: 255, correctRate: 94.5, optionSelectionCounts: [5, 241, 4, 5] },
  },
  {
    itemId: 'item_w53_04_01',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·원인 박스 문장화',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem: '[특강 4 확인 문제 ①] [SVG 도표 4]의 명사형 원인 키워드 "기후 위기에 따른 환경 보호 의식 확산"을 자연스러운 서술 문장으로 전환한 것은?',
    options: [
      '이러한 증가의 원인은 기후 위기에 따른 환경 보호 의식이 확산되었기 때문이다.',
      '이러한 증가의 원인은 기후 위기에 따른 환경 보호 의식 확산이다 때문이다.',
      '기후 위기에 따른 환경 보호 의식 확산으로 증가하고 싶기 때문이다.',
      '원인은 환경 보호 의식 확산하는 편이라고 본다.',
    ],
    correctIndex: 0,
    explanationKo: "'확산' 같은 명사형 키워드는 동사 '확산되다'로 풀어 '확산되었기 때문이다'로 연결해야 문법 오류 없는 완벽한 문장이 됩니다.",
    explanationZh: "将名词短语“확산”转化为动词“확산되었기 때문이다”才能避免语法错误。",
    multilingualExplanations: {
      ko: "'확산' 같은 명사형 키워드는 동사 '확산되다'로 풀어 '확산되었기 때문이다'로 연결해야 문법 오류 없는 완벽한 문장이 됩니다.",
      zh: "将名词“확산”转为动词“확산되었기 때문이다”最为准确。",
      en: "Convert noun-phrase keywords like '확산' into verb predicates ('확산되었기 때문이다').",
      ja: "名詞句「확산」を動詞「확산되었기 때문이다」に変換するのが正解です。",
      vi: "Chuyển cụm danh từ '확산' thành động từ '확산되었기 때문이다'.",
      my: "'확산' နာမ်စကားလုံးကို '확산되었기 때문이다' ကြိယာပုံစံသို့ ပြောင်းရေးပါ။",
    },
    liveAnalytics: { totalAttempts: 240, correctRate: 87.1, optionSelectionCounts: [209, 15, 8, 8] },
  },
  {
    itemId: 'item_w53_04_02',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·향후 전망 마무리 공식',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem: '[특강 4 확인 문제 ②] [SVG 도표 4]의 전망 키워드 "2028년 월평균 50만 원 이상으로 지속 확대"를 53번 마무리 문장으로 가장 알맞게 쓴 것은?',
    options: [
      '앞으로 2028년에는 50만 원 이상으로 확대되었으면 좋겠다.',
      '이에 따라 2028년에는 월평균 50만 원 이상으로 지속 확대될 것으로 전망된다.',
      '2028년에는 50만 원 이상으로 확대하자.',
      '2028년에 50만 원 이상로 확대될 것이다 생각합니다.',
    ],
    correctIndex: 1,
    explanationKo: "53번의 향후 전망은 개인적 희망('좋겠다')이나 청유('하자')가 아닌 객관적 예측 공식 '-(으)ㄹ 것으로 전망된다'를 써야 합니다.",
    explanationZh: "53题的未来展望必须使用客观预测公式“-(으)ㄹ 것으로 전망된다”，严禁使用愿望句或共动句。",
    multilingualExplanations: {
      ko: "53번의 향후 전망은 개인적 희망('좋겠다')이나 청유('하자')가 아닌 객관적 예측 공식 '-(으)ㄹ 것으로 전망된다'를 써야 합니다.",
      zh: "未来展望标准公式：-(으)ㄹ 것으로 전망된다。",
      en: "Express future outlook objectively with '-(으)ㄹ 것으로 전망된다' (is projected to).",
      ja: "今後の展望は客観予測公式「-(으)ㄹ 것으로 전망된다」を使います。",
      vi: "Triển vọng tương lai dùng cấu trúc khách quan '-(으)ㄹ 것으로 전망된다'.",
      my: "အနာဂတ် ခန့်မှန်းချက်ကို '-(으)ㄹ 것으로 전망된다' ဖြင့် ရေးသားပါ။",
    },
    liveAnalytics: { totalAttempts: 235, correctRate: 91.5, optionSelectionCounts: [8, 215, 4, 8] },
  },
  {
    itemId: 'item_w53_04_03',
    seriesId: 'hanup_topik_writing53',
    targetSkill: 'writing53Data',
    skillNameKo: '53번·원인 2가지 다양화',
    difficultyLevel: 5,
    accessTier: 'free_daily_3',
    questionStem: '[특강 4 확인 문제 ③] 두 번째 원인을 연결할 때 "~기 때문이다"의 단순 반복을 피하는 가장 자연스러운 53번 표현은?',
    options: [
      '또한 합리적인 가격의 소포장 친환경 제품이 확대된 것도 주요 원인으로 작용하였다.',
      '그리고 또 싼 제품이 많아졌기 때문이다 때문이다.',
      '두 번째 원인은 그냥 제품이 좋아서이다.',
      '하지만 친환경 제품이 비싸기 때문이다.',
    ],
    correctIndex: 0,
    explanationKo: "첫 번째 원인은 '~기 때문이다', 두 번째 원인은 '또한 ~것도 주요 원인으로 작용하였다'로 표현을 변주하면 문장 다양성 점수가 높아집니다.",
    explanationZh: "第二个原因使用“또한 ~것도 주요 원인으로 작용하였다”可避免句型单调，提升表达分。",
    multilingualExplanations: {
      ko: "첫 번째 원인은 '~기 때문이다', 두 번째 원인은 '또한 ~것도 주요 원인으로 작용하였다'로 표현을 변주하면 문장 다양성 점수가 높아집니다.",
      zh: "用“또한 ~것도 주요 원인으로 작용하였다”丰富第二个原因的表达。",
      en: "Vary your second cause with '또한 ~것도 주요 원인으로 작용하였다' to avoid repeating '~기 때문이다'.",
      ja: "2つ目の原因は「또한 ~것도 주요 원인으로 작용하였다」と表現を変えると高評価につながります。",
      vi: "Dùng '또한 ~것도 주요 원인으로 작용하였다' cho nguyên nhân thứ hai để tránh lặp từ.",
      my: "ဒုတိယ အကြောင်းရင်းကို '또한 ~것도 주요 원인으로 작용하였다' ဖြင့် ပြောင်းလဲရေးပါ။",
    },
    liveAnalytics: { totalAttempts: 230, correctRate: 89.6, optionSelectionCounts: [206, 8, 8, 8] },
  },

  // =========================================================================
  // [2순위 완성] TOPIK I 준비편 제3회 ~ 제12회 확인 문항 40선 (총 48문항 완비)
  // =========================================================================
  ...TOPIK_PREP_ITEMS_3_TO_12,

  // =========================================================================
  // [3순위 완성] TOPIK II 도전편 (3~4급) 제01강 ~ 제12강 확인 문항 36선 완비
  // =========================================================================
  ...TOPIK_CHALLENGE_ITEMS,

  // =========================================================================
  // [4순위 완성] TOPIK II 완성편 (5~6급) 제01강 ~ 제12강 고난도 확인 문항 36선 완비
  // =========================================================================
  ...TOPIK_MASTER_ITEMS,
];

// ==========================================
// 7. Writing Submissions (Research Corpus Pipeline)
// ==========================================
export const MOCK_SUBMISSIONS: WritingSubmission[] = [
  {
    submissionId: 'sub_20241012_001',
    uid: 'usr_student_01',
    studentName: '왕웨이 (王伟)',
    orgId: 'org_hanup_hq',
    classId: 'class_topik_56_master',
    blockId: 'blk_topik_54_ai_ethics',
    taskType: 'topik_54_essay',
    taskPromptTitle: '54번 실전: AI 기술의 발전이 인간 사회에 미치는 영향과 윤리적 과제',
    inputMethod: 'keyboard_typing',
    researchConsent: true,
    consentedAt: '2024-10-12T14:30:00Z',
    isAdultConfirmed: true,
    isWithdrawn: false,
    studyPhase: 'regular_task',
    revisionMode: 'open_feedback',
    telemetry: {
      pasteCount: 1,
      pastedChars: 35,
      pasteRatio: 0.12,
      cpm: 220,
      backspaceCount: 32,
      activeDurationMs: 1420000,
      isSuspectedExternalAi: false,
    },
    initialDraft: `요즘 세상에서 인공지능 기술이 발전이 아주 빠릅니다. 그래서 사람들이 생활이 편해지고 생산성이 높아졌습니다. 그렇지만 나쁜 점도 아주 많습니다. 예를 들면 데이터가 편견이 있어서 사람을 차별합니다. 그리고 일자리가 없어져서 노동자들이 걱정합니다. 만약 사고가 나면 누구의 책임인지 모릅니다.
그러므로 우리는 이런 문제를 해결하기 위해서 노력해야 합니다. 정부는 법을 만들어야 하고 사람들은 기술만 믿지 말고 윤리를 생각해야 합니다. 이것이 가장 중요한 일입니다.`,
    aiFeedback: {
      estimatedScore: 34,
      estimatedLevel: 4,
      grammarAndEndingErrors: [
        {
          original: '발전이 아주 빠릅니다',
          corrected: '비약적으로 발전하고 있다',
          reasonZh: '54번 논술문에서는 구어체 부사 ‘아주’ 대신 학술 부사 ‘비약적으로’를 사용하고, 종결어미는 격식 해라체(-ㄴ/는다)로 통일해야 합니다.',
          reasonEn: 'In TOPIK 54 essays, avoid conversational adverbs ("아주") and colloquial endings (-습니다); consistently use the formal academic ending (-ㄴ/는다) with "비약적으로".',
          reasonJa: 'TOPIK54番論述文では、口語的な副詞「아주」の代わりに学術的な「비약적으로」を用い、断定体（〜ㄴ/는다）に統一してください。',
          reasonVi: 'Trong bài viết TOPIK 54, hãy thay phó từ khẩu ngữ "아주" bằng phó từ học thuật "비약적으로" và thống nhất đuôi câu trang trọng (-ㄴ/는다).',
          reasonMy: 'TOPIK 54 စာစီစာကုံးတွင် စကားပြောအသုံး "아주" အစား ပညာရပ်ဆိုင်ရာ "비약적으로" ကို သုံးပြီး တရားဝင် စာပေအဆုံးသတ် (-ㄴ/는다) ဖြင့် ရေးသားပါ။',
        },
        {
          original: '사람들이 생활이 편해지고',
          corrected: '인간의 삶이 윤택해지고',
          reasonZh: '이중 주격 조사(사람들이 생활이)의 중복을 피하고 명사구를 정돈하십시오.',
          reasonEn: 'Avoid double nominative particles ("사람들이 생활이") by using concise compound noun phrases like "인간의 삶이 윤택해지고".',
          reasonJa: '二重主格助詞の重複を避け、「인간의 삶이 윤택해지고(人間の生活が豊かになり)」のように名詞節を整理してください。',
          reasonVi: 'Tránh lặp hai trợ từ chủ ngữ liên tiếp; hãy sử dụng cụm danh từ tự nhiên "인간의 삶이 윤택해지고".',
          reasonMy: 'ကတ္တားဝိဘတ် နှစ်ထပ်ဖြစ်ခြင်းကို ရှောင်ရှားပြီး "인간의 삶이 윤택해지고" ဟု နာမ်တွဲဖြင့် ကျစ်လျစ်စွာ ရေးသားပါ။',
        },
      ],
      chineseTranslationToneFixes: [
        {
          awkward: '이것이 가장 중요한 일입니다',
          naturalKo: '이것이야말로 건전한 상생을 위한 선결 과제라 할 수 있다',
          tipZh: '중국어 “这是最重要的事” 직역 투입니다. 결론부에서는 ‘선결 과제’라는 고급 한자어를 활용해 설득력을 높이세요.',
          tipEn: 'Calque of "This is the most important thing". In conclusion paragraphs, use the formal academic keyword "선결 과제(prerequisite task)".',
          tipJa: '「一番重要なことだ」という直訳調を脱却し、結論部では高級論文語彙である「선결 과제(先決課題)」を活用してください。',
          tipVi: 'Tránh lối dịch từng chữ "đây là việc quan trọng nhất", hãy dùng cụm từ vựng cao cấp "선결 과제" (nhiệm vụ tiên quyết) trong phần kết luận.',
          tipMy: 'နိဂုံးချုပ်တွင် "အရေးအကြီးဆုံးအရာ" ဟု တိုက်ရိုက် မသုံးဘဲ "선결 과제" (ဦးစွာဖြေရှင်းရမည့် ကြိုတင်တာဝန်) ဟူသော စကားလုံးကို သုံးပါ။',
        },
        {
          awkward: '사고가 나면 누구의 책임인지 모릅니다',
          naturalKo: '치명적 사고 발생 시 책임 소재가 불분명하다',
          tipZh: '구어적 의문문 형태 대신 ‘책임 소재의 불명확성’ 등 명사형 학술 문체로 서술해야 5·6급 채점 기준에 부합합니다.',
          tipEn: 'Replace conversational rhetorical questions ("we don\'t know whose fault it is") with objective noun-phrase expressions like "책임 소재가 불분명하다 (liability is ambiguous)".',
          tipJa: '口語的な疑問形（誰の責任か分からない）の代わりに、「책임 소재가 불분명하다(責任の所在が不明確だ)」などの客観的名詞句で記述してください。',
          tipVi: 'Thay vì dùng câu hỏi đàm thoại, hãy diễn đạt bằng cụm danh từ khách quan "책임 소재가 불분명하다" (trách nhiệm pháp lý chưa rõ ràng).',
          tipMy: 'သံသယမေးခွန်းပုံစံအစား "책임 소재가 불분명하다" (တာဝန်ရှိသူ ရှင်းလင်းမှုမရှိခြင်း) ဟူသော ရည်မှန်းချက်ရှိသော ပညာရပ်ဆိုင်ရာ ဝေါဟာရကို အသုံးပြုပါ။',
        },
      ],
      rhetoricAndLogicComment: '서론-본론-결론의 3단 구성 요건은 갖추었으나, 글자 수가 약 280자로 기준(600~700자)에 크게 미달합니다. 각 단락마다 구체적인 사회적 사례(자율주행차 사고, 챗봇의 혐오 발언 등)를 덧붙여 논증을 보강하십시오.',
      analyzedAt: '2024-10-12T14:32:00Z',
    },
    instructorFeedback: {
      instructorId: 'usr_instructor_01',
      instructorName: '최민서 선생님',
      approvedAiFeedback: true,
      teacherComment: '웨이 학생! AI 1차 분석대로 논리 뼈대는 잘 잡았어요. 특히 결론에서 지적된 "선결 과제" 표현을 꼭 적용하고, 2번째 본론에 자율주행 사고 책임 소재 사례를 2문장만 더 늘려서 600자를 채워 다시 제출해 봅시다!',
      finalScore: 36,
      reviewedAt: '2024-10-12T16:10:00Z',
    },
    revisedDraft: `오늘날 인공지능(AI) 기술은 산업 전반에서 비약적으로 발전하고 있다. 그 결과 인간의 삶은 더욱 편리해졌으며 사회적 생산성 또한 괄목할 만하게 향상되었다.

그러나 기술의 급속한 확산은 결코 간과할 수 없는 부작용을 야기한다. 첫째, 알고리즘의 편향성으로 인해 사회적 차별이 심화될 위험이 크다. 둘째, 자동화로 인한 일자리 감소는 노동 시장에 큰 혼란을 초래한다. 특히 자율주행차나 의료 진단 AI에서 사고가 발생할 경우 책임 소재가 불분명하여 법적 분쟁이 일어날 수 있다.

따라서 이러한 문제를 극복하기 위한 다각적인 대책이 요구된다. 정부와 사회는 엄격한 윤리적 법률을 제정해야 하며, 인류는 기술 만능주의를 경계해야 한다. 이것이야말로 인간과 기술이 조화롭게 공존하기 위한 선결 과제라 할 수 있다.`,
    submittedAt: '2024-10-12T14:30:00Z',
    revisedAt: '2024-10-12T19:40:00Z',
    uribanMeta: {
      assignmentId: 'asg_topik54_ai_future',
      activeDurationMs: 1420000,
      totalDurationMs: 1850000,
      pasteAttempts: 2,
      errorTags: [
        {
          category: '어휘 선택 오류',
          severity: 'moderate',
          original: '아주 빨라지고',
          correction: '비약적으로 발전하고',
          explanation: '구어적 부사 "아주" 대신 TOPIK 54 논술용 학술 부사 "비약적으로" 사용',
        },
        {
          category: '조사 오류',
          severity: 'minor',
          original: '사람들이 생활이',
          correction: '인간의 삶이',
          explanation: '이중 주격 조사 중복 회피 및 명사구 정돈',
        },
        {
          category: '기타',
          severity: 'moderate',
          original: '이것이 가장 중요한 일입니다',
          correction: '이것이야말로 건전한 상생을 위한 선결 과제라 할 수 있다',
          explanation: '중국어 번역투 직역 탈피 및 선결 과제 고급 표현 적용',
        },
      ],
    },
  },
  {
    submissionId: 'sub_20241013_002',
    uid: 'usr_student_02',
    studentName: '리하오 (李浩)',
    orgId: 'org_hanup_hq',
    classId: 'class_topik_56_master',
    blockId: 'blk_topik_53_simulation',
    taskType: 'topik_53_graph',
    taskPromptTitle: '53번 도표: 인주시 1인 가구 변화와 증감 원인 분석',
    inputMethod: 'handwriting_ocr',
    rawOcrText: '인주시의 1인가구는 2010년 15%로 나타났으나 2020년에는 35%로 급증했다. 이러한 증가는 독신주의 확산에 기인한 것으로 조사됐다. 반면 주거비용은 6조 원로 증가하여 대책이 필요하다.',
    researchConsent: true,
    consentedAt: '2024-10-13T10:15:00Z',
    isAdultConfirmed: true,
    isWithdrawn: false,
    studyPhase: 'regular_task',
    revisionMode: 'open_feedback',
    telemetry: {
      pasteCount: 0,
      pastedChars: 0,
      pasteRatio: 0,
      cpm: 180,
      backspaceCount: 16,
      activeDurationMs: 780000,
      isSuspectedExternalAi: false,
    },
    initialDraft: '인주시의 1인가구는 2010년 15%로 나타났으나 2020년에는 35%로 급증했다. 이러한 증가는 독신주의 확산에 기인한 것으로 조사됐다. 반면 주거비용은 6조 원로 증가하여 대책이 필요하다.',
    aiFeedback: {
      estimatedScore: 24,
      maxScore: 30,
      rubricBreakdown: {
        taskPerformance: 6,
        textStructure: 5,
        languageUsage: 13,
        maxScore: 30,
        totalCompositeMaxScore: 80,
      },
      estimatedLevel: 4,
      grammarAndEndingErrors: [
        {
          original: '6조 원로',
          corrected: '6조 원으로',
          reasonZh: '‘원’은 받침(ㄴ)이 있는 명사이므로 조사 ‘-으로’가 결합해야 합니다. 손글씨 원고지 작성 시 빈출 오류입니다.',
          reasonEn: '"원" has a final consonant (ㄴ), so the instrumental particle "-으로" must be attached instead of "-로". Common handwriting spelling error.',
          reasonJa: '「원」には終声（パッチムㄴ）があるため、助詞「-으로」が接続する必要があります。手書き原稿用紙で頻出する誤りです。',
          reasonVi: '"원" có phụ âm cuối (ㄴ), do đó phải kết hợp với trợ từ "-으로" thay vì "-로". Lỗi thường gặp khi viết tay.',
          reasonMy: '"원" တွင် သတ်ဗျည်း (ㄴ) ပါရှိသောကြောင့် ဝိဘတ် "-으로" နှင့် တွဲရပါမည်။ လက်ရေးဖြင့် ရေးသားရာတွင် အဖြစ်များသော အမှားဖြစ်ပါသည်။',
        },
      ],
      chineseTranslationToneFixes: [],
      rhetoricAndLogicComment: '도표의 수치와 증가율(15% -> 35%)은 적절히 명시했으나, 수기 작성 시 조사 결합(원로 -> 원으로)과 띄어쓰기(1인 가구)를 주의하십시오.',
      analyzedAt: '2024-10-13T10:16:00Z',
    },
    instructorFeedback: {
      instructorId: 'usr_instructor_01',
      instructorName: '최민서 선생님',
      approvedAiFeedback: true,
      teacherComment: '수기 원고지 스캔본을 잘 확인했습니다. 53번은 조사 하나로 2점 감점이 생기니 \'원로\'를 \'원으로\'로 꼭 고쳐 적으세요!',
      finalScore: 26,
      maxScore: 30,
      rubricBreakdown: {
        taskPerformance: 6,
        textStructure: 6,
        languageUsage: 14,
        maxScore: 30,
        totalCompositeMaxScore: 80,
      },
      reviewedAt: '2024-10-13T11:00:00Z',
    },
    revisedDraft: '인주시의 1인 가구는 2010년 15%에서 2020년 35%로 크게 증가하였다. 이러한 증가는 독신주의 확산에 기인한 것으로 나타났다. 반면 주거비용은 6조 원으로 급증하여 개선 대책이 요구된다.',
    submittedAt: '2024-10-13T10:15:00Z',
    revisedAt: '2024-10-13T14:20:00Z',
    uribanMeta: {
      assignmentId: 'asg_topik53_single_household',
      activeDurationMs: 780000,
      totalDurationMs: 950000,
      pasteAttempts: 0,
      errorTags: [
        {
          category: '조사 오류',
          severity: 'major',
          original: '6조 원로',
          correction: '6조 원으로',
          explanation: '종성 받침(ㄴ) 명사 뒤 격조사 -으로 결합 오류 (손글씨 작성 오류)',
        },
        {
          category: '기타',
          severity: 'minor',
          original: '1인가구',
          correction: '1인 가구',
          explanation: '수사와 명사 간 띄어쓰기 원고지 규정 미준수',
        },
      ],
    },
  },
  {
    submissionId: 'sub_20241014_003',
    uid: 'usr_student_03',
    studentName: '장미 (张薇)',
    orgId: 'org_hanup_hq',
    classId: 'class_topik_56_master',
    blockId: 'blk_topik_54_ai_ethics',
    taskType: 'topik_54_essay',
    taskPromptTitle: '54번 실전: AI 기술의 발전이 인간 사회에 미치는 영향과 윤리적 과제',
    inputMethod: 'keyboard_typing',
    researchConsent: true,
    consentedAt: '2024-10-14T09:20:00Z',
    isAdultConfirmed: true,
    isWithdrawn: false,
    studyPhase: 'pre_test',
    revisionMode: 'open_feedback',
    telemetry: {
      pasteCount: 4,
      pastedChars: 520,
      pasteRatio: 0.82, // 82% 외부 번역기 붙여넣기 감지
      cpm: 780,
      backspaceCount: 2,
      activeDurationMs: 180000,
      isSuspectedExternalAi: true, // 외부 AI/번역기 의심 플래그
    },
    initialDraft: '현대 사회에서 인공지능 기술의 진보는 유례없는 패러다임의 전환을 견인하고 있다. 자동화와 딥러닝 알고리즘은 제반 산업 분야의 생산성을 비약적으로 향상시켰으나, 알고리즘 편향성과 일자리 소멸이라는 중대한 윤리적 난제를 수반한다.',
    aiFeedback: {
      estimatedScore: 44,
      maxScore: 50,
      rubricBreakdown: {
        taskPerformance: 11,
        textStructure: 11,
        languageUsage: 22,
        maxScore: 50,
        totalCompositeMaxScore: 80,
      },
      estimatedLevel: 5,
      grammarAndEndingErrors: [],
      chineseTranslationToneFixes: [],
      rhetoricAndLogicComment: '표현은 유려하나 작성 텔레메트리 상 대량 붙여넣기(82%)가 감지되어 순수 자력 작문 연구 코퍼스 필터링 대상입니다.',
      analyzedAt: '2024-10-14T09:22:00Z',
    },
    submittedAt: '2024-10-14T09:20:00Z',
  },
  {
    submissionId: 'sub_20241015_004',
    uid: 'usr_student_01',
    studentName: '왕웨이 (王伟)',
    orgId: 'org_hanup_hq',
    classId: 'class_topik_56_master',
    blockId: 'blk_topik_54_ai_ethics',
    taskType: 'topik_54_essay',
    taskPromptTitle: '54번 지연 사후 검사(Delayed Post-test): AI 윤리적 과제 재작성',
    inputMethod: 'keyboard_typing',
    researchConsent: true,
    consentedAt: '2024-10-12T14:30:00Z',
    isAdultConfirmed: true,
    isWithdrawn: false,
    studyPhase: 'delayed_post_test', // 종단 연구 지연 사후 검사
    revisionMode: 'blind_recall',    // 피드백 창을 닫고 기억에 의존해 고쳐쓴 블라인드 회상
    telemetry: {
      pasteCount: 0,
      pastedChars: 0,
      pasteRatio: 0.0,
      cpm: 260,
      backspaceCount: 44,
      activeDurationMs: 1650000,
      isSuspectedExternalAi: false,
    },
    initialDraft: `오늘날 인공지능(AI) 기술은 산업 전반에서 비약적으로 발전하고 있다. 그 결과 인간의 삶은 더욱 편리해졌으며 사회적 생산성 또한 괄목할 만하게 향상되었다.
그러나 기술의 급속한 확산은 결코 간과할 수 없는 부작용을 야기한다. 알고리즘의 편향성과 일자리 감소, 그리고 사고 발생 시 책임 소재의 불분명함이 대표적이다.
따라서 우리는 기술 만능주의를 경계하고 윤리적 법률을 제정해야 한다. 이것이야말로 인간과 기술이 공존하기 위한 선결 과제이다.`,
    aiFeedback: {
      estimatedScore: 42,
      maxScore: 50,
      rubricBreakdown: {
        taskPerformance: 10,
        textStructure: 11,
        languageUsage: 21,
        maxScore: 50,
        totalCompositeMaxScore: 80,
      },
      estimatedLevel: 5,
      grammarAndEndingErrors: [],
      chineseTranslationToneFixes: [],
      rhetoricAndLogicComment: '블라인드 회상(Blind Recall) 방식으로 작성되었음에도 선결 과제, 비약적 발전 등 교정 어휘가 안정적으로 내재화되었습니다.',
      analyzedAt: '2024-10-15T16:02:00Z',
    },
    submittedAt: '2024-10-15T16:00:00Z',
  },
];

// ==========================================
// 8. Sori Tutor Phonology Error Logs (Cross-App Multimodal)
// ==========================================
export const MOCK_PHONOLOGY_LOGS: PhonologyErrorLog[] = [
  {
    id: 'sori_log_001',
    userId: 'usr_student_01',
    userName: '왕웨이 (王伟)',
    timestamp: '2024-10-14T11:20:00Z',
    targetSentence: '인간의 삶이 윤택해지고 비약적으로 발전했다.',
    recognizedText: '인가네 살미 윤태캐지고 비야그로 발쩌내따',
    score: 82,
    codaErrorsCount: 2,
    vowelErrorsCount: 1,
    explanation: '연음 규칙은 자연스럽게 구사했으나, "윤택해지고"의 종성(ㄱ) 격음화와 "발전했다"의 종성(ㄴ) 전설모음화에서 일부 음운 탈락이 관찰되었습니다.',
    advice: '중국어 모어 화자 특성상 한국어 불파음 종성(ㄱ, ㄷ, ㅂ)이 모음 앞에서 약화되는 경향이 있습니다. 종성을 끝까지 물고 닫는 연습을 추천합니다.',
    syllableResults: [
      { char: '인', recognizedChar: '인', status: 'match' },
      { char: '간', recognizedChar: '간', status: 'match' },
      { char: '의', recognizedChar: '에', status: 'match', tip: '조사 "의"는 [에]로 발음해도 표준 발음으로 인정됩니다.' },
      { char: '삶', recognizedChar: '살', status: 'coda_error', tip: '겹받침 "ㄹㅁ" 중 "ㅁ" 연음 [살미] 주의' },
      { char: '이', recognizedChar: '미', status: 'match' },
      { char: '윤', recognizedChar: '윤', status: 'match' },
      { char: '택', recognizedChar: '태', status: 'coda_error', tip: '종성 "ㄱ"과 초성 "ㅎ"이 축약되어 [태캐]로 강하게 발음되어야 합니다.' },
      { char: '해', recognizedChar: '캐', status: 'match' },
      { char: '지', recognizedChar: '지', status: 'match' },
      { char: '고', recognizedChar: '고', status: 'match' },
      { char: '비', recognizedChar: '비', status: 'match' },
      { char: '약', recognizedChar: '야', status: 'vowel_error', tip: '이중모음 "ㅑ" 발음 시 입술을 더 크게 벌려주세요.' },
      { char: '적', recognizedChar: '그', status: 'coda_error' },
      { char: '으', recognizedChar: '로', status: 'match' },
      { char: '로', recognizedChar: '로', status: 'match' },
      { char: '발', recognizedChar: '발', status: 'match' },
      { char: '전', recognizedChar: '전', status: 'match' },
      { char: '했', recognizedChar: '해', status: 'coda_error' },
      { char: '다', recognizedChar: '따', status: 'match' },
    ],
  },
  {
    id: 'sori_log_002',
    userId: 'usr_student_02',
    userName: '리하오 (李浩)',
    timestamp: '2024-10-14T14:45:00Z',
    targetSentence: '인주시의 주거비용은 6조 원으로 급증하여 개선 대책이 요구된다.',
    recognizedText: '인주시에 주거비용은 육쪼 워느로 급쯩하여 개선 대채기 요구된다',
    score: 88,
    codaErrorsCount: 1,
    vowelErrorsCount: 0,
    explanation: '"원으로 [워느로]" 연음과 숫자 "6조 [육쪼]" 경음화 발음이 매우 우수합니다. "급증 [급쯩]"에서 종성 비음화 타이밍만 살짝 보완하면 만점입니다.',
    advice: '받침 ㅂ 뒤의 ㅈ이 된소리 [ㅉ]로 바뀌는 사잇소리 현상을 아주 정확히 이해하고 있습니다.',
    syllableResults: [
      { char: '인', recognizedChar: '인', status: 'match' },
      { char: '주', recognizedChar: '주', status: 'match' },
      { char: '시', recognizedChar: '시', status: 'match' },
      { char: '의', recognizedChar: '에', status: 'match' },
      { char: '주', recognizedChar: '주', status: 'match' },
      { char: '거', recognizedChar: '거', status: 'match' },
      { char: '비', recognizedChar: '비', status: 'match' },
      { char: '용', recognizedChar: '용', status: 'match' },
      { char: '은', recognizedChar: '은', status: 'match' },
      { char: '육', recognizedChar: '육', status: 'match' },
      { char: '조', recognizedChar: '쪼', status: 'match' },
      { char: '원', recognizedChar: '워', status: 'match' },
      { char: '으', recognizedChar: '느', status: 'match' },
      { char: '로', recognizedChar: '로', status: 'match' },
      { char: '급', recognizedChar: '급', status: 'match' },
      { char: '증', recognizedChar: '쯩', status: 'match' },
      { char: '하', recognizedChar: '하', status: 'match' },
      { char: '여', recognizedChar: '여', status: 'match' },
      { char: '개', recognizedChar: '개', status: 'match' },
      { char: '선', recognizedChar: '선', status: 'match' },
      { char: '대', recognizedChar: '대', status: 'match' },
      { char: '책', recognizedChar: '채', status: 'coda_error', tip: '종성 "ㄱ" 연음 [대채기] 확인' },
      { char: '이', recognizedChar: '기', status: 'match' },
      { char: '요', recognizedChar: '요', status: 'match' },
      { char: '구', recognizedChar: '구', status: 'match' },
      { char: '된', recognizedChar: '된', status: 'match' },
      { char: '다', recognizedChar: '다', status: 'match' },
    ],
  },
];

// ==========================================
// 10. AI Education Needs Analysis & WTP Survey Corpus
// ==========================================
export const MOCK_SURVEY_RESPONSES: AiEducationSurveyResponse[] = [
  {
    responseId: 'srv_res_001',
    studentUid: 'usr_student_01',
    studentName: '왕웨이 (王伟)',
    studentEmail: 'wangwei@hanup.edu',
    nativeLanguage: 'zh-CN',
    submittedAt: '2024-10-14T10:15:00Z',
    aiPreferenceScore: 5,
    preferenceReasons: ['즉각적인 실시간 피드백', '틀려도 부끄럽지 않은 심리적 편안함', '모국어(중국어) 대조 오류 해설'],
    concernFactors: ['전문 시험 채점관과의 미세한 점수 차이 우려'],
    preferredInterventionTier: 'tier2_ai_human_review',
    wtpTier1AiOnly: '$10~$15',
    wtpTier2AiHumanReview: '$15~$30',
    wtpTier3AiLiveCoaching: '$30~$60',
    openFeedbackText: 'AI가 원고지 띄어쓰기와 중국어식 번역투를 초단위로 잡아줘서 좋습니다. 다만 중요한 54번 논술은 일주일에 한 번 정도 한국인 선생님이 맥락을 확인해주면 더 안심될 것 같습니다.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_002',
    studentUid: 'usr_student_02',
    studentName: '리하오 (李浩)',
    studentEmail: 'lihao.pku@gmail.com',
    nativeLanguage: 'zh-CN',
    submittedAt: '2024-10-14T14:20:00Z',
    aiPreferenceScore: 4,
    preferenceReasons: ['학원 대비 압도적인 가성비', '원하는 시간에 무제한 반복 연습'],
    concernFactors: ['인간적인 공감과 동기부여 부족'],
    preferredInterventionTier: 'tier1_ai_only',
    wtpTier1AiOnly: '$15 이상',
    wtpTier2AiHumanReview: '$15~$30',
    wtpTier3AiLiveCoaching: '$30 미만',
    openFeedbackText: '도서관에서 새벽에 공부할 때 즉각 피드백을 받을 수 있어서 최고입니다. 오답 노트와 발음 분석까지 하나로 묶여 있어 매우 효율적입니다.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_003',
    studentUid: 'usr_student_03',
    studentName: '응우옌 티 마이 (Nguyễn Thị Mai)',
    studentEmail: 'mai.nguyen@hanup.edu',
    nativeLanguage: 'vi-VN',
    submittedAt: '2024-10-14T16:05:00Z',
    aiPreferenceScore: 5,
    preferenceReasons: ['베트남어 해설 제공', '즉각적인 실시간 피드백', '발음 튜터 결합'],
    concernFactors: ['문맥에 따른 고급 관용표현의 정확도'],
    preferredInterventionTier: 'tier2_ai_human_review',
    wtpTier1AiOnly: '$5~$10',
    wtpTier2AiHumanReview: '$30~$50',
    wtpTier3AiLiveCoaching: '$60~$100',
    openFeedbackText: '베트남 학생들은 조사와 받침 발음에서 많이 헷갈리는데 소리튜터와 한업 AI 첨삭이 함께 연동되어 큰 도움이 됩니다. 인간 선생님의 주기적인 확인이 결합된 하이브리드 코스가 있으면 바로 결제하고 싶습니다.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_004',
    studentUid: 'usr_student_04',
    studentName: '사쿠라 켄지 (櫻井 健司)',
    studentEmail: 'kenji.sakurai@waseda.jp',
    nativeLanguage: 'ja-JP',
    submittedAt: '2024-10-15T09:30:00Z',
    aiPreferenceScore: 4,
    preferenceReasons: ['일본어 대조 문법 설명', '심리적 편안함', '시간 절약'],
    concernFactors: ['미세한 한국어 어감 뉘앙스 검증'],
    preferredInterventionTier: 'tier3_ai_group_lecture',
    wtpTier1AiOnly: '$10~$15',
    wtpTier2AiHumanReview: '$30~$50',
    wtpTier3AiLiveCoaching: '$30~$60',
    openFeedbackText: '일본인 학습자에게는 한자어와 조사 뉘앙스가 결정적인데 AI가 이를 비교 분석해 주는 점이 유익합니다. 격주로 진행되는 줌 특강이 있다면 참여 의사가 높습니다.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_005',
    studentUid: 'usr_student_05',
    studentName: '아웅 산 (Aung San)',
    studentEmail: 'aungsan.ygn@gmail.com',
    nativeLanguage: 'my-MM',
    submittedAt: '2024-10-15T11:45:00Z',
    aiPreferenceScore: 5,
    preferenceReasons: ['미얀마어 번역 지원', '저렴한 비용', '반복 연습 용이'],
    concernFactors: ['네트워크 속도 및 접속 환경'],
    preferredInterventionTier: 'tier1_ai_only',
    wtpTier1AiOnly: '$5 미만',
    wtpTier2AiHumanReview: '$15 미만',
    wtpTier3AiLiveCoaching: '$30 미만',
    openFeedbackText: '미얀마 현지에서는 원어민 선생님을 만나기 매우 어려운데 한업 앱으로 한국 대학 입학 준비를 할 수 있어 기쁩니다.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_006',
    studentUid: 'usr_student_06',
    studentName: '에밀리 존슨 (Emily Johnson)',
    studentEmail: 'emily.j@columbia.edu',
    nativeLanguage: 'en-US',
    submittedAt: '2024-10-15T13:10:00Z',
    aiPreferenceScore: 4,
    preferenceReasons: ['즉각적인 실시간 피드백', '체계적인 원고지 교정', '시간 독립적 학습'],
    concernFactors: ['AI 모델의 창의적 표현 이해 한계'],
    preferredInterventionTier: 'tier2_ai_human_review',
    wtpTier1AiOnly: '$15 이상',
    wtpTier2AiHumanReview: '$30~$50',
    wtpTier3AiLiveCoaching: '$60~$100',
    openFeedbackText: 'Great structured approach to TOPIK essay. AI catches Korean syntactic collocations accurately. Having human teacher review every 2 weeks is the sweet spot.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_007',
    studentUid: 'usr_student_07',
    studentName: '천징 (陈静)',
    studentEmail: 'chenjing99@163.com',
    nativeLanguage: 'zh-CN',
    submittedAt: '2024-10-15T14:50:00Z',
    aiPreferenceScore: 5,
    preferenceReasons: ['모국어 해설', '심리적 편안함', '가성비'],
    concernFactors: ['최신 시험 경향 반영 여부'],
    preferredInterventionTier: 'tier2_ai_human_review',
    wtpTier1AiOnly: '$10~$15',
    wtpTier2AiHumanReview: '$15~$30',
    wtpTier3AiLiveCoaching: '$30~$60',
    openFeedbackText: '중국인들이 자주 쓰는 번역투를 족집게처럼 집어내 줍니다. 교사의 최종 확인이 곁들여진다면 30달러 이상도 지불할 가치가 있습니다.',
    discountCouponCode: 'HANUP20WTP',
  },
  {
    responseId: 'srv_res_008',
    studentUid: 'usr_student_08',
    studentName: '린슈한 (林书涵)',
    studentEmail: 'shuhan.tw@gmail.com',
    nativeLanguage: 'zh-TW',
    submittedAt: '2024-10-15T15:30:00Z',
    aiPreferenceScore: 4,
    preferenceReasons: ['정확한 문법 분석', '즉각 피드백'],
    concernFactors: ['교사의 개별 상담 부재'],
    preferredInterventionTier: 'tier3_ai_group_lecture',
    wtpTier1AiOnly: '$10~$15',
    wtpTier2AiHumanReview: '$15~$30',
    wtpTier3AiLiveCoaching: '$60~$100',
    openFeedbackText: '학업 목표 달성을 위한 최적의 도구입니다. 줌 라이브 Q&A 세션이 월 2회 결합되면 이상적입니다.',
    discountCouponCode: 'HANUP20WTP',
  },
];

// ==========================================
// 11. Official Vetted Tasks (교사/학생 과제 은행)
// ==========================================
export const MOCK_VETTED_TASKS: HomeworkTask[] = [
  {
    id: 'task_vetted_01',
    title: '[공식 검증 #53] 국내 외국인 유학생 수 추이와 학위과정별 비율 분석 (300자)',
    taskType: 'topik_53_graph',
    targetLevel: 4,
    rubric: '서론(도입 문장 50자) -> 본론(증감 수치 및 역전 현상 150자) -> 결론(향후 추이 및 원인 100자)',
    isOfficialVetted: true,
    createdByRole: 'super_admin',
    assignedClassIds: ['class_topik_56_master'],
    dueDate: '2024-10-31',
    submissionsCount: 14,
    createdAt: '2024-10-01T00:00:00Z',
  },
  {
    id: 'task_vetted_02',
    title: '[공식 검증 #54] 디지털 전환 시대, 고령층 디지털 소외와 사회적 대책 (700자 논술)',
    taskType: 'topik_54_essay',
    targetLevel: 5,
    rubric: '서론(기술 양극화 현상) -> 본론(일상 불편 및 금융 배제 문제점) -> 결론(교육 지원 및 친화형 인터페이스 의무화)',
    isOfficialVetted: true,
    createdByRole: 'super_admin',
    assignedClassIds: ['class_topik_56_master', 'class_biz_writing'],
    dueDate: '2024-11-05',
    submissionsCount: 8,
    createdAt: '2024-10-05T00:00:00Z',
  },
  {
    id: 'task_vetted_03',
    title: '[공식 검증 클리닉] 동형이의 한자어 放心/安心, 交代/交替 문맥별 치환 30제',
    taskType: 'vocab_clinic',
    targetLevel: 3,
    rubric: '중국어 모어 간섭 어휘 뉘앙스 감별 및 빈칸 문장 완성',
    isOfficialVetted: true,
    createdByRole: 'super_admin',
    assignedClassIds: ['class_topik_56_master'],
    dueDate: '2024-10-25',
    submissionsCount: 22,
    createdAt: '2024-10-08T00:00:00Z',
  },
  {
    id: 'task_vetted_04',
    title: '[공식 검증 독해] 인공지능 저작권 판례와 창작의 경계 속독 퀴즈 (5급 기출 변형)',
    taskType: 'reading_quiz',
    targetLevel: 5,
    rubric: '핵심 주제 파악, 접속부사 문맥 완성, 빈칸 추론',
    isOfficialVetted: true,
    createdByRole: 'super_admin',
    assignedClassIds: ['class_biz_writing'],
    dueDate: '2024-10-28',
    submissionsCount: 19,
    createdAt: '2024-10-10T00:00:00Z',
  },
];

// ==========================================
// 12. Lv.2/Lv.3 Homework Credit Recharge Packs
// ==========================================
export const MOCK_CREDIT_PACKS: HomeworkCreditPack[] = [
  {
    id: 'pack_tutor_20',
    name: '교사용 숙제 AI 생성 20회 충전팩',
    targetRole: 'instructor',
    credits: 20,
    priceUsd: 9.9,
    priceKrw: 13900,
  },
  {
    id: 'pack_org_100',
    name: '기관용 숙제 AI 대량 생성 100회 충전팩',
    targetRole: 'org_admin',
    credits: 100,
    priceUsd: 39.0,
    priceKrw: 52000,
  },
];

