'use client';

import React, { useState, useEffect, useMemo } from 'react';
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
  Plus,
  Play,
  Users,
  FileText,
  Scissors,
} from 'lucide-react';
import { ItemBankQuestion } from '../../types/hanup';
import { TOPIK_PREP_RICH_CONTENT } from '../../mock/topikPrepRichContent';
import {
  loadAllStoredAudioTracksAsync,
  saveStoredAudioTrackAsync,
  deleteStoredAudioTrackAsync,
  StoredAudioTrack,
} from '../../lib/audioStore';
import {
  FEMALE_VOICES,
  MALE_VOICES,
  DEFAULT_FEMALE_VOICE_ID,
  DEFAULT_MALE_VOICE_ID,
  getVoiceById,
} from '../../lib/elevenLabsVoices';
import {
  extractDialogueUnitsFromPassage,
  extractLinesFromListeningItem,
  parseCleanSpokenLines,
  ParsedSpokenLine,
} from '../../lib/dialogueParser';

interface ListeningAudioStudioPanelProps {
  seriesId: string;
  chapterId: string;
  chapterTitle: string;
  chapterPassage: string;
  chapterItems: ItemBankQuestion[];
  onSyncDialogueToPassage?: (
    unitKey: string,
    cleanLines: { speakerName: string; text: string }[]
  ) => void;
}

interface AudioTargetOption {
  key: string;
  label: string;
  badge: string;
  category: 'passage_dialogue' | 'expanded_dialogue' | 'listening_item';
  defaultLines: ParsedSpokenLine[];
}

interface ScriptLineRow {
  id: string;
  speakerName: string; // e.g. '민수', '수진', '마이클', '여자', '남자'
  voiceId: string;
  emotionTag: string; // 'auto' | 'none' | '[warmly]' | ...
  text: string;
}

type ElevenModelChoice = 'eleven_v4' | 'eleven_v4_turbo' | 'eleven_v3';

const EMOTION_TAG_PRESETS: { tag: string; emoji: string; labelKo: string }[] = [
  { tag: '[warmly]', emoji: '😊', labelKo: '다정하게' },
  { tag: '[curious]', emoji: '🤔', labelKo: '궁금하게' },
  { tag: '[excited]', emoji: '🎉', labelKo: '신나게' },
  { tag: '[calm]', emoji: '🎙️', labelKo: '차분한 안내' },
  { tag: '[worried]', emoji: '😟', labelKo: '걱정스럽게' },
  { tag: '[apologetic]', emoji: '🙇', labelKo: '미안하게' },
  { tag: '[surprised]', emoji: '😮', labelKo: '놀라며' },
  { tag: '[softly]', emoji: '🤫', labelKo: '부드럽게' },
  { tag: '[pause]', emoji: '⏸️', labelKo: '잠깐 멈춤' },
  { tag: '[laughs]', emoji: '😄', labelKo: '가볍게 웃음' },
  { tag: '[sighs]', emoji: '😮‍💨', labelKo: '한숨' },
];

function inferEmotionPreset(text: string): string {
  const body = text.trim();
  if (/(죄송|미안|실례|부탁드립니다)/.test(body)) return '[apologetic]';
  if (/(우와|와!|정말요|축하|최고|멋지|좋아요!|기쁘|행복|신나)/.test(body)) return '[excited]';
  if (/(아프|열이|기침|감기|걱정|큰일|늦을 뻔|힘들|스트레스|불편|안 됩니다|조심)/.test(body))
    return '[worried]';
  if (/(안내|공지|알려 드립니다|이용해 주십시오|규칙|점검|휴관|방송)/.test(body)) return '[calm]';
  if (/\?/.test(body) || /(어때요|있어요|인가요|할까요|어디|몇 시|무엇)/.test(body))
    return '[curious]';
  return '[warmly]';
}

function stripTags(text: string): string {
  return text.replace(/\[[a-zA-Z0-9,\s_-]{2,32}\]\s*/g, '').trim();
}

