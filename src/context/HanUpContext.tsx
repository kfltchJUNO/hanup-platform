'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  UserProfile,
  Organization,
  AuthoringBlock,
  ItemBankQuestion,
  WritingSubmission,
  ROLE_DEFINITIONS,
  ClassGroup,
  PhonologyErrorLog,
  AiEducationSurveyResponse,
  HomeworkTask,
  HomeworkCreditPack,
  SeriesEnrollment,
  ChapterAccessStatus,
  UserNotificationSettings,
  BookCoverStyle,
  RubricBreakdown,
  RevisionMode,
  CompanionOcrBridge,
  StudyPhase,
  WritingSubmissionTelemetry,
} from '../types/hanup';
import {
  MOCK_USERS,
  MOCK_ORGS,
  MOCK_CLASSES,
  MOCK_AUTHORING_BLOCKS,
  MOCK_ITEM_BANK,
  MOCK_SUBMISSIONS,
  MOCK_PHONOLOGY_LOGS,
  MOCK_SURVEY_RESPONSES,
  MOCK_VETTED_TASKS,
  MOCK_CREDIT_PACKS,
} from '../mock/mockData';
import { SupportedLanguage } from '../lib/i18n';
import { getFirebaseAuth, logOut } from '../lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface HanUpContextType {
  // Role & Authentication State
  currentRole: UserRole;
  currentUser: UserProfile;
  switchRole: (role: UserRole) => void;
  currentOrg: Organization;
  organizations: Organization[];
  classes: ClassGroup[];

  // Firebase Google & Email Auth State
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  firebaseUser: FirebaseUser | null;
  isLoggedIn: boolean;
  handleLogout: () => Promise<void>;
  loginAsCustomUser: (userData: { email: string; name: string; targetLevel?: number }) => void;

  // 7 Background Variables Onboarding Modal
  isBackgroundModalOpen: boolean;
  openBackgroundModal: () => void;
  closeBackgroundModal: () => void;
  updateBackgroundVariables: (vars: Partial<UserProfile>) => void;

  // AI Education Survey (WTP & Needs Analysis)
  surveyResponses: AiEducationSurveyResponse[];
  submitSurveyResponse: (
    data: Omit<AiEducationSurveyResponse, 'responseId' | 'submittedAt'>
  ) => string;
  isSurveyModalOpen: boolean;
  openSurveyModal: () => void;
  closeSurveyModal: () => void;

  // UriBan & SoriTutor Multimodal Integration
  isUriBanEnabled: boolean;
  toggleUriBanEnabled: () => void;
  phonologyLogs: PhonologyErrorLog[];
  addPhonologyLog: (log: PhonologyErrorLog) => void;
  importUriBanPackage: (
    classes: ClassGroup[],
    submissions: WritingSubmission[]
  ) => { classesCount: number; submissionsCount: number };

  // App i18n
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  toggleLang: () => void;

  // Data Collections
  authoringBlocks: AuthoringBlock[];
  saveAuthoringBlock: (block: AuthoringBlock) => void;
  itemBank: ItemBankQuestion[];
  submissions: WritingSubmission[];
  addSubmission: (submission: WritingSubmission) => void;
  updateInstructorReview: (
    submissionId: string,
    teacherComment: string,
    finalScore: number,
    approvedAi: boolean,
    rubricBreakdown?: RubricBreakdown,
    audioMemoUrl?: string,
    audioDurationSec?: number
  ) => void;
  submitStudentRevision: (
    submissionId: string,
    revisedText: string,
    revisionMode?: RevisionMode
  ) => void;

  // IRB Ethics: 1-Click Opt-out & Rejoin
  optOutResearchConsent: () => void;
  rejoinResearchConsent: () => void;

  // PC + Mobile Dual Device Concurrent Sessions
  registerDeviceSession: (deviceType: 'desktop' | 'mobile', deviceName?: string) => void;

  // Companion Mobile OCR Bridge (PC + Mobile real-time beam)
  companionOcrBridge: CompanionOcrBridge | null;
  initCompanionOcr: (chapterId: string) => string;
  receiveCompanionOcr: (bridgeToken: string, text: string, confidence?: number, imageUrl?: string) => void;

  // Homework Tasks & Lv.2/Lv.3 Credit Packs
  vettedTasks: HomeworkTask[];
  homeworkCredits: number;
  creditPacks: HomeworkCreditPack[];
  createCustomHomeworkTask: (
    taskData: Omit<HomeworkTask, 'id' | 'createdAt' | 'submissionsCount'>
  ) => { success: boolean; message: string };
  rechargeHomeworkCredits: (creditsToAdd: number) => void;

  // Paywall & Gumroad Global Checkout & Cross Benefits
  isPaywallModalOpen: boolean;
  openPaywallModal: () => void;
  closePaywallModal: () => void;
  unlockFullPack: () => void;
  unlockProPass: () => void;
  unlockSingleSeries: (seriesId: string) => void;
  unlockGumroadPlan: (seriesIds: string[], validDays: number, planId?: string) => void;
  hasItemBankAccess: boolean;
  appliedCoupon: string | null;
  couponDiscountPercent: number;
  applyCoupon: (code: string) => { valid: boolean; discountPercent: number; message: string };
  removeCoupon: () => void;
  hasSoriTutorSub: boolean;
  verifySoriTutorSubscription: () => void;

  // AI & OCR Rate Limiting (Daily Quota)
  getDailyQuotaRemaining: () => {
    remainingAiGrade: number;
    remainingOcr: number;
    isUnlimited: boolean;
  };
  consumeAiGradeQuota: () => boolean;
  consumeOcrQuota: () => boolean;

  // Study Tools: Vocab Bookmark & Solved Items
  savedVocabs: string[];
  toggleSaveVocab: (word: string) => void;
  isVocabSaved: (word: string) => boolean;
  solvedItemIds: string[];
  recordSolvedItem: (itemId: string) => void;

  // Legal Policies Modal (Refund, Terms, Privacy, Support)
  isLegalModalOpen: boolean;
  legalModalTab: 'refund' | 'terms' | 'privacy' | 'support';
  openLegalModal: (tab?: 'refund' | 'terms' | 'privacy' | 'support') => void;
  closeLegalModal: () => void;

  // Drip Release & Course Expiration
  enrollments: Record<string, SeriesEnrollment>;
  checkChapterAccess: (
    seriesId: string,
    chapterId: string,
    chapterIndex: number
  ) => ChapterAccessStatus;
  markChapterCompleted: (seriesId: string, chapterId: string) => void;

  // Push & Email Notifications
  notificationSettings: UserNotificationSettings;
  isNotificationModalOpen: boolean;
  openNotificationModal: () => void;
  closeNotificationModal: () => void;
  updateNotificationSettings: (newSettings: Partial<UserNotificationSettings>) => void;

  // Book Covers & Publishing Style Designer (Lv.4 Studio Integration)
  bookCoverStyles: Record<string, BookCoverStyle>;
  updateBookCoverStyle: (seriesId: string, updates: Partial<BookCoverStyle>) => void;
  getBookCoverStyle: (seriesId: string) => BookCoverStyle;
}

