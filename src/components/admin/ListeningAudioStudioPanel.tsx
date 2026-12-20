'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Headphones,
  Sparkles,
  Download,
  Save,
  Trash2,
  Volume2,
  VolumeX,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Link2,
  Wand2,
  Eraser,
} from 'lucide-react';
import { ItemBankQuestion } from '../../types/hanup';
import { TOPIK_PREP_RICH_CONTENT } from '../../mock/topikPrepRichContent';
import {
  loadAllStoredAudioTracks,
  saveStoredAudioTrack,
  deleteStoredAudioTrack,
  StoredAudioTrack,
} from '../../lib/audioStore';

interface ListeningAudioStudioPanelProps {
  seriesId: string;
  chapterId: string;
  chapterTitle: string;
  chapterPassage: string;
  chapterItems: ItemBankQuestion[];
}

interface AudioTargetOption {
  key: string;
  label: string;
  badge: string;
  defaultScript: string;
  defaultVoiceMode: 'female' | 'male' | 'dialogue';
}

type ElevenModelChoice = 'eleven_v4' | 'eleven_v4_turbo' | 'eleven_v3';
type EmotionMode = 'auto' | 'manual' | 'none';

const EMOTION_TAG_PRESETS: { tag: string; emoji: string; labelKo: string; category: string }[] = [
  { tag: '[warmly]', emoji: '😊', labelKo: '다정하게', category: 'emotion' },
  { tag: '[curious]', emoji: '🤔', labelKo: '궁금하게', category: 'emotion' },
  { tag: '[excited]', emoji: '🎉', labelKo: '신나게', category: 'emotion' },
  { tag: '[calm]', emoji: '🎙️', labelKo: '차분한 안내', category: 'emotion' },
  { tag: '[worried]', emoji: '😟', labelKo: '걱정스럽게', category: 'emotion' },
  { tag: '[apologetic]', emoji: '🙇', labelKo: '미안하게', category: 'emotion' },
  { tag: '[surprised]', emoji: '😮', labelKo: '놀라며', category: 'emotion' },
  { tag: '[softly]', emoji: '🤫', labelKo: '부드럽게', category: 'delivery' },
  { tag: '[pause]', emoji: '⏸️', labelKo: '잠깐 멈춤', category: 'delivery' },
  { tag: '[laughs]', emoji: '😄', labelKo: '가볍게 웃음', category: 'reaction' },
  { tag: '[sighs]', emoji: '😮‍💨', labelKo: '한숨', category: 'reaction' },
];

function previewAutoTagScript(script: string): string {
  return script
    .split(/\r?\n/)
    .map((rawLine) => {
      const line = rawLine.trim();
      if (!line) return '';
      const speakerMatch = line.match(/^((?:여자|여|여성|남자|남|남성|가|나)\s*[:：]\s*)(.+)$/);
      const prefix = speakerMatch ? speakerMatch[1] : '';
      const body = (speakerMatch ? speakerMatch[2] : line).trim();
      if (/^\[[a-zA-Z,\s_-]+\]/.test(body)) return `${prefix}${body}`;

      let tag = '[warmly]';
      if (/(죄송|미안|실례|부탁드립니다)/.test(body)) tag = '[apologetic]';
      else if (/(우와|와!|정말요|축하|최고|멋지|좋아요!|기쁘|행복|신나)/.test(body)) tag = '[excited]';
      else if (/(아프|열이|기침|감기|걱정|큰일|늦을 뻔|힘들|스트레스|불편|안 됩니다|조심)/.test(body)) tag = '[worried]';
      else if (/(어서 오세요|감사합니다|고마워|환영|안녕하세요|반갑)/.test(body)) tag = '[warmly]';
      else if (/(안내|공지|알려 드립니다|이용해 주십시오|규칙|점검|휴관|방송)/.test(body)) tag = '[calm]';
      else if (/\?/.test(body) || /(어때요|있어요|인가요|할까요|어디|몇 시|무엇)/.test(body)) tag = '[curious]';

      return `${prefix}${tag} ${body}`;
    })
    .join('\n');
}

function stripTagsFromScript(script: string): string {
  return script.replace(/\[[a-zA-Z0-9,\s_-]{2,32}\]\s*/g, '');
}

