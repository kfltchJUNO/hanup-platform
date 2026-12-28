'use client';

import React, { useState, useMemo } from 'react';
import {
  ClipboardCheck,
  Languages,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import {
  SELF_REPORT_I18N,
  splitHabitSentences,
} from '../../lib/research-habit/constants';
import { HabitBilingualLang } from '../../types/researchHabit';

interface SelfReportChecklistStepProps {
  participantCode: string;
  sessionId: string;
  sessionToken: string;
  initialLang: HabitBilingualLang;
  finalText: string;
  onCompleted: () => void;
}

export const SelfReportChecklistStep: React.FC<SelfReportChecklistStepProps> = ({
  participantCode,
  sessionId,
  sessionToken,
  initialLang,
  finalText,
  onCompleted,
}) => {
  const [lang, setLang] = useState<HabitBilingualLang>(initialLang);

  // Q1
  const [q1Selected, setQ1Selected] = useState<string[]>([]);
  const [q1Memo, setQ1Memo] = useState<string>('');

  // Q2
  const [q2Pattern, setQ2Pattern] = useState<string>('');
  const [q2Reason, setQ2Reason] = useState<string>('');

  // Q3 (Direct sentence checkbox UI from submitted finalText)
  const [q3NoHelp, setQ3NoHelp] = useState<boolean>(false);
  const [q3CheckedIndices, setQ3CheckedIndices] = useState<number[]>([]);
  const [q3ExprMemo, setQ3ExprMemo] = useState<string>('');

  // Q4
  const [q4Verify, setQ4Verify] = useState<string>('');
  const [q4Memo, setQ4Memo] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copy = SELF_REPORT_I18N[lang];
  const sentences = useMemo(() => splitHabitSentences(finalText), [finalText]);

  const toggleQ1 = (val: string) => {
    setQ1Selected((prev) => {
      if (val === 'not_used') {
        return prev.includes('not_used') ? [] : ['not_used'];
      }
      const withoutNotUsed = prev.filter((x) => x !== 'not_used');
      return withoutNotUsed.includes(val)
        ? withoutNotUsed.filter((x) => x !== val)
        : [...withoutNotUsed, val];
    });
  };

  const toggleSentenceIndex = (idx: number) => {
    setQ3NoHelp(false);
    setQ3CheckedIndices((prev) =>
      prev.includes(idx)
        ? prev.filter((x) => x !== idx)
        : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const handleToggleNoHelp = (checked: boolean) => {
    setQ3NoHelp(checked);
    if (checked) {
      setQ3CheckedIndices([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (q1Selected.length === 0) {
      setErrorMsg('1번 문항(AI 활용 단계와 목적)을 최소 1개 이상 선택해 주세요.');
      return;
    }
    if (!q2Pattern) {
      setErrorMsg('2번 문항(수용·수정·거부 판단)을 선택해 주세요.');
      return;
    }
    if (!q3NoHelp && q3CheckedIndices.length === 0 && !q3ExprMemo.trim()) {
      setErrorMsg(
        '3번 문항에서 도움받은 문장을 1개 이상 체크하거나, "도움받은 문장이 없습니다"를 선택해 주세요.'
      );
      return;
    }
    if (!q4Verify) {
      setErrorMsg('4번 문항(자체 점검 여부)을 선택해 주세요.');
      return;
    }

    const helpedTexts = sentences
      .filter((s) => q3CheckedIndices.includes(s.index))
      .map((s) => `[S${s.index}] ${s.text}`);

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/research/habit/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-habit-session-token': sessionToken,
        },
        body: JSON.stringify({
          action: 'submit_self_report',
          session_id: sessionId,
          self_report: {
            display_language: lang,
            q1_stages_and_purposes: q1Selected,
            q1_memo: q1Memo.trim(),
            q2_adoption_pattern: q2Pattern,
            q2_reason: q2Reason.trim(),
            q3_no_ai_help: q3NoHelp,
            q3_helped_sentence_indices: q3NoHelp ? [] : q3CheckedIndices,
            q3_helped_sentence_texts: q3NoHelp ? [] : helpedTexts,
            q3_specific_expressions_memo: q3ExprMemo.trim(),
            q4_self_verification: q4Verify,
            q4_memo: q4Memo.trim(),
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '자기보고 제출에 실패했습니다.');
      }

      onCompleted();
    } catch (err: any) {
      setErrorMsg(
        err?.message || '제출 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header + Bilingual Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-xs font-bold text-slate-700">
                  {participantCode}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {copy.sectionTitle}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{copy.sectionSubtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <Languages className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
            {(
              [
                { code: 'en', flag: '🇺🇸', short: 'EN' },
                { code: 'zh', flag: '🇨🇳', short: 'ZH' },
                { code: 'ja', flag: '🇯🇵', short: 'JP' },
                { code: 'my', flag: '🇲🇲', short: 'MY' },
                { code: 'vi', flag: '🇻🇳', short: 'VI' },
                { code: 'fr', flag: '🇫🇷', short: 'FR' },
              ] as { code: HabitBilingualLang; flag: string; short: string }[]
            ).map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-colors ${
                  lang === item.code
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{item.flag}</span>
                <span className="font-mono">{item.short}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Q1. AI 활용 단계와 목적 (활용 공개) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <span className="inline-block px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">
          {copy.q1.badge}
        </span>
        <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
          {copy.q1.title} <span className="text-rose-600">*</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {copy.q1.options.map((opt) => {
            const checked = q1Selected.includes(opt.value);
            return (
              <label
                key={opt.value}
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                  checked
                    ? 'bg-indigo-50 border-indigo-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleQ1(opt.value)}
                  className="mt-0.5 w-4 h-4 rounded text-indigo-600"
                />
                <span className="text-xs leading-snug">
                  <span className="block font-bold text-slate-800">
                    {opt.labelKo}
                  </span>
                  <span className="block text-slate-500 mt-0.5">
                    {opt.labelSub}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <textarea
          rows={2}
          value={q1Memo}
          onChange={(e) => setQ1Memo(e.target.value)}
          placeholder={copy.q1.memoPlaceholder}
          className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </section>

      {/* Q2. AI 제안의 수용·수정·거부 이유 (판단 설명) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <span className="inline-block px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-bold">
          {copy.q2.badge}
        </span>
        <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
          {copy.q2.title} <span className="text-rose-600">*</span>
        </h3>

        <div className="space-y-2">
          {copy.q2.options.map((opt) => {
            const selected = q2Pattern === opt.value;
            return (
              <label
                key={opt.value}
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                  selected
                    ? 'bg-purple-50 border-purple-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="q2_pattern"
                  checked={selected}
                  onChange={() => setQ2Pattern(opt.value)}
                  className="mt-0.5 w-4 h-4 text-purple-600"
                />
                <span className="text-xs leading-snug">
                  <span className="block font-bold text-slate-800">
                    {opt.labelKo}
                  </span>
                  <span className="block text-slate-500 mt-0.5">
                    {opt.labelSub}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <textarea
          rows={3}
          value={q2Reason}
          onChange={(e) => setQ2Reason(e.target.value)}
          placeholder={copy.q2.reasonPlaceholder}
          className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </section>

      {/* Q3. 도움받은 문장·표현 위치 표시 (직접 문장 체크 UI) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
          {copy.q3.badge}
        </span>
        <div>
          <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
            {copy.q3.title} <span className="text-rose-600">*</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">{copy.q3.instruction}</p>
        </div>

        <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={q3NoHelp}
            onChange={(e) => handleToggleNoHelp(e.target.checked)}
            className="w-4 h-4 rounded text-emerald-600"
          />
          <span className="text-xs font-bold text-slate-700">
            {copy.q3.noHelpLabel}
          </span>
        </label>

        {/* Submitted Final Text Sentence Picker */}
        <div className="space-y-2">
          {sentences.map((sent) => {
            const isChecked = !q3NoHelp && q3CheckedIndices.includes(sent.index);
            return (
              <button
                key={sent.index}
                type="button"
                onClick={() => toggleSentenceIndex(sent.index)}
                className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all ${
                  isChecked
                    ? 'bg-emerald-50 border-emerald-400 ring-1 ring-emerald-300'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-xs font-bold ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  ✓
                </span>
                <div className="space-y-0.5 flex-1">
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    문장 S{sent.index}
                  </span>
                  <p className="text-sm text-slate-900 leading-relaxed">
                    {sent.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <textarea
          rows={2}
          value={q3ExprMemo}
          onChange={(e) => setQ3ExprMemo(e.target.value)}
          placeholder={copy.q3.exprPlaceholder}
          className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </section>

      {/* Q4. AI 제안의 정확성·적절성 자체 점검 여부 (출처와 책임) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 text-xs font-bold">
          {copy.q4.badge}
        </span>
        <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
          {copy.q4.title} <span className="text-rose-600">*</span>
        </h3>

        <div className="space-y-2">
          {copy.q4.options.map((opt) => {
            const selected = q4Verify === opt.value;
            return (
              <label
                key={opt.value}
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                  selected
                    ? 'bg-amber-50 border-amber-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="q4_verify"
                  checked={selected}
                  onChange={() => setQ4Verify(opt.value)}
                  className="mt-0.5 w-4 h-4 text-amber-600"
                />
                <span className="text-xs leading-snug">
                  <span className="block font-bold text-slate-800">
                    {opt.labelKo}
                  </span>
                  <span className="block text-slate-500 mt-0.5">
                    {opt.labelSub}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <textarea
          rows={2}
          value={q4Memo}
          onChange={(e) => setQ4Memo(e.target.value)}
          placeholder={copy.q4.memoPlaceholder}
          className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </section>

      {errorMsg && (
        <div className="flex items-start gap-2 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>최종 응답 저장 중...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>{copy.submitBtn}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