export const INITIAL_BOOK_COVERS: Record<string, BookCoverStyle> = {
  hanup_topik_prep: {
    seriesId: 'hanup_topik_prep',
    themeColor: '#10b981',
    layoutStyle: 'center',
    titleKo: '한업 TOPIK 준비편',
    titleZh: '韩升 TOPIK 准备篇 (1~2级)',
    subtitleKo: '듣기·읽기 기초 집중 훈련 & 기본 어휘 300선',
    targetLevelText: '1~2급 초급',
    spineText: '한업 TOPIK 준비편 (1~2급) • 기초',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩12,000 / $10.00',
    finishType: 'matte',
    showQrCode: true,
  },
  hanup_topik_challenge: {
    seriesId: 'hanup_topik_challenge',
    themeColor: '#2563eb',
    layoutStyle: 'top',
    titleKo: '한업 TOPIK 도전편',
    titleZh: '韩升 TOPIK 挑战篇 (3~4级)',
    subtitleKo: '빈출 유형 빠른 풀이 비법 & 고빈도 어휘',
    targetLevelText: '3~4급 중급',
    spineText: '한업 TOPIK 도전편 (3~4급) • 유형',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩18,000 / $16.00',
    finishType: 'glossy',
    showQrCode: true,
  },
  hanup_topik_master: {
    seriesId: 'hanup_topik_master',
    themeColor: '#4f46e5',
    layoutStyle: 'top',
    titleKo: '한업 TOPIK 완성편',
    titleZh: '韩升 TOPIK 强化完成篇 (4~6级)',
    subtitleKo: '쓰기 비중 강화 & 캠퍼스 학업 생존 TIP',
    targetLevelText: '4~6급 고급',
    spineText: '한업 TOPIK 완성편 (4~6급) • 심화',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩24,000 / $21.00',
    finishType: 'leather',
    showQrCode: true,
  },
  hanup_topik_53_formula: {
    seriesId: 'hanup_topik_writing53',
    themeColor: '#0284c7',
    layoutStyle: 'left',
    titleKo: '쓰기 53번 공식집 특강',
    titleZh: 'TOPIK 53题万能公式特训 (4讲)',
    subtitleKo: '도표·자료 분석 200–300자 원고지 & SVG 실전',
    targetLevelText: '3–6급 공통',
    spineText: '쓰기 53번 공식집 특강 • 4강',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩11,000 / $9.90',
    finishType: 'matte',
    showQrCode: true,
  },
  hanup_topik_writing53: {
    seriesId: 'hanup_topik_writing53',
    themeColor: '#0284c7',
    layoutStyle: 'left',
    titleKo: '쓰기 53번 공식집 특강',
    titleZh: 'TOPIK 53题万能公式特训 (4讲)',
    subtitleKo: '도표·자료 분석 200–300자 원고지 & SVG 실전',
    targetLevelText: '3–6급 공통',
    spineText: '쓰기 53번 공식집 특강 • 4강',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩11,000 / $9.90',
    finishType: 'matte',
    showQrCode: true,
  },
  hanup_life_step1: {
    seriesId: 'hanup_life_step1',
    themeColor: '#d97706',
    layoutStyle: 'center',
    titleKo: '생활한국어 Step 1: 첫걸음',
    titleZh: '生活韩国语 第一步: 零基础起步',
    subtitleKo: '한글 자모 40자 완전 정복 & 발음 클리닉',
    targetLevelText: '입문/왕초보',
    spineText: '생활한국어 Step 1: 첫걸음 • 자모 40자',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩10,000 / $8.00',
    finishType: 'matte',
    showQrCode: true,
  },
  hanup_life_step2: {
    seriesId: 'hanup_life_step2',
    themeColor: '#e11d48',
    layoutStyle: 'top',
    titleKo: '생활한국어 Step 2: 동네 한 바퀴',
    titleZh: '生活韩国语 第二步: 街区日常',
    subtitleKo: '카페·식당·교통 생존 생활 회화 12강',
    targetLevelText: '초급 회화',
    spineText: '생활한국어 Step 2: 동네 한 바퀴 • 일상',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩15,000 / $13.00',
    finishType: 'glossy',
    showQrCode: true,
  },
  hanup_life_step3: {
    seriesId: 'hanup_life_step3',
    themeColor: '#0d9488',
    layoutStyle: 'left',
    titleKo: '생활한국어 Step 3: 단짝 친구',
    titleZh: '生活韩国语 第三步: 知心好友',
    subtitleKo: '감정 표현·취미·자연스러운 스몰토크 12강',
    targetLevelText: '중급 회화',
    spineText: '생활한국어 Step 3: 단짝 친구 • 교우',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩16,000 / $14.00',
    finishType: 'matte',
    showQrCode: true,
  },
  hanup_life_step4: {
    seriesId: 'hanup_life_step4',
    themeColor: '#334155',
    layoutStyle: 'center',
    titleKo: '생활한국어 Step 4: 프로 한국살이',
    titleZh: '生活韩国语 第四步: 韩国职场生存',
    subtitleKo: '부동산·병원·공공기관 & 직장 비즈니스 18강',
    targetLevelText: '고급 실전',
    spineText: '생활한국어 Step 4: 프로 한국살이 • 비즈니스',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩20,000 / $17.50',
    finishType: 'leather',
    showQrCode: true,
  },
  track_b_step1: {
    seriesId: 'track_b_step1',
    themeColor: '#1e3a8a',
    layoutStyle: 'top',
    titleKo: '아카데믹 논증 1: 가치 위계와 청중론',
    titleZh: '学术论证 1: 价值位阶与受众论',
    subtitleKo: '딜레마 분석 & 복합 청중 설득 기법 (Unit 1~4)',
    targetLevelText: '학부·대학원 입문',
    spineText: '아카데믹 논증 1: 가치 위계와 청중론',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩22,000 / $19.00',
    finishType: 'matte',
    showQrCode: true,
  },
  track_b_step2: {
    seriesId: 'track_b_step2',
    themeColor: '#047857',
    layoutStyle: 'center',
    titleKo: '아카데믹 논증 2: 툴민 3요소 C-D-W 체화',
    titleZh: '学术论证 2: 图尔敏三要素C-D-W实践',
    subtitleKo: '주장·자료·정당화 연결과 20칸 원고지 집필 (Unit 5~8)',
    targetLevelText: '학부 2~4학년',
    spineText: '아카데믹 논증 2: 툴민 3요소 C-D-W 체화',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩22,000 / $19.00',
    finishType: 'glossy',
    showQrCode: true,
  },
  track_b_step3: {
    seriesId: 'track_b_step3',
    themeColor: '#991b1b',
    layoutStyle: 'left',
    titleKo: '아카데믹 논증 3: 악마의 대변인 비판 공박',
    titleZh: '学术论证 3: 魔鬼代言人批判驳斥',
    subtitleKo: '반론(R)과 조건(Q), 페렐만식 개념 분리 (Unit 9~12)',
    targetLevelText: '학부 고학년·석사',
    spineText: '아카데믹 논증 3: 악마의 대변인 비판 공박',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩25,000 / $22.00',
    finishType: 'matte',
    showQrCode: true,
  },
  track_b_step4: {
    seriesId: 'track_b_step4',
    themeColor: '#581c87',
    layoutStyle: 'top',
    titleKo: '아카데믹 논증 4: 소논문 서론 & 비판적 서평',
    titleZh: '学术论证 4: 小论文绪论与批判性书评',
    subtitleKo: '학술 장르 브리지 & SSCI/KCI 논문 실전 완성 (Unit 13~16)',
    targetLevelText: '석·박사 학위 과정',
    spineText: '아카데믹 논증 4: 소논문 서론 & 비판적 서평',
    authorText: '한업 한국어교육연구소 기획·집필',
    publisherText: '도서출판 한업 (HanUp Publishing)',
    isbnCode: '',
    barcodePrice: '₩28,000 / $25.00',
    finishType: 'leather',
    showQrCode: true,
  },
};