function parsedLinesToRows(lines: ParsedSpokenLine[]): ScriptLineRow[] {
  if (lines.length === 0) {
    return [
      {
        id: `line_${Date.now()}_0`,
        speakerName: '여자',
        voiceId: DEFAULT_FEMALE_VOICE_ID,
        emotionTag: 'auto',
        text: '',
      },
    ];
  }
  return lines.map((l, idx) => {
    let emotionTag = 'auto';
    let cleanText = l.text.trim();
    const tagMatch = cleanText.match(/^(\[[a-zA-Z,\s_-]+\])\s*(.+)$/);
    if (tagMatch) {
      emotionTag = tagMatch[1];
      cleanText = tagMatch[2].trim();
    }
    return {
      id: `line_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      speakerName: l.speakerName || (l.genderHint === 'male' ? '남자' : '여자'),
      voiceId: l.suggestedVoiceId,
      emotionTag,
      text: cleanText,
    };
  });
}

function serializeRowsToScript(rows: ScriptLineRow[]): string {
  return rows
    .filter((r) => r.text.trim().length > 0)
    .map((r) => {
      const spk = r.speakerName?.trim() || (getVoiceById(r.voiceId)?.gender === 'male' ? '남자' : '여자');
      const tagPrefix =
        r.emotionTag && r.emotionTag !== 'auto' && r.emotionTag !== 'none'
          ? `${r.emotionTag} `
          : '';
      return `${spk}: ${tagPrefix}${r.text.trim()}`;
    })
    .join('\n');
}

export const ListeningAudioStudioPanel: React.FC<ListeningAudioStudioPanelProps> = ({
  chapterId,
  chapterPassage,
  chapterItems,
  onSyncDialogueToPassage,
}) => {
  const [storedTracks, setStoredTracks] = useState<Record<string, StoredAudioTrack>>({});
  const [selectedTargetKey, setSelectedTargetKey] = useState<string>('');
  const [modelId, setModelId] = useState<ElevenModelChoice>('eleven_v4');

  // Default Female & Male voice cast selectors
  const [defaultFemaleVoiceId, setDefaultFemaleVoiceId] = useState<string>(DEFAULT_FEMALE_VOICE_ID);
  const [defaultMaleVoiceId, setDefaultMaleVoiceId] = useState<string>(DEFAULT_MALE_VOICE_ID);
  const [syncSameSpeakerVoice, setSyncSameSpeakerVoice] = useState<boolean>(true);

  // Per-line multi-voice rows
  const [lineRows, setLineRows] = useState<ScriptLineRow[]>([]);
  const [focusedRowId, setFocusedRowId] = useState<string | null>(null);

  // Optional raw paste box toggle
  const [showRawPasteBox, setShowRawPasteBox] = useState<boolean>(false);
  const [rawPasteText, setRawPasteText] = useState<string>('');

  // Generation & playback state
  const [manualAudioUrl, setManualAudioUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [testingRowId, setTestingRowId] = useState<string | null>(null);
  const [singleLineAudioUrl, setSingleLineAudioUrl] = useState<string | null>(null);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);
  const [generatedEngine, setGeneratedEngine] = useState<'elevenlabs' | 'gemini_tts' | 'uploaded_url'>('elevenlabs');
  const [generatedModelLabel, setGeneratedModelLabel] = useState<string>('');
  const [generatedExt, setGeneratedExt] = useState<'wav' | 'mp3'>('mp3');
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [isPreviewSpeaking, setIsPreviewSpeaking] = useState<boolean>(false);

  // Build CLEAN dialogue-unit targets:
  // 1) Each situation/dialogue extracted from chapterPassage (상황 1, 상황 2... grammar notes EXCLUDED!)
  // 2) Expanded dialogue from topikPrepRichContent (확장 대화문)
  // 3) Each listening exam item (instruction header EXCLUDED!)
  const targets = useMemo<AudioTargetOption[]>(() => {
    const list: AudioTargetOption[] = [];

    // 1. Cleanly separated passage dialogue/situation units (NO grammar explanations, NO [상황 1] title lines!)
    const extractedUnits = extractDialogueUnitsFromPassage(
      chapterId,
      chapterPassage,
      defaultFemaleVoiceId,
      defaultMaleVoiceId
    );
    extractedUnits.forEach((unit) => {
      list.push({
        key: unit.unitKey,
        label: unit.title,
        badge: unit.badge,
        category: 'passage_dialogue',
        defaultLines: unit.lines,
      });
    });

    // 2. Expanded real-life dialogue (TOPIK Prep Spread 1 right page)
    const rich = TOPIK_PREP_RICH_CONTENT[chapterId];
    if (rich?.expandedDialogue?.length) {
      const expLines = parseCleanSpokenLines(
        rich.expandedDialogue.map((d) => `${d.speaker}: ${d.line}`),
        defaultFemaleVoiceId,
        defaultMaleVoiceId
      );
      list.push({
        key: `${chapterId}_dialogue`,
        label: rich.expandedDialogueTitle.replace(/^확장\s*실전\s*대화\s*[:：]\s*/, ''),
        badge: '확장 대화',
        category: 'expanded_dialogue',
        defaultLines: expLines,
      });
    }

    // 3. Individual TOPIK Listening exam items (with question instructions stripped!)
    const listeningItems = chapterItems.filter((q) => {
      const txt = `${q.itemId} ${q.skillNameKo} ${q.questionStem}`;
      return txt.includes('_listen_') || txt.includes('_list_') || txt.includes('듣기');
    });

    listeningItems.forEach((item, idx) => {
      const raw = (item.passageOrAudioText || item.questionStem || '').trim();
      const spokenLines = extractLinesFromListeningItem(raw, defaultFemaleVoiceId, defaultMaleVoiceId);
      list.push({
        key: item.itemId,
        label: `듣기 문항 ${idx + 1} (${item.skillNameKo})`,
        badge: `듣기 ${idx + 1}`,
        category: 'listening_item',
        defaultLines: spokenLines,
      });
    });

    return list;
  }, [chapterId, chapterPassage, chapterItems, defaultFemaleVoiceId, defaultMaleVoiceId]);

  useEffect(() => {
    let active = true;
    loadAllStoredAudioTracksAsync().then((all) => {
      if (active) setStoredTracks(all);
    });
    return () => {
      active = false;
    };
  }, [chapterId]);

  useEffect(() => {
    const first = targets[0];
    if (first && !targets.some((t) => t.key === selectedTargetKey)) {
      setSelectedTargetKey(first.key);
    }
  }, [chapterId, targets, selectedTargetKey]);

  useEffect(() => {
    const target = targets.find((t) => t.key === selectedTargetKey) || targets[0];
    if (!target) return;
    const existing = storedTracks[target.key];

    let rows: ScriptLineRow[];
    if (existing?.script) {
      const reParsed = parseCleanSpokenLines(
        existing.script.split(/\r?\n/),
        defaultFemaleVoiceId,
        defaultMaleVoiceId
      );
      rows = parsedLinesToRows(reParsed);
    } else {
      rows = parsedLinesToRows(target.defaultLines);
    }

    setLineRows(rows);
    setFocusedRowId(rows[0]?.id || null);
    setRawPasteText(serializeRowsToScript(rows));
    setGeneratedAudioUrl(existing?.audioUrl || null);
    setGeneratedEngine(existing?.engine || 'elevenlabs');
    setGeneratedModelLabel('');
    setSingleLineAudioUrl(null);
    setManualAudioUrl(existing?.audioUrl?.startsWith('http') ? existing.audioUrl : '');
    setStatusMessage(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTargetKey, targets, storedTracks]);

  const activeTarget = targets.find((t) => t.key === selectedTargetKey) || targets[0];

  // Row mutations (with optional same-speaker voice sync!)
  const updateRow = (id: string, patch: Partial<ScriptLineRow>) => {
    setLineRows((prev) => {
      const targetRow = prev.find((r) => r.id === id);
      const shouldSyncVoice =
        syncSameSpeakerVoice &&
        Boolean(patch.voiceId) &&
        targetRow &&
        targetRow.speakerName &&
        targetRow.speakerName !== '낭독';

      return prev.map((r) => {
        if (r.id === id) return { ...r, ...patch };
        if (shouldSyncVoice && r.speakerName === targetRow!.speakerName) {
          return { ...r, voiceId: patch.voiceId! };
        }
        return r;
      });
    });
  };

  const addRowAfter = (afterIdx: number) => {
    const prevRow = lineRows[afterIdx];
    const prevVoice = prevRow ? getVoiceById(prevRow.voiceId) : null;
    const nextIsMale = prevVoice?.gender === 'female';
    const newRow: ScriptLineRow = {
      id: `line_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      speakerName: nextIsMale ? '남자' : '여자',
      voiceId: nextIsMale ? defaultMaleVoiceId : defaultFemaleVoiceId,
      emotionTag: 'auto',
      text: '',
    };
    setLineRows((prev) => {
      const next = [...prev];
      next.splice(afterIdx + 1, 0, newRow);
      return next;
    });
    setFocusedRowId(newRow.id);
  };

  const deleteRow = (id: string) => {
    setLineRows((prev) => {
      if (prev.length <= 1) return [{ ...prev[0], text: '' }];
      return prev.filter((r) => r.id !== id);
    });
  };

  // Batch cast apply
  const applyCastToGender = (gender: 'female' | 'male', newVoiceId: string) => {
    setLineRows((prev) =>
      prev.map((row) => {
        const v = getVoiceById(row.voiceId);
        if ((v?.gender || 'female') === gender) {
          return { ...row, voiceId: newVoiceId };
        }
        return row;
      })
    );
    const chosen = getVoiceById(newVoiceId);
    setStatusMessage({
      text: `🎭 현재 대화의 모든 ${gender === 'female' ? '여성' : '남성'} 대사를 [${chosen?.shortLabel || newVoiceId}]로 변경했습니다.`,
    });
  };

  const handleAutoAssignAllEmotions = () => {
    setLineRows((prev) =>
      prev.map((row) => ({
        ...row,
        emotionTag: inferEmotionPreset(row.text),
      }))
    );
    setStatusMessage({
      text: '✨ 각 대사의 맥락에 맞는 ElevenLabs v4 감정 태그를 왼쪽 선택지에 자동 배정했습니다.',
    });
  };

  const handleClearAllEmotions = () => {
    setLineRows((prev) =>
      prev.map((row) => ({
        ...row,
        emotionTag: 'none',
        text: stripTags(row.text),
      }))
    );
    setStatusMessage({ text: '🧹 모든 대사의 감정 태그를 [태그 없음(담백)]으로 초기화했습니다.' });
  };

  const handleQuickInsertTagIntoFocusedRow = (tag: string) => {
    const targetId = focusedRowId || lineRows[0]?.id;
    if (!targetId) return;
    setLineRows((prev) =>
      prev.map((row) => {
        if (row.id !== targetId) return row;
        if (tag === '[pause]' || tag === '[laughs]' || tag === '[sighs]') {
          return { ...row, text: `${row.text.trim()} ${tag} `.trimStart() };
        }
        return { ...row, emotionTag: tag };
      })
    );
  };

  const handleParseRawPaste = () => {
    const cleaned = parseCleanSpokenLines(
      rawPasteText.split(/\r?\n/),
      defaultFemaleVoiceId,
      defaultMaleVoiceId
    );
    const rows = parsedLinesToRows(cleaned);
    setLineRows(rows);
    setFocusedRowId(rows[0]?.id || null);
    setShowRawPasteBox(false);
    setStatusMessage({
      text: `✂️ 제목·문법 설명은 제외하고 실제 대화 ${rows.length}줄만 깔끔하게 분리했습니다!`,
    });
  };

  const handleBrowserPreview = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isPreviewSpeaking) {
      window.speechSynthesis.cancel();
      setIsPreviewSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const combined = lineRows.map((r) => stripTags(r.text)).join(' ');
    const utter = new SpeechSynthesisUtterance(combined);
    utter.lang = 'ko-KR';
    utter.rate = 0.95;
    utter.onend = () => setIsPreviewSpeaking(false);
    utter.onerror = () => setIsPreviewSpeaking(false);
    setIsPreviewSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const handleTestSingleRow = async (row: ScriptLineRow) => {
    if (!row.text.trim()) return;
    setTestingRowId(row.id);
    setStatusMessage(null);
    setSingleLineAudioUrl(null);
    try {
      const voice = getVoiceById(row.voiceId);
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          modelId,
          segments: [
            {
              voiceId: row.voiceId,
              text: row.text.trim(),
              emotionTag: row.emotionTag,
              speakerLabel: row.speakerName || (voice?.gender === 'male' ? '남자' : '여자'),
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.audioDataUrl) {
        setStatusMessage({ text: data.error || '단일 대사 테스트 생성 실패', isError: true });
        return;
      }
      setSingleLineAudioUrl(data.audioDataUrl);
      setStatusMessage({
        text: `🎧 [${row.speakerName} · ${voice?.name || '성우'}] 1줄 미리듣기 완료 (${data.usedModelId})!`,
      });
    } catch {
      setStatusMessage({ text: '단일 대사 테스트 중 네트워크 오류가 발생했습니다.', isError: true });
    } finally {
      setTestingRowId(null);
    }
  };

  const handleGenerateFullAudio = async () => {
    const validRows = lineRows.filter((r) => r.text.trim().length > 0);
    if (validRows.length === 0) {
      setStatusMessage({ text: '음원으로 변환할 대사를 1줄 이상 입력해 주세요.', isError: true });
      return;
    }
    setIsGenerating(true);
    setStatusMessage(null);

    try {
      const segments = validRows.map((r) => {
        const voice = getVoiceById(r.voiceId);
        return {
          voiceId: r.voiceId,
          text: r.text.trim(),
          emotionTag: r.emotionTag,
          speakerLabel: r.speakerName || (voice?.gender === 'male' ? '남자' : '여자'),
        };
      });

      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          modelId,
          segments,
          defaultFemaleVoiceId,
          defaultMaleVoiceId,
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
          text: `🎉 [${activeTarget?.badge}: ${activeTarget?.label}] ElevenLabs ${data.usedModelId} 음원 생성 완료! (${validRows.length}줄 대사 합성)`,
        });
      } else {
        setStatusMessage({
          text: `⚠️ ElevenLabs 호출 실패(${data.fallbackReason || '키/모델 확인 필요'})로 Gemini 2.5 백업 음원으로 생성되었습니다.`,
          isError: true,
        });
      }
    } catch {
      setStatusMessage({ text: '음원 생성 요청 중 네트워크 오류가 발생했습니다.', isError: true });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSyncEditedDialogueToBook = () => {
    if (!activeTarget || activeTarget.category !== 'passage_dialogue' || !onSyncDialogueToPassage) {
      return;
    }
    const cleanLines = lineRows
      .filter((r) => r.text.trim().length > 0)
      .map((r) => ({ speakerName: r.speakerName, text: stripTags(r.text) }));
    onSyncDialogueToPassage(activeTarget.key, cleanLines);
    setStatusMessage({
      text: `📝 [${activeTarget.badge} · ${activeTarget.label}] 수정한 대사를 위 교재 본문 원고와 학생 전자책에 즉시 반영·저장했습니다!`,
    });
  };

  const handleSaveToTarget = async (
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
    const res = await saveStoredAudioTrackAsync({
      targetKey: activeTarget.key,
      label: `${activeTarget.badge}: ${activeTarget.label}`,
      script: serializeRowsToScript(lineRows),
      voiceMode: 'dialogue',
      audioUrl: finalUrl,
      engine: engineOverride || generatedEngine,
      modelId: generatedModelLabel || modelId,
      updatedAt: new Date().toISOString(),
    });
    if (!res.ok) {
      setStatusMessage({ text: res.error || '음원 저장에 실패했습니다.', isError: true });
      return;
    }

    // Automatically sync edited passage dialogue lines to textbook manuscript too!
    let syncedBook = false;
    if (activeTarget.category === 'passage_dialogue' && onSyncDialogueToPassage) {
      const cleanLines = lineRows
        .filter((r) => r.text.trim().length > 0)
        .map((r) => ({ speakerName: r.speakerName, text: stripTags(r.text) }));
      onSyncDialogueToPassage(activeTarget.key, cleanLines);
      syncedBook = true;
    }

    const latest = await loadAllStoredAudioTracksAsync();
    setStoredTracks(latest);
    setStatusMessage({
      text: syncedBook
        ? `✅ [${activeTarget.badge} · ${activeTarget.label}] 음원 저장 + 수정된 대사 교재 본문 자동 반영 완료! 학생 전자책 탭에 즉시 적용됩니다.`
        : `✅ [${activeTarget.badge} · ${activeTarget.label}] 개별 음원으로 저장·연결되었습니다! 학생 전자책/문제은행에 즉시 적용됩니다.`,
    });
  };

  const handleDeleteTrack = async () => {
    if (!activeTarget) return;
    await deleteStoredAudioTrackAsync(activeTarget.key);
    const latest = await loadAllStoredAudioTracksAsync();
    setStoredTracks(latest);
    setGeneratedAudioUrl(null);
    setManualAudioUrl('');
    setStatusMessage({ text: '연결된 음원을 해제했습니다. (기본 한국어 TTS로 복귀)' });
  };

  return (
    <div className="bg-gradient-to-br from-sky-50 via-white to-indigo-50 rounded-3xl p-5 sm:p-7 border border-sky-200 shadow-sm space-y-5">
      {/* Header + Engine Picker */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200/70 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-[10px] font-black">
            <Headphones className="w-3 h-3" /> ElevenLabs v4 · 대화 단위 자동 분리 스튜디오
          </span>
          <h4 className="text-base font-black text-slate-900 mt-1">
            🎙️ 대화별 음원 생성기 (상황 제목·문법 설명 자동 제외)
          </h4>
          <p className="text-xs text-slate-600">
            본문에 상황이 여러 개(예: 상황 1, 상황 2) 있어도 <strong>대화 단위로 자동 분리</strong>되며, 설명·문법 해설·문제 안내문은 대사에서 깨끗이 빠집니다.
          </p>
        </div>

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

      {/* 1. Per-Dialogue Target Selector Chips */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <label className="text-xs font-black text-slate-700 flex items-center gap-1.5">
            <Scissors className="w-3.5 h-3.5 text-sky-600" />
            <span>1. 분리된 대화 / 듣기 파일 단위 선택 (총 {targets.length}개 개별 음원 파일)</span>
          </label>
          <span className="text-[11px] text-slate-500">
            ※ 각 탭마다 별도의 MP3 파일로 생성·저장됩니다.
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {targets.map((t) => {
            const hasSaved = Boolean(storedTracks[t.key]);
            const isSelected = selectedTargetKey === t.key;
            const badgeColor =
              t.category === 'passage_dialogue'
                ? isSelected
                  ? 'bg-emerald-500 text-white'
                  : 'bg-emerald-100 text-emerald-800'
                : t.category === 'expanded_dialogue'
                  ? isSelected
                    ? 'bg-indigo-500 text-white'
                    : 'bg-indigo-100 text-indigo-800'
                  : isSelected
                    ? 'bg-sky-500 text-white'
                    : 'bg-sky-100 text-sky-800';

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
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-black ${badgeColor}`}>
                  {t.badge}
                </span>
                <span className="max-w-[230px] truncate">{t.label}</span>
                <span className={`text-[10px] ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                  ({t.defaultLines.length}줄)
                </span>
                {hasSaved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Quick Default Cast Bar */}
      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span>2. 배역 일괄 캐스팅</span>
            </span>
            <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-lg cursor-pointer select-none">
              <input
                type="checkbox"
                checked={syncSameSpeakerVoice}
                onChange={(e) => setSyncSameSpeakerVoice(e.target.checked)}
                className="rounded border-indigo-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>같은 화자(예: 수진) 목소리 자동 동기화</span>
            </label>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={handleAutoAssignAllEmotions}
              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-[11px] font-black flex items-center gap-1 cursor-pointer"
            >
              <Wand2 className="w-3 h-3" />
              <span>전 대사 감정 자동 배정</span>
            </button>
            <button
              type="button"
              onClick={handleClearAllEmotions}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Eraser className="w-3 h-3" />
              <span>감정 초기화</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRawPasteText(serializeRowsToScript(lineRows));
                setShowRawPasteBox((v) => !v);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <FileText className="w-3 h-3" />
              <span>{showRawPasteBox ? '원문 입력 닫기' : '대화 직접 붙여넣기'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="flex items-center gap-1.5 bg-pink-50/70 border border-pink-200 p-2 rounded-xl">
            <span className="text-[11px] font-black text-pink-900 shrink-0 px-1">👩 여성:</span>
            <select
              value={defaultFemaleVoiceId}
              onChange={(e) => setDefaultFemaleVoiceId(e.target.value)}
              className="flex-1 text-xs font-bold bg-white border border-pink-200 rounded-lg px-2 py-1.5 text-slate-800"
            >
              {FEMALE_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.shortLabel}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => applyCastToGender('female', defaultFemaleVoiceId)}
              className="px-2.5 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white text-[11px] font-black shrink-0 cursor-pointer"
            >
              일괄 적용
            </button>
          </div>

          <div className="flex items-center gap-1.5 bg-sky-50/70 border border-sky-200 p-2 rounded-xl">
            <span className="text-[11px] font-black text-sky-900 shrink-0 px-1">👨 남성:</span>
            <select
              value={defaultMaleVoiceId}
              onChange={(e) => setDefaultMaleVoiceId(e.target.value)}
              className="flex-1 text-xs font-bold bg-white border border-sky-200 rounded-lg px-2 py-1.5 text-slate-800"
            >
              {MALE_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.shortLabel}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => applyCastToGender('male', defaultMaleVoiceId)}
              className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-black shrink-0 cursor-pointer"
            >
              일괄 적용
            </button>
          </div>
        </div>

        {showRawPasteBox && (
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-300 space-y-2">
            <p className="text-[11px] font-bold text-slate-700">
              대화 원문을 붙여넣으면 제목(`[상황 1: ...]`)과 문법 설명은 자동 제거되고 순수 대사만 줄별로 분리됩니다:
            </p>
            <textarea
              rows={5}
              value={rawPasteText}
              onChange={(e) => setRawPasteText(e.target.value)}
              placeholder={'민수: 수진 씨, 내일 몇 시에 만날까요?\n수진: 오후 2시에 카페에서 만나요.'}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs leading-relaxed"
            />
            <button
              type="button"
              onClick={handleParseRawPaste}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black cursor-pointer"
            >
              ✂️ 순수 대사만 자동 분리하기
            </button>
          </div>
        )}
      </div>

      {/* 3. Per-Line Script Editor (대본 왼쪽: 화자명 + 17종 목소리 + 감정 선택지) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <label className="text-xs font-black text-slate-800">
            3. [{activeTarget?.badge} · {activeTarget?.label}] 순수 대사 편집 ({lineRows.length}줄)
          </label>
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-[10px] font-bold text-slate-500 mr-1">선택한 줄 빠른 적용:</span>
            {EMOTION_TAG_PRESETS.slice(0, 7).map((p) => (
              <button
                key={p.tag}
                type="button"
                onClick={() => handleQuickInsertTagIntoFocusedRow(p.tag)}
                className="px-2 py-0.5 rounded-md bg-white hover:bg-indigo-50 border border-slate-200 text-[10px] font-bold text-slate-700 cursor-pointer"
              >
                {p.emoji} {p.labelKo}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleQuickInsertTagIntoFocusedRow('[pause]')}
              className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[10px] font-bold text-amber-900 cursor-pointer"
            >
              ⏸️ 멈춤
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {lineRows.map((row, idx) => {
            const voiceMeta = getVoiceById(row.voiceId);
            const isFemale = (voiceMeta?.gender || 'female') === 'female';
            const isFocused = focusedRowId === row.id;

            return (
              <div
                key={row.id}
                onClick={() => setFocusedRowId(row.id)}
                className={`p-3 rounded-2xl border transition-all flex flex-col md:flex-row gap-3 ${
                  isFocused
                    ? 'bg-white border-indigo-400 ring-2 ring-indigo-500/15 shadow-sm'
                    : 'bg-white/90 border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* LEFT COLUMN: 화자 이름 + 17종 목소리 + 감정 선택 */}
                <div className="w-full md:w-64 shrink-0 space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                          isFemale
                            ? 'bg-pink-100 text-pink-800'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        #{idx + 1} · {row.speakerName}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        ({voiceMeta?.region || '서울'})
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={testingRowId === row.id || !row.text.trim()}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTestSingleRow(row);
                      }}
                      className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-800 disabled:opacity-40 text-[10px] font-black flex items-center gap-1 cursor-pointer"
                    >
                      {testingRowId === row.id ? (
                        <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                      ) : (
                        <Play className="w-2.5 h-2.5" />
                      )}
                      <span>1줄 테스트</span>
                    </button>
                  </div>

                  {/* 17-Voice Selector */}
                  <select
                    value={row.voiceId}
                    onChange={(e) => updateRow(row.id, { voiceId: e.target.value })}
                    className={`w-full text-xs font-bold rounded-xl px-2.5 py-2 border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      isFemale
                        ? 'bg-pink-50/40 border-pink-200 text-slate-900'
                        : 'bg-sky-50/40 border-sky-200 text-slate-900'
                    }`}
                  >
                    <optgroup label="👩 여성 성우 (7명)">
                      {FEMALE_VOICES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.shortLabel}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="👨 남성 성우 (10명)">
                      {MALE_VOICES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.shortLabel}
                        </option>
                      ))}
                    </optgroup>
                  </select>

                  {/* Per-Line Emotion Tag Selector */}
                  <select
                    value={row.emotionTag}
                    onChange={(e) => updateRow(row.id, { emotionTag: e.target.value })}
                    className="w-full text-[11px] font-bold rounded-xl px-2.5 py-1.5 border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="auto">✨ 감정: 문맥 자동 추천</option>
                    <option value="none">🎙️ 감정: 태그 없음 (담백)</option>
                    {EMOTION_TAG_PRESETS.map((p) => (
                      <option key={p.tag} value={p.tag}>
                        {p.emoji} {p.labelKo} {p.tag}
                      </option>
                    ))}
                  </select>
                </div>

                {/* RIGHT COLUMN: 순수 대사 텍스트만 (화자명·상황 제목 제외됨!) */}
                <div className="flex-1 flex flex-col justify-between gap-2">
                  <textarea
                    rows={2}
                    value={row.text}
                    onFocus={() => setFocusedRowId(row.id)}
                    onChange={(e) => updateRow(row.id, { text: e.target.value })}
                    placeholder="성우가 실제로 읽을 순수 한국어 대사만 입력하세요 (화자 이름은 왼쪽 배지로 자동 분리됩니다)"
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm leading-relaxed text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400 font-mono">{row.text.length}자</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addRowAfter(idx);
                        }}
                        className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>아래 대사 추가</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteRow(row.id);
                        }}
                        className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>삭제</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Single-Line Quick Test Player */}
      {singleLineAudioUrl && (
        <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row items-center gap-3">
          <span className="text-xs font-black text-indigo-900 shrink-0">🎧 1줄 테스트 재생:</span>
          <audio controls autoPlay src={singleLineAudioUrl} className="w-full h-9" />
        </div>
      )}

      {/* 4. Main Generate Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleGenerateFullAudio}
          disabled={isGenerating}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-black shadow-md flex items-center gap-2 cursor-pointer"
        >
          {isGenerating ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>
            {isGenerating
              ? `${modelId} 멀티 보이스 합성 중... (${lineRows.length}줄)`
              : `🎙️ [${activeTarget?.badge || '대화'}] 음원 생성 (${lineRows.length}줄)`}
          </span>
        </button>

        <button
          type="button"
          onClick={handleBrowserPreview}
          className="px-4 py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          {isPreviewSpeaking ? (
            <VolumeX className="w-4 h-4 text-rose-600" />
          ) : (
            <Volume2 className="w-4 h-4 text-sky-600" />
          )}
          <span>{isPreviewSpeaking ? '미리듣기 정지' : '브라우저 무료 미리듣기'}</span>
        </button>

        {activeTarget?.category === 'passage_dialogue' && onSyncDialogueToPassage && (
          <button
            type="button"
            onClick={handleSyncEditedDialogueToBook}
            className="px-4 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4 text-emerald-700" />
            <span>수정 대사 교재 본문에 반영</span>
          </button>
        )}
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

      {/* 5. Audio Preview Player + Download + Connect */}
      {generatedAudioUrl && (
        <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black text-emerald-900 flex items-center gap-2">
              <span>🎧 [{activeTarget?.badge}: {activeTarget?.label}] 미리듣기</span>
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
              <span>이 대화 단위에 음원 저장·연결</span>
            </button>
            <a
              href={generatedAudioUrl}
              download={`${activeTarget?.key || 'hanup_dialogue'}.${generatedExt}`}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>개별 MP3 다운로드 (.{generatedExt})</span>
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

      {/* 6. Direct External MP3/WAV URL Attachment */}
      <div className="pt-2 border-t border-sky-200/70 space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
          <Link2 className="w-3.5 h-3.5 text-slate-500" />
          <span>(선택) 외부 호스팅 MP3/WAV URL 직접 연결 ({activeTarget?.key})</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="url"
            value={manualAudioUrl}
            onChange={(e) => setManualAudioUrl(e.target.value)}
            placeholder={`https://.../${activeTarget?.key || 'ch_prep_01_dlg_1'}.mp3`}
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
