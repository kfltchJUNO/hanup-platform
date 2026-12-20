'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Headphones,
  PenTool,
  Bookmark,
  Volume2,
  VolumeX,
  Mic,
  Languages,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
  Type,
  Sun,
  Moon,
  Columns,
  File,
  Lock,
  Target,
  Lightbulb,
  Play,
  Eye,
  EyeOff,
  Compass,
  Image as ImageIcon,
} from 'lucide-react';
import {
  AuthoringBlock,
  VocabAnnotation,
  ItemBankQuestion,
} from '../types/hanup';
import {
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
} from '../lib/i18n';
import { injectZeroWidthWatermark } from '../lib/security';
import { PrepChapterRichContent } from '../mock/topikPrepRichContent';
import { PrepMiniWritingTask } from '../mock/topikPrepData';
import {
  getStoredAudioTrack,
  loadAllStoredAudioTracksAsync,
  subscribeToAudioUpdates,
  StoredAudioTrack,
} from '../lib/audioStore';
import {
  getSceneImageAsync,
  subscribeToSceneImageUpdates,
  StoredSceneImage,
} from '../lib/sceneImageStore';
import { extractDialogueUnitsFromPassage } from '../lib/dialogueParser';

export type PaperTheme = 'cream' | 'white' | 'sepia';
export type BookViewMode = 'spread' | 'single';
export type BookFontSize = 'sm' | 'md' | 'lg';

interface EBookReaderSpreadProps {
  currentBlock: AuthoringBlock;
  seriesId?: string;
  seriesTitle?: string;
  chapterTitle?: string;
  chapterNumber?: number;
  totalChapters?: number;
  lang: SupportedLanguage;
  licenseToken: string;
  onOpenSoriTutor: (sentence: string) => void;
  onJumpToWritingTab?: () => void;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
  hasPrevChapter?: boolean;
  hasNextChapter?: boolean;
  isPreviewMode?: boolean;
  onUnlockFullAccess?: () => void;
  prepRichContent?: PrepChapterRichContent | null;
  prepMiniTask?: PrepMiniWritingTask | null;
  chapterItems?: ItemBankQuestion[];
}

