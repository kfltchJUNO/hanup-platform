'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Clock,
  FileText,
  Sparkles,
  Send,
  ShieldAlert,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {
  HABIT_TASK_GUIDELINES,
  RESEARCH_HABIT_CONFIG,
} from '../../lib/research-habit/constants';
import { useWritingTelemetry } from '../../lib/research-habit/useWritingTelemetry';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  turnIndex?: number;
  timestamp: string;
}

interface HabitWritingStepProps {
  participantCode: string;
  sessionId: string;
  sessionToken: string;
  maxAiTurns: number;
  onWritingSubmitted: (finalText: string) => void;
}

function formatMMSS(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const HabitWritingStep: React.FC<HabitWritingStepProps> = ({
  participantCode,
  sessionId,
  sessionToken,
  maxAiTurns,
  onWritingSubmitted,
}) => {
  const [text, setText] = useState<string>('');
  const [lastAutoSavedAt, setLastAutoSavedAt] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // AI chat panel state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState<string>('');
  const [remainingTurns, setRemainingTurns] = useState<number>(maxAiTurns);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const storageKey = `habit_draft_${sessionId}`;

  const telemetry = useWritingTelemetry({
    sessionId,
    sessionToken,
    enabled: true,
  });

  // Restore local auto-draft if participant refreshed during writing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved && saved.trim().length > 0) {
        setText(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey]);

  // 30-second auto-save to localStorage (recovery only)
  const latestTextRef = useRef(text);
  useEffect(() => {
    latestTextRef.current = text;
  }, [text]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof window === 'undefined') return;
      if (latestTextRef.current.trim().length > 0) {
        try {
          window.localStorage.setItem(storageKey, latestTextRef.current);
          setLastAutoSavedAt(new Date().toLocaleTimeString('ko-KR'));
        } catch {
          // ignore
        }
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [storageKey]);

  // Scroll chat to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAiLoading]);

  const charCountWithSpaces = text.length;
  const isWithinTarget =
    charCountWithSpaces >= RESEARCH_HABIT_CONFIG.TARGET_MIN_CHARS &&
    charCountWithSpaces <= RESEARCH_HABIT_CONFIG.TARGET_MAX_CHARS;

  const handleEditorChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const nextVal = e.target.value;
    setText(nextVal);
    telemetry.handleTextChange(nextVal);
  };

  const handleAskAi = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAiError(null);

    const prompt = chatInput.trim();
    if (!prompt || isAiLoading) return;
    if (remainingTurns <= 0) {
      setAiError(`허용된 최대 질문 횟수(${maxAiTurns}회)를 모두 사용했습니다.`);
      return;
    }

    const nextTurnNumber = maxAiTurns - remainingTurns + 1;
    const nowTime = new Date().toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setChatMessages((prev) => [
      ...prev,
      {
        id: `u_${Date.now()}`,
        role: 'user',
        text: prompt,
        turnIndex: nextTurnNumber,
        timestamp: nowTime,
      },
    ]);
    setChatInput('');
    setIsAiLoading(true);

    const elapsedMs = telemetry.getElapsedMsNow();
    telemetry.recordAiEvent('ai_request', nextTurnNumber);

    try {
      const res = await fetch('/api/research/habit/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-habit-session-token': sessionToken,
        },
        body: JSON.stringify({
          session_id: sessionId,
          user_prompt: prompt,
          draft_snapshot: text,
          elapsed_ms_at_request: elapsedMs,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'AI 응답을 가져오지 못했습니다.');
      }

      telemetry.recordAiEvent('ai_response', data.turn_index);
      setRemainingTurns(data.remaining_turns);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: data.ai_response,
          turnIndex: data.turn_index,
          timestamp: new Date().toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
    } catch (err: any) {
      setAiError(
        err?.message || 'AI 응답 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmitWriting = async () => {
    setSubmitError(null);

    if (text.trim().length < 50) {
      setSubmitError(
        '글이 너무 짧습니다. 권장 분량(공백 포함 300~400자)에 맞추어 충분히 작성한 뒤 제출해 주세요.'
      );
      return;
    }

    if (charCountWithSpaces < RESEARCH_HABIT_CONFIG.TARGET_MIN_CHARS) {
      const proceed = window.confirm(
        `현재 글자 수가 ${charCountWithSpaces}자(공백 포함)로 권장 최소 분량(${RESEARCH_HABIT_CONFIG.TARGET_MIN_CHARS}자)보다 적습니다. 그래도 이대로 제출하시겠습니까?`
      );
      if (!proceed) return;
    }

    setIsSubmitting(true);
    try {
      const { processSummary, sentenceTimings, trailingEvents } =
        telemetry.finalizeTelemetry(text);

      const res = await fetch('/api/research/habit/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-habit-session-token': sessionToken,
        },
        body: JSON.stringify({
          action: 'submit_writing',
          session_id: sessionId,
          final_text: text,
          process_summary: processSummary,
          sentence_timings: sentenceTimings,
          trailing_events: trailingEvents,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '글 제출에 실패했습니다.');
      }

      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // ignore
      }

      onWritingSubmitted(text);
    } catch (err: any) {
      setSubmitError(
        err?.message ||
          '서버 저장 중 오류가 발생했습니다. 작성한 글은 유지되니 잠시 후 다시 [제출] 버튼을 눌러 주세요.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickPrompts = [
    '방금 쓴 글에서 맞춤법이나 띄어쓰기 오류가 있나요?',
    '제가 쓴 문장 중 어색한 부분의 표현 대안 2~3가지를 비교해 주세요.',
    '지금까지 쓴 문장들의 연결과 흐름이 자연스러운가요?',
  ];

  return (
    <div className="space-y-5">
      {/* Task Prompt Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-mono text-xs font-bold border border-indigo-200">
              코드 {participantCode}
            </span>
            <h2 className="text-lg font-extrabold text-slate-900">
              쓰기 과제: 「{HABIT_TASK_GUIDELINES.title}」
            </h2>
          </div>

          {/* Neutral Metrics Bar: Space-included char count & Elapsed time ONLY (NO countdown) */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                isWithinTarget
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-slate-50 text-slate-800 border-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>공백 포함</span>
              <span className="font-mono text-sm">{charCountWithSpaces}</span>
              <span>자</span>
              <span className="text-[11px] font-medium text-slate-500 ml-1">
                (권장 {RESEARCH_HABIT_CONFIG.TARGET_MIN_CHARS}~
                {RESEARCH_HABIT_CONFIG.TARGET_MAX_CHARS}자)
              </span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>경과 시간</span>
              <span className="font-mono text-sm">
                {formatMMSS(telemetry.elapsedSec)}
              </span>
            </div>
          </div>
        </div>

        <ul className="text-sm text-slate-700 space-y-1 bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
          {HABIT_TASK_GUIDELINES.instructions.map((line, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-indigo-600 font-bold shrink-0">{i + 1}.</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Split Workspace: Left Writing Editor + Right AI Chat Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Writing Editor (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-800">
              글 작성 영역
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
              <ShieldAlert className="w-3.5 h-3.5" />
              외부 텍스트 붙여넣기 제한 (직접 입력)
            </span>
          </div>

          {telemetry.pasteNotice && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{telemetry.pasteNotice}</span>
            </div>
          )}

          <textarea
            value={text}
            onChange={handleEditorChange}
            onCompositionStart={telemetry.handleCompositionStart}
            onCompositionEnd={telemetry.handleCompositionEnd}
            onKeyDown={telemetry.handleKeyDown}
            onPaste={telemetry.handlePaste}
            onDrop={telemetry.handleDrop}
            rows={14}
            placeholder="여기에 ‘나의 습관’에 대한 글을 직접 입력해 주세요. 문장이 끝날 때마다 마침표(.), 물음표(?), 느낌표(!)를 사용해 주세요."
            className="w-full p-4 rounded-xl border border-slate-300 text-slate-900 text-[15px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y min-h-[320px]"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              {lastAutoSavedAt
                ? `브라우저 임시 저장됨 (${lastAutoSavedAt})`
                : '작성 중인 내용은 30초마다 브라우저에 임시 저장됩니다.'}
            </span>
            <span>문장 끝 부호(., ?, !) 기준으로 문장이 구분됩니다.</span>
          </div>

          {submitError && (
            <div className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSubmitWriting}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>글 및 작성 로그 저장 중...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>글 제출하고 자기보고 체크리스트로 이동</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: AI Assistant Chat Panel (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden lg:sticky lg:top-4">
          <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  AI 글쓰기 보조 채팅
                </h3>
              </div>
              <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                남은 질문 {remainingTurns}/{maxAiTurns}회
              </span>
            </div>

            {/* Allowed Scope & Draft Auto-Link Notice */}
            <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                <span>✓ 왼쪽 작성 글 자동 연동 (질문 시 현재 글 기반 답변)</span>
                <span className="font-mono shrink-0">현재 {charCountWithSpaces}자</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span>허용된 AI 활용 범위 (글 전체 대필 불가)</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {HABIT_TASK_GUIDELINES.allowedAiUses.map((u) => (
                  <div
                    key={u.key}
                    className="text-[11px] text-slate-600 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100"
                    title={u.desc}
                  >
                    • {u.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Thread */}
          <div className="p-4 space-y-3 h-[340px] overflow-y-auto bg-slate-50/40">
            {chatMessages.length === 0 ? (
              <div className="space-y-3 text-center py-6">
                <p className="text-xs text-slate-500 leading-relaxed">
                  왼쪽에 작성 중인 글을 AI가 자동으로 함께 읽고 답변합니다.
                  <br />
                  글을 따로 복사해 넣지 않아도 맞춤법·문법·표현 대안·연결성을
                  자유롭게 질문해 보세요. (글 전체 대필은 불가합니다.)
                </p>
                <div className="flex flex-col gap-1.5">
                  {quickPrompts.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => setChatInput(qp)}
                      className="text-left text-xs px-3 py-2 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 text-slate-700 transition-colors"
                    >
                      “{qp}”
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {msg.role === 'user' ? '나' : 'AI 튜터'} · {msg.timestamp}
                  </span>
                </div>
              ))
            )}

            {isAiLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                <span>AI가 답변을 정리하고 있습니다...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {aiError && (
            <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {aiError}
            </div>
          )}

          {/* Chat Input */}
          <form
            onSubmit={handleAskAi}
            className="p-3 border-t border-slate-200 bg-white flex items-end gap-2"
          >
            <textarea
              rows={2}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void handleAskAi();
                }
              }}
              disabled={isAiLoading || remainingTurns <= 0}
              placeholder={
                remainingTurns > 0
                  ? '예: "아침마다 일찍 일어나려고 노력해요"에서 더 자연스러운 표현이 있나요? (Enter 전송)'
                  : '이 세션의 AI 질문 횟수를 모두 사용했습니다.'
              }
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isAiLoading || !chatInput.trim() || remainingTurns <= 0}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-colors shrink-0"
              aria-label="AI에게 질문 보내기"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
