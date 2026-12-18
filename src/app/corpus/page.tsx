'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Send,
  RefreshCw,
  LogIn,
  FileText,
  Award,
  ExternalLink,
  KeyRound,
  ChevronRight,
  Clock,
  Download,
  Printer,
  TrendingUp,
  Target,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useHanUp } from '../../context/HanUpContext';
import {
  CorpusLearnerProfile,
  CorpusTopic,
  CorpusSubmission,
  CorpusSpeakerType,
  CorpusL1EducationLevel,
  CorpusL1MajorField,
} from '../../types/corpus';
import {
  CORPUS_NATIONALITIES,
  CORPUS_LEARNING_CONTEXT_OPTIONS,
  CORPUS_LEARNING_PURPOSE_OPTIONS,
  CORPUS_TOPIK_LEVEL_OPTIONS,
  CORPUS_L1_EDUCATION_OPTIONS,
  CORPUS_L1_MAJOR_OPTIONS,
  SENTENCE_ERROR_TAGS,
  ANALYTIC_RUBRIC_DIMENSIONS,
  validateKoreanWritingText,
} from '../../lib/corpus/constants';
import {
  getCorpusLearnerByAuthUid,
  getCorpusLearnerByPasscode,
  registerCorpusLearnerTransaction,
  syncLearnerNotifyEmail,
  getAllCorpusTopics,
  filterAvailableTopicsForLearner,
  submitCorpusEssayTransaction,
  getSubmissionsByLearnerCode,
  recordLearnerViewedFeedback,
  getAllCorpusAdminData,
} from '../../lib/corpus/db';
import {
  computeLearnerWeaknessReport,
  downloadDiagnosticReportCardPng,
  getAchievementTierLabel,
} from '../../lib/corpus/reportCardCanvas';

const LOCAL_PASSCODE_KEY = 'hanup_corpus_learner_passcode_v1';

