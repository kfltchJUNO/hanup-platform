'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, FileEdit, Globe, ShieldCheck, Sparkles } from 'lucide-react';
import {
  ConsentAndProfileStep,
  RegistrationResult,
} from '../../../components/research-habit/ConsentAndProfileStep';
import { HabitWritingStep } from '../../../components/research-habit/HabitWritingStep';
import { SelfReportChecklistStep } from '../../../components/research-habit/SelfReportChecklistStep';
import {
  HABIT_UI_LANGUAGES,
  HABIT_UI_TRANSLATIONS,
} from '../../../lib/research-habit/uiI18n';
import { HabitBilingualLang, HabitUiLang } from '../../../types/researchHabit';

type HabitFlowStep = 'consent' | 'writing' | 'self_report' | 'done';

interface PersistedHabitSession extends RegistrationResult {
  step: HabitFlowStep;
  finalText?: string;
  uiLang?: HabitUiLang;
}

const SESSION_STORAGE_KEY = 'research_habit_active_session_v1';

export default function ResearchHabitPage() {
  const [uiLang, setUiLang] = useState<HabitUiLang>('ko');
  const [step, setStep] = useState<HabitFlowStep>('consent');
  const [session, setSession] = useState<RegistrationResult | null>(null);
  const [finalText, setFinalText] = useState<string>('');
  const [hydrated, setHydrated] = useState(false);

  const t = HABIT_UI_TRANSLATIONS[uiLang] || HABIT_UI_TRANSLATIONS.ko;

  // Restore active session on accidental page refresh (same browser tab)
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedHabitSession;
        if (parsed?.uiLang && HABIT_UI_TRANSLATIONS[parsed.uiLang]) {
          setUiLang(parsed.uiLang);
        }
        if (parsed?.participant_code && parsed?.session_id && parsed?.session_token) {
          setSession({
            participant_code: parsed.participant_code,
            session_id: parsed.session_id,
            session_token: parsed.session_token,
            bilingual_lang: parsed.bilingual_lang || 'en',
            max_ai_turns: parsed.max_ai_turns || 20,
          });
          setStep(parsed.step || 'writing');
          if (parsed.finalText) setFinalText(parsed.finalText);
        }
      }
    } catch {
      // ignore
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistSession = (
    nextStep: HabitFlowStep,
    nextSession: RegistrationResult | null,
    nextFinalText?: string,
    nextUiLang?: HabitUiLang
  ) => {
    try {
      if (!nextSession) {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
        return;
      }
      const payload: PersistedHabitSession = {
        ...nextSession,
        step: nextStep,
        finalText: nextFinalText ?? finalText,
        uiLang: nextUiLang ?? uiLang,
      };
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  };

  const handleSelectUiLang = (code: HabitUiLang) => {
    setUiLang(code);
    if (session) {
      persistSession(step, session, finalText, code);
    }
  };

  const handleRegistered = (reg: RegistrationResult) => {
    setSession(reg);
    setStep('writing');
    persistSession('writing', reg, '', uiLang);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWritingSubmitted = (submittedText: string) => {
    setFinalText(submittedText);
    setStep('self_report');
    persistSession('self_report', session, submittedText, uiLang);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleted = () => {
    setStep('done');
    persistSession('done', session, finalText, uiLang);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stepsMeta: { id: HabitFlowStep; num: number; label: string }[] = [
    { id: 'consent', num: 1, label: t.steps.consent },
    { id: 'writing', num: 2, label: t.steps.writing },
    { id: 'self_report', num: 3, label: t.steps.self_report },
    { id: 'done', num: 4, label: t.steps.done },
  ];

  const currentIdx = stepsMeta.findIndex((s) => s.id === step);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
        {t.loadingText}
      </div>
    );
  }

  const effectiveSelfReportLang: HabitBilingualLang =
    uiLang !== 'ko' ? uiLang : session?.bilingual_lang || 'en';

  return (
    <div className="min-h-screen bg-slate-50 py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Top Translation Language Bar (Flag + Short Code: KO, EN, ZH, JP, MY, VI, FR) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
            <Globe className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>{t.langBarLabel}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {HABIT_UI_LANGUAGES.map((langItem) => {
              const active = uiLang === langItem.code;
              return (
                <button
                  key={langItem.code}
                  type="button"
                  onClick={() => handleSelectUiLang(langItem.code)}
                  title={`${langItem.nativeName} (${langItem.shortCode})`}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:border-indigo-200'
                  }`}
                >
                  <span className="text-sm leading-none" aria-hidden="true">
                    {langItem.flag}
                  </span>
                  <span className="font-mono tracking-tight">
                    {langItem.shortCode}
                  </span>
                  <span className="hidden md:inline font-medium opacity-90">
                    {langItem.nativeName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Distraction-Free Research Header */}
        <header className="bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <FileEdit className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900">
                {t.pageTitle}
              </h1>
              <p className="text-xs text-slate-500">{t.pageSubtitle}</p>
            </div>
          </div>

          {/* Stepper */}
          <ol className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {stepsMeta.map((item, idx) => {
              const isDone = idx < currentIdx || step === 'done';
              const isCurrent = idx === currentIdx && step !== 'done';
              return (
                <li
                  key={item.id}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    isCurrent
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : isDone
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  <span>{item.num}.</span>
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ol>
        </header>

        {/* Main Step Body */}
        {step === 'consent' && (
          <ConsentAndProfileStep
            uiLang={uiLang}
            onRegistered={handleRegistered}
          />
        )}

        {step === 'writing' && session && (
          <HabitWritingStep
            uiLang={uiLang}
            participantCode={session.participant_code}
            sessionId={session.session_id}
            sessionToken={session.session_token}
            maxAiTurns={session.max_ai_turns}
            onWritingSubmitted={handleWritingSubmitted}
          />
        )}

        {step === 'self_report' && session && (
          <SelfReportChecklistStep
            participantCode={session.participant_code}
            sessionId={session.session_id}
            sessionToken={session.session_token}
            initialLang={effectiveSelfReportLang}
            finalText={finalText}
            onCompleted={handleCompleted}
          />
        )}

        {step === 'done' && session && (
          <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-8 sm:p-10 text-center space-y-5 max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {t.doneTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.doneDesc}
              </p>
            </div>

            <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>{t.doneCodeLabel}</span>
                <strong className="font-mono text-base text-indigo-700">
                  {session.participant_code}
                </strong>
              </div>
              <span className="hidden sm:inline text-slate-300">|</span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {t.doneSessionLabel} {session.session_id}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {t.doneFooter}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