const HanUpContext = createContext<HanUpContextType | undefined>(undefined);

export const isMasterEmail = (email?: string): boolean => {
  if (!email) return false;
  const clean = email.toLowerCase().trim();
  return clean === 'ot.helper7@gmail.com' || clean === 'ot.helper7@gamil.com';
};

export function HanUpProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_USERS.student);
  const [lang, setLang] = useState<SupportedLanguage>('ko');
  const [isPaywallModalOpen, setIsPaywallModalOpen] = useState(false);
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<'refund' | 'terms' | 'privacy' | 'support'>('refund');

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Book Covers & Publishing Style Designer (Lv.4 Studio Integration)
  const [bookCoverStyles, setBookCoverStyles] = useState<Record<string, BookCoverStyle>>(INITIAL_BOOK_COVERS);

  const updateBookCoverStyle = (seriesId: string, updates: Partial<BookCoverStyle>) => {
    setBookCoverStyles((prev) => {
      const current = prev[seriesId] || INITIAL_BOOK_COVERS[seriesId] || {
        seriesId,
        themeColor: '#10b981',
        layoutStyle: 'center' as const,
        titleKo: '한업 한국어',
        subtitleKo: '',
        targetLevelText: '',
        authorText: '한업 한국어교육연구소',
        publisherText: '도서출판 한업',
        isbnCode: '',
        barcodePrice: '₩14,000',
        finishType: 'matte' as const,
        showQrCode: true,
      };
      return {
        ...prev,
        [seriesId]: {
          ...current,
          ...updates,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const getBookCoverStyle = (seriesId: string): BookCoverStyle => {
    return bookCoverStyles[seriesId] || INITIAL_BOOK_COVERS[seriesId] || {
      seriesId,
      themeColor: '#10b981',
      layoutStyle: 'center',
      titleKo: '한업 한국어',
      subtitleKo: '',
      targetLevelText: '',
      authorText: '한업 한국어교육연구소',
      publisherText: '도서출판 한업',
      isbnCode: '',
      barcodePrice: '₩14,000',
      finishType: 'matte',
      showQrCode: true,
    };
  };

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        setIsLoggedIn(true);
        const isMaster = isMasterEmail(user.email || '');
        setCurrentUser((prev) => ({
          ...prev,
          uid: user.uid,
          name: user.displayName || user.email?.split('@')[0] || (isMaster ? '한업 대표 관리자' : prev.name),
          email: user.email || prev.email,
          avatarUrl: user.photoURL || undefined,
          role: isMaster ? 'super_admin' : (prev.role === 'super_admin' ? 'student' : prev.role),
          homeworkCredits: isMaster ? 9999 : prev.homeworkCredits,
        }));
        if (isMaster) {
          setCurrentRole('super_admin');
        }
      } else {
        setIsLoggedIn(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const handleLogout = async () => {
    await logOut();
    setFirebaseUser(null);
    setIsLoggedIn(false);
    setCurrentRole('student');
    setCurrentUser(MOCK_USERS.student);
  };

  const loginAsCustomUser = (userData: { email: string; name: string; targetLevel?: number }) => {
    setIsLoggedIn(true);
    const isMaster = isMasterEmail(userData.email);
    setCurrentUser((prev) => ({
      ...prev,
      uid: `user_${Date.now()}`,
      name: userData.name || (isMaster ? '한업 대표 관리자' : userData.email.split('@')[0]),
      email: userData.email,
      role: isMaster ? 'super_admin' : (prev.role === 'super_admin' ? 'student' : prev.role),
      targetTopikLevel: userData.targetLevel || prev.targetTopikLevel,
      homeworkCredits: isMaster ? 9999 : prev.homeworkCredits,
    }));
    if (isMaster) {
      setCurrentRole('super_admin');
    }
    closeAuthModal();
  };

  const openLegalModal = (tab: 'refund' | 'terms' | 'privacy' | 'support' = 'refund') => {
    setLegalModalTab(tab);
    setIsLegalModalOpen(true);
  };
  const closeLegalModal = () => setIsLegalModalOpen(false);

  // Default Initial Enrollments: Empty for guests/non-admin users (Chapter 1 partial preview only until enrolled)
  const [enrollments, setEnrollments] = useState<Record<string, SeriesEnrollment>>({});

  // Hydrate verified Gumroad enrollments from localStorage on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hanup_gumroad_enrollments_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setEnrollments(parsed);
        }
      }
    } catch {
      // ignore invalid JSON
    }
  }, []);

  // Notification Settings State (Push, Email, Marketing/Surprise Coupon Consent)
  const [notificationSettings, setNotificationSettings] = useState<UserNotificationSettings>({
    webPushEnabled: false,
    emailReminderEnabled: true,
    marketingConsent: true,
    studyReminderTime: '20:00',
    reminderDays: ['mon', 'wed', 'fri'],
  });

  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const openNotificationModal = () => setIsNotificationModalOpen(true);
  const closeNotificationModal = () => setIsNotificationModalOpen(false);

  const updateNotificationSettings = (newSettings: Partial<UserNotificationSettings>) => {
    setNotificationSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const getRequiredDripDay = (seriesId: string, index: number) => {
    if (index === 0) return 1;
    if (seriesId === 'hanup_topik_prep' || seriesId === 'hanup_topik_challenge' || seriesId === 'hanup_topik_master') {
      const schedule = [1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26];
      return schedule[index] || index * 2 + 1;
    }
    return Math.floor(index * 2.3) + 1;
  };

  const checkChapterAccess = (
    seriesId: string,
    chapterId: string,
    chapterIndex: number
  ): ChapterAccessStatus => {
    // 1. 공식 관리자 계정(ot.helper7@gmail.com)은 학생 화면 테스트를 위해 전 강좌·전 차시 100% 해금!
    const activeEmail = firebaseUser?.email || currentUser.email || '';
    if (isMasterEmail(activeEmail)) {
      return {
        chapterId,
        isUnlocked: true,
        isCompleted: false,
        isPreviewOnly: false,
        isAdminUnlocked: true,
        daysRemainingInCourse: 999,
      };
    }

    // 2. 일반(비관리자) 계정: 정식 수강 등록(결제) 여부 확인
    const enrollment = enrollments[seriesId];
    if (!enrollment) {
      // 미결제 일반 계정은 모든 시리즈에서 오직 [1과(chapterIndex === 0)]의 일부 맛보기만 허용!
      if (chapterIndex === 0) {
        return {
          chapterId,
          isUnlocked: true,
          isCompleted: false,
          isPreviewOnly: true,
          isAdminUnlocked: false,
          daysRemainingInCourse: 0,
        };
      }
      // 2과 이후(chapterIndex >= 1)는 완전 잠금
      return {
        chapterId,
        isUnlocked: false,
        isCompleted: false,
        isPreviewOnly: false,
        isAdminUnlocked: false,
        lockReason: 'unpurchased',
      };
    }

    const enrolledAt = new Date(enrollment.enrolledAt).getTime();
    // Default 2X validity period: 60 days for 4-week 12-chapter courses, 28 days for short courses
    const defaultValidityDays =
      seriesId.includes('prep') || seriesId.includes('challenge') || seriesId.includes('master')
        ? 60
        : 28;
    const expiresAt = enrollment.expiresAt
      ? new Date(enrollment.expiresAt).getTime()
      : enrolledAt + defaultValidityDays * 86400000;
    const now = Date.now();

    // 3. Check Course Expiration (Sunset Policy)
    if (now > expiresAt) {
      return {
        chapterId,
        isUnlocked: false,
        isCompleted: false,
        isPreviewOnly: false,
        lockReason: 'course_expired',
        daysRemainingInCourse: 0,
      };
    }

    const daysRemaining = Math.max(0, Math.ceil((expiresAt - now) / 86400000));
    const completedList = enrollment.completedChapterIds || [];
    const isCompleted = completedList.includes(chapterId);

    // First chapter is always unlocked for enrolled students
    if (chapterIndex === 0) {
      return {
        chapterId,
        isUnlocked: true,
        isCompleted,
        isPreviewOnly: false,
        daysRemainingInCourse: daysRemaining,
      };
    }

    // 4. Condition 1: Prerequisite Chapter Completed
    const hasCompletedPrereq = completedList.length >= chapterIndex;
    if (!hasCompletedPrereq) {
      return {
        chapterId,
        isUnlocked: false,
        isCompleted: false,
        isPreviewOnly: false,
        lockReason: 'prerequisite_incomplete',
        daysRemainingInCourse: daysRemaining,
      };
    }

    // 5. Condition 2: Drip Release Date Reached
    const daysPassed = Math.floor((now - enrolledAt) / 86400000) + 1;
    const requiredDay = getRequiredDripDay(seriesId, chapterIndex);
    if (daysPassed < requiredDay) {
      const unlockDate = new Date(enrolledAt + (requiredDay - 1) * 86400000).toLocaleDateString('ko-KR');
      return {
        chapterId,
        isUnlocked: false,
        isCompleted: false,
        isPreviewOnly: false,
        lockReason: 'drip_date_not_reached',
        unlockDate,
        daysRemainingInCourse: daysRemaining,
      };
    }

    return {
      chapterId,
      isUnlocked: true,
      isCompleted,
      isPreviewOnly: false,
      daysRemainingInCourse: daysRemaining,
    };
  };

  const markChapterCompleted = (seriesId: string, chapterId: string) => {
    setEnrollments((prev) => {
      const existing = prev[seriesId];
      // Do not auto-enroll unpurchased preview users when they interact with Chapter 1 preview
      if (!existing) return prev;
      if (existing.completedChapterIds.includes(chapterId)) return prev;
      return {
        ...prev,
        [seriesId]: {
          ...existing,
          completedChapterIds: [...existing.completedChapterIds, chapterId],
        },
      };
    });
  };

  // In-memory Master Stores
  const [organizations] = useState<Organization[]>(MOCK_ORGS);
  const [classes, setClasses] = useState<ClassGroup[]>(MOCK_CLASSES);
  const [authoringBlocks, setAuthoringBlocks] = useState<AuthoringBlock[]>(MOCK_AUTHORING_BLOCKS);
  const [itemBank] = useState<ItemBankQuestion[]>(MOCK_ITEM_BANK);
  const [submissions, setSubmissions] = useState<WritingSubmission[]>(MOCK_SUBMISSIONS);
  const [phonologyLogs, setPhonologyLogs] = useState<PhonologyErrorLog[]>(MOCK_PHONOLOGY_LOGS);

  // Hydrate ONLY admin-edited textbook overrides (lightweight v3 + legacy v2 fallback) and sync across tabs
  useEffect(() => {
    const hydrateAuthoringOverrides = () => {
      try {
        const rawV3 = localStorage.getItem('hanup_authoring_overrides_v3');
        const rawV2 = !rawV3 ? localStorage.getItem('hanup_authoring_blocks_v2') : null;
        const raw = rawV3 || rawV2;
        if (!raw) return;
        const parsed = JSON.parse(raw);
        const overrideList: AuthoringBlock[] = Array.isArray(parsed)
          ? parsed
          : parsed && typeof parsed === 'object'
            ? Object.values(parsed)
            : [];
        if (overrideList.length > 0) {
          setAuthoringBlocks((prev) => {
            const byChapter = new Map<string, AuthoringBlock>();
            prev.forEach((b) => byChapter.set(b.chapterId || b.blockId, b));
            overrideList.forEach((b) => {
              if (b && (b.chapterId || b.blockId)) {
                byChapter.set(b.chapterId || b.blockId, b);
              }
            });
            return Array.from(byChapter.values());
          });
        }
      } catch {
        // ignore storage parse error
      }
    };

    hydrateAuthoringOverrides();
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'hanup_authoring_overrides_v3') {
        hydrateAuthoringOverrides();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Background Onboarding Modal State
  const [isBackgroundModalOpen, setIsBackgroundModalOpen] = useState(false);
  const openBackgroundModal = () => setIsBackgroundModalOpen(true);
  const closeBackgroundModal = () => setIsBackgroundModalOpen(false);
  const updateBackgroundVariables = (vars: Partial<UserProfile>) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...vars,
    }));
  };

  // AI Education Survey (WTP & Needs Analysis) State
  const [surveyResponses, setSurveyResponses] = useState<AiEducationSurveyResponse[]>(MOCK_SURVEY_RESPONSES);
  const [isSurveyModalOpen, setIsSurveyModalOpen] = useState(false);
  const openSurveyModal = () => setIsSurveyModalOpen(true);
  const closeSurveyModal = () => setIsSurveyModalOpen(false);

  const submitSurveyResponse = (
    data: Omit<AiEducationSurveyResponse, 'responseId' | 'submittedAt'>
  ): string => {
    const couponCode = 'HANUP20WTP';
    const newResponse: AiEducationSurveyResponse = {
      ...data,
      responseId: `srv_res_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      discountCouponCode: couponCode,
    };
    setSurveyResponses((prev) => [newResponse, ...prev]);
    // Automatically apply 20% coupon
    setAppliedCoupon(couponCode);
    setCouponDiscountPercent(20);
    return couponCode;
  };

  // UriBan On-Demand Toggle State (default collapsed / false)
  const [isUriBanEnabled, setIsUriBanEnabled] = useState(false);
  const toggleUriBanEnabled = () => setIsUriBanEnabled((prev) => !prev);

  // Homework Tasks & Lv.2/Lv.3 Credit State
  const [vettedTasks, setVettedTasks] = useState<HomeworkTask[]>(MOCK_VETTED_TASKS);
  const [creditPacks] = useState<HomeworkCreditPack[]>(MOCK_CREDIT_PACKS);
  const homeworkCredits = currentUser.homeworkCredits ?? (currentUser.role === 'instructor' ? 10 : currentUser.role === 'org_admin' ? 50 : 0);

  const createCustomHomeworkTask = (
    taskData: Omit<HomeworkTask, 'id' | 'createdAt' | 'submissionsCount'>
  ) => {
    if (currentUser.role === 'student') {
      return { success: false, message: '학생 권한(Lv.1)은 과제를 임의 생성할 수 없습니다. 공식 검증 과제 또는 교사 배정 과제를 선택해 주세요.' };
    }
    if (homeworkCredits <= 0) {
      return { success: false, message: '숙제 AI 생성 크레딧이 부족합니다. 충전팩을 구매해 주세요.' };
    }
    const newTask: HomeworkTask = {
      ...taskData,
      id: `task_custom_${Date.now()}`,
      submissionsCount: 0,
      createdAt: new Date().toISOString(),
    };
    setVettedTasks((prev) => [newTask, ...prev]);
    setCurrentUser((prev) => ({
      ...prev,
      homeworkCredits: Math.max(0, (prev.homeworkCredits ?? 10) - 1),
    }));
    return { success: true, message: '맞춤형 AI 숙제가 성공적으로 발행되고 1 크레딧이 차감되었습니다.' };
  };

  const rechargeHomeworkCredits = (creditsToAdd: number) => {
    setCurrentUser((prev) => ({
      ...prev,
      homeworkCredits: (prev.homeworkCredits ?? 0) + creditsToAdd,
    }));
  };

  // Lemon Squeezy Coupons & Sori Tutor Cross-Benefits
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscountPercent, setCouponDiscountPercent] = useState<number>(0);
  const hasSoriTutorSub = Boolean(currentUser.hasSoriTutorSub);

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'HANUP20WTP' || cleanCode === 'SORI20' || cleanCode === 'WELCOME20') {
      setAppliedCoupon(cleanCode);
      setCouponDiscountPercent(20);
      return { valid: true, discountPercent: 20, message: '20% 할인 쿠폰이 성공적으로 적용되었습니다!' };
    }
    return { valid: false, discountPercent: 0, message: '유효하지 않거나 만료된 쿠폰 코드입니다.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscountPercent(0);
  };

  const verifySoriTutorSubscription = () => {
    setCurrentUser((prev) => ({
      ...prev,
      hasSoriTutorSub: true,
      unlockedSeriesIds: Array.from(new Set([...(prev.unlockedSeriesIds || []), 'hanup_topik_prep', 'hanup_life_step1'])),
    }));
  };

  const unlockSingleSeries = (seriesId: string) => {
    setCurrentUser((prev) => ({
      ...prev,
      unlockedSeriesIds: Array.from(new Set([...(prev.unlockedSeriesIds || []), seriesId])),
    }));
    const validDays = seriesId.includes('challenge') || seriesId.includes('master') ? 60 : 28;
    setEnrollments((prev) => ({
      ...prev,
      [seriesId]: {
        seriesId,
        enrolledAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + validDays * 86400000).toISOString(),
        completedChapterIds: [],
      },
    }));
  };

  // Sori Tutor Phonology Log & Radar sync
  const addPhonologyLog = (log: PhonologyErrorLog) => {
    setPhonologyLogs((prev) => [log, ...prev]);
    // Dynamically update current student radar score for listening & pronunciation inference
    setCurrentUser((prev) => {
      if (!prev.skillRadar) return prev;
      const updatedListening = Math.min(
        100,
        Math.max(40, Math.round(prev.skillRadar.listeningInference * 0.6 + log.score * 0.4))
      );
      return {
        ...prev,
        skillRadar: {
          ...prev.skillRadar,
          listeningInference: updatedListening,
        },
      };
    });
  };

  // UriBan Bi-directional Package Import
  const importUriBanPackage = (
    newClasses: ClassGroup[],
    newSubmissions: WritingSubmission[]
  ) => {
    setClasses((prev) => {
      const existingIds = new Set(prev.map((c) => c.classId));
      const toAdd = newClasses.filter((c) => !existingIds.has(c.classId));
      return [...prev, ...toAdd];
    });
    setSubmissions((prev) => {
      const existingIds = new Set(prev.map((s) => s.submissionId));
      const toAdd = newSubmissions.filter((s) => !existingIds.has(s.submissionId));
      return [...toAdd, ...prev];
    });
    return { classesCount: newClasses.length, submissionsCount: newSubmissions.length };
  };

  // Switch role handler (Lv.4 super_admin is strictly reserved for ot.helper7@gmail.com)
  const switchRole = (role: UserRole) => {
    if (role === 'super_admin' && !isMasterEmail(currentUser.email)) {
      alert('Lv.4(한업 본사 마스터)는 공식 관리자 계정(ot.helper7@gmail.com) 전용 권한입니다.');
      return;
    }
    setCurrentRole(role);
    if (MOCK_USERS[role]) {
      const template = MOCK_USERS[role];
      setCurrentUser((prev) => ({
        ...template,
        name: firebaseUser?.displayName || (isLoggedIn ? prev.name : template.name),
        email: firebaseUser?.email || (isLoggedIn ? prev.email : template.email),
        avatarUrl: firebaseUser?.photoURL || (isLoggedIn ? prev.avatarUrl : template.avatarUrl),
      }));
    }
  };

  const toggleLang = () => {
    const list: SupportedLanguage[] = ['ko', 'en', 'ja', 'zh', 'vi', 'my'];
    const nextIdx = (list.indexOf(lang) + 1) % list.length;
    setLang(list[nextIdx]);
  };

  // Find organization of current user
  const currentOrg =
    organizations.find((org) => org.orgId === currentUser.orgId) || organizations[0];

  // Save/Update authoring block (Lv.4 Textbook Editor & Studio) — store ONLY edited overrides in lightweight localStorage!
  const saveAuthoringBlock = (block: AuthoringBlock) => {
    setAuthoringBlocks((prev) => {
      const existsIndex = prev.findIndex(
        (b) => (block.chapterId && b.chapterId === block.chapterId) || b.blockId === block.blockId
      );
      let nextList: AuthoringBlock[];
      if (existsIndex >= 0) {
        nextList = [...prev];
        nextList[existsIndex] = block;
      } else {
        nextList = [block, ...prev];
      }
      return nextList;
    });

    try {
      const raw = localStorage.getItem('hanup_authoring_overrides_v3');
      const map: Record<string, AuthoringBlock> = raw ? JSON.parse(raw) : {};
      const key = block.chapterId || block.blockId;
      map[key] = block;
      // Remove bloated legacy v2 key if present so quota is always clean
      localStorage.removeItem('hanup_authoring_blocks_v2');
      localStorage.setItem('hanup_authoring_overrides_v3', JSON.stringify(map));
    } catch {
      // ignore storage quota errors
    }
  };

  // Add submission (Student Draft)
  const addSubmission = (sub: WritingSubmission) => {
    setSubmissions((prev) => [sub, ...prev]);
  };

  // Instructor 2nd Review (Human-in-the-Loop)
  const updateInstructorReview = (
    submissionId: string,
    teacherComment: string,
    finalScore: number,
    approvedAi: boolean,
    rubricBreakdown?: RubricBreakdown,
    audioMemoUrl?: string,
    audioDurationSec?: number
  ) => {
    setSubmissions((prev) =>
      prev.map((sub) => {
        if (sub.submissionId === submissionId) {
          const is53 = sub.taskType === 'topik_53_graph';
          const maxScore = is53 ? 30 : 50;
          return {
            ...sub,
            instructorFeedback: {
              instructorId: currentUser.uid,
              instructorName: currentUser.name,
              approvedAiFeedback: approvedAi,
              teacherComment,
              finalScore,
              maxScore,
              rubricBreakdown: rubricBreakdown || {
                taskPerformance: is53 ? Math.round(finalScore * (7 / 30)) : Math.round(finalScore * (12 / 50)),
                textStructure: is53 ? Math.round(finalScore * (7 / 30)) : Math.round(finalScore * (12 / 50)),
                languageUsage: is53 ? Math.max(0, finalScore - Math.round(finalScore * (14 / 30))) : Math.max(0, finalScore - Math.round(finalScore * (24 / 50))),
                maxScore,
                totalCompositeMaxScore: 80,
              },
              audioMemoUrl,
              audioDurationSec,
              reviewedAt: new Date().toISOString(),
            },
          };
        }
        return sub;
      })
    );
  };

  // Student Revision Submission (Corpus Final Stage with Revision Mode)
  const submitStudentRevision = (
    submissionId: string,
    revisedText: string,
    revisionMode: RevisionMode = 'open_feedback'
  ) => {
    setSubmissions((prev) =>
      prev.map((sub) => {
        if (sub.submissionId === submissionId) {
          return {
            ...sub,
            revisedDraft: revisedText,
            revisedAt: new Date().toISOString(),
            revisionMode,
            studyPhase: 'immediate_revision',
          };
        }
        return sub;
      })
    );
  };

  // 🛡️ IRB Ethics: 1-Click Opt-out & Rejoin
  const optOutResearchConsent = () => {
    setCurrentUser((prev) => ({
      ...prev,
      researchConsent: false,
      isWithdrawn: true,
      withdrawnAt: new Date().toISOString(),
    }));
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.uid === currentUser.uid
          ? { ...sub, researchConsent: false, isWithdrawn: true }
          : sub
      )
    );
  };

  const rejoinResearchConsent = () => {
    setCurrentUser((prev) => ({
      ...prev,
      researchConsent: true,
      isWithdrawn: false,
      withdrawnAt: undefined,
    }));
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.uid === currentUser.uid
          ? { ...sub, researchConsent: true, isWithdrawn: false }
          : sub
      )
    );
  };

  // 📱 PC + Mobile Dual Device Concurrent Sessions
  const registerDeviceSession = (
    deviceType: 'desktop' | 'mobile',
    deviceName?: string
  ) => {
    setCurrentUser((prev) => {
      const existing = prev.activeDevices || [];
      const filtered = existing.filter((d) => d.deviceType !== deviceType);
      const updated = [
        ...filtered,
        {
          deviceType,
          deviceName:
            deviceName ||
            (deviceType === 'desktop'
              ? 'PC 데스크톱 (Chrome)'
              : '스마트폰 모바일 브라우저'),
          lastActiveAt: new Date().toISOString(),
          ipMasked: '211.***.***.12',
        },
      ];
      return { ...prev, activeDevices: updated };
    });
  };

  // 📷 Companion Mobile OCR Bridge State
  const [companionOcrBridge, setCompanionOcrBridge] = useState<CompanionOcrBridge | null>(null);

  const initCompanionOcr = (chapterId: string): string => {
    const token = `bridge_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const newBridge: CompanionOcrBridge = {
      bridgeToken: token,
      chapterId,
      status: 'waiting',
      timestamp: Date.now(),
    };
    setCompanionOcrBridge(newBridge);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`hanup_companion_${token}`, JSON.stringify(newBridge));
    }
    return token;
  };

  const receiveCompanionOcr = (
    bridgeToken: string,
    text: string,
    confidence: number = 98.4,
    imageUrl?: string
  ) => {
    const updatedBridge: CompanionOcrBridge = {
      bridgeToken,
      chapterId: companionOcrBridge?.chapterId || '',
      status: 'completed',
      extractedText: text,
      confidence,
      imageUrl,
      timestamp: Date.now(),
    };
    setCompanionOcrBridge(updatedBridge);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`hanup_companion_${bridgeToken}`, JSON.stringify(updatedBridge));
    }
  };

  // Paywall unlock mockup
  const openPaywallModal = () => setIsPaywallModalOpen(true);
  const closePaywallModal = () => setIsPaywallModalOpen(false);
  const unlockFullPack = () => {
    setCurrentUser((prev) => ({
      ...prev,
      subscriptionTier: 'clinic_pack',
    }));
    setIsPaywallModalOpen(false);
  };
  const unlockProPass = () => {
    setCurrentUser((prev) => ({
      ...prev,
      subscriptionTier: 'hanup_pro_pass',
    }));
    setIsPaywallModalOpen(false);
  };

  const unlockGumroadPlan = (seriesIds: string[], validDays: number, planId?: string) => {
    const nowIso = new Date().toISOString();
    const expiresIso = new Date(Date.now() + Math.max(7, validDays) * 86400000).toISOString();

    setCurrentUser((prev) => {
      let nextTier = prev.subscriptionTier;
      if (planId === 'pro_monthly' || planId === 'pass_60d') {
        nextTier = 'hanup_pro_pass';
      } else if (planId === 'item_bank' && nextTier === 'free') {
        nextTier = 'clinic_pack';
      }
      return {
        ...prev,
        subscriptionTier: nextTier,
        unlockedSeriesIds: Array.from(new Set([...(prev.unlockedSeriesIds || []), ...seriesIds])),
      };
    });

    setEnrollments((prev) => {
      const next: Record<string, SeriesEnrollment> = { ...prev };
      seriesIds.forEach((sid) => {
        next[sid] = {
          seriesId: sid,
          enrolledAt: prev[sid]?.enrolledAt || nowIso,
          expiresAt: expiresIso,
          completedChapterIds: prev[sid]?.completedChapterIds || [],
        };
      });
      try {
        localStorage.setItem('hanup_gumroad_enrollments_v1', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });

    setIsPaywallModalOpen(false);
  };

  // Check if user has unlocked the paid TOPIK Item Bank (138 items)
  const hasItemBankAccess = (() => {
    const activeEmail = firebaseUser?.email || currentUser.email || '';
    if (isMasterEmail(activeEmail)) return true;
    if (currentUser.subscriptionTier === 'hanup_pro_pass' || currentUser.subscriptionTier === 'clinic_pack') {
      return true;
    }
    const itemBankEnrollment = enrollments['hanup_item_bank'];
    if (itemBankEnrollment) {
      const exp = itemBankEnrollment.expiresAt ? new Date(itemBankEnrollment.expiresAt).getTime() : Infinity;
      if (Date.now() <= exp) return true;
    }
    return false;
  })();

  // AI & OCR Rate Limiting (Daily Quota)
  const getTodayString = () => new Date().toISOString().split('T')[0];

  const getDailyQuotaRemaining = () => {
    const isFree = currentUser.subscriptionTier === 'free';
    if (!isFree) {
      return { remainingAiGrade: 999, remainingOcr: 999, isUnlimited: true };
    }
    const today = getTodayString();
    const isToday = currentUser.dailyUsage?.date === today;
    const aiCount = isToday ? currentUser.dailyUsage?.aiGradeCount || 0 : 0;
    const ocrCount = isToday ? currentUser.dailyUsage?.ocrCount || 0 : 0;

    return {
      remainingAiGrade: Math.max(0, 2 - aiCount),
      remainingOcr: Math.max(0, 2 - ocrCount),
      isUnlimited: false,
    };
  };

  const consumeAiGradeQuota = (): boolean => {
    const quota = getDailyQuotaRemaining();
    if (quota.isUnlimited) return true;

    if (quota.remainingAiGrade <= 0) {
      openPaywallModal();
      return false;
    }

    const today = getTodayString();
    setCurrentUser((prev) => {
      const isToday = prev.dailyUsage?.date === today;
      const currentAi = isToday ? prev.dailyUsage?.aiGradeCount || 0 : 0;
      const currentOcr = isToday ? prev.dailyUsage?.ocrCount || 0 : 0;
      return {
        ...prev,
        dailyUsage: {
          date: today,
          aiGradeCount: currentAi + 1,
          ocrCount: currentOcr,
        },
      };
    });
    return true;
  };

  const consumeOcrQuota = (): boolean => {
    const quota = getDailyQuotaRemaining();
    if (quota.isUnlimited) return true;

    if (quota.remainingOcr <= 0) {
      openPaywallModal();
      return false;
    }

    const today = getTodayString();
    setCurrentUser((prev) => {
      const isToday = prev.dailyUsage?.date === today;
      const currentAi = isToday ? prev.dailyUsage?.aiGradeCount || 0 : 0;
      const currentOcr = isToday ? prev.dailyUsage?.ocrCount || 0 : 0;
      return {
        ...prev,
        dailyUsage: {
          date: today,
          aiGradeCount: currentAi,
          ocrCount: currentOcr + 1,
        },
      };
    });
    return true;
  };

  // Vocab Bookmark State
  const [savedVocabs, setSavedVocabs] = useState<string[]>(['비약적(飛躍的)', '선결 과제(先決課題)']);
  const toggleSaveVocab = (word: string) => {
    setSavedVocabs((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]
    );
  };
  const isVocabSaved = (word: string) => savedVocabs.includes(word);

  // Clinic Solved Items
  const [solvedItemIds, setSolvedItemIds] = useState<string[]>([]);
  const recordSolvedItem = (itemId: string) => {
    setSolvedItemIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));
  };

  return (
    <HanUpContext.Provider
      value={{
        currentRole,
        currentUser,
        switchRole,
        currentOrg,
        organizations,
        classes,
        isBackgroundModalOpen,
        openBackgroundModal,
        closeBackgroundModal,
        updateBackgroundVariables,
        surveyResponses,
        submitSurveyResponse,
        isSurveyModalOpen,
        openSurveyModal,
        closeSurveyModal,
        isUriBanEnabled,
        toggleUriBanEnabled,
        phonologyLogs,
        addPhonologyLog,
        importUriBanPackage,
        lang,
        setLang,
        toggleLang,
        authoringBlocks,
        saveAuthoringBlock,
        itemBank,
        submissions,
        addSubmission,
        updateInstructorReview,
        submitStudentRevision,
        optOutResearchConsent,
        rejoinResearchConsent,
        registerDeviceSession,
        companionOcrBridge,
        initCompanionOcr,
        receiveCompanionOcr,
        vettedTasks,
        homeworkCredits,
        creditPacks,
        createCustomHomeworkTask,
        rechargeHomeworkCredits,
        isPaywallModalOpen,
        openPaywallModal,
        closePaywallModal,
        unlockFullPack,
        unlockProPass,
        unlockSingleSeries,
        unlockGumroadPlan,
        hasItemBankAccess,
        appliedCoupon,
        couponDiscountPercent,
        applyCoupon,
        removeCoupon,
        hasSoriTutorSub,
        verifySoriTutorSubscription,
        getDailyQuotaRemaining,
        consumeAiGradeQuota,
        consumeOcrQuota,
        savedVocabs,
        toggleSaveVocab,
        isVocabSaved,
        solvedItemIds,
        recordSolvedItem,
        isLegalModalOpen,
        legalModalTab,
        openLegalModal,
        closeLegalModal,
        enrollments,
        checkChapterAccess,
        markChapterCompleted,
        notificationSettings,
        isNotificationModalOpen,
        openNotificationModal,
        closeNotificationModal,
        updateNotificationSettings,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        firebaseUser,
        isLoggedIn,
        handleLogout,
        loginAsCustomUser,
        bookCoverStyles,
        updateBookCoverStyle,
        getBookCoverStyle,
      }}
    >
      {children}
    </HanUpContext.Provider>
  );
}

export function useHanUp() {
  const context = useContext(HanUpContext);
  if (!context) {
    throw new Error('useHanUp must be used within a HanUpProvider');
  }
  return context;
}