export const ListeningAudioStudioPanel: React.FC<ListeningAudioStudioPanelProps> = ({
  chapterId,
  chapterTitle,
  chapterPassage,
  chapterItems,
}) => {
  const [storedTracks, setStoredTracks] = useState<Record<string, StoredAudioTrack>>({});
  const [selectedTargetKey, setSelectedTargetKey] = useState<string>(chapterId);
  const [scriptText, setScriptText] = useState<string>('');
  const [voiceMode, setVoiceMode] = useState<'female' | 'male' | 'dialogue'>('dialogue');
  const [modelId, setModelId] = useState<ElevenModelChoice>('eleven_v4');
  const [emotionMode, setEmotionMode] = useState<EmotionMode>('auto');
  const [selectedEmotionTag, setSelectedEmotionTag] = useState<string>('[warmly]');
  const [manualAudioUrl, setManualAudioUrl] = useState<string>('');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);
  const [generatedEngine, setGeneratedEngine] = useState<'elevenlabs' | 'gemini_tts' | 'uploaded_url'>('elevenlabs');
  const [generatedModelLabel, setGeneratedModelLabel] = useState<string>('');
  const [generatedExt, setGeneratedExt] = useState<'wav' | 'mp3'>('mp3');
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [isPreviewSpeaking, setIsPreviewSpeaking] = useState<boolean>(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Build target list: Listening exam items first, then expanded dialogue, then main passage
  const targets = useMemo<AudioTargetOption[]>(() => {
    const list: AudioTargetOption[] = [];

    const listeningItems = chapterItems.filter((q) => {
      const txt = `${q.itemId} ${q.skillNameKo} ${q.questionStem}`;
      return txt.includes('_listen_') || txt.includes('_list_') || txt.includes('듣기');
    });

    listeningItems.forEach((item, idx) => {
      const raw = (item.passageOrAudioText || item.questionStem || '').trim();
      const looksLikeDialogue =
        raw.includes('여자:') || raw.includes('남자:') || raw.includes('가:') || raw.includes('나:');
      list.push({
        key: item.itemId,
        label: `듣기 실전 문항 ${idx + 1} (${item.skillNameKo})`,
        badge: '듣기 문항',
        defaultScript: raw,
        defaultVoiceMode: looksLikeDialogue ? 'dialogue' : 'female',
      });
    });

    const rich = TOPIK_PREP_RICH_CONTENT[chapterId];
    if (rich?.expandedDialogue?.length) {
      list.push({
        key: `${chapterId}_dialogue`,
        label: `확장 대화문: ${rich.expandedDialogueTitle}`,
        badge: '2인 대화',
        defaultScript: rich.expandedDialogue.map((d) => `${d.speaker}: ${d.line}`).join('\n'),
        defaultVoiceMode: 'dialogue',
      });
    }

    list.push({
      key: chapterId,
      label: `본문 전체 낭독 (${chapterTitle})`,
      badge: '본문 낭독',
      defaultScript: chapterPassage || '',
      defaultVoiceMode: 'female',
    });

    return list;
  }, [chapterId, chapterTitle, chapterPassage, chapterItems]);

  useEffect(() => {
    setStoredTracks(loadAllStoredAudioTracks());
  }, [chapterId]);

  useEffect(() => {
    const first = targets[0];
    if (first) setSelectedTargetKey(first.key);
  }, [chapterId, targets]);

  useEffect(() => {
    const target = targets.find((t) => t.key === selectedTargetKey) || targets[0];
    if (!target) return;
    const existing = storedTracks[target.key];
    setScriptText(existing?.script || target.defaultScript);
    setVoiceMode(existing?.voiceMode || target.defaultVoiceMode);
    setGeneratedAudioUrl(existing?.audioUrl || null);
    setGeneratedEngine(existing?.engine || 'elevenlabs');
    setGeneratedModelLabel('');
    setManualAudioUrl(existing?.audioUrl?.startsWith('http') ? existing.audioUrl : '');
    setStatusMessage(null);
  }, [selectedTargetKey, targets, storedTracks]);

  const activeTarget = targets.find((t) => t.key === selectedTargetKey) || targets[0];

  // Insert emotion tag at cursor position in textarea AND select it as active tag
  const handleInsertEmotionTag = (tag: string) => {
    setSelectedEmotionTag(tag);
    setEmotionMode('manual');

    const el = textareaRef.current;
    if (!el) {
      setScriptText((prev) => `${tag} ${prev}`);
      return;
    }

    const start = el.selectionStart ?? scriptText.length;
    const end = el.selectionEnd ?? scriptText.length;
    const before = scriptText.slice(0, start);
    const after = scriptText.slice(end);
    const insertStr = `${tag} `;
    const next = `${before}${insertStr}${after}`;
    setScriptText(next);

    setTimeout(() => {
      el.focus();
      const nextPos = start + insertStr.length;
      el.setSelectionRange(nextPos, nextPos);
    }, 0);
  };

  const handleApplyAutoTagsPreview = () => {
    setScriptText((prev) => previewAutoTagScript(prev));
    setEmotionMode('manual');
    setStatusMessage({
      text: '✨ 문장 맥락에 맞는 ElevenLabs v4 감정 태그([curious], [warmly], [worried] 등)를 대본에 자동 삽입했습니다. 원하시는 대로 수정 후 음원을 생성해 보세요!',
    });
  };

  const handleStripTags = () => {
    setScriptText((prev) => stripTagsFromScript(prev));
    setStatusMessage({ text: '🧹 대본 안의 모든 감정 태그를 깨끗하게 제거했습니다.' });
  };

  const handleBrowserPreview = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isPreviewSpeaking) {
      window.speechSynthesis.cancel();
      setIsPreviewSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      stripTagsFromScript(scriptText).replace(/여자:|남자:/g, '')
    );
    utter.lang = 'ko-KR';
    utter.rate = 0.95;
    utter.onend = () => setIsPreviewSpeaking(false);
    utter.onerror = () => setIsPreviewSpeaking(false);
    setIsPreviewSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const handleGenerateAiAudio = async () => {
    if (!scriptText.trim()) {
      setStatusMessage({ text: '음원으로 만들 대본을 먼저 입력해 주세요.', isError: true });
      return;
    }
    setIsGenerating(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          script: scriptText,
          voiceMode,
          modelId,
          emotionMode,
          selectedEmotionTag,
          targetKey: selectedTargetKey,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.audioDataUrl) {
        setStatusMessage({
          text: data.error || 'AI 음원 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.',
          isError: true,
        });
        return;
      }

      setGeneratedAudioUrl(data.audioDataUrl);
      setGeneratedEngine(data.engine === 'elevenlabs' ? 'elevenlabs' : 'gemini_tts');
      setGeneratedModelLabel(data.usedModelId || modelId);
      setGeneratedExt(data.extension === 'mp3' ? 'mp3' : 'wav');

      if (data.engine === 'elevenlabs') {
        setStatusMessage({
          text: `🎉 ElevenLabs [${data.usedModelId}] 스튜디오 음원 생성 완료! 아래 플레이어에서 확인 후 [저장·연결]을 눌러주세요.`,
        });
      } else {
        setStatusMessage({
          text: `⚠️ ElevenLabs 호출 실패(${data.fallbackReason || '키/모델 확인 필요'})로 Gemini 2.5 백업 음원으로 생성되었습니다. ElevenLabs API 키 상태를 확인해 주세요.`,
          isError: true,
        });
      }
    } catch {
      setStatusMessage({ text: '음원 생성 요청 중 네트워크 오류가 발생했습니다.', isError: true });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToTarget = (
    urlOverride?: string,
    engineOverride?: 'elevenlabs' | 'gemini_tts' | 'uploaded_url'
  ) => {
    const finalUrl = (urlOverride ?? generatedAudioUrl ?? '').trim();
    if (!finalUrl || !activeTarget) {
      setStatusMessage({
        text: '저장할 음원이 없습니다. 먼저 음원을 생성하거나 MP3 URL을 입력해 주세요.',
        isError: true,
      });
      return;
    }
    const res = saveStoredAudioTrack({
      targetKey: activeTarget.key,
      label: activeTarget.label,
      script: scriptText,
      voiceMode,
      audioUrl: finalUrl,
      engine: engineOverride || generatedEngine,
      updatedAt: new Date().toISOString(),
    });
    if (!res.ok) {
      setStatusMessage({ text: res.error || '음원 저장에 실패했습니다.', isError: true });
      return;
    }
    setStoredTracks(loadAllStoredAudioTracks());
    setStatusMessage({
      text: `✅ [${activeTarget.label}]에 스튜디오 음원이 연결되었습니다! 이제 전자책 뷰어와 문제은행에서 바로 재생됩니다.`,
    });
  };

  const handleDeleteTrack = () => {
    if (!activeTarget) return;
    deleteStoredAudioTrack(activeTarget.key);
    setStoredTracks(loadAllStoredAudioTracks());
    setGeneratedAudioUrl(null);
    setManualAudioUrl('');
    setStatusMessage({ text: '연결된 음원을 해제했습니다. (기본 한국어 TTS로 복귀)' });
  };

  return (
    <div className="bg-gradient-to-br from-sky-50 via-white to-indigo-50 rounded-3xl p-5 sm:p-7 border border-sky-200 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/70 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-[10px] font-black">
            <Headphones className="w-3 h-3" /> ElevenLabs v4 · 관리자 전용 듣기 음원 스튜디오
          </span>
          <h4 className="text-base font-black text-slate-900 mt-1">
            🎙️ 듣기 문제 &amp; 대화문 AI 음원 생성기 (감정 태그 지원)
          </h4>
          <p className="text-xs text-slate-600">
            ElevenLabs v4 엔진으로 감정 태그(`[warmly]`, `[curious]`, `[worried]`)가 살아있는 실전 TOPIK 듣기 MP3를 생성·연결합니다.
          </p>
        </div>

        {/* Engine Selector */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-sky-200 text-[11px] font-bold">
          {(
            [
              { id: 'eleven_v4', label: '⚡ v4 (추천)' },
              { id: 'eleven_v4_turbo', label: 'v4 Turbo' },
              { id: 'eleven_v3', label: 'v3' },
            ] as { id: ElevenModelChoice; label: string }[]
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModelId(m.id)}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                modelId === m.id
                  ? 'bg-slate-900 text-white font-black'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Target Selector Chips */}
      <div className="space-y-1.5">
        <label className="text-xs font-black text-slate-700 block">
          1. 음원을 만들 듣기 문항 또는 대화 선택 ({targets.length}개 대상)
        </label>
        <div className="flex flex-wrap gap-2">
          {targets.map((t) => {
            const hasSaved = Boolean(storedTracks[t.key]);
            const isSelected = selectedTargetKey === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setSelectedTargetKey(t.key)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                }`}
              >
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-black ${
                    isSelected ? 'bg-sky-500 text-white' : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  {t.badge}
                </span>
                <span className="max-w-[240px] truncate">{t.label}</span>
                {hasSaved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Voice Mode Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-black text-slate-700 block">2. 성우 / 대화 모드 선택</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(
            [
              {
                id: 'dialogue',
                label: '👩👨 남·여 2인 실전 대화',
                desc: '대본에 "여자:", "남자:" 포함 시 성우 자동 전환',
              },
              {
                id: 'female',
                label: '👩 여성 성우 1인 (표준)',
                desc: '안내문·단독 지문·TOPIK 아나운서 톤',
              },
              {
                id: 'male',
                label: '👨 남성 성우 1인 (대표님 보이스)',
                desc: '뉴스·남성 화자 지문 낭독용',
              },
            ] as const
          ).map((vm) => (
            <button
              key={vm.id}
              type="button"
              onClick={() => setVoiceMode(vm.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                voiceMode === vm.id
                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300'
              }`}
            >
              <div className="text-xs font-black">{vm.label}</div>
              <div
                className={`text-[10px] mt-0.5 ${
                  voiceMode === vm.id ? 'text-sky-100' : 'text-slate-500'
                }`}
              >
                {vm.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Emotion Tag Mode & One-Click Palette */}
      <div className="p-4 rounded-2xl bg-white border border-indigo-200/80 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-black text-indigo-950 flex items-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>3. 🎭 ElevenLabs v4 감정·연출 태그 설정</span>
          </label>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleApplyAutoTagsPreview}
              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-[11px] font-black flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>대본에 자동 태그 입히기</span>
            </button>
            <button
              type="button"
              onClick={handleStripTags}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Eraser className="w-3 h-3" />
              <span>태그 지우기</span>
            </button>
          </div>
        </div>

        {/* 3 Emotion Modes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px] font-bold">
          {(
            [
              { id: 'auto', label: '✨ 자동 추천 (문맥별 자동 배정)' },
              { id: 'manual', label: '🎛️ 직접 선택 / 커서 위치 삽입' },
              { id: 'none', label: '🎙️ 태그 없음 (담백한 아나운서)' },
            ] as { id: EmotionMode; label: string }[]
          ).map((em) => (
            <button
              key={em.id}
              type="button"
              onClick={() => setEmotionMode(em.id)}
              className={`py-2 px-3 rounded-xl border transition-all cursor-pointer ${
                emotionMode === em.id
                  ? 'bg-indigo-600 text-white border-indigo-600 font-black'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {em.label}
            </button>
          ))}
        </div>

        {/* Clickable Emotion Tag Palette */}
        <div className="space-y-1.5">
          <p className="text-[11px] text-slate-500">
            아래 버튼을 누르면 <strong>대본의 현재 커서 위치에 감정 태그가 바로 삽입</strong>되며 직접 선택 모드로 전환됩니다:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {EMOTION_TAG_PRESETS.map((preset) => {
              const isPicked = emotionMode === 'manual' && selectedEmotionTag === preset.tag;
              return (
                <button
                  key={preset.tag}
                  type="button"
                  onClick={() => handleInsertEmotionTag(preset.tag)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1 cursor-pointer ${
                    isPicked
                      ? 'bg-pink-600 text-white border-pink-600 shadow-xs'
                      : 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200 hover:border-indigo-300'
                  }`}
                  title={`클릭하여 ${preset.tag} 삽입`}
                >
                  <span>{preset.emoji}</span>
                  <span>{preset.labelKo}</span>
                  <span className={`font-mono text-[10px] ${isPicked ? 'text-pink-100' : 'text-slate-400'}`}>
                    {preset.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Script Textarea */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-black text-slate-700">
            4. 듣기 대본 편집 (2인 대화 시 줄 앞에 &ldquo;여자:&rdquo; / &ldquo;남자:&rdquo; 표기)
          </label>
          <span className="text-[11px] font-mono text-slate-500">{scriptText.length}자</span>
        </div>
        <textarea
          ref={textareaRef}
          rows={5}
          value={scriptText}
          onChange={(e) => setScriptText(e.target.value)}
          placeholder={
            '예:\n여자: [curious] 민수 씨, 내일 몇 시에 만날까요?\n남자: [warmly] 오후 2시에 학교 앞 카페에서 만납시다.'
          }
          className="w-full p-3.5 rounded-2xl border border-slate-300 bg-white text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-500 font-sans"
        />
      </div>

      {/* 5. Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleGenerateAiAudio}
          disabled={isGenerating}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs font-black shadow-sm flex items-center gap-2 cursor-pointer"
        >
          {isGenerating ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>
            {isGenerating ? `${modelId} 성우 음원 합성 중...` : `🎙️ ElevenLabs (${modelId}) 음원 생성`}
          </span>
        </button>

        <button
          type="button"
          onClick={handleBrowserPreview}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          {isPreviewSpeaking ? (
            <VolumeX className="w-4 h-4 text-rose-600" />
          ) : (
            <Volume2 className="w-4 h-4 text-sky-600" />
          )}
          <span>{isPreviewSpeaking ? '미리듣기 정지' : '브라우저 무료 미리듣기'}</span>
        </button>
      </div>

      {/* Status Notice */}
      {statusMessage && (
        <div
          className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
            statusMessage.isError
              ? 'bg-rose-50 border border-rose-200 text-rose-800'
              : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
          }`}
        >
          {statusMessage.isError ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* 6. Audio Preview Player + Download + Connect */}
      {generatedAudioUrl && (
        <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black text-emerald-900 flex items-center gap-2">
              <span>🎧 생성/연결된 음원 미리듣기</span>
              {generatedModelLabel && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-800">
                  엔진: {generatedModelLabel}
                </span>
              )}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              {activeTarget?.key}
            </span>
          </div>
          <audio controls src={generatedAudioUrl} className="w-full" />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSaveToTarget()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>이 듣기 문항에 음원 저장·연결</span>
            </button>
            <a
              href={generatedAudioUrl}
              download={`${activeTarget?.key || 'hanup_listening'}.${generatedExt}`}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>음원 파일 다운로드 (.{generatedExt})</span>
            </a>
            {storedTracks[selectedTargetKey] && (
              <button
                type="button"
                onClick={handleDeleteTrack}
                className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1 cursor-pointer ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>연결 해제</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 7. Direct External MP3/WAV URL Attachment */}
      <div className="pt-2 border-t border-sky-200/70 space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
          <Link2 className="w-3.5 h-3.5 text-slate-500" />
          <span>(선택) 외부 호스팅 MP3/WAV URL 직접 연결 (Firebase Storage 등 업로드 후 붙여넣기)</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="url"
            value={manualAudioUrl}
            onChange={(e) => setManualAudioUrl(e.target.value)}
            placeholder="https://.../ch_prep_01_list_01.mp3"
            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
          />
          <button
            type="button"
            onClick={() => {
              if (!manualAudioUrl.trim()) return;
              setGeneratedAudioUrl(manualAudioUrl.trim());
              handleSaveToTarget(manualAudioUrl.trim(), 'uploaded_url');
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            URL 연결
          </button>
        </div>
      </div>
    </div>
  );
};
