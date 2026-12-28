'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  HabitDraftSnapshot,
  HabitProcessEvent,
  HabitProcessSummary,
  HabitSentenceTiming,
  HabitSnapshotTrigger,
} from '../../types/researchHabit';
import {
  RESEARCH_HABIT_CONFIG,
  splitHabitSentences,
} from './constants';

interface SentenceTrackerSlot {
  startedAtMs: number;
  startedActiveMs: number;
  completedAtMs: number | null;
  completedActiveMs: number | null;
  keystrokeCount: number;
  deleteCount: number;
  pauseCount2s: number;
}

interface UseWritingTelemetryOptions {
  sessionId: string;
  sessionToken: string;
  enabled: boolean;
  pasteBlockedMsg?: string;
  dropBlockedMsg?: string;
}

const CHUNK_FLUSH_THRESHOLD = 250;
const SNAPSHOT_INTERVAL_MS = 60000; // 60 seconds

function countDelimiters(text: string): number {
  const matches = text.match(/[.?!]/g);
  return matches ? matches.length : 0;
}

export function useWritingTelemetry({
  sessionId,
  sessionToken,
  enabled,
  pasteBlockedMsg = '외부 텍스트 붙여넣기는 제한되어 있습니다. 직접 입력해 주세요.',
  dropBlockedMsg = '텍스트 끌어다 놓기(드롭)는 제한되어 있습니다. 직접 입력해 주세요.',
}: UseWritingTelemetryOptions) {
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [pasteNotice, setPasteNotice] = useState<string | null>(null);

  const startedAtMsRef = useRef<number>(Date.now());
  const startedAtIsoRef = useRef<string>(new Date().toISOString());
  const activeWritingMsRef = useRef<number>(0);
  const firstInputAtMsRef = useRef<number | null>(null);
  const lastInputAtMsRef = useRef<number | null>(null);

  const totalKeystrokesRef = useRef<number>(0);
  const backspaceCountRef = useRef<number>(0);
  const deleteCountRef = useRef<number>(0);
  const pauseCount2sRef = useRef<number>(0);
  const pauseCount5sRef = useRef<number>(0);
  const totalPauseMsRef = useRef<number>(0);
  const maxPauseMsRef = useRef<number>(0);
  const focusLostCountRef = useRef<number>(0);
  const focusLostMsRef = useRef<number>(0);
  const lastBlurAtMsRef = useRef<number | null>(null);
  const pasteBlockedCountRef = useRef<number>(0);

  // New process metrics: AI copy attempts, bulk selection deletion, leading-edge edits
  const aiCopyCountRef = useRef<number>(0);
  const aiCopiedCharsTotalRef = useRef<number>(0);
  const bulkDeleteCountRef = useRef<number>(0);
  const bulkDeletedCharsRef = useRef<number>(0);
  const leadingEdgeEditCountRef = useRef<number>(0);
  const nonLeadingEdgeEditCountRef = useRef<number>(0);

  // Cursor & selection tracking
  const cursorPosRef = useRef<number>(0);
  const selectionEndRef = useRef<number>(0);

  const isComposingRef = useRef<boolean>(false);
  const prevTextRef = useRef<string>('');
  const prevDelimiterCountRef = useRef<number>(0);

  // Sentence-by-sentence writing time trackers (indexed 0, 1, 2, ...)
  const sentenceSlotsRef = useRef<SentenceTrackerSlot[]>([]);
  const activeSlotIdxRef = useRef<number>(0);

  // Chunked event buffer
  const eventBufferRef = useRef<HabitProcessEvent[]>([]);
  const chunkCounterRef = useRef<number>(0);
  const pasteToastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Intermediate draft snapshot state (60s interval on change, sentence_end, ai_response)
  const snapshotSeqRef = useRef<number>(0);
  const lastSnapshotTextRef = useRef<string>('');
  const lastSnapshotTriggerRef = useRef<HabitSnapshotTrigger | null>(null);
  const pendingSnapshotsRef = useRef<HabitDraftSnapshot[]>([]);

  const getRelativeMs = () => Math.max(0, Date.now() - startedAtMsRef.current);

  const ensureActiveSlot = (relMs: number, activeMs: number) => {
    const idx = activeSlotIdxRef.current;
    if (!sentenceSlotsRef.current[idx]) {
      sentenceSlotsRef.current[idx] = {
        startedAtMs: relMs,
        startedActiveMs: activeMs,
        completedAtMs: null,
        completedActiveMs: null,
        keystrokeCount: 0,
        deleteCount: 0,
        pauseCount2s: 0,
      };
    }
    return sentenceSlotsRef.current[idx];
  };

  const flushEventsChunk = useCallback(async () => {
    if (!sessionId || !sessionToken || eventBufferRef.current.length === 0) return;
    const toSend = eventBufferRef.current.splice(0, eventBufferRef.current.length);
    const chunkIndex = chunkCounterRef.current++;

    try {
      await fetch('/api/research/habit/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-habit-session-token': sessionToken,
        },
        body: JSON.stringify({
          action: 'flush_chunks',
          session_id: sessionId,
          chunk_index: chunkIndex,
          events: toSend,
        }),
      });
    } catch {
      eventBufferRef.current = [...toSend, ...eventBufferRef.current];
    }
  }, [sessionId, sessionToken]);

  const pushEvent = useCallback(
    (ev: HabitProcessEvent) => {
      eventBufferRef.current.push(ev);
      if (eventBufferRef.current.length >= CHUNK_FLUSH_THRESHOLD) {
        void flushEventsChunk();
      }
    },
    [flushEventsChunk]
  );

  const saveDraftSnapshot = useCallback(
    async (
      trigger: HabitSnapshotTrigger,
      textOverride?: string,
      meta?: string
    ) => {
      if (!sessionId || !sessionToken) return;
      const currentText =
        typeof textOverride === 'string' ? textOverride : prevTextRef.current;

      // Require text change for 60s interval & sentence_end;
      // for ai_response, capture whenever text changed or last snapshot wasn't already ai_response
      if (trigger === 'interval_60s') {
        if (!currentText || currentText === lastSnapshotTextRef.current) return;
      } else if (trigger === 'sentence_end') {
        if (!currentText || currentText === lastSnapshotTextRef.current) return;
      } else if (trigger === 'ai_response') {
        if (
          currentText === lastSnapshotTextRef.current &&
          lastSnapshotTriggerRef.current === 'ai_response'
        ) {
          return;
        }
      }

      snapshotSeqRef.current += 1;
      lastSnapshotTextRef.current = currentText;
      lastSnapshotTriggerRef.current = trigger;

      const snapshot: HabitDraftSnapshot = {
        snapshot_seq: snapshotSeqRef.current,
        t_ms: getRelativeMs(),
        active_ms: activeWritingMsRef.current,
        trigger,
        text: currentText,
        char_count_with_spaces: currentText.length,
        sentence_count: countDelimiters(currentText),
        ...(meta ? { meta } : {}),
        captured_at: new Date().toISOString(),
      };

      try {
        const res = await fetch('/api/research/habit/session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-habit-session-token': sessionToken,
          },
          body: JSON.stringify({
            action: 'save_snapshot',
            session_id: sessionId,
            snapshot,
          }),
        });
        if (!res.ok) {
          pendingSnapshotsRef.current.push(snapshot);
        }
      } catch {
        pendingSnapshotsRef.current.push(snapshot);
      }
    },
    [sessionId, sessionToken]
  );

  // Timers (elapsed, active 250ms, 60s snapshot on change) & focus/visibility listeners
  useEffect(() => {
    if (!enabled) return;

    startedAtMsRef.current = Date.now();
    startedAtIsoRef.current = new Date().toISOString();

    const elapsedTimer = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAtMsRef.current) / 1000));
    }, 1000);

    // 250ms high-resolution active writing accumulator
    const activeTimer = setInterval(() => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'visible' &&
        document.hasFocus()
      ) {
        activeWritingMsRef.current += 250;
      }
    }, 250);

    // 60-second intermediate draft snapshot (only fires when draft changed)
    const snapshotTimer = setInterval(() => {
      void saveDraftSnapshot('interval_60s');
    }, SNAPSHOT_INTERVAL_MS);

    const handleBlur = () => {
      if (lastBlurAtMsRef.current === null) {
        focusLostCountRef.current += 1;
        lastBlurAtMsRef.current = Date.now();
        pushEvent({
          t_ms: getRelativeMs(),
          active_ms: activeWritingMsRef.current,
          type: 'blur',
          delta: 0,
          len_with_spaces: prevTextRef.current.length,
          sentence_count: countDelimiters(prevTextRef.current),
          cursor_pos: cursorPosRef.current,
          is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
        });
      }
    };

    const handleFocus = () => {
      if (lastBlurAtMsRef.current !== null) {
        const awayMs = Math.max(0, Date.now() - lastBlurAtMsRef.current);
        focusLostMsRef.current += awayMs;
        lastBlurAtMsRef.current = null;
        pushEvent({
          t_ms: getRelativeMs(),
          active_ms: activeWritingMsRef.current,
          type: 'focus',
          delta: 0,
          len_with_spaces: prevTextRef.current.length,
          sentence_count: countDelimiters(prevTextRef.current),
          cursor_pos: cursorPosRef.current,
          is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
          pause_ms: awayMs,
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        handleBlur();
      } else {
        handleFocus();
      }
    };

    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(elapsedTimer);
      clearInterval(activeTimer);
      clearInterval(snapshotTimer);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (pasteToastTimerRef.current) clearTimeout(pasteToastTimerRef.current);
    };
  }, [enabled, pushEvent, saveDraftSnapshot]);

  const checkAndRecordPause = (
    relMs: number,
    activeMs: number,
    currentText: string,
    cursorPos: number
  ) => {
    const now = Date.now();
    if (lastInputAtMsRef.current !== null) {
      const gap = now - lastInputAtMsRef.current;
      if (gap >= RESEARCH_HABIT_CONFIG.PAUSE_THRESHOLD_2S_MS) {
        pauseCount2sRef.current += 1;
        totalPauseMsRef.current += gap;
        if (gap > maxPauseMsRef.current) maxPauseMsRef.current = gap;
        if (gap >= RESEARCH_HABIT_CONFIG.PAUSE_THRESHOLD_5S_MS) {
          pauseCount5sRef.current += 1;
        }
        const slot = ensureActiveSlot(relMs, activeMs);
        slot.pauseCount2s += 1;

        pushEvent({
          t_ms: relMs,
          active_ms: activeMs,
          type: 'pause',
          delta: 0,
          len_with_spaces: currentText.length,
          sentence_count: countDelimiters(currentText),
          cursor_pos: cursorPos,
          is_leading_edge: cursorPos >= currentText.length,
          pause_ms: gap,
        });
      }
    }
    lastInputAtMsRef.current = now;
  };

  const showPasteWarning = (msg: string) => {
    setPasteNotice(msg);
    if (pasteToastTimerRef.current) clearTimeout(pasteToastTimerRef.current);
    pasteToastTimerRef.current = setTimeout(() => {
      setPasteNotice(null);
    }, 3500);
  };

  const syncSelectionFromEl = (el: HTMLTextAreaElement) => {
    if (typeof el.selectionStart === 'number') {
      cursorPosRef.current = el.selectionStart;
    }
    if (typeof el.selectionEnd === 'number') {
      selectionEndRef.current = el.selectionEnd;
    }
  };

  const handleSelect = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    syncSelectionFromEl(e.currentTarget);
  };

  const handleCompositionStart = (
    e?: React.CompositionEvent<HTMLTextAreaElement>
  ) => {
    isComposingRef.current = true;
    if (e?.currentTarget) syncSelectionFromEl(e.currentTarget);
  };

  const handleCompositionEnd = (
    e?: React.CompositionEvent<HTMLTextAreaElement>
  ) => {
    isComposingRef.current = false;
    if (e?.currentTarget) syncSelectionFromEl(e.currentTarget);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    syncSelectionFromEl(e.currentTarget);

    // Block Ctrl+V / Cmd+V paste shortcut explicitly
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
      e.preventDefault();
      pasteBlockedCountRef.current += 1;
      const relMs = getRelativeMs();
      pushEvent({
        t_ms: relMs,
        active_ms: activeWritingMsRef.current,
        type: 'paste_blocked',
        delta: 0,
        len_with_spaces: prevTextRef.current.length,
        sentence_count: countDelimiters(prevTextRef.current),
        cursor_pos: cursorPosRef.current,
        is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
        meta: 'shortcut_v',
      });
      showPasteWarning(pasteBlockedMsg);
      return;
    }

    const relMs = getRelativeMs();
    const activeMs = activeWritingMsRef.current;
    const slot = ensureActiveSlot(relMs, activeMs);

    if (e.key === 'Backspace') {
      backspaceCountRef.current += 1;
      totalKeystrokesRef.current += 1;
      slot.keystrokeCount += 1;
      slot.deleteCount += 1;
      return;
    }
    if (e.key === 'Delete') {
      deleteCountRef.current += 1;
      totalKeystrokesRef.current += 1;
      slot.keystrokeCount += 1;
      slot.deleteCount += 1;
      return;
    }

    if (
      !isComposingRef.current &&
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      totalKeystrokesRef.current += 1;
      slot.keystrokeCount += 1;
    } else if (isComposingRef.current && e.key === 'Process') {
      totalKeystrokesRef.current += 1;
      slot.keystrokeCount += 1;
    }
  };

  const handleTextChange = (
    nextText: string,
    nextSelectionStart?: number | null,
    nextSelectionEnd?: number | null
  ) => {
    const relMs = getRelativeMs();
    const activeMs = activeWritingMsRef.current;
    const prevText = prevTextRef.current;

    const prevSelectedSpan = Math.max(
      0,
      selectionEndRef.current - cursorPosRef.current
    );

    const cursorPos =
      typeof nextSelectionStart === 'number'
        ? nextSelectionStart
        : nextText.length;
    const selEnd =
      typeof nextSelectionEnd === 'number' ? nextSelectionEnd : cursorPos;

    if (firstInputAtMsRef.current === null && nextText.length > 0) {
      firstInputAtMsRef.current = Date.now();
    }

    checkAndRecordPause(relMs, activeMs, nextText, cursorPos);

    const delta = nextText.length - prevText.length;
    const nextDelimiterCount = countDelimiters(nextText);
    const prevDelimiterCount = prevDelimiterCountRef.current;
    const isLeadingEdge = cursorPos >= nextText.length;

    const slot = ensureActiveSlot(relMs, activeMs);

    // Detect bulk selection deletion (2+ characters deleted at once via selection+Backspace/Delete/Cut/overwrite or Ctrl+Backspace)
    let bulkDeletedChars = 0;
    if (prevSelectedSpan >= 2 && nextText !== prevText) {
      bulkDeletedChars = prevSelectedSpan;
    } else if (delta <= -2) {
      bulkDeletedChars = Math.abs(delta);
    }

    if (bulkDeletedChars >= 2) {
      bulkDeleteCountRef.current += 1;
      bulkDeletedCharsRef.current += bulkDeletedChars;
    }

    if (delta < 0 || bulkDeletedChars >= 2) {
      if (isLeadingEdge) leadingEdgeEditCountRef.current += 1;
      else nonLeadingEdgeEditCountRef.current += 1;

      pushEvent({
        t_ms: relMs,
        active_ms: activeMs,
        type: 'delete',
        delta,
        len_with_spaces: nextText.length,
        sentence_count: nextDelimiterCount,
        cursor_pos: cursorPos,
        is_leading_edge: isLeadingEdge,
        ...(bulkDeletedChars >= 2
          ? {
              bulk_deleted_chars: bulkDeletedChars,
              meta: `bulk_delete:${bulkDeletedChars}`,
            }
          : {}),
      });
    } else if (delta > 0) {
      if (isLeadingEdge) leadingEdgeEditCountRef.current += 1;
      else nonLeadingEdgeEditCountRef.current += 1;

      pushEvent({
        t_ms: relMs,
        active_ms: activeMs,
        type: 'insert',
        delta,
        len_with_spaces: nextText.length,
        sentence_count: nextDelimiterCount,
        cursor_pos: cursorPos,
        is_leading_edge: isLeadingEdge,
      });
    }

    // Update refs before potential snapshot trigger
    prevTextRef.current = nextText;
    prevDelimiterCountRef.current = nextDelimiterCount;
    cursorPosRef.current = cursorPos;
    selectionEndRef.current = selEnd;

    // Detect newly typed sentence-ending delimiter (., ?, !)
    if (nextDelimiterCount > prevDelimiterCount) {
      const lastDelimMatch = nextText.match(/[.?!](?=[^.?!]*$)/);
      const delim = lastDelimMatch ? lastDelimMatch[0] : '.';

      slot.completedAtMs = relMs;
      slot.completedActiveMs = activeMs;

      pushEvent({
        t_ms: relMs,
        active_ms: activeMs,
        type: 'sentence_end',
        delta,
        len_with_spaces: nextText.length,
        sentence_count: nextDelimiterCount,
        cursor_pos: cursorPos,
        is_leading_edge: isLeadingEdge,
        meta: delim,
      });

      // Immediately capture intermediate draft snapshot after sentence_end
      void saveDraftSnapshot(
        'sentence_end',
        nextText,
        `sentence_${nextDelimiterCount}`
      );

      // Advance to next sentence slot for subsequent keystrokes
      activeSlotIdxRef.current = Math.max(
        activeSlotIdxRef.current + 1,
        nextDelimiterCount
      );
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    syncSelectionFromEl(e.currentTarget);
    const pastedLen = e.clipboardData?.getData('text')?.length || 0;
    pasteBlockedCountRef.current += 1;
    pushEvent({
      t_ms: getRelativeMs(),
      active_ms: activeWritingMsRef.current,
      type: 'paste_blocked',
      delta: 0,
      len_with_spaces: prevTextRef.current.length,
      sentence_count: countDelimiters(prevTextRef.current),
      cursor_pos: cursorPosRef.current,
      is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
      meta: `paste_len:${pastedLen}`,
    });
    showPasteWarning(pasteBlockedMsg);
  };

  const handleDrop = (e: React.DragEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    syncSelectionFromEl(e.currentTarget);
    pasteBlockedCountRef.current += 1;
    pushEvent({
      t_ms: getRelativeMs(),
      active_ms: activeWritingMsRef.current,
      type: 'paste_blocked',
      delta: 0,
      len_with_spaces: prevTextRef.current.length,
      sentence_count: countDelimiters(prevTextRef.current),
      cursor_pos: cursorPosRef.current,
      is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
      meta: 'drop_blocked',
    });
    showPasteWarning(dropBlockedMsg);
  };

  const recordAiEvent = useCallback(
    (type: 'ai_request' | 'ai_response', turnIndex: number) => {
      pushEvent({
        t_ms: getRelativeMs(),
        active_ms: activeWritingMsRef.current,
        type,
        delta: 0,
        len_with_spaces: prevTextRef.current.length,
        sentence_count: countDelimiters(prevTextRef.current),
        cursor_pos: cursorPosRef.current,
        is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
        meta: `turn_${turnIndex}`,
      });

      // Immediately capture intermediate draft snapshot right after ai_response
      if (type === 'ai_response') {
        void saveDraftSnapshot(
          'ai_response',
          prevTextRef.current,
          `turn_${turnIndex}`
        );
      }
    },
    [pushEvent, saveDraftSnapshot]
  );

  const recordAiCopy = useCallback(
    (copiedLen: number, turnIndex?: number) => {
      const safeLen = Math.max(0, Math.round(copiedLen));
      aiCopyCountRef.current += 1;
      aiCopiedCharsTotalRef.current += safeLen;
      pushEvent({
        t_ms: getRelativeMs(),
        active_ms: activeWritingMsRef.current,
        type: 'ai_copy',
        delta: 0,
        len_with_spaces: prevTextRef.current.length,
        sentence_count: countDelimiters(prevTextRef.current),
        cursor_pos: cursorPosRef.current,
        is_leading_edge: cursorPosRef.current >= prevTextRef.current.length,
        copied_len: safeLen,
        meta: turnIndex ? `turn_${turnIndex}` : 'ai_panel',
      });
    },
    [pushEvent]
  );

  const getElapsedMsNow = () => getRelativeMs();

  /**
   * Build final process summary, per-sentence writing times (., ?, !),
   * remaining trailing events, and any unsent snapshots.
   */
  const finalizeTelemetry = (finalText: string): {
    processSummary: HabitProcessSummary;
    sentenceTimings: HabitSentenceTiming[];
    trailingEvents: HabitProcessEvent[];
    trailingSnapshots: HabitDraftSnapshot[];
  } => {
    const now = Date.now();
    const totalElapsedMs = Math.max(0, now - startedAtMsRef.current);
    const totalActiveMs = Math.max(0, activeWritingMsRef.current);

    if (lastBlurAtMsRef.current !== null) {
      focusLostMsRef.current += Math.max(0, now - lastBlurAtMsRef.current);
      lastBlurAtMsRef.current = null;
    }

    const planningMs =
      firstInputAtMsRef.current !== null
        ? Math.max(0, firstInputAtMsRef.current - startedAtMsRef.current)
        : totalElapsedMs;

    const parsedSentences = splitHabitSentences(finalText);
    const slots = sentenceSlotsRef.current;

    const sentenceTimings: HabitSentenceTiming[] = parsedSentences.map((sent, idx) => {
      const slot = slots[idx];
      const prevSlot = idx > 0 ? slots[idx - 1] : null;

      const startedMs = slot
        ? slot.startedAtMs
        : prevSlot?.completedAtMs ?? planningMs;
      const completedMs = slot?.completedAtMs ?? totalElapsedMs;

      const startedActive = slot
        ? slot.startedActiveMs
        : prevSlot?.completedActiveMs ?? 0;
      const completedActive = slot?.completedActiveMs ?? totalActiveMs;

      const elapsedS = Number(
        (Math.max(0, completedMs - startedMs) / 1000).toFixed(2)
      );
      const activeS = Number(
        (Math.max(0, completedActive - startedActive) / 1000).toFixed(2)
      );

      return {
        sentence_index: sent.index,
        sentence_text: sent.text,
        delimiter: sent.delimiter,
        char_count_with_spaces: sent.text.length,
        started_at_ms: Math.round(startedMs),
        completed_at_ms: Math.round(completedMs),
        elapsed_sec: elapsedS,
        active_sec: activeS,
        keystroke_count: slot?.keystrokeCount || 0,
        delete_count: slot?.deleteCount || 0,
        pause_count_2s: slot?.pauseCount2s || 0,
      };
    });

    const meanElapsedSec =
      sentenceTimings.length > 0
        ? Number(
            (
              sentenceTimings.reduce((acc, s) => acc + s.elapsed_sec, 0) /
              sentenceTimings.length
            ).toFixed(2)
          )
        : 0;

    const meanActiveSec =
      sentenceTimings.length > 0
        ? Number(
            (
              sentenceTimings.reduce((acc, s) => acc + s.active_sec, 0) /
              sentenceTimings.length
            ).toFixed(2)
          )
        : 0;

    const processSummary: HabitProcessSummary = {
      started_at: startedAtIsoRef.current,
      submitted_at: new Date(now).toISOString(),
      planning_ms: planningMs,
      total_elapsed_ms: totalElapsedMs,
      active_writing_ms: totalActiveMs,
      total_keystrokes: totalKeystrokesRef.current,
      backspace_count: backspaceCountRef.current,
      delete_count: deleteCountRef.current,
      pause_count_2s: pauseCount2sRef.current,
      pause_count_5s: pauseCount5sRef.current,
      total_pause_ms: totalPauseMsRef.current,
      max_pause_ms: maxPauseMsRef.current,
      focus_lost_count: focusLostCountRef.current,
      focus_lost_ms: focusLostMsRef.current,
      paste_blocked_count: pasteBlockedCountRef.current,
      ai_copy_count: aiCopyCountRef.current,
      ai_copied_chars_total: aiCopiedCharsTotalRef.current,
      bulk_delete_count: bulkDeleteCountRef.current,
      bulk_deleted_chars: bulkDeletedCharsRef.current,
      leading_edge_edit_count: leadingEdgeEditCountRef.current,
      non_leading_edge_edit_count: nonLeadingEdgeEditCountRef.current,
      sentence_count: sentenceTimings.length,
      mean_sentence_elapsed_sec: meanElapsedSec,
      mean_sentence_active_sec: meanActiveSec,
    };

    const trailingEvents = eventBufferRef.current.splice(
      0,
      eventBufferRef.current.length
    );

    const trailingSnapshots = pendingSnapshotsRef.current.splice(
      0,
      pendingSnapshotsRef.current.length
    );

    return {
      processSummary,
      sentenceTimings,
      trailingEvents,
      trailingSnapshots,
    };
  };

  return {
    elapsedSec,
    pasteNotice,
    handleSelect,
    handleCompositionStart,
    handleCompositionEnd,
    handleKeyDown,
    handleTextChange,
    handlePaste,
    handleDrop,
    recordAiEvent,
    recordAiCopy,
    getElapsedMsNow,
    finalizeTelemetry,
  };
}
