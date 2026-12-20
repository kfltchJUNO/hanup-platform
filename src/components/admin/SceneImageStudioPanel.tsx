'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Image as ImageIcon,
  Copy,
  Check,
  ClipboardPaste,
  Sparkles,
  Trash2,
  ExternalLink,
  Users,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Upload,
  RefreshCw,
} from 'lucide-react';
import {
  HANUP_CAST_MEMBERS,
  getDefaultCastForChapter,
  getDefaultCaptionForChapter,
  buildChapterScenePrompt,
} from '../../lib/hanupCastPrompts';
import {
  getSceneImageAsync,
  saveSceneImageAsync,
  deleteSceneImageAsync,
  optimizeImageBlobToDataUrl,
  StoredSceneImage,
} from '../../lib/sceneImageStore';

interface SceneImageStudioPanelProps {
  chapterId: string;
  chapterTitle: string;
  koContent: string;
}

export const SceneImageStudioPanel: React.FC<SceneImageStudioPanelProps> = ({
  chapterId,
  chapterTitle,
  koContent,
}) => {
  const [selectedCastIds, setSelectedCastIds] = useState<string[]>(() =>
    getDefaultCastForChapter(chapterId)
  );
  const [promptFormat, setPromptFormat] = useState<'flow' | 'gemini'>('flow');
  const [customSceneFocus, setCustomSceneFocus] = useState<string>('');
  const [promptText, setPromptText] = useState<string>('');
  const [captionKo, setCaptionKo] = useState<string>('');
  const [storedImage, setStoredImage] = useState<StoredSceneImage | null>(null);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showCastBible, setShowCastBible] = useState<boolean>(false);
  const [isProcessingImage, setIsProcessingImage] = useState<boolean>(false);
  const [isPasteZoneFocused, setIsPasteZoneFocused] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError?: boolean } | null>(null);

  const pasteZoneRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Hydrate saved scene image & initialize chapter defaults whenever chapter changes
  useEffect(() => {
    let active = true;
    const defaultCast = getDefaultCastForChapter(chapterId);
    const defaultCap = getDefaultCaptionForChapter(chapterId, chapterTitle);

    setSelectedCastIds(defaultCast);
    setCustomSceneFocus('');
    setStatusMessage(null);

    getSceneImageAsync(chapterId).then((saved) => {
      if (!active) return;
      setStoredImage(saved);
      if (saved) {
        const castToUse = saved.castIds?.length ? saved.castIds : defaultCast;
        setSelectedCastIds(castToUse);
        setCaptionKo(saved.captionKo || defaultCap);
        setPromptText(
          saved.promptUsed ||
            buildChapterScenePrompt({
              chapterId,
              chapterTitle,
              koContent,
              castIds: castToUse,
              promptFormat,
            })
        );
      } else {
        setCaptionKo(defaultCap);
        setPromptText(
          buildChapterScenePrompt({
            chapterId,
            chapterTitle,
            koContent,
            castIds: defaultCast,
            promptFormat,
          })
        );
      }
    });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  const rebuildPrompt = (
    nextCastIds: string[],
    nextFocus: string = customSceneFocus,
    nextFormat: 'flow' | 'gemini' = promptFormat
  ) => {
    const built = buildChapterScenePrompt({
      chapterId,
      chapterTitle,
      koContent,
      castIds: nextCastIds,
      customSceneFocus: nextFocus,
      promptFormat: nextFormat,
    });
    setPromptText(built);
  };

  const toggleCastMember = (id: string) => {
    setSelectedCastIds((prev) => {
      const next = prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id];
      rebuildPrompt(next);
      return next;
    });
  };

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setStatusMessage({
        text: '클립보드 복사에 실패했습니다. 프롬프트 박스를 드래그해 직접 복사해 주세요.',
        isError: true,
      });
    }
  };

  // Core image ingestion (from Clipboard button, Ctrl+V paste, drag-drop, or file upload)
  const ingestImageBlob = async (blob: Blob) => {
    setIsProcessingImage(true);
    setStatusMessage(null);
    try {
      const optimizedDataUrl = await optimizeImageBlobToDataUrl(blob, 1280);
      const record: StoredSceneImage = {
        chapterId,
        imageDataUrl: optimizedDataUrl,
        captionKo: captionKo.trim() || getDefaultCaptionForChapter(chapterId, chapterTitle),
        promptUsed: promptText,
        castIds: selectedCastIds,
        updatedAt: new Date().toISOString(),
      };
      const res = await saveSceneImageAsync(record);
      if (!res.ok) {
        setStatusMessage({ text: res.error || '이미지 저장 실패', isError: true });
        return;
      }
      setStoredImage(record);
      setStatusMessage({
        text: '✅ 클립보드 이미지를 별도 저장 없이 바로 압축·반영했습니다! 학생용 전자책 1쪽에서 즉시 확인할 수 있습니다.',
      });
    } catch {
      setStatusMessage({
        text: '이미지를 읽는 중 오류가 발생했습니다. 이미지를 다시 우클릭 [이미지 복사] 후 붙여넣어 주세요.',
        isError: true,
      });
    } finally {
      setIsProcessingImage(false);
    }
  };

  // 1-Click Direct Clipboard Image Read (navigator.clipboard.read)
  const handleOneClickClipboardPaste = async () => {
    setStatusMessage(null);
    if (typeof navigator !== 'undefined' && navigator.clipboard && 'read' in navigator.clipboard) {
      try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            await ingestImageBlob(blob);
            return;
          }
        }
        setStatusMessage({
          text: '클립보드에 복사된 이미지가 없습니다. 제미나이/구글 플로우에서 생성된 이미지 위에서 우클릭 → [이미지 복사]를 누른 뒤 다시 클릭해 주세요!',
          isError: true,
        });
        return;
      } catch {
        // Fallback: focus the paste box so user can immediately press Ctrl+V
        pasteZoneRef.current?.focus();
        setIsPasteZoneFocused(true);
        setStatusMessage({
          text: '브라우저 보안 설정으로 자동 읽기가 차단되었습니다. 지금 바로 키보드에서 [Ctrl + V]를 눌러 붙여넣어 주세요!',
        });
        return;
      }
    }

    pasteZoneRef.current?.focus();
    setIsPasteZoneFocused(true);
    setStatusMessage({
      text: '아래 점선 박스가 선택되었습니다. 지금 바로 키보드에서 [Ctrl + V]를 눌러 이미지를 붙여넣어 주세요!',
    });
  };

  // Native Ctrl+V paste handler on the paste zone
  const handlePasteEvent = async (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) {
          await ingestImageBlob(file);
        }
        return;
      }
    }
  };

  const handleDropEvent = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith('image/')) {
      await ingestImageBlob(file);
    }
  };

  const handleUpdateLayoutOption = async (
    patch: Partial<Pick<StoredSceneImage, 'focalPoint' | 'captionGradient'>>
  ) => {
    if (!storedImage) return;
    const updated: StoredSceneImage = {
      ...storedImage,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    const res = await saveSceneImageAsync(updated);
    if (res.ok) {
      setStoredImage(updated);
      setStatusMessage({ text: '✅ 사진 구도·캡션 스타일을 전자책에 즉시 반영했습니다!' });
    }
  };

  const handleSaveCaptionOnly = async () => {
    if (!storedImage) return;
    const updated: StoredSceneImage = {
      ...storedImage,
      captionKo: captionKo.trim() || getDefaultCaptionForChapter(chapterId, chapterTitle),
      promptUsed: promptText,
      castIds: selectedCastIds,
      updatedAt: new Date().toISOString(),
    };
    const res = await saveSceneImageAsync(updated);
    if (res.ok) {
      setStoredImage(updated);
      setStatusMessage({ text: '✅ 사진 캡션(설명 문구)을 전자책에 반영했습니다!' });
    }
  };

  const handleDeleteImage = async () => {
    await deleteSceneImageAsync(chapterId);
    setStoredImage(null);
    setStatusMessage({ text: '등록된 커스텀 실사 이미지를 제거하고 기본 이미지로 되돌렸습니다.' });
  };

  return (
    <div className="bg-gradient-to-br from-amber-50/70 via-white to-rose-50/60 rounded-3xl p-5 sm:p-7 border border-amber-200 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/70 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[10px] font-black">
            <ImageIcon className="w-3 h-3" /> Google Flow / Gemini 실사 화보 스튜디오
          </span>
          <h4 className="text-base font-black text-slate-900 mt-1">
            🖼️ 단원 상황 이미지 프롬프트 &amp; 원클릭 붙여넣기
          </h4>
          <p className="text-xs text-slate-600">
            프롬프트 복사 → 제미나이/구글 플로우에서 이미지 생성 후 <strong>[이미지 복사]</strong> → 여기서 <strong>클릭 한 번(또는 Ctrl+V)</strong>으로 파일 저장 없이 바로 교재에 삽입합니다.
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <a
            href="https://labs.google/fx/tools/flow"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center gap-1"
          >
            <span>Google Flow 열기</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://gemini.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-[11px] font-bold flex items-center gap-1"
          >
            <span>Gemini 열기</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 1. HanUp 6+2 Cast Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-amber-600" />
            <span>1. 등장인물 캐스팅 (클릭하면 프롬프트 자동 반영 · 다인종 호감형 주연 7인)</span>
          </label>
          <button
            type="button"
            onClick={() => setShowCastBible((v) => !v)}
            className="text-[11px] font-black text-amber-800 hover:text-amber-950 bg-amber-100/80 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
          >
            <span>🎭 Flow 기준 얼굴·전신 프롬프트 {HANUP_CAST_MEMBERS.length}종</span>
            {showCastBible ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {HANUP_CAST_MEMBERS.map((member) => {
            const isPicked = selectedCastIds.includes(member.id);
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => toggleCastMember(member.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                  isPicked
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400'
                }`}
                title={`${member.ethnicityRole} · 성우: ${member.matchedVoiceKo}`}
              >
                <span>@{member.flowAssetName}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isPicked ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {member.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible Google Flow Ingredients Character Reference Prompts */}
        {showCastBible && (
          <div className="p-3.5 rounded-2xl bg-white border border-amber-200 space-y-2.5 shadow-xs">
            <p className="text-[11px] font-bold text-slate-600">
              💡 구글 플로우(Flow)의 <strong>Ingredients(참조 인물)</strong> 에 각 캐릭터의 <strong>① 얼굴 에셋</strong>과 <strong>② 전신(복장) 에셋</strong>을 함께 등록해 두시면, 모든 강에서 <strong>얼굴과 시그니처 의상이 100% 일관된 실사 캐릭터</strong>가 등장합니다!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {HANUP_CAST_MEMBERS.map((m) => (
                <div
                  key={m.id}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-black text-slate-900 truncate">
                      {m.nameKo} ({m.nameEn}) · {m.badge}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {m.ethnicityRole} · 성우 {m.matchedVoiceKo}
                    </div>
                    <div className="text-[10px] text-amber-800 font-semibold truncate mt-0.5">
                      👔 복장: {m.signatureOutfitKo}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void copyToClipboard(m.referencePortraitPrompt, `ref_${m.id}`)}
                      className="flex-1 px-2 py-1.5 rounded-lg bg-slate-900 hover:bg-amber-600 text-white text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {copiedKey === `ref_${m.id}` ? (
                        <>
                          <Check className="w-3 h-3" /> 얼굴 복사됨
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> 😀 얼굴 프롬프트
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void copyToClipboard(m.fullBodyOutfitPrompt, `body_${m.id}`)}
                      className="flex-1 px-2 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {copiedKey === `body_${m.id}` ? (
                        <>
                          <Check className="w-3 h-3" /> 전신 복사됨
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> 👔 전신(복장) 프롬프트
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. Situation Image Prompt Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <label className="text-xs font-black text-slate-800">
              2. 이 단원 실사 이미지 프롬프트
            </label>
            <div className="inline-flex items-center bg-white border border-amber-200 p-0.5 rounded-lg text-[10px] font-bold">
              <button
                type="button"
                onClick={() => {
                  setPromptFormat('flow');
                  rebuildPrompt(selectedCastIds, customSceneFocus, 'flow');
                }}
                className={`px-2 py-0.5 rounded-md cursor-pointer transition-all ${
                  promptFormat === 'flow' ? 'bg-slate-900 text-white font-black' : 'text-slate-600'
                }`}
              >
                🎬 Flow (@에셋명)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPromptFormat('gemini');
                  rebuildPrompt(selectedCastIds, customSceneFocus, 'gemini');
                }}
                className={`px-2 py-0.5 rounded-md cursor-pointer transition-all ${
                  promptFormat === 'gemini' ? 'bg-indigo-600 text-white font-black' : 'text-slate-600'
                }`}
              >
                ✨ Gemini 일반
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => rebuildPrompt(selectedCastIds, customSceneFocus, promptFormat)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>다시 조합</span>
            </button>
            <button
              type="button"
              onClick={() => void copyToClipboard(promptText, 'scene_prompt')}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-black flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              {copiedKey === 'scene_prompt' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>프롬프트 복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>프롬프트 복사하기</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Exact Google Flow Assets to attach */}
        {promptFormat === 'flow' && (
          <div className="px-3 py-1.5 rounded-xl bg-amber-100/70 border border-amber-200 text-[11px] font-bold text-amber-950 flex items-center gap-1.5 flex-wrap">
            <span>📌 Google Flow에 첨부할 에셋:</span>
            {selectedCastIds.map((id) => {
              const m = HANUP_CAST_MEMBERS.find((c) => c.id === id);
              if (!m) return null;
              return (
                <span
                  key={id}
                  className="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-slate-900 font-black text-[10px]"
                >
                  @{m.flowAssetName}
                </span>
              );
            })}
          </div>
        )}

        {/* Optional quick scene focus override */}
        <input
          type="text"
          value={customSceneFocus}
          onChange={(e) => {
            setCustomSceneFocus(e.target.value);
            rebuildPrompt(selectedCastIds, e.target.value);
          }}
          placeholder="(선택) 배경·동작을 바꾸고 싶으면 영문/한글로 간단히 입력 (예: ordering coffee at a sunny Seoul cafe)"
          className="w-full px-3 py-1.5 rounded-xl border border-amber-200 bg-white text-xs text-slate-700"
        />

        <textarea
          rows={4}
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          className="w-full p-3 rounded-2xl border border-slate-300 bg-white text-xs font-mono leading-relaxed text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      {/* 3. Zero-Save 1-Click Clipboard Paste Zone */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <label className="text-xs font-black text-slate-800">
            3. 생성한 이미지 바로 붙여넣기 (별도 파일 저장 불필요!)
          </label>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={isProcessingImage}
              onClick={() => void handleOneClickClipboardPaste()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 disabled:opacity-50 text-white text-xs font-black shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              {isProcessingImage ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ClipboardPaste className="w-3.5 h-3.5" />
              )}
              <span>📋 클립보드 이미지 바로 붙여넣기</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>파일 선택</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void ingestImageBlob(f);
                e.target.value = '';
              }}
            />
          </div>
        </div>

        {/* Interactive Paste / Drop Container */}
        <div
          ref={pasteZoneRef}
          tabIndex={0}
          onFocus={() => setIsPasteZoneFocused(true)}
          onBlur={() => setIsPasteZoneFocused(false)}
          onPaste={(e) => void handlePasteEvent(e)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => void handleDropEvent(e)}
          className={`rounded-2xl border-2 border-dashed transition-all p-4 outline-none ${
            isPasteZoneFocused
              ? 'border-rose-500 bg-rose-50/40 ring-4 ring-rose-500/15'
              : 'border-amber-300 bg-white/90 hover:border-amber-500'
          }`}
        >
          {storedImage?.imageDataUrl ? (
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video max-h-72 mx-auto shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={storedImage.imageDataUrl}
                  alt={captionKo || chapterTitle}
                  className={`w-full h-full object-cover ${
                    storedImage.focalPoint === 'top'
                      ? 'object-top'
                      : storedImage.focalPoint === 'bottom'
                        ? 'object-bottom'
                        : 'object-center'
                  }`}
                />
                {storedImage.captionGradient !== 'none' && (
                  <div
                    className={`absolute inset-0 ${
                      storedImage.captionGradient === 'strong'
                        ? 'bg-gradient-to-t from-black/85 via-black/35 to-transparent'
                        : 'bg-gradient-to-t from-black/65 via-black/15 to-transparent'
                    }`}
                  />
                )}
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-emerald-600/95 text-white text-[10px] font-black shadow">
                  ✅ 전자책 1쪽 반영 중
                </div>
                <div className="absolute bottom-0 inset-x-0 p-3 text-white text-xs font-bold drop-shadow">
                  {captionKo}
                </div>
              </div>

              {/* Editorial Layout Controls: Focal Point + Caption Readability Gradient */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px]">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-black text-slate-700">📐 사진 구도 초점:</span>
                  {(
                    [
                      { id: 'top', label: '상단 (얼굴 위주)' },
                      { id: 'center', label: '중앙 (기본)' },
                      { id: 'bottom', label: '하단' },
                    ] as const
                  ).map((fp) => {
                    const active = (storedImage.focalPoint || 'center') === fp.id;
                    return (
                      <button
                        key={fp.id}
                        type="button"
                        onClick={() => void handleUpdateLayoutOption({ focalPoint: fp.id })}
                        className={`px-2 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {fp.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-black text-slate-700">🎨 캡션 가독성 그라데이션:</span>
                  {(
                    [
                      { id: 'none', label: '없음' },
                      { id: 'soft', label: '은은하게' },
                      { id: 'strong', label: '진하게' },
                    ] as const
                  ).map((cg) => {
                    const active = (storedImage.captionGradient || 'soft') === cg.id;
                    return (
                      <button
                        key={cg.id}
                        type="button"
                        onClick={() => void handleUpdateLayoutOption({ captionGradient: cg.id })}
                        className={`px-2 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {cg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2">
                <input
                  type="text"
                  value={captionKo}
                  onChange={(e) => setCaptionKo(e.target.value)}
                  placeholder="사진 하단에 표시될 한국어 상황 설명 문구"
                  className="flex-1 w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium"
                />
                <button
                  type="button"
                  onClick={() => void handleSaveCaptionOnly()}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-black shrink-0 cursor-pointer"
                >
                  캡션 저장
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteImage()}
                  className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>삭제</span>
                </button>
              </div>
              <p className="text-[11px] text-center text-slate-400">
                새 이미지로 교체하려면 제미나이/플로우에서 [이미지 복사] 후 이 영역을 클릭하고 <strong>Ctrl + V</strong> 또는 위 <strong>[클립보드 이미지 바로 붙여넣기]</strong>를 누르세요!
              </p>
            </div>
          ) : (
            <div
              onClick={() => pasteZoneRef.current?.focus()}
              className="py-8 text-center space-y-2 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <ClipboardPaste className="w-6 h-6" />
              </div>
              <p className="text-xs sm:text-sm font-black text-slate-800">
                여기를 클릭하고 <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-xs">Ctrl + V</span> 로 붙여넣거나, 위 [클립보드 이미지 바로 붙여넣기]를 누르세요!
              </p>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                제미나이·구글 플로우에서 생성한 사진 위에서 우클릭 → <strong>이미지 복사</strong> 후 바로 붙여넣으면 자동으로 고화질 최적화되어 전자책 1쪽에 즉시 표시됩니다.
              </p>
            </div>
          )}
        </div>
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
    </div>
  );
};