export default function LearnerCorpusPortalPage() {
  const { firebaseUser, currentUser, isLoggedIn, openAuthModal } = useHanUp();

  // 1. In-App Browser Detection & Auto-External Redirect State
  const [isInAppBrowser, setIsInAppBrowser] = useState<boolean>(false);
  const [isIosDevice, setIsIosDevice] = useState<boolean>(false);

  // 2. Learner Profile State (Anonymous ID is generated & managed silently in backend)
  const [learner, setLearner] = useState<CorpusLearnerProfile | null>(null);

  // 3. First-Time Metadata Onboarding Form States (L2 Learner vs L1 Korean Native Reference)
  const [speakerType, setSpeakerType] = useState<CorpusSpeakerType>('L2_LEARNER');
  const [isKoreanFirstLanguage, setIsKoreanFirstLanguage] = useState<boolean>(false);
  const [educationLevel, setEducationLevel] = useState<CorpusL1EducationLevel>('undergraduate');
  const [majorField, setMajorField] = useState<CorpusL1MajorField>('humanities_social');
  const [ageInput, setAgeInput] = useState<string>('22');
  const [nationalityCode, setNationalityCode] = useState<string>('CHN');
  const [nativeLanguage, setNativeLanguage] = useState<string>('중국어');
  const [topikLevel, setTopikLevel] = useState<number>(3);
  const [studyDurationMonths, setStudyDurationMonths] = useState<string>('12');
  const [residenceRegion, setResidenceRegion] = useState<'korea' | 'abroad'>('korea');
  const [learningContext, setLearningContext] =
    useState<CorpusLearnerProfile['learning_context']>('university_institute');
  const [learningPurpose, setLearningPurpose] =
    useState<CorpusLearnerProfile['learning_purpose']>('academic');
  const [irbConsentChecked, setIrbConsentChecked] = useState<boolean>(false);

  // 4. Topics & Submissions State
  const [allTopics, setAllTopics] = useState<CorpusTopic[]>([]);
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [mySubmissions, setMySubmissions] = useState<CorpusSubmission[]>([]);
  const [activeTab, setActiveTab] = useState<'write' | 'history'>('write');
  const [selectedSubmission, setSelectedSubmission] =
    useState<CorpusSubmission | null>(null);

  // 5. Writing Editor & 6-Process Metrics State (Silent background tracking)
  const [essayText, setEssayText] = useState<string>('');
  const [referenceUsedReport, setReferenceUsedReport] = useState<
    'none' | 'dictionary_only'
  >('none');
  const [pasteBlockedNotice, setPasteBlockedNotice] = useState<string | null>(null);

  // Process metrics refs (silent tracking without pause popup)
  const topicShownAtMsRef = useRef<number>(Date.now());
  const firstKeyAtMsRef = useRef<number | null>(null);
  const planningTimeSecRef = useRef<number>(0);
  const activeWritingSecRef = useRef<number>(0);
  const focusLostCountRef = useRef<number>(0);
  const focusLostDurationSecRef = useRef<number>(0);
  const lastBlurAtMsRef = useRef<number | null>(null);
  const backspaceCountRef = useRef<number>(0);
  const pasteBlockedCountRef = useRef<number>(0);
  const hasStartedTypingRef = useRef<boolean>(false);

  // 6. Loading, Error & Report UI States
  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(true);
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [isSubmittingEssay, setIsSubmittingEssay] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showWeaknessDetails, setShowWeaknessDetails] = useState<boolean>(true);
  const [reportDownloadedNotice, setReportDownloadedNotice] = useState<boolean>(false);

  const effectiveAuthUid =
    firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');
  const effectiveAuthEmail =
    firebaseUser?.email || (isLoggedIn ? currentUser.email : '') || '';

  // =========================================================================
  // A. In-App Browser Detection & Automatic Chrome / Samsung Internet Redirect
  // =========================================================================
  const triggerExternalBrowserRedirect = (targetUrl?: string) => {
    if (typeof window === 'undefined') return;
    const url = targetUrl || window.location.href;
    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (isAndroid) {
      const noProtocol = url.replace(/^https?:\/\//i, '');
      const intentChrome = `intent://${noProtocol}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(
        url
      )};end`;
      window.location.href = intentChrome;
    } else if (isIOS) {
      window.location.href = `x-safari-${url}`;
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ua = navigator.userAgent || '';
    const inAppRegex =
      /KAKAOTALK|MicroMessenger|WeChat|Instagram|Line\/|NAVER|FBAN|FBAV|DaumApps|EverytimeApp/i;
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    setIsIosDevice(isIOS);

    // Auto-select L1 Korean Native vs L2 International Learner from QR query (?mode=native | ?mode=learner)
    try {
      const modeParam = new URLSearchParams(window.location.search)
        .get('mode')
        ?.toLowerCase();
      if (modeParam === 'native' || modeParam === 'l1' || modeParam === 'kor') {
        setSpeakerType('L1_NATIVE');
        setNationalityCode('KOR');
        setNativeLanguage('한국어');
        setResidenceRegion('korea');
      } else if (modeParam === 'learner' || modeParam === 'l2') {
        setSpeakerType('L2_LEARNER');
      }
    } catch {
      // ignore invalid search params
    }

    if (inAppRegex.test(ua)) {
      setIsInAppBrowser(true);
      // Android: automatically launch Chrome / Samsung Internet external browser
      if (/Android/i.test(ua)) {
        triggerExternalBrowserRedirect(window.location.href);
      }
    }
  }, []);

  // =========================================================================
  // B. Load Learner Profile (Device Token + Google Auth Mapping) & Topics
  // =========================================================================
  const loadPortalData = async (authUid: string) => {
    setIsLoadingInitial(true);
    setErrorMessage(null);
    try {
      const topicsList = await getAllCorpusTopics();
      setAllTopics(topicsList);

      let foundLearner: CorpusLearnerProfile | null = null;

      // 1. Check Google / Email Auth UID mapping first
      if (authUid) {
        foundLearner = await getCorpusLearnerByAuthUid(authUid);
        if (foundLearner && effectiveAuthEmail) {
          syncLearnerNotifyEmail(authUid, effectiveAuthEmail);
        }
      }

      // 2. Fallback: Check device localStorage passcode if present
      if (!foundLearner && typeof window !== 'undefined') {
        const cachedCode = window.localStorage.getItem(LOCAL_PASSCODE_KEY);
        if (cachedCode) {
          foundLearner = await getCorpusLearnerByPasscode(cachedCode);
        }
      }

      if (foundLearner) {
        setLearner(foundLearner);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(
            LOCAL_PASSCODE_KEY,
            foundLearner.learner_code
          );
        }
        const subs = await getSubmissionsByLearnerCode(foundLearner.learner_code);
        setMySubmissions(subs);

        const available = filterAvailableTopicsForLearner(topicsList, foundLearner);
        if (available.length > 0) {
          setSelectedTopicId(available[0].topic_id);
        }
      }
    } catch (err: any) {
      setErrorMessage(
        err?.message || '데이터를 불러오는 중 오류가 발생했습니다.'
      );
    } finally {
      setIsLoadingInitial(false);
    }
  };

  useEffect(() => {
    loadPortalData(effectiveAuthUid);
  }, [effectiveAuthUid]);

  // =========================================================================
  // C. Silent Background 6-Process Metrics Tracking (Focus / Blur / Active Time)
  // =========================================================================
  const resetProcessMetricsForNewTopic = () => {
    topicShownAtMsRef.current = Date.now();
    firstKeyAtMsRef.current = null;
    planningTimeSecRef.current = 0;
    activeWritingSecRef.current = 0;
    focusLostCountRef.current = 0;
    focusLostDurationSecRef.current = 0;
    lastBlurAtMsRef.current = null;
    backspaceCountRef.current = 0;
    pasteBlockedCountRef.current = 0;
    hasStartedTypingRef.current = false;
  };

  useEffect(() => {
    resetProcessMetricsForNewTopic();
  }, [selectedTopicId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleBlurOrHide = () => {
      if (!hasStartedTypingRef.current) return;
      if (lastBlurAtMsRef.current === null) {
        focusLostCountRef.current += 1;
        lastBlurAtMsRef.current = Date.now();
      }
    };

    const handleFocusOrShow = () => {
      if (lastBlurAtMsRef.current !== null) {
        const awaySec = Math.max(
          0,
          Math.round((Date.now() - lastBlurAtMsRef.current) / 1000)
        );
        focusLostDurationSecRef.current += awaySec;
        lastBlurAtMsRef.current = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        handleBlurOrHide();
      } else {
        handleFocusOrShow();
      }
    };

    window.addEventListener('blur', handleBlurOrHide);
    window.addEventListener('focus', handleFocusOrShow);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // 1-second tick for pure active writing duration (only when visible AND frontmost focused window)
    const activeTimer = setInterval(() => {
      if (
        hasStartedTypingRef.current &&
        document.visibilityState === 'visible' &&
        document.hasFocus()
      ) {
        activeWritingSecRef.current += 1;
      }
    }, 1000);

    return () => {
      window.removeEventListener('blur', handleBlurOrHide);
      window.removeEventListener('focus', handleFocusOrShow);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(activeTimer);
    };
  }, []);

  // =========================================================================
  // D. Handlers: Nationality Select, Registration, Passcode Lookup, Essay Submit
  // =========================================================================
  const handleSwitchSpeakerType = (nextType: CorpusSpeakerType) => {
    setSpeakerType(nextType);
    if (nextType === 'L1_NATIVE') {
      setNationalityCode('KOR');
      setNativeLanguage('한국어');
      setResidenceRegion('korea');
    } else {
      if (nationalityCode === 'KOR') {
        setNationalityCode('CHN');
        setNativeLanguage('중국어');
      }
      setIsKoreanFirstLanguage(false);
    }
  };

  const handleSelectNationality = (code: string) => {
    setNationalityCode(code);
    const matched = CORPUS_NATIONALITIES.find((n) => n.code === code);
    if (matched) {
      setNativeLanguage(matched.defaultL1);
    }
    if (code === 'KOR') {
      setSpeakerType('L1_NATIVE');
      setResidenceRegion('korea');
    } else {
      setSpeakerType('L2_LEARNER');
      setIsKoreanFirstLanguage(false);
    }
  };

  const handleRegisterLearner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveAuthUid) {
      openAuthModal();
      return;
    }
    if (!irbConsentChecked) return;
    if (speakerType === 'L1_NATIVE' && !isKoreanFirstLanguage) {
      setErrorMessage('한국어가 제1언어(모국어)인지 확인 체크를 완료해 주세요.');
      return;
    }

    const isL1 = speakerType === 'L1_NATIVE';
    const natObj =
      CORPUS_NATIONALITIES.find((n) => n.code === (isL1 ? 'KOR' : nationalityCode)) ||
      CORPUS_NATIONALITIES[1];
    const topikObj =
      CORPUS_TOPIK_LEVEL_OPTIONS.find((t) => t.level === topikLevel) ||
      CORPUS_TOPIK_LEVEL_OPTIONS[2];

    setIsRegistering(true);
    setErrorMessage(null);
    try {
      const profile = await registerCorpusLearnerTransaction({
        authUid: effectiveAuthUid,
        notifyEmail: effectiveAuthEmail || undefined,
        speakerType,
        isKoreanFirstLanguage: isL1 ? true : undefined,
        educationLevel: isL1 ? educationLevel : undefined,
        majorField: isL1 ? majorField : undefined,
        ageGroupOrBirth: ageInput.trim() || '20대',
        nationalityCode: isL1 ? 'KOR' : natObj.code,
        nationalityLabel: isL1 ? '대한민국 (한국어 모어 화자 · L1)' : natObj.label,
        nativeLanguage: isL1 ? '한국어' : nativeLanguage.trim() || natObj.defaultL1,
        topikLevel: isL1 ? 0 : topikObj.level,
        topikStatusLabel: isL1 ? 'NATIVE' : topikObj.label,
        proficiencyBand: isL1 ? 'advanced' : topikObj.band,
        studyDurationMonths: isL1 ? 0 : Math.max(1, Number(studyDurationMonths) || 12),
        residenceRegion,
        learningContext: isL1 ? 'native_reference' : learningContext,
        learningPurpose: isL1 ? 'native_reference' : learningPurpose,
      });

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(LOCAL_PASSCODE_KEY, profile.learner_code);
      }

      setLearner(profile);

      const available = filterAvailableTopicsForLearner(allTopics, profile);
      if (available.length > 0) {
        setSelectedTopicId(available[0].topic_id);
      }
    } catch (err: any) {
      setErrorMessage(
        err?.message || '기초 학습자 정보 등록 중 오류가 발생했습니다.'
      );
    } finally {
      setIsRegistering(false);
    }
  };

  const availableTopics = learner
    ? filterAvailableTopicsForLearner(allTopics, learner)
    : [];
  const currentTopic =
    availableTopics.find((t) => t.topic_id === selectedTopicId) ||
    availableTopics[0] ||
    null;

  const handleSubmitEssay = async () => {
    if (!learner || !currentTopic) return;

    const validation = validateKoreanWritingText(
      essayText,
      currentTopic.min_chars,
      currentTopic.max_chars
    );
    if (!validation.valid) {
      setErrorMessage(validation.reason || '작문 분량 및 한국어 비율을 확인해 주세요.');
      return;
    }

    setIsSubmittingEssay(true);
    setErrorMessage(null);

    try {
      // If window was still blurred right before click, finalize away duration
      if (lastBlurAtMsRef.current !== null) {
        focusLostDurationSecRef.current += Math.max(
          0,
          Math.round((Date.now() - lastBlurAtMsRef.current) / 1000)
        );
        lastBlurAtMsRef.current = null;
      }

      const isMobile =
        typeof navigator !== 'undefined' &&
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

      const processMetrics = {
        planning_time_sec: planningTimeSecRef.current,
        active_writing_sec: Math.max(1, activeWritingSecRef.current),
        focus_lost_count: focusLostCountRef.current,
        focus_lost_duration_sec: focusLostDurationSecRef.current,
        backspace_count: backspaceCountRef.current,
        paste_blocked_count: pasteBlockedCountRef.current,
        device_type: isMobile ? ('mobile' as const) : ('desktop' as const),
        reference_used_self_report: referenceUsedReport,
      };

      // 1) Run AI 1st-Pass Sentence-by-Sentence Error Annotation & 4-Dimension Rubric
      const analyzeRes = await fetch('/api/corpus/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: essayText,
          topicTitle: currentTopic.title,
          contextIntro: currentTopic.context_intro,
          guidingQuestions: currentTopic.guiding_questions,
          topikLevel: learner.topik_level,
          nativeLanguage: learner.native_language,
          speakerType: learner.speaker_type || 'L2_LEARNER',
        }),
      });
      const analyzeJson = await analyzeRes.json();
      if (!analyzeRes.ok || !analyzeJson.success) {
        throw new Error(
          analyzeJson.error || 'AI 1차 문장 점검 중 오류가 발생했습니다.'
        );
      }

      // 2) Atomically save submission, update learner completed_topic_ids & topic quota
      const { submission, updatedLearner } = await submitCorpusEssayTransaction({
        learner,
        topic: currentTopic,
        rawText: essayText,
        eojeolCount: validation.eojeolCount,
        hangulRatio: validation.hangulRatio,
        processMetrics,
        aiModelUsed: analyzeJson.ai_model_used || 'gemini-2.5-flash',
        aiRubricScores: analyzeJson.ai_rubric_scores,
        aiSentences: analyzeJson.ai_sentences,
        aiOverallFeedback: analyzeJson.ai_overall_feedback,
      });

      // 3) Refresh topics & learner state
      const refreshedTopics = await getAllCorpusTopics();
      setAllTopics(refreshedTopics);
      setLearner(updatedLearner);
      const updatedSubs = [submission, ...mySubmissions];
      setMySubmissions(updatedSubs);
      setSelectedSubmission(submission);
      setEssayText('');
      resetProcessMetricsForNewTopic();

      const nextAvailable = filterAvailableTopicsForLearner(
        refreshedTopics,
        updatedLearner
      );
      setSelectedTopicId(nextAvailable[0]?.topic_id || '');
      setActiveTab('history');

      // 4) Non-blocking email notification to Researcher (ot.helper7@gmail.com)
      getAllCorpusAdminData()
        .then((adminData) => {
          const allSubs = adminData.submissions;
          const totalSubmittedCount = allSubs.length;
          const aiGradedCount = allSubs.length;
          const pendingAdminCount = allSubs.filter(
            (s) => s.review_status === 'ai_graded_pending_admin'
          ).length;
          const adminApprovedCount = allSubs.filter(
            (s) => s.review_status === 'admin_approved'
          ).length;

          fetch('/api/corpus/notify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              submissionId: submission.submission_id,
              learnerCode: updatedLearner.learner_code,
              nationalityLabel: updatedLearner.nationality_label,
              topikLevel: updatedLearner.topik_level,
              topicTitle: currentTopic.title,
              charCount: submission.char_count,
              totalScore: submission.ai_rubric_scores.total_score,
              totalSubmittedCount,
              aiGradedCount,
              pendingAdminCount,
              adminApprovedCount,
            }),
          }).catch(() => {});
        })
        .catch(() => {});
    } catch (err: any) {
      setErrorMessage(
        err?.message || '글을 제출하는 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsSubmittingEssay(false);
    }
  };

  // =========================================================================
  // RENDER 1: In-App Browser External Redirect Banner (Always shown at top if in-app)
  // =========================================================================
  const renderInAppBrowserNotice = () => {
    if (!isInAppBrowser) return null;
    return (
      <div className="mb-6 p-5 rounded-3xl bg-amber-50 border-2 border-amber-400 text-amber-950 space-y-3 shadow-md">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="font-black text-base">
              인앱 브라우저(카카오톡·위챗·인스타 등) 접속 안내
            </div>
            <p className="leading-relaxed font-medium">
              앱 내부 브라우저에서는 구글 로그인이 제한됩니다. 아래 버튼을 눌러{' '}
              <strong>크롬(Chrome), 삼성 인터넷 또는 Safari 외부 브라우저</strong>로 바로 열어주세요!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => triggerExternalBrowserRedirect()}
          className="w-full py-3 px-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <ExternalLink className="w-4 h-4" />
          <span>
            {isIosDevice
              ? 'Safari 외부 브라우저로 열기 (또는 우측 하단 ⋯ 메뉴 ➔ 다른 브라우저로 열기)'
              : '크롬(Chrome) / 삼성 인터넷으로 즉시 열기'}
          </span>
        </button>
      </div>
    );
  };

  if (isLoadingInitial) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
        <RefreshCw className="w-7 h-7 text-indigo-600 animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-600">
          한국어 작문 및 전문가 첨삭 환경을 준비하고 있습니다...
        </p>
      </div>
    );
  }

  // =========================================================================
  // RENDER 2: Not Logged In OR First-Time Learner Onboarding (8 Metadata + IRB)
  // =========================================================================
  if (!learner) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {renderInAppBrowserNotice()}

        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-9 space-y-6">
          <div className="space-y-2 border-b border-slate-100 pb-5">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                speakerType === 'L1_NATIVE'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-indigo-50 text-indigo-700'
              }`}
            >
              <Sparkles
                className={`w-3.5 h-3.5 ${
                  speakerType === 'L1_NATIVE' ? 'text-emerald-600' : 'text-indigo-600'
                }`}
              />
              <span>
                {speakerType === 'L1_NATIVE'
                  ? '한국인 비교군(L1) 참여 · 문체·논리력·가독성 AI 정밀 진단'
                  : '한국어 글쓰기 AI 즉시 점검 & 전문가 선생님 1:1 첨삭'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {speakerType === 'L1_NATIVE'
                ? '한국어 글쓰기 문체·논리력 정밀 진단 센터'
                : '한국어 학습자 글쓰기 & 전문가 첨삭 센터'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {speakerType === 'L1_NATIVE' ? (
                <>
                  3분 글쓰기로 내 글의 <strong>논리 전개 · 어휘 다양성 · 문체 가독성 · 설득력</strong>을 무료로 정밀 진단받으실 수 있습니다. 작성해 주신 익명 데이터는 한국어 교육 대조 말뭉치 학술 연구에 소중히 활용됩니다.
                </>
              ) : (
                <>
                  내 한국어 급수에 맞는 주제로 글을 작성하면 <strong>AI 1차 즉시 피드백</strong>에 이어 <strong>한국어교육 전문가 선생님의 문장별 정밀 첨삭</strong>을 무료로 받아보실 수 있습니다.
                </>
              )}
            </p>
          </div>

          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {!effectiveAuthUid ? (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-950 text-xs leading-relaxed font-medium">
                <strong>🔒 철저한 익명 보장:</strong> 로그인하신 이메일이나 이름은 연구 데이터에 저장되지 않으며, 재접속 시 내가 쓴 글과 선생님의 첨삭 결과를 자동으로 불러오는 용도로만 안전하게 사용됩니다.
              </div>
              <button
                type="button"
                onClick={openAuthModal}
                className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Google 계정(또는 이메일)으로 1초 시작하기</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleRegisterLearner} className="space-y-5 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-black text-slate-900">
                  최초 1회 참여자 기초 정보 입력 (맞춤 주제 배정 및 학술 비교군 구분용)
                </h2>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  ● 로그인 연결됨
                </span>
              </div>

              {/* 참여자 유형 선택 (L2 한국어 학습자 vs L1 한국어 모어 화자 비교군) */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-xs font-black text-slate-800">
                  참여자 구분을 먼저 선택해 주세요 <span className="text-rose-600">*</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSwitchSpeakerType('L2_LEARNER')}
                    className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      speakerType === 'L2_LEARNER'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="text-xs font-black">🌏 한국어 학습자 (외국인 · L2)</div>
                    <div className={`text-[11px] mt-0.5 ${speakerType === 'L2_LEARNER' ? 'text-indigo-100' : 'text-slate-500'}`}>
                      TOPIK 급수별 맞춤 주제 + AI·전문가 1:1 문법·표현 첨삭
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchSpeakerType('L1_NATIVE')}
                    className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      speakerType === 'L1_NATIVE'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="text-xs font-black">🇰🇷 한국어 모어 화자 (한국인 비교군 · L1)</div>
                    <div className={`text-[11px] mt-0.5 ${speakerType === 'L1_NATIVE' ? 'text-emerald-100' : 'text-slate-500'}`}>
                      중·고급 주제 우선 배정 + 논리·어휘·문체 가독성 정밀 진단
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* 1. 나이 */}
                <div className="space-y-1.5">
                  <label className="font-black text-slate-700 block">
                    1. 나이 (만 나이 또는 출생연도) <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={ageInput}
                    onChange={(e) => setAgeInput(e.target.value)}
                    placeholder="예: 22세 또는 2004년생"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                  />
                </div>

                {/* 2. 국적 */}
                <div className="space-y-1.5">
                  <label className="font-black text-slate-700 block">
                    2. 국적 <span className="text-rose-600">*</span>
                  </label>
                  <select
                    value={nationalityCode}
                    onChange={(e) => handleSelectNationality(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                  >
                    {CORPUS_NATIONALITIES.map((nat) => (
                      <option key={nat.code} value={nat.code}>
                        {nat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {speakerType === 'L1_NATIVE' ? (
                  <>
                    {/* L1 통제 변인 3: 최종 학력 / 재학 구분 */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        3. 최종 학력 / 재학 구분 (비교군 통제) <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={educationLevel}
                        onChange={(e) =>
                          setEducationLevel(e.target.value as CorpusL1EducationLevel)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      >
                        {CORPUS_L1_EDUCATION_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* L1 통제 변인 4: 전공 계열 */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        4. 전공 계열 (비교군 통제) <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={majorField}
                        onChange={(e) =>
                          setMajorField(e.target.value as CorpusL1MajorField)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      >
                        {CORPUS_L1_MAJOR_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* L1 통제 변인 5: 현재 거주지 */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="font-black text-slate-700 block">
                        5. 현재 거주지 <span className="text-rose-600">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'korea' as const, label: '🇰🇷 한국 거주 중' },
                          { id: 'abroad' as const, label: '🌏 해외 거주 중' },
                        ].map((reg) => (
                          <button
                            key={reg.id}
                            type="button"
                            onClick={() => setResidenceRegion(reg.id)}
                            className={`py-2.5 px-3 rounded-xl font-black border cursor-pointer ${
                              residenceRegion === reg.id
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white text-slate-700 border-slate-300'
                            }`}
                          >
                            {reg.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* 3. 모국어(L1) */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        3. 모국어 (제1언어) <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={nativeLanguage}
                        onChange={(e) => setNativeLanguage(e.target.value)}
                        placeholder="예: 일본어, 중국어, 베트남어, 영어"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      />
                    </div>

                    {/* 4. 보유 TOPIK 급수 */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        4. 현재 TOPIK 급수 (또는 본인 한국어 수준) <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={topikLevel}
                        onChange={(e) => setTopikLevel(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      >
                        {CORPUS_TOPIK_LEVEL_OPTIONS.map((opt) => (
                          <option key={opt.level} value={opt.level}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 5. 한국어 총 학습 기간 (개월) */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        5. 총 한국어 학습 기간 (개월 수) <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={240}
                        required
                        value={studyDurationMonths}
                        onChange={(e) => setStudyDurationMonths(e.target.value)}
                        placeholder="예: 12 (1년인 경우 12 입력)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      />
                    </div>

                    {/* 6. 현재 거주지 */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        6. 현재 거주지 <span className="text-rose-600">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'korea' as const, label: '🇰🇷 한국 거주 중' },
                          { id: 'abroad' as const, label: '🌏 해외 거주 중' },
                        ].map((reg) => (
                          <button
                            key={reg.id}
                            type="button"
                            onClick={() => setResidenceRegion(reg.id)}
                            className={`py-2.5 px-3 rounded-xl font-black border cursor-pointer ${
                              residenceRegion === reg.id
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-700 border-slate-300'
                            }`}
                          >
                            {reg.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 7. 학습 맥락 (소속) */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        7. 현재 한국어 학습 기관/맥락 <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={learningContext}
                        onChange={(e) =>
                          setLearningContext(
                            e.target.value as CorpusLearnerProfile['learning_context']
                          )
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      >
                        {CORPUS_LEARNING_CONTEXT_OPTIONS.map((ctx) => (
                          <option key={ctx.id} value={ctx.id}>
                            {ctx.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 8. 주된 학습 목적 */}
                    <div className="space-y-1.5">
                      <label className="font-black text-slate-700 block">
                        8. 주된 한국어 학습 목적 <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={learningPurpose}
                        onChange={(e) =>
                          setLearningPurpose(
                            e.target.value as CorpusLearnerProfile['learning_purpose']
                          )
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold"
                      >
                        {CORPUS_LEARNING_PURPOSE_OPTIONS.map((purp) => (
                          <option key={purp.id} value={purp.id}>
                            {purp.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}
              </div>

              {/* L1 모어 화자 확인 필수 체크 (재외동포·계승어 화자 혼입 방지) */}
              {speakerType === 'L1_NATIVE' && (
                <label className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isKoreanFirstLanguage}
                    onChange={(e) => setIsKoreanFirstLanguage(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 rounded mt-0.5 shrink-0"
                  />
                  <span className="text-xs text-emerald-950 font-bold leading-relaxed">
                    <strong>[필수 · 한국어 모어(L1) 확인]</strong> 한국어가 나의 모국어(제1언어)이며, 한국어 환경에서 정규 교육을 받았습니다. (※ 재외동포·계승어 화자 등 외국어/이중언어 성장 배경인 경우 위에서 ‘한국어 학습자’를 선택해 주세요.)
                  </span>
                </label>
              )}

              {/* IRB 약식 동의 */}
              <label className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={irbConsentChecked}
                  onChange={(e) => setIrbConsentChecked(e.target.checked)}
                  className="w-4 h-4 accent-indigo-600 rounded mt-0.5 shrink-0"
                />
                <span className="text-xs text-slate-800 font-bold leading-relaxed">
                  <strong>[필수 연구 윤리 동의]</strong> 본인이 작성한 한국어 글과 기초 참여자 정보가 개인을 식별할 수 없도록 완전히 익명화되어 한국어 교육 학술 연구 및 대조 말뭉치 구축에 활용되는 것에 동의합니다.
                </span>
              </label>

              <button
                type="submit"
                disabled={
                  !irbConsentChecked ||
                  (speakerType === 'L1_NATIVE' && !isKoreanFirstLanguage) ||
                  isRegistering
                }
                className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                {isRegistering ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>맞춤 주제를 불러오는 중...</span>
                  </>
                ) : (
                  <>
                    <span>기초 정보 저장하고 글쓰기 시작하기</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER 3: Registered Learner Workspace (Tab 1: Write Essay | Tab 2: My Essays & Feedback)
  // =========================================================================
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {renderInAppBrowserNotice()}

      {/* Top Learner Status Banner & Tab Switcher (No passcode exposed to learner) */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full border text-[11px] font-black ${
                learner.speaker_type === 'L1_NATIVE'
                  ? 'bg-emerald-500/30 border-emerald-400/40 text-emerald-200'
                  : 'bg-indigo-500/30 border-indigo-400/30 text-indigo-200'
              }`}
            >
              {learner.speaker_type === 'L1_NATIVE'
                ? '🇰🇷 한국어 모어 화자 (L1 비교군 · NATIVE)'
                : `${learner.nationality_label} · TOPIK ${learner.topik_level}급`}
            </span>
            <span className="text-xs text-slate-300 font-bold">
              누적 작성 완료: <strong className="text-amber-300">{mySubmissions.length}편</strong>
            </span>
          </div>
          <div className="text-sm sm:text-base font-black text-white">
            {learner.speaker_type === 'L1_NATIVE'
              ? '한국어 글쓰기 문체·논리력 정밀 진단 센터 (L1 비교군)'
              : '한국어 학습자 글쓰기 & 전문가 1:1 첨삭 센터'}
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl self-start sm:self-center">
          <button
            type="button"
            onClick={() => setActiveTab('write')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'write'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            ✍️ 새 글 작성하기 ({availableTopics.length}개 주제 가능)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('history');
              if (!selectedSubmission && mySubmissions.length > 0) {
                setSelectedSubmission(mySubmissions[0]);
              }
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            📬 내가 쓴 글 & 첨삭 결과 ({mySubmissions.length})
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 1: WRITE NEW ESSAY (Scheme C Level-Matched Topics + No-Paste) */}
      {/* ================================================================= */}
      {activeTab === 'write' && (
        <div className="space-y-6">
          {/* Mandatory Pre-Writing No Copy/Paste Notice */}
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs sm:text-sm font-bold flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>[작성 전 필수 안내: 복사·붙여넣기 불가]</strong> 정확한 한국어 실력 진단과 학술 말뭉치 구축을 위해 본 작성창에서는 외부 텍스트(번역기, 메모장 등)의 <strong>복사·붙여넣기(Ctrl+V)가 전면 차단</strong>됩니다. 처음부터 끝까지 직접 타이핑하여 작성해 주세요.
            </div>
          </div>

          {availableTopics.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
              <Award className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="text-lg font-black text-slate-900">
                {learner.speaker_type === 'L1_NATIVE'
                  ? '현재 열려 있는 모든 비교군 주제를 작성 완료하셨습니다!'
                  : `현재 급수(${learner.topik_level}급)에 열려 있는 모든 주제를 작성 완료하셨습니다!`}
              </h2>
              <p className="text-xs text-slate-600">
                [내가 쓴 글 & 첨삭 결과] 탭에서 내가 작성한 글과 선생님의 정밀 첨삭 결과를 확인해 보세요.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('history')}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-black text-xs cursor-pointer"
              >
                내가 쓴 글 & 첨삭 결과 보러 가기
              </button>
            </div>
          ) : (
            <>
              {/* Level-Matched Topic Selector (Excludes already written topics!) */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <span>
                      {learner.speaker_type === 'L1_NATIVE'
                        ? `한국인 비교군(L1) 작문 주제 선택 — 중·고급 우선 배정 (미작성 ${availableTopics.length}개)`
                        : `내 수준(${currentTopic?.target_levels_label}) 맞춤 작문 주제 선택 (미작성 주제 ${availableTopics.length}개)`}
                    </span>
                  </label>
                  <span className="text-[11px] font-bold text-slate-500">
                    {learner.speaker_type === 'L1_NATIVE'
                      ? '※ 중·고급 주제가 우선 추천되며, 추가 참여 시 다른 주제도 자유롭게 선택 가능합니다'
                      : '※ 이미 작성해 제출한 주제는 자동으로 목록에서 제외됩니다'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableTopics.map((t) => {
                    const isSelected = currentTopic?.topic_id === t.topic_id;
                    const bandBadge =
                      t.proficiency_band === 'advanced'
                        ? '고급'
                        : t.proficiency_band === 'intermediate'
                        ? '중급'
                        : '초급';
                    return (
                      <button
                        key={t.topic_id}
                        type="button"
                        onClick={() => {
                          setSelectedTopicId(t.topic_id);
                          setEssayText('');
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-black opacity-85">
                          <span>
                            {t.genre_label} · 권장 {t.min_chars}~{t.max_chars}자
                          </span>
                          {learner.speaker_type === 'L1_NATIVE' && (
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : t.proficiency_band === 'advanced'
                                  ? 'bg-purple-100 text-purple-800'
                                  : t.proficiency_band === 'intermediate'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {bandBadge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs sm:text-sm font-black mt-0.5">
                          {t.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Topic Standard Prompt Card ([2줄 맥락 도입 + 3개 하위 질문 가이드]) */}
                {currentTopic && (
                  <div className="mt-4 p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-[11px] font-black">
                        {currentTopic.target_levels_label} · {currentTopic.genre_label}
                      </span>
                      <span className="text-xs font-black text-indigo-900">
                        권장 분량: {currentTopic.min_chars}자 ~ {currentTopic.max_chars}자
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      주제: {currentTopic.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-800 font-bold leading-relaxed">
                      {currentTopic.context_intro}
                    </p>

                    <div className="p-3.5 rounded-xl bg-white border border-indigo-100 space-y-1.5 text-xs text-slate-800">
                      <div className="font-black text-indigo-950">
                        [글에 꼭 들어가야 할 3가지 내용]
                      </div>
                      {currentTopic.guiding_questions.map((q, idx) => (
                        <div key={idx} className="font-medium leading-relaxed">
                          <strong className="text-indigo-600 mr-1.5">
                            질문 {idx + 1}.
                          </strong>
                          {q}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Editor Card with Paste Blocking & Keystroke Process Tracking */}
              {currentTopic && (
                <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
                  {pasteBlockedNotice && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-black flex items-center justify-between">
                      <span>🚫 {pasteBlockedNotice}</span>
                      <button
                        type="button"
                        onClick={() => setPasteBlockedNotice(null)}
                        className="text-rose-500 hover:text-rose-700 font-black"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                  <textarea
                    rows={13}
                    value={essayText}
                    onChange={(e) => {
                      if (!hasStartedTypingRef.current) {
                        hasStartedTypingRef.current = true;
                        firstKeyAtMsRef.current = Date.now();
                        planningTimeSecRef.current = Math.max(
                          1,
                          Math.round(
                            (Date.now() - topicShownAtMsRef.current) / 1000
                          )
                        );
                      }
                      setEssayText(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' || e.key === 'Delete') {
                        backspaceCountRef.current += 1;
                      }
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      pasteBlockedCountRef.current += 1;
                      setPasteBlockedNotice(
                        '본 작성창에서는 복사·붙여넣기가 차단되어 있습니다. 직접 키보드로 입력해 주세요.'
                      );
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      pasteBlockedCountRef.current += 1;
                      setPasteBlockedNotice(
                        '외부 텍스트 끌어다 놓기(드롭)가 차단되어 있습니다. 직접 입력해 주세요.'
                      );
                    }}
                    disabled={isSubmittingEssay}
                    placeholder={`위 3가지 질문에 대한 답이 포함되도록 ${currentTopic.min_chars}자 이상 직접 작성해 주세요.`}
                    className="w-full p-4 sm:p-5 rounded-2xl border border-slate-300 bg-[#fcfaf2] text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  {/* Self-report dictionary check & Character count */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`px-3 py-1 rounded-xl font-black ${
                            essayText.trim().length >= currentTopic.min_chars &&
                            essayText.trim().length <= currentTopic.max_chars
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          현재 글자 수: {essayText.length}자
                        </span>
                        <span className="text-slate-500">
                          (최소 {currentTopic.min_chars}자 ~ 권장 {currentTopic.max_chars}자)
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-600">
                        <span className="font-bold">사전 참고 여부:</span>
                        <label className="inline-flex items-center gap-1 cursor-pointer">
                          <input
                            type="radio"
                            name="refUsed"
                            checked={referenceUsedReport === 'none'}
                            onChange={() => setReferenceUsedReport('none')}
                          />
                          <span>사전 없이 혼자 작성함</span>
                        </label>
                        <label className="inline-flex items-center gap-1 cursor-pointer">
                          <input
                            type="radio"
                            name="refUsed"
                            checked={referenceUsedReport === 'dictionary_only'}
                            onChange={() =>
                              setReferenceUsedReport('dictionary_only')
                            }
                          />
                          <span>모르는 단어만 사전 검색함</span>
                        </label>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSubmitEssay}
                      disabled={
                        isSubmittingEssay ||
                        essayText.trim().length < currentTopic.min_chars
                      }
                      className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      {isSubmittingEssay ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>AI 1차 문장 점검 및 선생님 검수 요청 중...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>작문 제출 및 AI 점검 · 선생님 첨삭 신청</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: MY SUBMITTED ESSAYS & AI / EXPERT FEEDBACK VIEW            */}
      {/* ================================================================= */}
      {activeTab === 'history' && (() => {
        const weaknessReport = computeLearnerWeaknessReport(mySubmissions);
        const selectedTier = selectedSubmission
          ? getAchievementTierLabel(
              selectedSubmission.final_rubric_scores.total_score,
              selectedSubmission.learner_snapshot.proficiency_band
            )
          : null;

        return (
          <div className="space-y-6">
            {/* Feature 3: 누적 약점 리포트 & 오답 노트 자동 집계 카드 */}
            {mySubmissions.length > 0 && (
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-lg space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-[11px] font-black">
                      <Target className="w-3.5 h-3.5" />
                      <span>누적 학습 분석 · 내가 자주 틀리는 약점 리포트</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-black">
                      지금까지 총 {weaknessReport.totalEssays}편 작성 · 평균{' '}
                      <span className="text-amber-300">
                        {weaknessReport.averageScore}점
                      </span>
                      {weaknessReport.totalEssays >= 2 && (
                        <span
                          className={`ml-2 text-xs px-2 py-0.5 rounded-full font-black ${
                            weaknessReport.scoreDelta >= 0
                              ? 'bg-emerald-500/25 text-emerald-300'
                              : 'bg-white/15 text-indigo-200'
                          }`}
                        >
                          <TrendingUp className="w-3 h-3 inline mr-1" />
                          첫 글 대비{' '}
                          {weaknessReport.scoreDelta >= 0
                            ? `+${weaknessReport.scoreDelta}점 성장`
                            : `${weaknessReport.scoreDelta}점`}
                        </span>
                      )}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowWeaknessDetails((prev) => !prev)}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {showWeaknessDetails ? '약점 리포트 접기' : '약점 리포트 자세히 보기'}
                    </span>
                    {showWeaknessDetails ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {showWeaknessDetails && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-white/10">
                    {/* TOP 3 Recurring Error Types + Coaching Tips */}
                    <div className="lg:col-span-6 space-y-2.5">
                      <div className="text-xs font-black text-indigo-200">
                        📌 나의 반복 오류 TOP 3 (총 {weaknessReport.totalSentences}문장 분석 결과)
                      </div>
                      {weaknessReport.topErrors.length === 0 ? (
                        <div className="p-4 rounded-2xl bg-white/10 text-xs text-emerald-200 font-bold">
                          🎉 지금까지 작성하신 문장에서 반복 오류가 거의 발견되지 않았습니다! 다음 주제에 도전해 보세요.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {weaknessReport.topErrors.slice(0, 3).map((errItem, idx) => (
                            <div
                              key={errItem.code}
                              className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1.5 text-xs"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-black text-white">
                                  {idx + 1}위. {errItem.shortLabel} ({errItem.code})
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-black text-[11px]">
                                  {errItem.count}회 · 전체의 {errItem.percentage}%
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-amber-400"
                                  style={{ width: `${Math.max(8, errItem.percentage)}%` }}
                                />
                              </div>
                              <p className="text-[11px] text-indigo-100/90 leading-relaxed">
                                💡 {errItem.tip}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Auto-collected Personal Mistake Review Notebook */}
                    <div className="lg:col-span-6 space-y-2.5">
                      <div className="text-xs font-black text-indigo-200">
                        📒 나만의 자동 오답 노트 (최근 교정된 핵심 문장)
                      </div>
                      {weaknessReport.recentMistakeNotes.length === 0 ? (
                        <div className="p-4 rounded-2xl bg-white/10 text-xs text-indigo-100">
                          아직 교정된 오답 문장이 없습니다. 전문가 검수가 완료되면 이 자리에 맞춤형 복습 문장이 자동으로 쌓입니다.
                        </div>
                      ) : (
                        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                          {weaknessReport.recentMistakeNotes.map((note, idx) => (
                            <div
                              key={`${note.submissionId}_${note.sentence.sentence_index}_${idx}`}
                              className="p-3 rounded-2xl bg-white/10 border border-white/10 space-y-1 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2 text-indigo-200 font-bold">
                                <span className="truncate">{note.topicTitle}</span>
                                <span className="shrink-0 text-amber-300 font-black">
                                  {note.sentence.error_tags.join(', ')}
                                </span>
                              </div>
                              <div className="text-rose-200/90 line-through">
                                {note.sentence.original_sentence}
                              </div>
                              <div className="text-emerald-300 font-bold">
                                ➔ {note.sentence.natural_upgraded_sentence}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: My Submissions List (4 cols) */}
              <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 space-y-3 print:hidden">
                <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-3">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <span>내가 작성한 글 목록 ({mySubmissions.length}편)</span>
                </h2>

                {mySubmissions.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-400 space-y-2">
                    <p>아직 제출한 글이 없습니다.</p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('write')}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-black text-xs"
                    >
                      첫 글 작성하러 가기
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {mySubmissions.map((sub) => {
                      const isSelected =
                        selectedSubmission?.submission_id === sub.submission_id;
                      const isApproved = sub.review_status === 'admin_approved';
                      return (
                        <button
                          key={sub.submission_id}
                          type="button"
                          onClick={() => {
                            setSelectedSubmission(sub);
                            recordLearnerViewedFeedback(
                              sub.submission_id,
                              sub.learner_view_count
                            );
                          }}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-black">
                            <span>
                              #{sub.submission_seq}회차 · {sub.submission_id}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] ${
                                isApproved
                                  ? isSelected
                                    ? 'bg-amber-300 text-slate-950'
                                    : 'bg-emerald-100 text-emerald-800'
                                  : isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {isApproved
                                ? '✓ 선생님 최종 첨삭 완료'
                                : '⏳ AI 1차 완료 · 선생님 확인중'}
                            </span>
                          </div>
                          <div className="text-xs font-black truncate">
                            {sub.topic_snapshot.title}
                          </div>
                          <div className="text-[11px] opacity-80 flex items-center justify-between">
                            <span>{sub.char_count}자</span>
                            <span>
                              총점 {sub.final_rubric_scores.total_score}/100점
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right: Detailed Rubric + Shareable Report Card Export + Sentence Corrections (8 cols) */}
              <div className="lg:col-span-8 space-y-5">
                {!selectedSubmission ? (
                  <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center text-xs text-slate-400">
                    좌측 목록에서 확인할 글을 선택해 주세요.
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6 shadow-xs">
                    {/* Status & Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-black font-mono">
                            작문 번호: {selectedSubmission.submission_id}
                          </span>
                          {selectedSubmission.review_status === 'admin_approved' ? (
                            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>한국어교육 전문가 최종 검수·첨삭 완료</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
                              <Clock className="w-3.5 h-3.5 text-amber-700" />
                              <span>AI 1차 즉시 점검 결과 (전문가 선생님 2차 검수 대기중 · 완료 시 이메일 안내)</span>
                            </span>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {selectedSubmission.topic_snapshot.title}
                        </h3>
                        {selectedTier && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-800 text-[11px] font-black">
                            <Award className="w-3.5 h-3.5 text-indigo-600" />
                            <span>
                              {selectedTier.badge} · {selectedTier.levelDesc}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="px-4 py-2.5 rounded-2xl bg-indigo-600 text-white text-center shrink-0">
                        <div className="text-[10px] font-bold text-indigo-200">
                          종합 점수
                        </div>
                        <div className="text-xl font-black">
                          {selectedSubmission.final_rubric_scores.total_score}
                          <span className="text-xs font-normal">/100</span>
                        </div>
                      </div>
                    </div>

                    {/* Feature 1: 1-Click Shareable Diagnostic Report Card PNG & PDF Save Bar */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-amber-50 border border-indigo-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
                      <div className="space-y-0.5">
                        <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-indigo-600" />
                          <span>나의 한국어 쓰기 진단 성적표 소장 & SNS 공유</span>
                        </div>
                        <p className="text-[11px] text-slate-600">
                          4대 영역 점수와 전문가 총평이 담긴 원페이지 진단 성적표를 고화질 이미지(PNG) 또는 PDF로 저장하세요!
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            downloadDiagnosticReportCardPng(selectedSubmission);
                            setReportDownloadedNotice(true);
                            setTimeout(() => setReportDownloadedNotice(false), 3000);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>
                            {reportDownloadedNotice
                              ? '✓ 진단서 이미지 저장됨!'
                              : '📸 진단 성적표 이미지 저장 (PNG)'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>PDF / 인쇄</span>
                        </button>
                      </div>
                    </div>

                    {/* 4-Dimension Analytic Rubric Score Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {ANALYTIC_RUBRIC_DIMENSIONS.map((dim) => {
                        const score =
                          selectedSubmission.final_rubric_scores[dim.key];
                        return (
                          <div
                            key={dim.key}
                            className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1"
                          >
                            <div className="text-[11px] font-black text-slate-600">
                              {dim.title}
                            </div>
                            <div className="text-base font-black text-indigo-700">
                              {score} <span className="text-xs text-slate-400">/ 25점</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Overall Feedback Box */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                      <div className="text-xs font-black text-indigo-950 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span>
                          {selectedSubmission.review_status === 'admin_approved'
                            ? '선생님의 종합 첨삭 코멘트'
                            : 'AI 작문 교사의 1차 종합 코멘트'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                        {selectedSubmission.expert_overall_feedback}
                      </p>
                    </div>

                    {/* Sentence-by-Sentence Error Tags & Dual Correction Table */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-black text-slate-900">
                        문장별 정밀 첨삭 (원문 ➔ 최소 문법 교정 ➔ 자연스러운 한국어 표현)
                      </h4>

                      <div className="space-y-3">
                        {selectedSubmission.final_sentences.map((sent) => (
                          <div
                            key={sent.sentence_index}
                            className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5 text-xs"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-black text-slate-900">
                                문장 S{sent.sentence_index}
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {sent.error_tags.length === 0 ? (
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px]">
                                    ✓ 오류 없음 (정확한 문장)
                                  </span>
                                ) : (
                                  sent.error_tags.map((code) => {
                                    const tagMeta = SENTENCE_ERROR_TAGS.find(
                                      (t) => t.code === code
                                    );
                                    return (
                                      <span
                                        key={code}
                                        className={`px-2 py-0.5 rounded-full border font-black text-[10px] ${
                                          tagMeta?.badgeClass ||
                                          'bg-rose-100 text-rose-800'
                                        }`}
                                      >
                                        {tagMeta?.shortLabel || code}
                                      </span>
                                    );
                                  })
                                )}
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
                                <span className="font-black text-slate-500 mr-2">
                                  [내가 쓴 문장]
                                </span>
                                {sent.original_sentence}
                              </div>
                              <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-slate-900">
                                <span className="font-black text-amber-800 mr-2">
                                  [문법·맞춤법 교정]
                                </span>
                                {sent.minimal_corrected_sentence}
                              </div>
                              <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-indigo-950">
                                <span className="font-black text-indigo-700 mr-2">
                                  [자연스러운 추천 표현]
                                </span>
                                {sent.natural_upgraded_sentence}
                              </div>
                            </div>

                            {sent.explanation_ko && (
                              <div className="text-[11px] text-slate-600 font-medium pl-1">
                                💡 <strong>첨삭 설명:</strong> {sent.explanation_ko}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