export const EBookReaderSpread: React.FC<EBookReaderSpreadProps> = ({
  currentBlock,
  seriesId = '',
  seriesTitle = '한업 한국어 스마트 마스터',
  chapterTitle = '현대 사회와 인공지능의 공존',
  chapterNumber = 1,
  totalChapters = 12,
  lang,
  licenseToken,
  onOpenSoriTutor,
  onJumpToWritingTab,
  onPrevChapter,
  onNextChapter,
  hasPrevChapter = true,
  hasNextChapter = true,
  isPreviewMode = false,
  onUnlockFullAccess,
  prepRichContent = null,
  prepMiniTask = null,
  chapterItems = [],
}) => {
  // E-Reader preferences
  const [paperTheme, setPaperTheme] = useState<PaperTheme>('cream');
  const [viewMode, setViewMode] = useState<BookViewMode>('spread');
  const [fontSize, setFontSize] = useState<BookFontSize>('md');
  const [useSerifFont, setUseSerifFont] = useState<boolean>(true);
  const [showFullExplanation] = useState<boolean>(true);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  // Multi-spread state: 0 = 1~2p (도입·사진·본문), 1 = 3~4p (문법·어휘 연습), 2 = 5~6p (TOPIK 타겟 실전 훈련)
  const hasMultiSpread = Boolean(prepRichContent);
  const totalSpreads = hasMultiSpread ? 3 : 1;
  const [activeSpread, setActiveSpread] = useState<number>(0);

  // Image error fallback + Admin-pasted custom scene photo (IndexedDB)
  const [sceneImgError, setSceneImgError] = useState<boolean>(false);
  const [customSceneImage, setCustomSceneImage] = useState<StoredSceneImage | null>(null);

  useEffect(() => {
    let active = true;
    const cid = currentBlock.chapterId;
    if (!cid) {
      setCustomSceneImage(null);
      return;
    }
    const refreshImg = async () => {
      const saved = await getSceneImageAsync(cid);
      if (active) {
        setCustomSceneImage(saved);
        if (saved) setSceneImgError(false);
      }
    };
    void refreshImg();
    const unsub = subscribeToSceneImageUpdates(() => {
      void refreshImg();
    });
    return () => {
      active = false;
      unsub();
    };
  }, [currentBlock.chapterId]);

  // Active selected vocabulary for margin note
  const [activeVocab, setActiveVocab] = useState<VocabAnnotation | null>(
    currentBlock.vocabAnnotations[0] || null
  );

  // Audio playback state (Studio HTML5 Audio element + browser TTS fallback)
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.8 | 1.0 | 1.2>(1.0);
  const [storedAudioMap, setStoredAudioMap] = useState<Record<string, StoredAudioTrack | null>>({});
  const studioAudioElRef = useRef<HTMLAudioElement | null>(null);

  // Spread 2: Foundation Practice Drill states
  const [drillPicks, setDrillPicks] = useState<Record<string, number>>({});
  const [drillChecked, setDrillChecked] = useState<Record<string, boolean>>({});
  const [miniInput, setMiniInput] = useState<string>('');
  const [miniResult, setMiniResult] = useState<'idle' | 'correct' | 'partial' | 'wrong'>('idle');
  const [miniFeedbackText, setMiniFeedbackText] = useState<string>('');
  const [miniSuggestedForm, setMiniSuggestedForm] = useState<string>('');
  const [miniSource, setMiniSource] = useState<'exact_match' | 'ai_semantic' | 'fallback_keyword' | null>(null);
  const [isCheckingMini, setIsCheckingMini] = useState<boolean>(false);

  // Spread 3: Target Listening & Reading Item states
  const [itemPicks, setItemPicks] = useState<Record<string, number>>({});
  const [itemChecked, setItemChecked] = useState<Record<string, boolean>>({});
  const [blindListeningIds, setBlindListeningIds] = useState<Record<string, boolean>>({});

  // Reset spread & interactive state when chapter changes
  useEffect(() => {
    setActiveSpread(0);
    setSceneImgError(false);
    setActiveVocab(currentBlock.vocabAnnotations[0] || null);
    setDrillPicks({});
    setDrillChecked({});
    setMiniInput('');
    setMiniResult('idle');
    setItemPicks({});
    setItemChecked({});
    setBlindListeningIds({});
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setSpeakingKey(null);
  }, [currentBlock.blockId, currentBlock.vocabAnnotations]);

  const passageDialogueUnits = currentBlock.chapterId
    ? extractDialogueUnitsFromPassage(currentBlock.chapterId, currentBlock.koContent)
    : [];

  // Load any Admin-generated custom listening audio tracks from IndexedDB & subscribe to live cross-tab sync
  useEffect(() => {
    let active = true;
    const refreshAudio = async () => {
      const allTracks = await loadAllStoredAudioTracksAsync();
      if (!active) return;
      const map: Record<string, StoredAudioTrack | null> = {};
      if (currentBlock.chapterId) {
        map[currentBlock.chapterId] = allTracks[currentBlock.chapterId] || getStoredAudioTrack(currentBlock.chapterId);
        map[`${currentBlock.chapterId}_dialogue`] =
          allTracks[`${currentBlock.chapterId}_dialogue`] ||
          getStoredAudioTrack(`${currentBlock.chapterId}_dialogue`);
        const units = extractDialogueUnitsFromPassage(
          currentBlock.chapterId,
          currentBlock.koContent
        );
        units.forEach((u) => {
          map[u.unitKey] = allTracks[u.unitKey] || getStoredAudioTrack(u.unitKey);
        });
      }
      chapterItems.forEach((it) => {
        map[it.itemId] = allTracks[it.itemId] || getStoredAudioTrack(it.itemId);
      });
      setStoredAudioMap(map);
    };

    void refreshAudio();
    const unsubscribe = subscribeToAudioUpdates(() => {
      void refreshAudio();
    });
    return () => {
      active = false;
      unsubscribe();
      if (studioAudioElRef.current) {
        studioAudioElRef.current.pause();
        studioAudioElRef.current = null;
      }
    };
  }, [currentBlock.chapterId, currentBlock.koContent, chapterItems]);

  // Page flip handler (turns internal book pages first, then chapters)
  const handleTurnPrev = () => {
    if (activeSpread > 0) {
      setActiveSpread((s) => s - 1);
    } else if (hasPrevChapter && onPrevChapter) {
      onPrevChapter();
    }
  };

  const handleTurnNext = () => {
    if (activeSpread < totalSpreads - 1) {
      setActiveSpread((s) => s + 1);
    } else if (hasNextChapter && onNextChapter) {
      onNextChapter();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        handleTurnPrev();
      } else if (e.key === 'ArrowRight') {
        handleTurnNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSpread, totalSpreads, hasPrevChapter, hasNextChapter, onPrevChapter, onNextChapter]);

  // TTS helper
  const speakText = (text: string, key: string, rate: number = playbackSpeed) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingKey === key) {
      window.speechSynthesis.cancel();
      setSpeakingKey(null);
      setIsPlayingAudio(false);
      return;
    }
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/<[^>]+>/g, ' ').replace(/─+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'ko-KR';
    utterance.rate = rate;
    utterance.onend = () => {
      setSpeakingKey(null);
      setIsPlayingAudio(false);
    };
    utterance.onerror = () => {
      setSpeakingKey(null);
      setIsPlayingAudio(false);
    };
    setSpeakingKey(key);
    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  // Priority: play admin-generated ElevenLabs studio MP3 first; fallback to browser TTS only if none exists
  const handleToggleSpeech = () => {
    if (isPlayingAudio) {
      if (studioAudioElRef.current) {
        studioAudioElRef.current.pause();
        studioAudioElRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingKey(null);
      setIsPlayingAudio(false);
      return;
    }

    const preferredStudioTrack =
      passageDialogueUnits.map((u) => storedAudioMap[u.unitKey]).find((t) => Boolean(t?.audioUrl)) ||
      (currentBlock.chapterId ? storedAudioMap[currentBlock.chapterId] : null) ||
      (currentBlock.chapterId ? storedAudioMap[`${currentBlock.chapterId}_dialogue`] : null);

    if (preferredStudioTrack?.audioUrl) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      const audio = new Audio(preferredStudioTrack.audioUrl);
      audio.playbackRate = playbackSpeed;
      audio.onended = () => {
        studioAudioElRef.current = null;
        setSpeakingKey(null);
        setIsPlayingAudio(false);
      };
      audio.onerror = () => {
        studioAudioElRef.current = null;
        setSpeakingKey(null);
        setIsPlayingAudio(false);
      };
      studioAudioElRef.current = audio;
      setSpeakingKey('studio_main');
      setIsPlayingAudio(true);
      void audio.play();
      return;
    }

    speakText(currentBlock.koContent, 'main_passage', playbackSpeed);
  };

  // Split chapter items into Listening vs Reading
  const listeningItems = chapterItems.filter((q) => {
    const txt = `${q.itemId} ${q.skillNameKo} ${q.questionStem}`;
    return txt.includes('_listen_') || txt.includes('_list_') || txt.includes('듣기');
  });
  const readingItems = chapterItems.filter((q) => !listeningItems.includes(q));

  const isTopikPrep =
    seriesId === 'hanup_topik_prep' ||
    currentBlock.seriesId === 'hanup_topik_prep' ||
    Boolean(prepRichContent);

  const chapterStandardLabel = isTopikPrep
    ? 'TOPIK I (1~2급) 기초·합격 표준'
    : seriesId === 'hanup_topik_challenge'
      ? 'TOPIK II 중급 (3~4급) 실전 표준'
      : seriesId === 'hanup_topik_writing53'
        ? 'TOPIK II 쓰기 53번 도표 특강'
        : 'TOPIK II 고급 (5~6급) 및 아카데믹 표준';

  // Theme style mapping
  const themeStyles = {
    cream: {
      bgBook: 'bg-[#fbf9f4]',
      bgPage: 'bg-[#fbf9f4]',
      textPrimary: 'text-[#2b2723]',
      textSecondary: 'text-[#6b645c]',
      borderPage: 'border-[#e8e2d5]',
      divider: 'border-[#ded7c8]',
      highlight: 'bg-[#faecd0] text-[#7a4800]',
      shadowSpineLeft: 'bg-gradient-to-r from-transparent via-black/[0.03] to-black/[0.12]',
      shadowSpineRight: 'bg-gradient-to-r from-black/[0.12] via-black/[0.03] to-transparent',
      boxBg: 'bg-[#f4efe4]',
      badgeColor: 'bg-[#ebdcc4] text-[#5e4726]',
    },
    white: {
      bgBook: 'bg-white',
      bgPage: 'bg-white',
      textPrimary: 'text-slate-900',
      textSecondary: 'text-slate-600',
      borderPage: 'border-slate-200',
      divider: 'border-slate-200',
      highlight: 'bg-amber-100 text-amber-950',
      shadowSpineLeft: 'bg-gradient-to-r from-transparent via-black/[0.02] to-black/[0.09]',
      shadowSpineRight: 'bg-gradient-to-r from-black/[0.09] via-black/[0.02] to-transparent',
      boxBg: 'bg-slate-50',
      badgeColor: 'bg-slate-100 text-slate-800',
    },
    sepia: {
      bgBook: 'bg-[#292524]',
      bgPage: 'bg-[#292524]',
      textPrimary: 'text-[#f5f0ea]',
      textSecondary: 'text-[#b8aea4]',
      borderPage: 'border-[#443e39]',
      divider: 'border-[#443e39]',
      highlight: 'bg-[#4a3b2c] text-[#ffd699]',
      shadowSpineLeft: 'bg-gradient-to-r from-transparent via-black/[0.2] to-black/[0.5]',
      shadowSpineRight: 'bg-gradient-to-r from-black/[0.5] via-black/[0.2] to-transparent',
      boxBg: 'bg-[#35302d]',
      badgeColor: 'bg-[#473f3a] text-[#ded3c8]',
    },
  };

  const currentTheme = themeStyles[paperTheme];

  const fontSizeClass = {
    sm: 'text-xs sm:text-sm leading-relaxed sm:leading-loose',
    md: 'text-sm sm:text-base leading-loose sm:leading-[2.1rem]',
    lg: 'text-base sm:text-lg leading-loose sm:leading-[2.3rem]',
  }[fontSize];

  const fontFamClass = useSerifFont ? 'font-serif tracking-normal' : 'font-sans tracking-tight';

  // Calculate realistic 6-page-per-chapter book folio numbers
  const pagesPerChapter = hasMultiSpread ? 6 : 2;
  const leftPageNum = (chapterNumber - 1) * pagesPerChapter + activeSpread * 2 + 1;
  const rightPageNum = leftPageNum + 1;

  const canGoPrev = activeSpread > 0 || (hasPrevChapter && Boolean(onPrevChapter));
  const canGoNext = activeSpread < totalSpreads - 1 || (hasNextChapter && Boolean(onNextChapter));

  const checkMiniWriting = async () => {
    if (!prepMiniTask || !miniInput.trim() || isCheckingMini) return;
    setIsCheckingMini(true);
    setMiniResult('idle');
    setMiniFeedbackText('');
    setMiniSuggestedForm('');
    setMiniSource(null);

    try {
      const res = await fetch('/api/ai/check-sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          situation: prepMiniTask.situation,
          sentenceBefore: prepMiniTask.sentenceBefore,
          sentenceAfter: prepMiniTask.sentenceAfter,
          targetTitle: prepMiniTask.title,
          acceptedKeywords: prepMiniTask.acceptedKeywords,
          correctFeedback: prepMiniTask.correctFeedback,
          hintFeedback: prepMiniTask.hintFeedback,
          studentAnswer: miniInput.trim(),
          lang,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.success) {
        const verdict = data.verdict as 'correct' | 'partial' | 'incorrect';
        setMiniResult(verdict === 'incorrect' ? 'wrong' : verdict);
        setMiniFeedbackText(data.feedbackKo || '');
        setMiniSuggestedForm(data.suggestedBetterForm || '');
        setMiniSource(data.source || 'ai_semantic');
        return;
      }
    } catch {
      // fallback below
    } finally {
      setIsCheckingMini(false);
    }

    const normalized = miniInput.trim().replace(/\s+/g, '');
    const isHit = prepMiniTask.acceptedKeywords.some((kw) =>
      normalized.includes(kw.replace(/\s+/g, ''))
    );
    setMiniResult(isHit ? 'correct' : 'wrong');
    setMiniFeedbackText(isHit ? prepMiniTask.correctFeedback : prepMiniTask.hintFeedback);
    setMiniSource('fallback_keyword');
  };

  const renderSpreadLockOverlay = (sectionName: string) => (
    <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white border border-slate-700 shadow-lg space-y-3 text-center my-6 font-sans">
      <div className="w-11 h-11 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center mx-auto">
        <Lock className="w-5 h-5" />
      </div>
      <h4 className="text-sm sm:text-base font-black text-amber-300">
        [{sectionName}] 구간은 정식 수강권 해금 후 이용 가능합니다
      </h4>
      <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
        무료 맛보기에서는 1과 도입·본문 일부만 체험할 수 있습니다. 문법 공식 카드, 즉석 연습문제 3문항, TOPIK I 실전 듣기·읽기 타겟 훈련 전체는 수강 신청 후 바로 열립니다.
      </p>
      {onUnlockFullAccess && (
        <button
          type="button"
          onClick={onUnlockFullAccess}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-all cursor-pointer"
        >
          🔓 전체 6페이지 교재 &amp; 12강 잠금 해제하기
        </button>
      )}
    </div>
  );

  // Reusable mini real-exam item card for Spread 3
  const renderExamTargetItem = (q: ItemBankQuestion, idx: number, isListeningItem: boolean) => {
    const picked = itemPicks[q.itemId];
    const checked = Boolean(itemChecked[q.itemId]);
    const isCorrect = checked && picked === q.correctIndex;
    const customAudio = storedAudioMap[q.itemId];
    // Listening transcripts are hidden by default for realistic listening practice!
    const isBlind = blindListeningIds[q.itemId] ?? true;
    const toggleBlind = () =>
      setBlindListeningIds((p) => ({ ...p, [q.itemId]: !(p[q.itemId] ?? true) }));
    // Show only the instruction line (hide spoken dialogue) when blind mode is active
    const listeningInstructionOnly = (() => {
      const firstBlock = (q.questionStem || '').split(/\n\s*\n/)[0]?.trim() || '';
      if (/^(?:남자|여자|민수|수진|직원)\s*[:：]/.test(firstBlock)) {
        return '다음을 듣고 알맞은 답을 고르십시오.';
      }
      return firstBlock || '다음을 듣고 알맞은 답을 고르십시오.';
    })();

    return (
      <div
        key={q.itemId}
        className={`p-4 rounded-2xl border ${currentTheme.divider} bg-white/95 text-slate-900 space-y-3 shadow-xs font-sans`}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span
            className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
              isListeningItem ? 'bg-sky-100 text-sky-800' : 'bg-indigo-100 text-indigo-800'
            }`}
          >
            {isListeningItem ? `🎧 실전 듣기 ${idx + 1}` : `📖 실전 읽기 ${idx + 1}`} · {q.skillNameKo}
          </span>
          {customAudio && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              🎙️ 스튜디오 음원 연결됨
            </span>
          )}
        </div>

        {/* Listening Audio Player */}
        {isListeningItem && (
          <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
            {customAudio?.audioUrl ? (
              <div className="space-y-1.5">
                <audio controls src={customAudio.audioUrl} className="w-full h-9" />
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={toggleBlind}
                    className="text-[11px] font-bold text-sky-800 flex items-center gap-1 cursor-pointer"
                  >
                    {isBlind ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{isBlind ? '대본 보기' : '대본 가리기'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      speakText(q.passageOrAudioText || q.passage || q.questionStem, `item_${q.itemId}`, 1.0)
                    }
                    className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3" />
                    <span>{speakingKey === `item_${q.itemId}` ? '정지' : '1.0x 듣기'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(
                        q.passageOrAudioText || q.passage || q.questionStem,
                        `item_slow_${q.itemId}`,
                        0.8
                      )
                    }
                    className="px-2 py-1 rounded-lg bg-white border border-sky-300 text-sky-800 text-[11px] font-bold cursor-pointer"
                  >
                    🐢 0.8x
                  </button>
                </div>
                <button
                  type="button"
                  onClick={toggleBlind}
                  className="text-[11px] font-bold text-sky-800 flex items-center gap-1 cursor-pointer"
                >
                  {isBlind ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{isBlind ? '대본 보기' : '대본 가리기'}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Stem + Passage / Text Message Box */}
        {isListeningItem && isBlind && !checked ? (
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-800">{listeningInstructionOnly}</p>
            <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-[11px] text-slate-500">
              🎧 실전 듣기 모드 (기본 숨김) — 음성을 듣고 아래 보기에서 정답을 고르세요! (채점 후 대본 자동 공개)
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs leading-relaxed whitespace-pre-line font-bold text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
              {q.questionStem}
            </p>
            {(q.passageOrAudioText || q.passage) &&
              (q.passageOrAudioText || q.passage) !== q.questionStem && (
                <div className="p-3.5 rounded-xl bg-indigo-50/60 border-2 border-indigo-200/80 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-medium text-slate-900 shadow-xs">
                  {q.passageOrAudioText || q.passage}
                </div>
              )}
          </div>
        )}

        {/* Options */}
        <div className="grid grid-cols-1 gap-1.5">
          {q.options.map((opt, optIdx) => {
            const isSelected = picked === optIdx;
            const isRight = optIdx === q.correctIndex;
            let cls = 'border-slate-200 bg-white hover:border-indigo-300 text-slate-700';
            if (!checked && isSelected) cls = 'border-indigo-600 bg-indigo-50 text-indigo-950 font-bold';
            if (checked && isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
            if (checked && isSelected && !isRight) cls = 'border-rose-500 bg-rose-50 text-rose-950';
            return (
              <button
                key={optIdx}
                type="button"
                disabled={checked}
                onClick={() => setItemPicks((p) => ({ ...p, [q.itemId]: optIdx }))}
                className={`px-3 py-2 rounded-xl border text-left text-xs transition-all flex items-center gap-2 ${
                  checked ? 'cursor-default' : 'cursor-pointer'
                } ${cls}`}
              >
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-black flex items-center justify-center shrink-0">
                  {optIdx + 1}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button
            type="button"
            disabled={picked === undefined}
            onClick={() => setItemChecked((p) => ({ ...p, [q.itemId]: true }))}
            className="w-full py-2 rounded-xl bg-slate-900 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-black cursor-pointer"
          >
            정답 확인
          </button>
        ) : (
          <div
            className={`p-3 rounded-xl text-xs space-y-1 ${
              isCorrect
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border border-rose-200 text-rose-900'
            }`}
          >
            <div className="font-black flex items-center gap-1">
              {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
              <span>{isCorrect ? '정답입니다!' : `아쉬워요! 정답은 ${q.correctIndex + 1}번입니다.`}</span>
            </div>
            <p className="text-[11px] leading-relaxed opacity-90">
              {q.multilingualExplanations?.[lang] || q.explanationKo}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4 font-sans select-text">
      {/* =========================================================================
          1. E-READER TOP TOOLBAR (도서 환경설정 바)
      ========================================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-sm text-xs">
        {/* Left: View Mode & Paper Theme & Font controls */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setViewMode('spread')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                viewMode === 'spread'
                  ? 'bg-white text-indigo-700 shadow-xs font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">양면 스프레드</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-white text-indigo-700 shadow-xs font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <File className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">단면 리더</span>
            </button>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setPaperTheme('cream')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                paperTheme === 'cream'
                  ? 'bg-[#fbf9f4] text-amber-950 shadow-xs ring-1 ring-amber-300'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>📜</span>
              <span className="hidden md:inline">크림지</span>
            </button>
            <button
              type="button"
              onClick={() => setPaperTheme('white')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                paperTheme === 'white'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-300'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sun className="w-3 h-3 text-amber-500" />
              <span className="hidden md:inline">화이트</span>
            </button>
            <button
              type="button"
              onClick={() => setPaperTheme('sepia')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                paperTheme === 'sepia'
                  ? 'bg-[#292524] text-[#f5f0ea] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Moon className="w-3 h-3 text-indigo-300" />
              <span className="hidden md:inline">세피아</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setUseSerifFont(!useSerifFont)}
            className={`px-2.5 py-1.5 rounded-xl border font-bold text-[11px] transition-all flex items-center gap-1 cursor-pointer ${
              useSerifFont
                ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>{useSerifFont ? '명조' : '고딕'}</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  fontSize === sz ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Audio Player & Bookmarks */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl">
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`flex items-center gap-1 font-bold text-xs cursor-pointer ${
                isPlayingAudio ? 'text-rose-600 animate-pulse' : 'text-slate-700 hover:text-indigo-600'
              }`}
            >
              {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isPlayingAudio ? '정지' : '본문 듣기'}</span>
            </button>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1">
              {([0.8, 1.0, 1.2] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded cursor-pointer ${
                    playbackSpeed === spd ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-600'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
            }`}
            title="현재 페이지 책갈피 저장"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* =========================================================================
          1.5. 6-PAGE MULTI-SPREAD NAVIGATION BAR (TOPIK I 준비편 전용 3단계 페이지 탭)
      ========================================================================= */}
      {hasMultiSpread && prepRichContent && (
        <div className="bg-white rounded-2xl border border-emerald-200 p-3 shadow-xs space-y-3">
          {/* TOPIK I 70-Question Escalation Roadmap */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-black text-white ${
                  prepRichContent.stageNum === 1
                    ? 'bg-emerald-600'
                    : prepRichContent.stageNum === 2
                      ? 'bg-blue-600'
                      : 'bg-violet-600'
                }`}
              >
                {prepRichContent.stageLabel}
              </span>
              <span className="text-xs font-black text-slate-800 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-rose-600" />
                <span>
                  이번 과 실전 타겟: {prepRichContent.targetListeningRange} · {prepRichContent.targetReadingRange}
                </span>
              </span>
            </div>
            <span className="text-[11px] font-bold text-slate-500">
              총 6페이지 (3회 펼침) · 현재 {activeSpread * 2 + 1}~{activeSpread * 2 + 2}쪽
            </span>
          </div>

          {/* Visual TOPIK I Exam Map Bar (1~4과 기초 → 5~8과 중반 → 9~12과 후반 70번) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
              <span>1~4과: 입문 (듣기 1~16 · 읽기 31~42)</span>
              <span>5~8과: 중반 (듣기 17~24 · 읽기 43~58)</span>
              <span className="text-violet-700 font-black">9~12과: 후반 고득점 (듣기 25~30 · 읽기 59~70)</span>
            </div>
            <div className="relative h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="absolute inset-y-0 bg-emerald-200/70 left-0"
                style={{ width: `${prepRichContent.targetProgressStart}%` }}
              />
              <div
                className="absolute inset-y-0 rounded-full bg-gradient-to-r from-emerald-500 via-blue-500 to-violet-600 shadow-xs"
                style={{
                  left: `${prepRichContent.targetProgressStart}%`,
                  width: `${Math.max(10, prepRichContent.targetProgressEnd - prepRichContent.targetProgressStart)}%`,
                }}
              />
            </div>
          </div>

          {/* 3 Spread Tabs */}
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { idx: 0, label: '📖 1~2쪽 · 도입·사진·본문', sub: '상황 이해 & 확장 대화' },
              { idx: 1, label: '✍️ 3~4쪽 · 문법·기초 연습', sub: '공식 카드 & 4종 드릴' },
              { idx: 2, label: '🎯 5~6쪽 · 실전 타겟 훈련', sub: 'TOPIK I 실제 유형 풀이' },
            ].map((tab) => (
              <button
                key={tab.idx}
                type="button"
                onClick={() => setActiveSpread(tab.idx)}
                className={`p-2 sm:px-3 sm:py-2 rounded-xl text-left transition-all border cursor-pointer ${
                  activeSpread === tab.idx
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="text-[11px] sm:text-xs font-black truncate">{tab.label}</div>
                <div
                  className={`text-[10px] truncate hidden sm:block ${
                    activeSpread === tab.idx ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {tab.sub}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          2. THE AUTHENTIC 3D BOOK SPREAD CONTAINER (실제 종이책 양면 뷰)
      ========================================================================= */}
      <div className="relative mx-auto transition-all duration-300">
        <div className="relative rounded-3xl p-1 sm:p-2.5 bg-gradient-to-r from-slate-400/40 via-slate-300/60 to-slate-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.08)] border border-slate-300/70">
          <div className="absolute -bottom-1.5 left-4 right-4 h-1.5 bg-slate-200/90 rounded-b-xl shadow-xs border-b border-slate-400/50" />
          <div className="absolute -bottom-2.5 left-8 right-8 h-1 bg-slate-300/80 rounded-b-lg shadow-xs" />

          {/* Two-Page Spread Main Container */}
          <div
            className={`relative rounded-2xl overflow-hidden border ${currentTheme.borderPage} ${currentTheme.bgBook} grid ${
              viewMode === 'spread' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {/* =================================================================
                SPREAD 1 (Pages 1–2): 도입 · 상황 사진 · 학습 목적 · 본문 & 확장 대화
            ================================================================= */}
            {activeSpread === 0 && (
              <>
                {/* LEFT PAGE (Page 1) */}
                <div className={`p-6 sm:p-9 flex flex-col justify-between relative ${currentTheme.bgPage} ${currentTheme.textPrimary}`}>
                  <div className="space-y-5">
                    <div className={`flex items-center justify-between pb-3 border-b ${currentTheme.divider} text-xs font-serif opacity-80 select-none`}>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{seriesTitle}</span>
                        <span className="text-slate-300">/</span>
                        <span className="italic">HanUp Series</span>
                      </div>
                      <span className="font-bold text-[11px] uppercase tracking-wider">
                        Chapter {String(chapterNumber).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${currentTheme.badgeColor}`}>
                          제{chapterNumber}강 본문·도입
                        </span>
                        <span className="text-[11px] font-mono opacity-75">[{chapterStandardLabel}]</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black font-serif tracking-tight leading-snug">
                        {chapterTitle}
                      </h2>
                    </div>

                    {/* Clear Learning Objective Box for TOPIK Prep */}
                    {prepRichContent && (
                      <div className="p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-emerald-950 space-y-1.5 font-sans">
                        <div className="flex items-center gap-1.5 text-[11px] font-black text-emerald-800">
                          <Compass className="w-3.5 h-3.5" />
                          <span>🎯 이 과를 공부하는 목적</span>
                        </div>
                        <p className="text-xs leading-relaxed font-medium">
                          {prepRichContent.learningPurposeKo}
                        </p>
                      </div>
                    )}

                    {/* Situation Illustration / Admin-Pasted Photorealistic Scene Card */}
                    {(customSceneImage?.imageDataUrl || prepRichContent) && (
                      <div className="rounded-2xl overflow-hidden border border-black/10 shadow-xs bg-white font-sans">
                        {customSceneImage?.imageDataUrl ? (
                          <div className="relative aspect-video max-h-56 w-full bg-slate-100 overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={customSceneImage.imageDataUrl}
                              alt={customSceneImage.captionKo || chapterTitle}
                              className={`w-full h-full object-cover ${
                                customSceneImage.focalPoint === 'top'
                                  ? 'object-top'
                                  : customSceneImage.focalPoint === 'bottom'
                                    ? 'object-bottom'
                                    : 'object-center'
                              }`}
                            />
                            {customSceneImage.captionGradient !== 'none' && (
                              <div
                                className={`absolute inset-0 ${
                                  customSceneImage.captionGradient === 'strong'
                                    ? 'bg-gradient-to-t from-black/85 via-black/35 to-transparent'
                                    : 'bg-gradient-to-t from-black/65 via-black/15 to-transparent'
                                }`}
                              />
                            )}
                            <div className="absolute bottom-2.5 left-3 right-3 text-white flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold leading-snug drop-shadow">
                                {prepRichContent?.sceneEmoji ? `${prepRichContent.sceneEmoji} ` : '📸 '}
                                {customSceneImage.captionKo || prepRichContent?.sceneCaptionKo || chapterTitle}
                              </span>
                            </div>
                          </div>
                        ) : prepRichContent && !sceneImgError ? (
                          <div className="relative h-44 sm:h-48 w-full bg-slate-100 overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={prepRichContent.scenePhotoUrl}
                              alt={prepRichContent.scenePhotoAlt}
                              onError={() => setSceneImgError(true)}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                            <div className="absolute bottom-2.5 left-3 right-3 text-white flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold leading-snug drop-shadow">
                                {prepRichContent.sceneEmoji} {prepRichContent.sceneCaptionKo}
                              </span>
                            </div>
                          </div>
                        ) : prepRichContent ? (
                          <div
                            className={`h-36 w-full bg-gradient-to-r ${prepRichContent.sceneGradient} text-white p-4 flex flex-col justify-between`}
                          >
                            <div className="flex items-center gap-1.5 text-[11px] font-bold opacity-90">
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>상황 일러스트 카드</span>
                            </div>
                            <div>
                              <div className="text-2xl mb-1">{prepRichContent.sceneEmoji}</div>
                              <p className="text-xs font-bold">{prepRichContent.sceneCaptionKo}</p>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    )}

                    {/* Admin-Generated Per-Situation Dialogue Audio Players (대화 1, 대화 2 분리 재생!) */}
                    {passageDialogueUnits.some((u) => storedAudioMap[u.unitKey]?.audioUrl) && (
                      <div className="space-y-2 font-sans">
                        {passageDialogueUnits.map((unit) => {
                          const track = storedAudioMap[unit.unitKey];
                          if (!track?.audioUrl) return null;
                          return (
                            <div
                              key={unit.unitKey}
                              className="p-3 rounded-xl bg-sky-50 border border-sky-200 space-y-1.5"
                            >
                              <div className="text-[11px] font-black text-sky-900 flex items-center gap-1.5">
                                <Headphones className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                                <span className="px-1.5 py-0.5 rounded bg-sky-600 text-white text-[10px]">
                                  {unit.badge}
                                </span>
                                <span className="truncate">{unit.title}</span>
                              </div>
                              <audio controls src={track.audioUrl} className="w-full h-9" />
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Legacy whole-chapter audio fallback (only if attached directly to chapterId) */}
                    {currentBlock.chapterId &&
                      storedAudioMap[currentBlock.chapterId]?.audioUrl &&
                      !passageDialogueUnits.some((u) => storedAudioMap[u.unitKey]?.audioUrl) && (
                        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 space-y-1 font-sans">
                          <div className="text-[11px] font-black text-sky-900 flex items-center gap-1.5">
                            <Headphones className="w-3.5 h-3.5" />
                            <span>🎙️ 스튜디오 본문 낭독 음원</span>
                          </div>
                          <audio
                            controls
                            src={storedAudioMap[currentBlock.chapterId]!.audioUrl}
                            className="w-full h-9"
                          />
                        </div>
                      )}

                    {/* Core Passage */}
                    <div className={`${fontSizeClass} ${fontFamClass} space-y-4`}>
                      {isPreviewMode ? (
                        <div className="space-y-4">
                          <div className="relative">
                            <div className="text-justify leading-loose whitespace-pre-line">
                              {injectZeroWidthWatermark(
                                currentBlock.koContent.slice(
                                  0,
                                  Math.max(180, Math.floor(currentBlock.koContent.length * 0.42))
                                ) + ' ...',
                                licenseToken
                              )}
                            </div>
                            <div className="pointer-events-none h-20 -mt-16 relative z-10 bg-gradient-to-t from-[#fbf9f4] via-[#fbf9f4]/90 to-transparent" />
                          </div>
                          {renderSpreadLockOverlay('1과 맛보기 구간')}
                        </div>
                      ) : (
                        <div className="text-justify leading-loose whitespace-pre-line">
                          {injectZeroWidthWatermark(currentBlock.koContent, licenseToken)}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className={`pt-6 flex items-center justify-between text-xs font-serif select-none border-t ${currentTheme.divider} mt-6`}>
                    <span className="opacity-60 truncate max-w-[70%]">{chapterTitle}</span>
                    <span className="font-bold tracking-widest">— {leftPageNum} —</span>
                  </div>
                </div>

                {/* RIGHT PAGE (Page 2): 확장 대화문 + 어휘 노트 + 다국어 해설 */}
                <div
                  className={`p-6 sm:p-9 flex flex-col justify-between relative ${currentTheme.bgPage} ${currentTheme.textPrimary} ${
                    viewMode === 'spread'
                      ? 'border-t lg:border-t-0 lg:border-l ' + currentTheme.divider
                      : 'border-t ' + currentTheme.divider
                  }`}
                >
                  <div className="space-y-5">
                    <div className={`flex items-center justify-between pb-3 border-b ${currentTheme.divider} text-xs font-serif opacity-80 select-none`}>
                      <span className="font-bold text-[11px] uppercase tracking-wider">
                        {prepRichContent ? 'Expanded Dialogue & Vocabulary' : 'Study Notes & Speech Clinic'}
                      </span>
                      <span className="font-bold">확장 대화 &amp; 어휘 노트</span>
                    </div>

                    {/* Expanded Real-Life Dialogue Card (TOPIK Prep) */}
                    {prepRichContent && !isPreviewMode && (
                      <div className={`p-4 rounded-2xl border ${currentTheme.divider} ${currentTheme.boxBg} space-y-3 font-sans`}>
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-black text-indigo-900 flex items-center gap-1.5">
                            <Headphones className="w-3.5 h-3.5 text-indigo-600" />
                            <span>{prepRichContent.expandedDialogueTitle}</span>
                          </span>
                          {!storedAudioMap[`${currentBlock.chapterId}_dialogue`]?.audioUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                speakText(
                                  prepRichContent.expandedDialogue.map((d) => d.line).join(' '),
                                  'expanded_dialogue',
                                  playbackSpeed
                                )
                              }
                              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>{speakingKey === 'expanded_dialogue' ? '정지' : '대화 듣기'}</span>
                            </button>
                          )}
                        </div>

                        {currentBlock.chapterId &&
                          storedAudioMap[`${currentBlock.chapterId}_dialogue`]?.audioUrl && (
                            <audio
                              controls
                              src={storedAudioMap[`${currentBlock.chapterId}_dialogue`]!.audioUrl}
                              className="w-full h-9"
                            />
                          )}

                        <div className="space-y-2">
                          {prepRichContent.expandedDialogue.map((turn, idx) => (
                            <div
                              key={idx}
                              className={`flex items-start gap-2 text-xs ${
                                turn.speaker === '여자' ? '' : 'flex-row-reverse text-right'
                              }`}
                            >
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                                  turn.speaker === '여자'
                                    ? 'bg-pink-100 text-pink-800'
                                    : 'bg-sky-100 text-sky-800'
                                }`}
                              >
                                {turn.speaker}
                              </span>
                              <div
                                className={`px-3 py-2 rounded-xl border text-slate-800 leading-relaxed max-w-[85%] ${
                                  turn.speaker === '여자'
                                    ? 'bg-white border-pink-100 text-left'
                                    : 'bg-sky-50/80 border-sky-100 text-left'
                                }`}
                              >
                                {turn.line}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Clickable Vocabulary Chips + Margin Note */}
                    {currentBlock.vocabAnnotations.length > 0 && (
                      <div className="space-y-2.5 font-sans">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-black opacity-75 mr-1">📌 핵심 어휘:</span>
                          {currentBlock.vocabAnnotations.map((v, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveVocab(v)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                                activeVocab?.word === v.word
                                  ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-xs'
                                  : 'bg-white/80 text-slate-700 border-slate-200 hover:bg-amber-50'
                              }`}
                            >
                              {v.word}
                            </button>
                          ))}
                        </div>

                        {activeVocab && (
                          <div className={`p-4 rounded-2xl border-2 border-amber-300/80 ${currentTheme.boxBg} space-y-2.5 shadow-xs`}>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-base font-black text-amber-950 font-serif">
                                {activeVocab.word}
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200 text-amber-900">
                                TOPIK {activeVocab.topikLevel}급
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-white/90 border border-black/5 text-xs text-slate-800">
                              <strong className="text-indigo-950 block text-[11px] mb-0.5">
                                {SUPPORTED_LANGUAGES[lang]?.flag} 의미 풀이:
                              </strong>
                              <span>
                                {lang === 'en' && activeVocab.enMeaning}
                                {lang === 'zh' && activeVocab.zhMeaning}
                                {lang === 'ja' && (activeVocab.jaMeaning || activeVocab.enMeaning)}
                                {lang === 'vi' && (activeVocab.viMeaning || activeVocab.enMeaning)}
                                {lang === 'my' && (activeVocab.myMeaning || activeVocab.enMeaning)}
                                {lang === 'ko' && `${activeVocab.enMeaning} / ${activeVocab.zhMeaning}`}
                              </span>
                            </div>
                            {(activeVocab.l1ContrastiveNotes?.[lang] || activeVocab.commonChineseErrorNote) && (
                              <div className="p-2.5 rounded-xl bg-rose-50/90 border border-rose-200 text-rose-950 text-[11px] leading-relaxed">
                                <strong>⚠️ 시험 포인트:</strong>{' '}
                                {activeVocab.l1ContrastiveNotes?.[lang] || activeVocab.commonChineseErrorNote}
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                onOpenSoriTutor(`${activeVocab.word}의 정확한 표준 발음과 연음을 연습합니다.`)
                              }
                              className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Mic className="w-3.5 h-3.5" />
                              <span>소리튜터 발음 연습하기</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Multilingual Commentary */}
                    {showFullExplanation && (
                      <div className={`p-4 rounded-xl border ${currentTheme.divider} ${currentTheme.boxBg} text-xs space-y-1.5 font-sans`}>
                        <div className="flex items-center justify-between border-b border-black/10 pb-1">
                          <span className="font-bold flex items-center gap-1.5">
                            <Languages className="w-3.5 h-3.5 text-indigo-600" />
                            <span>{SUPPORTED_LANGUAGES[lang]?.flag} 단원 요약 해설</span>
                          </span>
                        </div>
                        <p className="leading-relaxed opacity-90 whitespace-pre-line">
                          {currentBlock.multilingualExplanations?.[lang] || currentBlock.zhExplanation}
                        </p>
                      </div>
                    )}

                    {/* Next Page CTA inside Spread 1 (for Prep 6-page flow) */}
                    {hasMultiSpread ? (
                      <button
                        type="button"
                        onClick={() => setActiveSpread(1)}
                        className="w-full py-3 px-4 rounded-2xl bg-slate-900 hover:bg-indigo-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer font-sans"
                      >
                        <span>다음 페이지로 넘기기: 3~4쪽 문법 공식 &amp; 기초 연습 드릴</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <>
                        {currentBlock.writingRubric && (
                          <div className={`p-4 rounded-2xl border ${currentTheme.divider} ${currentTheme.boxBg} space-y-2 font-sans`}>
                            <div className="flex items-center justify-between border-b border-black/10 pb-1.5">
                              <span className="font-bold text-xs flex items-center gap-1.5">
                                <Award className="w-3.5 h-3.5 text-amber-600" />
                                <span>모범 답안 발췌</span>
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed font-serif opacity-90 line-clamp-4 italic">
                              &ldquo;{injectZeroWidthWatermark(currentBlock.writingRubric.modelAnswer.slice(0, 200), licenseToken)}...&rdquo;
                            </p>
                          </div>
                        )}
                        {onJumpToWritingTab && (
                          <button
                            type="button"
                            onClick={onJumpToWritingTab}
                            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition-all cursor-pointer font-sans"
                          >
                            ✍️ 실전 작문 에디터 펼치기 ➔
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  <div className={`pt-6 flex items-center justify-between text-xs font-serif select-none border-t ${currentTheme.divider} mt-6`}>
                    <span className="font-bold tracking-widest">— {rightPageNum} —</span>
                    <span className="opacity-60">HanUp Publishing Co.</span>
                  </div>
                </div>
              </>
            )}

            {/* =================================================================
                SPREAD 2 (Pages 3–4): 핵심 문법 공식 카드 & 즉석 기초 연습 드릴 4종
            ================================================================= */}
            {activeSpread === 1 && prepRichContent && (
              <>
                {/* LEFT PAGE (Page 3): 핵심 문법 공식 카드 2종 */}
                <div className={`p-6 sm:p-9 flex flex-col justify-between relative ${currentTheme.bgPage} ${currentTheme.textPrimary}`}>
                  <div className="space-y-5 font-sans">
                    <div className={`flex items-center justify-between pb-3 border-b ${currentTheme.divider} text-xs font-serif opacity-80 select-none`}>
                      <span className="font-bold">{seriesTitle} · 제{chapterNumber}강</span>
                      <span className="font-bold text-[11px] uppercase tracking-wider">Grammar Blueprint</span>
                    </div>

                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-800">
                        STEP 2 · 핵심 문법 공식 카드
                      </span>
                      <h3 className="text-lg sm:text-xl font-black mt-1.5 font-serif">
                        시험에 꼭 나오는 필수 문법 2가지
                      </h3>
                    </div>

                    {isPreviewMode ? (
                      renderSpreadLockOverlay('3~4쪽 핵심 문법 공식 & 연습')
                    ) : (
                      <div className="space-y-4">
                        {prepRichContent.grammarCards.map((card, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-white border border-indigo-200/80 text-slate-900 shadow-xs space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-base font-black text-indigo-900">
                                {idx + 1}. {card.pattern}
                              </span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                                {card.meaningEn}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-slate-700">{card.meaningKo}</p>
                            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
                              <strong className="text-indigo-700">📐 형태 규칙:</strong> {card.formRule}
                            </div>
                            <div className="space-y-1 text-xs">
                              {card.examples.map((ex, eIdx) => (
                                <div key={eIdx} className="flex items-start gap-1.5 text-slate-800">
                                  <span className="text-emerald-600 font-black">•</span>
                                  <span>{ex}</span>
                                </div>
                              ))}
                            </div>
                            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-relaxed">
                              <strong>⚠️ 함정 주의:</strong> {card.watchOut}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className={`pt-6 flex items-center justify-between text-xs font-serif select-none border-t ${currentTheme.divider} mt-6`}>
                    <span className="opacity-60">핵심 문법 공식</span>
                    <span className="font-bold tracking-widest">— {leftPageNum} —</span>
                  </div>
                </div>

                {/* RIGHT PAGE (Page 4): 즉석 기초 연습 드릴 3문항 + 문장 완성 과제 */}
                <div
                  className={`p-6 sm:p-9 flex flex-col justify-between relative ${currentTheme.bgPage} ${currentTheme.textPrimary} ${
                    viewMode === 'spread'
                      ? 'border-t lg:border-t-0 lg:border-l ' + currentTheme.divider
                      : 'border-t ' + currentTheme.divider
                  }`}
                >
                  <div className="space-y-4 font-sans">
                    <div className={`flex items-center justify-between pb-3 border-b ${currentTheme.divider} text-xs font-serif opacity-80 select-none`}>
                      <span className="font-bold text-[11px] uppercase tracking-wider">Guided Practice Drills</span>
                      <span className="font-bold">기초 연습문제 (4문항)</span>
                    </div>

                    {isPreviewMode ? (
                      renderSpreadLockOverlay('즉석 연습문제 4문항')
                    ) : (
                      <>
                        {prepRichContent.practiceDrills.map((drill, idx) => {
                          const picked = drillPicks[drill.id];
                          const checked = Boolean(drillChecked[drill.id]);
                          const isRight = checked && picked === drill.correctIndex;
                          return (
                            <div
                              key={drill.id}
                              className="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-900 space-y-2.5 shadow-xs"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                  연습 {idx + 1} · {drill.typeLabel}
                                </span>
                              </div>
                              <p className="text-xs font-bold text-slate-800 leading-relaxed">
                                {drill.prompt}
                              </p>
                              <div className="grid grid-cols-2 gap-1.5">
                                {drill.options.map((opt, optIdx) => {
                                  const sel = picked === optIdx;
                                  const ok = optIdx === drill.correctIndex;
                                  let cls = 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 text-slate-700';
                                  if (!checked && sel) cls = 'border-indigo-600 bg-indigo-50 text-indigo-950 font-bold';
                                  if (checked && ok) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                                  if (checked && sel && !ok) cls = 'border-rose-500 bg-rose-50 text-rose-950';
                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      disabled={checked}
                                      onClick={() => setDrillPicks((p) => ({ ...p, [drill.id]: optIdx }))}
                                      className={`px-2.5 py-2 rounded-xl border text-left text-[11px] transition-all cursor-pointer ${cls}`}
                                    >
                                      {optIdx + 1}. {opt}
                                    </button>
                                  );
                                })}
                              </div>
                              {!checked ? (
                                <button
                                  type="button"
                                  disabled={picked === undefined}
                                  onClick={() => setDrillChecked((p) => ({ ...p, [drill.id]: true }))}
                                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-700 disabled:opacity-40 text-white text-[11px] font-black cursor-pointer"
                                >
                                  확인하기
                                </button>
                              ) : (
                                <p
                                  className={`text-[11px] p-2 rounded-lg font-medium ${
                                    isRight ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                                  }`}
                                >
                                  {isRight ? '✅ 정답! ' : `❌ 정답은 ${drill.correctIndex + 1}번! `}
                                  {drill.explanation}
                                </p>
                              )}
                            </div>
                          );
                        })}

                        {/* Mini Writing Completion Task (Hybrid AI Semantic Grader) */}
                        {prepMiniTask && (
                          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 text-slate-900 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                                연습 4 · 직접 써보기 (문장 완성)
                              </span>
                              <span className="text-[10px] font-bold text-indigo-700 flex items-center gap-1">
                                <Sparkles className="w-3 h-3" /> AI 유연 채점 지원 (문맥에 맞으면 정답 인정)
                              </span>
                            </div>
                            <p className="text-[11px] text-indigo-800 font-bold">{prepMiniTask.situation}</p>
                            <p className="text-xs font-semibold text-slate-800 bg-white p-2.5 rounded-xl border border-indigo-100">
                              {prepMiniTask.sentenceBefore}{' '}
                              <span className="text-indigo-600 font-black underline">________</span>{' '}
                              {prepMiniTask.sentenceAfter}
                            </p>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={miniInput}
                                onChange={(e) => {
                                  setMiniInput(e.target.value);
                                  setMiniResult('idle');
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    void checkMiniWriting();
                                  }
                                }}
                                placeholder={prepMiniTask.placeholder}
                                className="flex-1 px-3 py-2 text-xs rounded-xl border border-indigo-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                              <button
                                type="button"
                                disabled={isCheckingMini || !miniInput.trim()}
                                onClick={() => void checkMiniWriting()}
                                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-black shrink-0 cursor-pointer"
                              >
                                {isCheckingMini ? 'AI 채점 중...' : 'AI 채점'}
                              </button>
                            </div>
                            {miniResult !== 'idle' && (
                              <div
                                className={`text-[11px] p-3 rounded-xl space-y-1.5 border ${
                                  miniResult === 'correct'
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                                    : miniResult === 'partial'
                                      ? 'bg-amber-50 border-amber-300 text-amber-950'
                                      : 'bg-rose-50 border-rose-200 text-rose-950'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 flex-wrap font-black">
                                  <span>
                                    {miniResult === 'correct'
                                      ? '✅ 정답입니다!'
                                      : miniResult === 'partial'
                                        ? '🟡 의미는 좋아요! 조금만 고쳐 볼까요?'
                                        : '💡 다시 한번 생각해 보세요!'}
                                  </span>
                                  {miniResult === 'correct' && miniSource === 'ai_semantic' && (
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px]">
                                      ✨ AI 의미·문법 정답 인정
                                    </span>
                                  )}
                                </div>
                                <p className="leading-relaxed font-medium">
                                  {miniFeedbackText ||
                                    (miniResult === 'correct'
                                      ? prepMiniTask.correctFeedback
                                      : prepMiniTask.hintFeedback)}
                                </p>
                                {miniSuggestedForm && miniResult !== 'correct' && (
                                  <p className="text-[10px] font-bold opacity-80">
                                    추천 표현: {miniSuggestedForm}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setActiveSpread(2)}
                          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                        >
                          <span>마지막 페이지: 5~6쪽 TOPIK I 실전 타겟 문항 풀기</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className={`pt-6 flex items-center justify-between text-xs font-serif select-none border-t ${currentTheme.divider} mt-6`}>
                    <span className="font-bold tracking-widest">— {rightPageNum} —</span>
                    <span className="opacity-60">HanUp Publishing Co.</span>
                  </div>
                </div>
              </>
            )}

            {/* =================================================================
                SPREAD 3 (Pages 5–6): TOPIK I 실제 출제 타겟 문항 훈련 (듣기 + 읽기 + 전략)
            ================================================================= */}
            {activeSpread === 2 && prepRichContent && (
              <>
                {/* LEFT PAGE (Page 5): 타겟 듣기 실전 훈련 */}
                <div className={`p-6 sm:p-9 flex flex-col justify-between relative ${currentTheme.bgPage} ${currentTheme.textPrimary}`}>
                  <div className="space-y-4 font-sans">
                    <div className={`flex items-center justify-between pb-3 border-b ${currentTheme.divider} text-xs font-serif opacity-80 select-none`}>
                      <span className="font-bold">{seriesTitle} · 제{chapterNumber}강</span>
                      <span className="font-bold text-[11px] uppercase tracking-wider">Target Listening</span>
                    </div>

                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-sky-100 text-sky-900">
                        <Headphones className="w-3 h-3" /> 실전 타겟: {prepRichContent.targetListeningRange}
                      </span>
                      <h3 className="text-lg font-black font-serif">
                        TOPIK I 실제 듣기 유형 훈련
                      </h3>
                    </div>

                    {isPreviewMode ? (
                      renderSpreadLockOverlay('5~6쪽 실전 듣기·읽기 타겟 훈련')
                    ) : listeningItems.length > 0 ? (
                      <div className="space-y-3.5">
                        {listeningItems.map((q, idx) => renderExamTargetItem(q, idx, true))}
                      </div>
                    ) : (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                        이 과의 실전 듣기 문항은 우측 [실전 확인 문제] 탭 또는 문제은행(`/clinic`)에서 바로 풀 수 있습니다.
                      </div>
                    )}
                  </div>

                  <div className={`pt-6 flex items-center justify-between text-xs font-serif select-none border-t ${currentTheme.divider} mt-6`}>
                    <span className="opacity-60">실전 듣기 타겟</span>
                    <span className="font-bold tracking-widest">— {leftPageNum} —</span>
                  </div>
                </div>

                {/* RIGHT PAGE (Page 6): 타겟 읽기 실전 훈련 + 시험장 3초 공식 + 다음 과 예고 */}
                <div
                  className={`p-6 sm:p-9 flex flex-col justify-between relative ${currentTheme.bgPage} ${currentTheme.textPrimary} ${
                    viewMode === 'spread'
                      ? 'border-t lg:border-t-0 lg:border-l ' + currentTheme.divider
                      : 'border-t ' + currentTheme.divider
                  }`}
                >
                  <div className="space-y-4 font-sans">
                    <div className={`flex items-center justify-between pb-3 border-b ${currentTheme.divider} text-xs font-serif opacity-80 select-none`}>
                      <span className="font-bold text-[11px] uppercase tracking-wider">Target Reading &amp; Strategy</span>
                      <span className="font-bold">실전 읽기 &amp; 합격 공식</span>
                    </div>

                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-900">
                        <BookOpen className="w-3 h-3" /> 실전 타겟: {prepRichContent.targetReadingRange}
                      </span>
                      <h3 className="text-lg font-black font-serif">
                        TOPIK I 실제 읽기 유형 훈련
                      </h3>
                    </div>

                    {isPreviewMode ? (
                      renderSpreadLockOverlay('실전 읽기 타겟 훈련')
                    ) : (
                      <>
                        {readingItems.length > 0 && (
                          <div className="space-y-3.5">
                            {readingItems.map((q, idx) => renderExamTargetItem(q, idx, false))}
                          </div>
                        )}

                        {/* 3-Second Exam Strategy Box */}
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 space-y-1.5">
                          <div className="text-xs font-black flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-amber-600" />
                            <span>시험장 3초 풀이 전략</span>
                          </div>
                          <p className="text-xs leading-relaxed font-medium">
                            {prepRichContent.examStrategyTip}
                          </p>
                        </div>

                        {/* Next Chapter Target Preview */}
                        <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-black text-emerald-300">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>다음 타겟 예고</span>
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed">
                            {prepRichContent.nextPreviewHint}
                          </p>
                          {hasNextChapter && onNextChapter && (
                            <button
                              type="button"
                              onClick={onNextChapter}
                              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>제{chapterNumber + 1}강으로 넘어가기</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  <div className={`pt-6 flex items-center justify-between text-xs font-serif select-none border-t ${currentTheme.divider} mt-6`}>
                    <span className="font-bold tracking-widest">— {rightPageNum} —</span>
                    <span className="opacity-60">HanUp Publishing Co.</span>
                  </div>
                </div>
              </>
            )}

            {/* CENTER SPINE / GUTTER CREASE */}
            {viewMode === 'spread' && (
              <div className="hidden lg:block absolute inset-y-0 left-1/2 -ml-6 w-12 pointer-events-none z-20">
                <div className="flex h-full w-full">
                  <div className={`w-1/2 h-full ${currentTheme.shadowSpineLeft}`} />
                  <div className="w-[1px] h-full bg-black/15 shadow-sm" />
                  <div className={`w-1/2 h-full ${currentTheme.shadowSpineRight}`} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Floating Left Page Flip Arrow Button */}
        {canGoPrev && (
          <button
            type="button"
            onClick={handleTurnPrev}
            className="hidden xl:flex absolute -left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-slate-700 shadow-xl border border-slate-200 items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 transition-all hover:scale-110 z-30 cursor-pointer"
            title={activeSpread > 0 ? '이전 페이지로 넘기기 (←)' : '이전 챕터로 넘기기 (←)'}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Floating Right Page Flip Arrow Button */}
        {canGoNext && (
          <button
            type="button"
            onClick={handleTurnNext}
            className="hidden xl:flex absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-slate-700 shadow-xl border border-slate-200 items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 transition-all hover:scale-110 z-30 cursor-pointer"
            title={activeSpread < totalSpreads - 1 ? '다음 페이지로 넘기기 (→)' : '다음 챕터로 넘기기 (→)'}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Page Flip Bottom Bar */}
      <div className="flex items-center justify-between px-2 pt-2 text-xs text-slate-500">
        <button
          type="button"
          onClick={handleTurnPrev}
          disabled={!canGoPrev}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
            canGoPrev
              ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs cursor-pointer'
              : 'text-slate-300 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{activeSpread > 0 ? '이전 페이지' : '이전 챕터'}</span>
        </button>

        <span className="font-serif text-[11px] text-slate-400">
          {hasMultiSpread
            ? `제${chapterNumber}강 · ${activeSpread * 2 + 1}~${activeSpread * 2 + 2}쪽 / 총 6쪽 (← / → 키로 페이지 넘기기)`
            : '키보드 방향키(← / →)로 실제 책장을 넘기듯 읽을 수 있습니다.'}
        </span>

        <button
          type="button"
          onClick={handleTurnNext}
          disabled={!canGoNext}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
            canGoNext
              ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs cursor-pointer'
              : 'text-slate-300 cursor-not-allowed'
          }`}
        >
          <span>{activeSpread < totalSpreads - 1 ? '다음 페이지' : '다음 챕터'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
