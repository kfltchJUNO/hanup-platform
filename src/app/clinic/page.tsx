'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  XCircle,
  Lock,
  ArrowRight,
  Award,
  Timer,
  RotateCcw,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Filter,
  Globe,
  ShieldCheck,
  AlertCircle,
  Play,
  Square,
  Check,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Flame,
} from 'lucide-react';
import { useHanUp, isMasterEmail } from '../../context/HanUpContext';
import { ItemBankQuestion } from '../../types/hanup';
import { SupportedLanguage } from '../../lib/i18n';
import {
  getStoredAudioTrack,
  loadAllStoredAudioTracksAsync,
  subscribeToAudioUpdates,
} from '../../lib/audioStore';

type BankMode = 'drill' | 'mock' | 'wrong';
type LevelFilter = 'all' | 'topik1' | 'topik2_mid' | 'topik2_adv' | 'writing53';
type AreaFilter = 'all' | 'reading' | 'listening' | 'writing';

const WRONG_STORAGE_KEY = 'hanup_wrong_item_ids_v1';
const ITEMS_PER_PAGE = 10;

const EXPLANATION_LANGS: { code: SupportedLanguage; label: string }[] = [
  { code: 'ko', label: '한국어' },
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'my', label: 'မြန်မာ' },
];

function classifyArea(q: ItemBankQuestion): 'reading' | 'listening' | 'writing' {
  const skillText = `${q.skillNameKo || ''} ${q.questionStem || ''}`;
  if (
    q.itemId.includes('_list_') ||
    skillText.includes('듣기') ||
    skillText.includes('[듣기') ||
    String(q.targetSkill || '').toLowerCase().includes('listen')
  ) {
    return 'listening';
  }
  if (
    q.seriesId === 'hanup_topik_writing53' ||
    skillText.includes('쓰기') ||
    skillText.includes('53번') ||
    skillText.includes('54번') ||
    String(q.targetSkill || '').toLowerCase().includes('writing')
  ) {
    return 'writing';
  }
  return 'reading';
}

function classifyLevelBucket(q: ItemBankQuestion): Exclude<LevelFilter, 'all'> {
  if (q.seriesId === 'hanup_topik_writing53') return 'writing53';
  if (q.difficultyLevel <= 2 || q.seriesId === 'hanup_topik_prep') return 'topik1';
  if (q.difficultyLevel <= 4 || q.seriesId === 'hanup_topik_challenge') return 'topik2_mid';
  return 'topik2_adv';
}

function getLevelBadgeText(q: ItemBankQuestion): string {
  const bucket = classifyLevelBucket(q);
  if (bucket === 'writing53') return '쓰기 53번 특강';
  if (bucket === 'topik1') return `TOPIK I (${q.difficultyLevel}급)`;
  if (bucket === 'topik2_mid') return `TOPIK II 중급 (${q.difficultyLevel}급)`;
  return `TOPIK II 고급 (${q.difficultyLevel}급)`;
}

