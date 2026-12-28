'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, FileEdit, ShieldCheck, Sparkles } from 'lucide-react';
import {
  ConsentAndProfileStep,
  RegistrationResult,
} from '../../../components/research-habit/ConsentAndProfileStep';
import { HabitWritingStep } from '../../../components/research-habit/HabitWritingStep';
import { SelfReportChecklistStep } from '../../../components/research-habit/SelfReportChecklistStep';

type HabitFlowStep = 'consent' | 'writing' | 'self_report' | 'done';

interface PersistedHabitSession extends RegistrationResult {
  step: HabitFlowStep;
  finalText?: string;
}

const SESSION_STORAGE_KEY = 'research_habit_active_session_v1';

export default function ResearchHabitPage() {
  const [step, setStep] = useState<HabitFlowStep>('consent');
  const [session, setSession] = useState<RegistrationResult | null>(null);
  const [finalText, setFinalText] = useState<string>('');
  const [hydrated, setHydrated] = useState(false);

  // Restore active session on accidental page refresh (same browser tab)
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedHabitSession;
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
    nextFinalText?: string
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
      };
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  };

  const handleRegistered = (reg: RegistrationResult) => {
    setSession(reg);
    setStep('writing');
    persistSession('writing', reg, '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWritingSubmitted = (submittedText: string) => {
    setFinalText(submittedText);
    setStep('self_report');
    persistSession('self_report', session, submittedText);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleted = () => {
    setStep('done');
    persistSession('done', session, finalText);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stepsMeta: { id: HabitFlowStep; num: number; label: string }[] = [
    { id: 'consent', num: 1, label: '동의 · 배경 설문' },
    { id: 'writing', num: 2, label: '글쓰기 (‘나의 습관’)' },
    { id: 'self_report', num: 3, label: '자기보고 체크리스트' },
    { id: 'done', num: 4, label: '참여 완료' },
  ];

  const currentIdx = stepsMeta.findIndex((s) => s.id === step);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
        연구 화면을 준비하고 있습니다...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Minimal Distraction-Free Research Header */}
        <header className="bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <FileEdit className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900">
                한국어 쓰기 과정 연구 자료 수집
              </h1>
              <p className="text-xs text-slate-500">
                과제: 나의 습관 (공백 포함 300~400자) · 연구 전용 독립 환경
              </p>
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
          <ConsentAndProfileStep onRegistered={handleRegistered} />
        )}

        {step === 'writing' && session && (
          <HabitWritingStep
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
            initialLang={session.bilingual_lang}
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
                연구 참여가 모두 완료되었습니다
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                소중한 시간을 내어 한국어 쓰기 과제와 자기보고 체크리스트에
                참여해 주셔서 진심으로 감사합니다.
              </p>
            </div>

            <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>발급된 고유 연구 코드:</span>
                <strong className="font-mono text-base text-indigo-700">
                  {session.participant_code}
                </strong>
              </div>
              <span className="hidden sm:inline text-slate-300">|</span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>세션 ID: {session.session_id}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              입력하신 이름과 학번은 암호화되어 분석 자료와 분리 보관되며, 모든
              글쓰기 자료는 위 연구 코드로 안전하게 저장되었습니다. 이제 창을
              닫으셔도 됩니다.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