function getMultilingualExplanation(q: ItemBankQuestion, langCode: SupportedLanguage): string {
  if (q.multilingualExplanations && q.multilingualExplanations[langCode]) {
    return q.multilingualExplanations[langCode] as string;
  }
  if (langCode === 'zh' && q.explanationZh) return q.explanationZh;
  return q.explanationKo || q.explanation || '정답 해설이 준비되어 있습니다.';
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function estimateTopikGrade(accuracyPct: number, targetLevel: LevelFilter): string {
  if (targetLevel === 'topik1') {
    if (accuracyPct >= 75) return '예상 TOPIK 2급 합격권';
    if (accuracyPct >= 50) return '예상 TOPIK 1급 합격권';
    return '기초 어휘·유형 보강 필요';
  }
  if (targetLevel === 'topik2_mid') {
    if (accuracyPct >= 80) return '예상 TOPIK 4급 안정권';
    if (accuracyPct >= 60) return '예상 TOPIK 3급 합격권';
    return '3~4급 빈출 유형 집중 필요';
  }
  if (targetLevel === 'topik2_adv') {
    if (accuracyPct >= 85) return '예상 TOPIK 6급 최상위권';
    if (accuracyPct >= 65) return '예상 TOPIK 5급 합격권';
    return '고급 논설·추론 집중 훈련 필요';
  }
  if (accuracyPct >= 85) return '예상 TOPIK 5~6급 우수';
  if (accuracyPct >= 65) return '예상 TOPIK 3~4급 안정';
  return '예상 TOPIK 1~2급 기초';
}

export default function TopikItemBankPage() {
  const {
    itemBank,
    currentUser,
    firebaseUser,
    hasItemBankAccess,
    openPaywallModal,
    lang,
    solvedItemIds,
    recordSolvedItem,
  } = useHanUp();

  // Admin check & optional free-view preview switch for admin testing
  const activeEmail = firebaseUser?.email || currentUser.email || '';
  const isAdmin = isMasterEmail(activeEmail);
  const [adminPreviewAsFree, setAdminPreviewAsFree] = useState(false);
  const isUnlocked = isAdmin ? !adminPreviewAsFree : hasItemBankAccess;

  // Mode & Filters
  const [activeMode, setActiveMode] = useState<BankMode>('drill');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [areaFilter, setAreaFilter] = useState<AreaFilter>('all');
  const [hideSolved, setHideSolved] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Drill interactive state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, boolean>>({});
  const [cardLangOverrides, setCardLangOverrides] = useState<Record<string, SupportedLanguage>>({});
  const [blindScripts, setBlindScripts] = useState<Record<string, boolean>>({});
  const [speakingItemId, setSpeakingItemId] = useState<string | null>(null);

  // Wrong answer notebook (persisted in localStorage)
  const [wrongItemIds, setWrongItemIds] = useState<string[]>([]);
  const [graduatedMessage, setGraduatedMessage] = useState<string | null>(null);

  // Timed Mock Exam state
  const [mockLevel, setMockLevel] = useState<LevelFilter>('all');
  const [mockStatus, setMockStatus] = useState<'idle' | 'running' | 'finished'>('idle');
  const [mockQuestions, setMockQuestions] = useState<ItemBankQuestion[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockRemainingSec, setMockRemainingSec] = useState(900);
  const [mockTotalSec, setMockTotalSec] = useState(900);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load wrong items from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(WRONG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setWrongItemIds(parsed.filter((id) => typeof id === 'string'));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist wrong items
  const saveWrongIds = (nextIds: string[]) => {
    setWrongItemIds(nextIds);
    try {
      localStorage.setItem(WRONG_STORAGE_KEY, JSON.stringify(nextIds));
    } catch {
      // ignore storage errors
    }
  };

  // Hydrate studio audio from IndexedDB & re-render on cross-tab audio updates
  const [, setAudioRev] = useState(0);
  useEffect(() => {
    void loadAllStoredAudioTracksAsync().then(() => setAudioRev((v) => v + 1));
    return subscribeToAudioUpdates(() => {
      void loadAllStoredAudioTracksAsync().then(() => setAudioRev((v) => v + 1));
    });
  }, []);

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Mock Exam countdown timer
  useEffect(() => {
    if (mockStatus !== 'running') {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setMockRemainingSec((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [mockStatus]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (mockStatus === 'running' && mockRemainingSec === 0 && mockQuestions.length > 0) {
      finishMockExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mockRemainingSec, mockStatus]);

  // Designate exactly 6 free preview items (2 from TOPIK I, 2 from TOPIK II Mid, 2 from TOPIK II Adv)
  const freePreviewIdSet = useMemo(() => {
    const picks: string[] = [];
    const t1 = itemBank.filter((q) => classifyLevelBucket(q) === 'topik1').slice(0, 2);
    const t2m = itemBank.filter((q) => classifyLevelBucket(q) === 'topik2_mid').slice(0, 2);
    const t2a = itemBank.filter((q) => classifyLevelBucket(q) === 'topik2_adv').slice(0, 2);
    [...t1, ...t2m, ...t2a].forEach((q) => picks.push(q.itemId));
    return new Set(picks);
  }, [itemBank]);

  // Counts by level bucket
  const levelCounts = useMemo(() => {
    const counts = {
      all: itemBank.length,
      topik1: 0,
      topik2_mid: 0,
      topik2_adv: 0,
      writing53: 0,
    };
    itemBank.forEach((q) => {
      counts[classifyLevelBucket(q)] += 1;
    });
    return counts;
  }, [itemBank]);

  // Filtered drill items (sort free preview items first when user is not unlocked so they immediately see playable items!)
  const filteredDrillItems = useMemo(() => {
    const list = itemBank.filter((q) => {
      if (levelFilter !== 'all' && classifyLevelBucket(q) !== levelFilter) return false;
      if (areaFilter !== 'all' && classifyArea(q) !== areaFilter) return false;
      if (hideSolved && solvedItemIds.includes(q.itemId)) return false;
      return true;
    });

    if (!isUnlocked) {
      return [...list].sort((a, b) => {
        const aFree = freePreviewIdSet.has(a.itemId) ? 0 : 1;
        const bFree = freePreviewIdSet.has(b.itemId) ? 0 : 1;
        return aFree - bFree;
      });
    }
    return list;
  }, [itemBank, levelFilter, areaFilter, hideSolved, solvedItemIds, isUnlocked, freePreviewIdSet]);

  const totalPages = Math.max(1, Math.ceil(filteredDrillItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedDrillItems = filteredDrillItems.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  // Wrong items list
  const wrongItemsList = useMemo(() => {
    return itemBank.filter((q) => wrongItemIds.includes(q.itemId));
  }, [itemBank, wrongItemIds]);

  // TTS playback for listening items
  const handleSpeakQuestion = (q: ItemBankQuestion, rate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const rawText = (q.passageOrAudioText || q.questionStem || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\[[^\]]+\]/g, ' ')
      .trim();
    const utter = new SpeechSynthesisUtterance(rawText);
    utter.lang = 'ko-KR';
    utter.rate = rate;
    utter.onend = () => setSpeakingItemId(null);
    utter.onerror = () => setSpeakingItemId(null);
    setSpeakingItemId(q.itemId);
    window.speechSynthesis.speak(utter);
  };

  const handleStopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingItemId(null);
  };

  // Answer checking for Drill & Wrong Notebook
  const handleSelectOption = (itemId: string, idx: number) => {
    if (submittedAnswers[itemId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [itemId]: idx }));
  };

  const handleCheckAnswer = (q: ItemBankQuestion, fromWrongNotebook = false) => {
    const picked = selectedAnswers[q.itemId];
    if (picked === undefined) return;
    const isCorrect = picked === q.correctIndex;

    setSubmittedAnswers((prev) => ({ ...prev, [q.itemId]: true }));
    recordSolvedItem(q.itemId);

    if (!isCorrect) {
      if (!wrongItemIds.includes(q.itemId)) {
        saveWrongIds([q.itemId, ...wrongItemIds]);
      }
    } else if (fromWrongNotebook && wrongItemIds.includes(q.itemId)) {
      saveWrongIds(wrongItemIds.filter((id) => id !== q.itemId));
      setGraduatedMessage(`🎉 [${q.skillNameKo}] 문항을 맞혀 오답노트에서 졸업했습니다!`);
      setTimeout(() => setGraduatedMessage(null), 3500);
    }
  };

  const handleRetryItem = (itemId: string) => {
    setSubmittedAnswers((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  // Start Timed Mock Exam
  const startMockExam = () => {
    const pool = isUnlocked
      ? itemBank.filter((q) => mockLevel === 'all' || classifyLevelBucket(q) === mockLevel)
      : itemBank.filter((q) => freePreviewIdSet.has(q.itemId));

    const targetCount = isUnlocked ? Math.min(10, pool.length) : Math.min(3, pool.length);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, targetCount);
    const durationSec = isUnlocked ? 15 * 60 : 5 * 60;

    setMockQuestions(shuffled);
    setMockAnswers({});
    setMockTotalSec(durationSec);
    setMockRemainingSec(durationSec);
    setMockStatus('running');
  };

  const finishMockExam = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const newlyWrong: string[] = [];
    mockQuestions.forEach((q) => {
      recordSolvedItem(q.itemId);
      const picked = mockAnswers[q.itemId];
      if (picked === undefined || picked !== q.correctIndex) {
        if (!wrongItemIds.includes(q.itemId)) {
          newlyWrong.push(q.itemId);
        }
      }
    });
    if (newlyWrong.length > 0) {
      saveWrongIds([...newlyWrong, ...wrongItemIds]);
    }
    setMockStatus('finished');
  };

  // Render question stem with underlined emphasis support
  const renderFormattedStem = (stem: string) => {
    if (stem.includes('<u>') && stem.includes('</u>')) {
      const parts = stem.split(/(<u>.*?<\/u>)/g);
      return (
        <span className="whitespace-pre-line leading-relaxed">
          {parts.map((part, idx) => {
            if (part.startsWith('<u>') && part.endsWith('</u>')) {
              const inner = part.replace(/<\/?u>/g, '');
              return (
                <span
                  key={idx}
                  className="underline decoration-indigo-600 decoration-[2.5px] underline-offset-4 font-black text-indigo-950 bg-indigo-50 px-1.5 py-0.5 rounded mx-0.5 inline-block"
                >
                  {inner}
                </span>
              );
            }
            return <React.Fragment key={idx}>{part}</React.Fragment>;
          })}
        </span>
      );
    }
    return <span className="whitespace-pre-line leading-relaxed">{stem}</span>;
  };

  // Reusable Question Card renderer
  const renderQuestionCard = (q: ItemBankQuestion, displayNum: number, fromWrongNotebook = false) => {
    const isCardFreePreview = freePreviewIdSet.has(q.itemId);
    const canPlay = isUnlocked || isCardFreePreview;
    const area = classifyArea(q);
    const isListening = area === 'listening';
    // Hide listening transcripts by default for authentic TOPIK listening practice
    const isBlind = blindScripts[q.itemId] ?? true;
    const toggleBlind = () =>
      setBlindScripts((prev) => ({ ...prev, [q.itemId]: !(prev[q.itemId] ?? true) }));
    const isSpeaking = speakingItemId === q.itemId;
    const picked = selectedAnswers[q.itemId];
    const isSubmitted = Boolean(submittedAnswers[q.itemId]);
    const isCorrect = isSubmitted && picked === q.correctIndex;
    const activeExpLang = cardLangOverrides[q.itemId] || lang || 'ko';

    if (!canPlay) {
      return (
        <div
          key={q.itemId}
          className="relative bg-white rounded-2xl border border-slate-200 p-5 overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                #{displayNum}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                {getLevelBadgeText(q)}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {q.skillNameKo}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-black text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
              <Lock className="w-3 h-3" /> 유료 문항
            </span>
          </div>

          <div className="select-none blur-[4px] opacity-40 pointer-events-none space-y-2 py-2">
            <p className="text-sm font-semibold text-slate-800 line-clamp-2">{q.questionStem}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, idx) => (
                <div key={idx} className="p-2.5 rounded-xl border border-slate-200 text-xs text-slate-600">
                  {idx + 1}. {opt}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/30 flex flex-col items-center justify-center p-4 text-center">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md mb-2">
              <Lock className="w-5 h-5" />
            </div>
            <p className="text-sm font-black text-slate-900">
              실전 문제은행 전체 138문항 잠금 해제
            </p>
            <p className="text-xs text-slate-500 mt-0.5 max-w-md">
              단독 문제은행($12.90) 또는 TOPIK 올인원 합격 패스($34.90)로 1~6급 전 문항 + 6개국어 해설 + 15분 실전 모의고사를 바로 열어보세요.
            </p>
            <button
              onClick={openPaywallModal}
              className="mt-3 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white text-xs font-black shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>문제은행 / 패스 해금하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        key={q.itemId}
        className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4"
      >
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-900 text-white">
              Q{displayNum}
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
              {getLevelBadgeText(q)}
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {area === 'listening' ? '🎧 듣기' : area === 'writing' ? '✍️ 쓰기·표현' : '📖 읽기'} ·{' '}
              {q.skillNameKo}
            </span>
            {!isUnlocked && isCardFreePreview && (
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                무료 맛보기
              </span>
            )}
          </div>
          {solvedItemIds.includes(q.itemId) && (
            <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 풀이 완료
            </span>
          )}
        </div>

        {/* Listening Audio Bar (Studio MP3/WAV priority + Korean TTS fallback) */}
        {isListening && (() => {
          const studioAudio = getStoredAudioTrack(q.itemId);
          return (
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-sky-700 shrink-0" />
                  <span className="text-xs font-black text-sky-950">
                    {studioAudio ? '🎙️ 스튜디오 실전 듣기 음원' : '실전 듣기 음성 재생 (한국어 TTS)'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {!studioAudio && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSpeakQuestion(q, 1.0)}
                        className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Play className="w-3 h-3" /> 1.0배속
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSpeakQuestion(q, 0.8)}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-100 text-sky-800 border border-sky-300 text-[11px] font-bold cursor-pointer"
                      >
                        🐢 0.8배속
                      </button>
                      {isSpeaking && (
                        <button
                          type="button"
                          onClick={handleStopSpeech}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Square className="w-3 h-3" /> 정지
                        </button>
                      )}
                    </>
                  )}
                  <button
                    type="button"
                    onClick={toggleBlind}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {isBlind ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{isBlind ? '대본 보기' : '대본 가리기'}</span>
                  </button>
                </div>
              </div>
              {studioAudio && <audio controls src={studioAudio.audioUrl} className="w-full h-9" />}
            </div>
          );
        })()}

        {/* Question Stem + Passage / Message Box */}
        <div className="space-y-2.5">
          {isListening && isBlind && !isSubmitted ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center space-y-1.5">
              <Volume2 className="w-7 h-7 text-sky-500 mx-auto" />
              <p className="text-xs font-black text-slate-700">
                실전 듣기 모드 — 대본이 가려져 있습니다.
              </p>
              <p className="text-[11px] text-slate-500">
                위 [1.0배속] 버튼을 눌러 음성을 듣고 아래 보기에서 정답을 고르세요.
              </p>
            </div>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-900 font-semibold">
                {renderFormattedStem(q.questionStem || q.passage || '')}
              </div>
              {(q.passageOrAudioText || q.passage) &&
                (q.passageOrAudioText || q.passage) !== q.questionStem && (
                  <div className="p-4 rounded-xl bg-indigo-50/60 border-2 border-indigo-200/80 text-sm text-slate-900 font-medium whitespace-pre-line leading-relaxed shadow-xs">
                    {renderFormattedStem(q.passageOrAudioText || q.passage || '')}
                  </div>
                )}
            </>
          )}
        </div>

        {/* 4 Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {q.options.map((opt, idx) => {
            const isPicked = picked === idx;
            const isRightOption = idx === q.correctIndex;
            let btnStyle =
              'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800';

            if (!isSubmitted && isPicked) {
              btnStyle = 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-500/20';
            } else if (isSubmitted && isRightOption) {
              btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-400';
            } else if (isSubmitted && isPicked && !isRightOption) {
              btnStyle = 'border-rose-500 bg-rose-50 text-rose-950';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isSubmitted}
                onClick={() => handleSelectOption(q.itemId, idx)}
                className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-start gap-2.5 ${
                  isSubmitted ? 'cursor-default' : 'cursor-pointer'
                } ${btnStyle}`}
              >
                <span
                  className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-black ${
                    isSubmitted && isRightOption
                      ? 'bg-emerald-600 text-white'
                      : isSubmitted && isPicked && !isRightOption
                        ? 'bg-rose-600 text-white'
                        : isPicked
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="leading-snug pt-0.5">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Action Row */}
        {!isSubmitted ? (
          <div className="flex items-center justify-end">
            <button
              type="button"
              disabled={picked === undefined}
              onClick={() => handleCheckAnswer(q, fromWrongNotebook)}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-black transition-all cursor-pointer"
            >
              정답 확인 &amp; 해설 보기
            </button>
          </div>
        ) : (
          <div
            className={`p-4 rounded-xl border space-y-3 ${
              isCorrect
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-rose-50/70 border-rose-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <span
                  className={`text-sm font-black ${
                    isCorrect ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {isCorrect
                    ? '정답입니다!'
                    : `오답입니다 (정답: ${q.correctIndex + 1}번 · 오답노트에 자동 저장됨)`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRetryItem(q.itemId)}
                className="text-[11px] font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> 다시 풀기
              </button>
            </div>

            {/* 6-Language Explanation Switcher */}
            <div className="space-y-2 pt-2 border-t border-slate-200/70">
              <div className="flex items-center gap-1.5 flex-wrap">
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-[11px] font-bold text-slate-500 mr-1">해설 언어:</span>
                {EXPLANATION_LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() =>
                      setCardLangOverrides((prev) => ({ ...prev, [q.itemId]: l.code }))
                    }
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                      activeExpLang === l.code
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-white/90 p-3 rounded-lg border border-slate-200/70">
                {getMultilingualExplanation(q, activeExpLang)}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Mock Exam summary metrics
  const mockResultMetrics = useMemo(() => {
    if (mockStatus !== 'finished' || mockQuestions.length === 0) return null;
    let correct = 0;
    const areaStats = {
      reading: { total: 0, correct: 0 },
      listening: { total: 0, correct: 0 },
      writing: { total: 0, correct: 0 },
    };
    mockQuestions.forEach((q) => {
      const area = classifyArea(q);
      areaStats[area].total += 1;
      if (mockAnswers[q.itemId] === q.correctIndex) {
        correct += 1;
        areaStats[area].correct += 1;
      }
    });
    const accuracy = Math.round((correct / mockQuestions.length) * 100);
    return {
      correct,
      total: mockQuestions.length,
      accuracy,
      elapsedSec: mockTotalSec - mockRemainingSec,
      gradeEstimate: estimateTopikGrade(accuracy, mockLevel),
      areaStats,
    };
  }, [mockStatus, mockQuestions, mockAnswers, mockTotalSec, mockRemainingSec, mockLevel]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Hero Header */}
      <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-5">
          {/* Admin Testing Bar */}
          {isAdmin && (
            <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>
                  {adminPreviewAsFree
                    ? '👁️ [관리자] 무료 회원 잠금 화면 미리보기 중 (6문항 맛보기 + 132문항 잠금)'
                    : '🔓 [관리자 테스트 모드] 138문항 전 유형 + 15분 실전 모의고사 전체 해금됨'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAdminPreviewAsFree((v) => !v)}
                className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold text-[11px] transition-colors cursor-pointer"
              >
                {adminPreviewAsFree ? '🔓 관리자 전체 해금으로 돌아가기' : '👁️ 무료 회원 잠금 화면 테스트'}
              </button>
            </div>
          )}

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-indigo-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>HanUp TOPIK 실전 문제은행 · 6개 국어 해설 &amp; 듣기 TTS 완비</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                TOPIK 실전 문제은행 ({itemBank.length}문항)
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                TOPIK I(1~2급)부터 TOPIK II(5~6급)·쓰기 53번까지 실제 출제 문항 번호 그대로 훈련하세요.
                유형별 집중 드릴, 15분 타이머 실전 모의고사, 자동 오답노트까지 한 번에 제공합니다.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              {!isUnlocked ? (
                <button
                  type="button"
                  onClick={openPaywallModal}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white text-xs font-black shadow-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>138문항 전체 해금 ($12.90~)</span>
                </button>
              ) : (
                <div className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-black flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>전 문항 이용 가능</span>
                </div>
              )}
              <Link
                href="/"
                className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                교재 홈으로
              </Link>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 font-semibold">보유 실전 문항</div>
              <div className="text-lg font-black text-white mt-0.5">{itemBank.length}문항</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 font-semibold">이용 가능 범위</div>
              <div className="text-lg font-black text-emerald-300 mt-0.5">
                {isUnlocked ? `${itemBank.length}문항 전체` : `무료 맛보기 ${freePreviewIdSet.size}문항`}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 font-semibold">내가 푼 문항</div>
              <div className="text-lg font-black text-indigo-300 mt-0.5">{solvedItemIds.length}문항</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 font-semibold">자동 오답노트</div>
              <div className="text-lg font-black text-rose-300 mt-0.5">{wrongItemsList.length}문항</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-4 space-y-6">
        {/* 3 Mode Switcher Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => setActiveMode('drill')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeMode === 'drill'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>유형·급수 집중 드릴</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('mock')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeMode === 'mock'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Timer className="w-4 h-4 shrink-0" />
            <span>실전 타이머 모의고사</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('wrong')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeMode === 'wrong'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>자동 오답노트 ({wrongItemsList.length})</span>
          </button>
        </div>

        {/* Graduated Notification */}
        {graduatedMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs sm:text-sm font-black text-center">
            {graduatedMessage}
          </div>
        )}

        {/* ============================================================
            MODE 1: DRILL (급수·영역 필터 + 10문항 페이지네이션)
           ============================================================ */}
        {activeMode === 'drill' && (
          <div className="space-y-5">
            {/* Free User Notice Banner */}
            {!isUnlocked && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-pink-50 to-amber-50 border border-pink-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-black text-slate-900">
                    🎁 무료 맛보기 {freePreviewIdSet.size}문항(급수별 2문항씩)이 먼저 열려 있습니다!
                  </p>
                  <p className="text-xs text-slate-600">
                    나머지 {itemBank.length - freePreviewIdSet.size}문항과 15분 실전 모의고사는 <strong>문제은행 단독($12.90)</strong> 또는 <strong>TOPIK 올인원 패스($34.90 · 완주 시 1만 원 금액권)</strong>에서 바로 해금됩니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openPaywallModal}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-pink-700 text-white text-xs font-black shrink-0 cursor-pointer"
                >
                  전체 138문항 열기 →
                </button>
              </div>
            )}

            {/* Filter Panel */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-slate-800">
                  <Filter className="w-3.5 h-3.5 text-indigo-600" />
                  <span>급수 &amp; 영역 필터</span>
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hideSolved}
                    onChange={(e) => {
                      setHideSolved(e.target.checked);
                      setCurrentPage(1);
                    }}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>안 푼 문제만 보기</span>
                </label>
              </div>

              {/* Level Pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {(
                  [
                    { id: 'all', label: `전체 (${levelCounts.all})` },
                    { id: 'topik1', label: `TOPIK I · 1~2급 (${levelCounts.topik1})` },
                    { id: 'topik2_mid', label: `TOPIK II · 3~4급 (${levelCounts.topik2_mid})` },
                    { id: 'topik2_adv', label: `TOPIK II · 5~6급 (${levelCounts.topik2_adv})` },
                    { id: 'writing53', label: `쓰기 53번 (${levelCounts.writing53})` },
                  ] as { id: LevelFilter; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setLevelFilter(item.id);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      levelFilter === item.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Area Pills */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-100">
                {(
                  [
                    { id: 'all', label: '전체 영역' },
                    { id: 'reading', label: '📖 읽기' },
                    { id: 'listening', label: '🎧 듣기 (TTS 지원)' },
                    { id: 'writing', label: '✍️ 쓰기·표현' },
                  ] as { id: AreaFilter; label: string }[]
                ).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setAreaFilter(a.id);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      areaFilter === a.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question List */}
            {paginatedDrillItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <p className="text-sm font-black text-slate-800">
                  조건에 맞는 남은 문항이 없습니다!
                </p>
                <p className="text-xs text-slate-500">
                  필터를 초기화하거나 [안 푼 문제만 보기]를 해제해 보세요.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {paginatedDrillItems.map((q, i) =>
                  renderQuestionCard(q, (safePage - 1) * ITEMS_PER_PAGE + i + 1, false)
                )}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> 이전
                </button>
                <span className="text-xs font-black text-slate-700 px-3">
                  {safePage} / {totalPages} 페이지 (총 {filteredDrillItems.length}문항)
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                >
                  다음 <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            MODE 2: TIMED MOCK EXAM (15분 10문항 실전 / 무료 5분 3문항 체험)
           ============================================================ */}
        {activeMode === 'mock' && (
          <div className="space-y-5">
            {mockStatus === 'idle' && (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
                  <Timer className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-black text-slate-900">
                    {isUnlocked
                      ? '⏱️ TOPIK 실전 타이머 미니 모의고사 (10문항 · 15분 컷)'
                      : '⏱️ 무료 미니 모의고사 체험 (3문항 · 5분 컷)'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                    {isUnlocked
                      ? '선택한 급수에서 랜덤 10문항이 출제됩니다. 제출 즉시 예상 TOPIK 등급과 영역별 취약점을 진단하고, 틀린 문항은 오답노트에 자동 기록됩니다.'
                      : '무료 회원은 3문항(5분) 체험 모의고사를 풀 수 있습니다. 10문항(15분) 전 급수 실전 모의고사는 문제은행($12.90) 또는 올인원 패스($34.90)로 해금됩니다.'}
                  </p>
                </div>

                {isUnlocked && (
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {(
                      [
                        { id: 'all', label: '전체 혼합 (1~6급)' },
                        { id: 'topik1', label: 'TOPIK I (1~2급)' },
                        { id: 'topik2_mid', label: 'TOPIK II 중급 (3~4급)' },
                        { id: 'topik2_adv', label: 'TOPIK II 고급 (5~6급)' },
                      ] as { id: LevelFilter; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMockLevel(opt.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          mockLevel === opt.id
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
                  <button
                    type="button"
                    onClick={startMockExam}
                    className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    <Flame className="w-4 h-4" />
                    <span>
                      {isUnlocked ? '15분 실전 모의고사 시작하기' : '5분 무료 체험 모의고사 시작하기'}
                    </span>
                  </button>
                  {!isUnlocked && (
                    <button
                      type="button"
                      onClick={openPaywallModal}
                      className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-pink-700 text-white text-xs font-black cursor-pointer"
                    >
                      🔓 10문항 실전 모의고사 해금하기
                    </button>
                  )}
                </div>
              </div>
            )}

            {mockStatus === 'running' && (
              <div className="space-y-4">
                {/* Sticky Countdown Bar */}
                <div className="sticky top-16 z-20 bg-slate-900 text-white rounded-2xl p-3.5 sm:p-4 shadow-lg flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div
                      className={`px-3 py-1.5 rounded-xl font-mono text-base font-black flex items-center gap-1.5 ${
                        mockRemainingSec <= 120
                          ? 'bg-rose-600 text-white animate-pulse'
                          : 'bg-white/15 text-amber-300'
                      }`}
                    >
                      <Timer className="w-4 h-4" />
                      <span>{formatSeconds(mockRemainingSec)}</span>
                    </div>
                    <div className="text-xs">
                      <span className="font-black text-white">
                        응답 완료: {Object.keys(mockAnswers).length} / {mockQuestions.length}
                      </span>
                      <p className="text-[11px] text-slate-300">
                        시간 종료 시 자동 제출됩니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMockStatus('idle')}
                      className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      onClick={finishMockExam}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-black cursor-pointer"
                    >
                      답안 제출 &amp; 채점하기
                    </button>
                  </div>
                </div>

                {/* Mock Questions */}
                <div className="space-y-4">
                  {mockQuestions.map((q, idx) => {
                    const isListening = classifyArea(q) === 'listening';
                    const picked = mockAnswers[q.itemId];
                    return (
                      <div
                        key={q.itemId}
                        className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
                              {idx + 1}번
                            </span>
                            <span className="text-[11px] font-bold text-slate-600">
                              {getLevelBadgeText(q)} · {q.skillNameKo}
                            </span>
                          </div>
                          {isListening && (
                            <button
                              type="button"
                              onClick={() => handleSpeakQuestion(q, 1.0)}
                              className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> 음성 듣기
                            </button>
                          )}
                        </div>

                        <div className="space-y-2">
                          {isListening && (blindScripts[q.itemId] ?? true) ? (
                            <div className="p-4 rounded-xl bg-sky-50/70 border border-dashed border-sky-300 text-center space-y-1.5">
                              <Volume2 className="w-6 h-6 text-sky-600 mx-auto" />
                              <p className="text-xs font-black text-slate-800">
                                🎧 실전 듣기 모드 — 대본이 숨겨져 있습니다.
                              </p>
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleSpeakQuestion(q, 1.0)}
                                  className="px-3 py-1 rounded-lg bg-sky-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  ▶ 음성 듣기
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setBlindScripts((prev) => ({ ...prev, [q.itemId]: false }))
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                                >
                                  👁️ 대본 보기
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-900 font-semibold">
                                {renderFormattedStem(q.questionStem || q.passage || '')}
                              </div>
                              {(q.passageOrAudioText || q.passage) &&
                                (q.passageOrAudioText || q.passage) !== q.questionStem && (
                                  <div className="p-4 rounded-xl bg-indigo-50/60 border-2 border-indigo-200/80 text-sm text-slate-900 font-medium whitespace-pre-line leading-relaxed">
                                    {renderFormattedStem(q.passageOrAudioText || q.passage || '')}
                                  </div>
                                )}
                            </>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isPicked = picked === optIdx;
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  setMockAnswers((prev) => ({ ...prev, [q.itemId]: optIdx }))
                                }
                                className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-start gap-2.5 cursor-pointer transition-all ${
                                  isPicked
                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-500/20'
                                    : 'border-slate-200 bg-white hover:border-indigo-300 text-slate-800'
                                }`}
                              >
                                <span
                                  className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-black ${
                                    isPicked
                                      ? 'bg-indigo-600 text-white'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {optIdx + 1}
                                </span>
                                <span className="pt-0.5">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={finishMockExam}
                    className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black shadow-lg cursor-pointer"
                  >
                    모의고사 최종 제출 &amp; 성적표 확인
                  </button>
                </div>
              </div>
            )}

            {mockStatus === 'finished' && mockResultMetrics && (
              <div className="space-y-5">
                {/* Score Summary Card */}
                <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                        <Trophy className="w-4 h-4" /> 모의고사 채점 완료
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black">
                        {mockResultMetrics.correct} / {mockResultMetrics.total} 정답 ({mockResultMetrics.accuracy}%)
                      </h2>
                      <p className="text-xs text-indigo-200">
                        소요 시간: {formatSeconds(mockResultMetrics.elapsedSec)} · 틀린 문항은 자동 오답노트에 저장되었습니다.
                      </p>
                    </div>
                    <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                      <div className="text-[11px] text-indigo-200 font-semibold">진단 결과</div>
                      <div className="text-base font-black text-amber-300 mt-0.5">
                        {mockResultMetrics.gradeEstimate}
                      </div>
                    </div>
                  </div>

                  {/* Area Breakdown */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { key: 'reading', label: '📖 읽기' },
                        { key: 'listening', label: '🎧 듣기' },
                        { key: 'writing', label: '✍️ 쓰기·표현' },
                      ] as const
                    ).map((area) => {
                      const st = mockResultMetrics.areaStats[area.key];
                      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : null;
                      return (
                        <div key={area.key} className="p-3 rounded-xl bg-white/10 border border-white/10">
                          <div className="text-xs font-bold text-slate-200">{area.label}</div>
                          <div className="text-lg font-black text-white mt-0.5">
                            {pct !== null ? `${pct}% (${st.correct}/${st.total})` : '미출제'}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setMockStatus('idle')}
                      className="px-5 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-slate-100 text-xs font-black cursor-pointer"
                    >
                      새 모의고사 다시 응시
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveMode('wrong')}
                      className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-black cursor-pointer"
                    >
                      오답노트 바로 복습하기 ({wrongItemsList.length})
                    </button>
                  </div>
                </div>

                {/* Detailed Review List */}
                <div className="space-y-3">
                  <h3 className="text-sm font-black text-slate-900">문항별 정오표 &amp; 6개 국어 해설</h3>
                  {mockQuestions.map((q, idx) => {
                    const picked = mockAnswers[q.itemId];
                    const isRight = picked === q.correctIndex;
                    const activeExpLang = cardLangOverrides[q.itemId] || lang || 'ko';
                    return (
                      <div
                        key={q.itemId}
                        className={`bg-white rounded-2xl border p-5 space-y-3 ${
                          isRight ? 'border-emerald-200' : 'border-rose-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs font-black px-2.5 py-1 rounded-lg text-white ${
                                isRight ? 'bg-emerald-600' : 'bg-rose-600'
                              }`}
                            >
                              {idx + 1}번 · {isRight ? '정답' : '오답'}
                            </span>
                            <span className="text-xs font-bold text-slate-600">{q.skillNameKo}</span>
                          </div>
                          <span className="text-xs font-bold text-slate-500">
                            내 답: {picked !== undefined ? `${picked + 1}번` : '미응답'} / 정답:{' '}
                            <strong className="text-emerald-700">{q.correctIndex + 1}번</strong>
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line bg-slate-50 p-3 rounded-xl font-semibold">
                            {q.questionStem}
                          </p>
                          {(q.passageOrAudioText || q.passage) &&
                            (q.passageOrAudioText || q.passage) !== q.questionStem && (
                              <p className="text-xs sm:text-sm text-slate-900 whitespace-pre-line bg-indigo-50/70 border border-indigo-200 p-3 rounded-xl">
                                {q.passageOrAudioText || q.passage}
                              </p>
                            )}
                        </div>

                        <div className="flex items-center gap-1 flex-wrap">
                          {EXPLANATION_LANGS.map((l) => (
                            <button
                              key={l.code}
                              type="button"
                              onClick={() =>
                                setCardLangOverrides((prev) => ({ ...prev, [q.itemId]: l.code }))
                              }
                              className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                                activeExpLang === l.code
                                  ? 'bg-slate-900 text-white'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {l.label}
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {getMultilingualExplanation(q, activeExpLang)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            MODE 3: AUTOMATIC WRONG ANSWER NOTEBOOK (자동 오답노트)
           ============================================================ */}
        {activeMode === 'wrong' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                  <span>자동 오답노트 ({wrongItemsList.length}문항)</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  드릴·모의고사에서 틀린 문항이 자동 수집됩니다. 여기서 다시 풀어 정답을 맞히면 오답노트에서 자동으로 졸업합니다!
                </p>
              </div>
              {wrongItemsList.length > 0 && (
                <button
                  type="button"
                  onClick={() => saveWrongIds([])}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 text-xs font-bold cursor-pointer"
                >
                  오답노트 비우기
                </button>
              )}
            </div>

            {wrongItemsList.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-2.5">
                <Award className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="text-base font-black text-slate-900">
                  현재 저장된 오답이 없습니다!
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  [유형·급수 집중 드릴]이나 [실전 타이머 모의고사]에서 문제를 풀다가 틀리면 이곳에 자동으로 정리됩니다.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveMode('drill')}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white text-xs font-black cursor-pointer"
                >
                  문제 풀러 가기 →
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {wrongItemsList.map((q, idx) => renderQuestionCard(q, idx + 1, true))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
