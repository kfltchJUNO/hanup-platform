'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { useHanUp } from '../../../../../context/HanUpContext';
import { PreSurveyBackgroundInfo } from '../../../../../types/writingLab';
import {
  PRE_SURVEY_LIKERT_ITEMS,
  LIKERT_SCALE_LABELS,
  AI_USAGE_PURPOSE_OPTIONS,
} from '../../../../../lib/writing-lab/constants';
import {
  getParticipantByUserId,
  getSurveysByParticipantCode,
  submitResearchSurvey,
} from '../../../../../lib/writing-lab/db';

export default function WritingLabPreSurveyPage() {
  const router = useRouter();
  const { firebaseUser, currentUser, isLoggedIn } = useHanUp();

  // All hooks declared unconditionally before any return
  const [participantCode, setParticipantCode] = useState<string>('');
  const [isLoadingGate, setIsLoadingGate] = useState<boolean>(true);
  const [affiliationType, setAffiliationType] =
    useState<PreSurveyBackgroundInfo['affiliation_type']>('undergrad');
  const [affiliationDetail, setAffiliationDetail] = useState<string>('');
  const [topikLevel, setTopikLevel] =
    useState<PreSurveyBackgroundInfo['topik_level']>('4급');
  const [aiUsageFrequency, setAiUsageFrequency] =
    useState<PreSurveyBackgroundInfo['ai_usage_frequency']>('가끔');
  const [aiUsagePurposes, setAiUsagePurposes] = useState<string[]>([]);
  const [likertResponses, setLikertResponses] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const effectiveUserId = firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');

  useEffect(() => {
    let active = true;
    const verifyGate = async () => {
      if (!effectiveUserId) {
        setIsLoadingGate(false);
        return;
      }
      try {
        const pii = await getParticipantByUserId(effectiveUserId);
        if (!active) return;
        if (!pii || !pii.consent_all_agreed) {
          router.replace('/curriculum/writing-lab/consent');
          return;
        }
        setParticipantCode(pii.participant_code);

        const surveys = await getSurveysByParticipantCode(pii.participant_code);
        if (active && surveys.pre) {
          router.replace('/curriculum/writing-lab/dashboard');
          return;
        }
      } catch (err: any) {
        if (active) {
          setSubmitError(err?.message || '참여자 정보를 불러오는 중 오류가 발생했습니다.');
        }
      } finally {
        if (active) setIsLoadingGate(false);
      }
    };
    verifyGate();
    return () => {
      active = false;
    };
  }, [effectiveUserId, router]);

  const togglePurpose = (purpose: string) => {
    setAiUsagePurposes((prev) =>
      prev.includes(purpose)
        ? prev.filter((p) => p !== purpose)
        : [...prev, purpose]
    );
  };

  const handleLikertSelect = (code: string, value: number) => {
    setLikertResponses((prev) => ({ ...prev, [code]: value }));
  };

  const answeredCount = PRE_SURVEY_LIKERT_ITEMS.filter(
    (item) => typeof likertResponses[item.code] === 'number'
  ).length;

  const isFormComplete =
    !!participantCode &&
    affiliationDetail.trim().length > 0 &&
    (aiUsageFrequency === '전혀 안 씀' || aiUsagePurposes.length > 0) &&
    answeredCount === PRE_SURVEY_LIKERT_ITEMS.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormComplete) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitResearchSurvey({
        participantCode,
        surveyType: 'pre',
        backgroundInfo: {
          affiliation_type: affiliationType,
          affiliation_detail: affiliationDetail.trim(),
          topik_level: topikLevel,
          ai_usage_frequency: aiUsageFrequency,
          ai_usage_purposes:
            aiUsageFrequency === '전혀 안 씀' ? ['미사용'] : aiUsagePurposes,
        },
        likertResponses,
        openEndedResponses: null,
      });

      router.push('/curriculum/writing-lab/dashboard');
    } catch (err: any) {
      setSubmitError(
        err?.message ||
          'Cloud Firestore에 사전 설문을 저장하는 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingGate) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
        <RefreshCw className="w-7 h-7 text-indigo-600 animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-600">
          참여자 코드 및 사전 설문 상태를 확인하고 있습니다...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-9 space-y-8"
      >
        {/* Header */}
        <div className="border-b border-slate-100 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black">
              <ClipboardList className="w-4 h-4 text-indigo-600" />
              <span>STEP 2 / 2 · 1주차 사전 설문조사 (Pre-Survey)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              기초 배경 정보 및 한국어 논증 쓰기·AI 인식 설문
            </h1>
            <p className="text-xs text-slate-500">
              정답이 없는 설문이므로 평소 본인의 생각과 가장 가까운 번호를 솔직하게 선택해 주세요.
            </p>
          </div>
          {participantCode && (
            <div className="px-3.5 py-2 rounded-2xl bg-slate-900 text-white text-xs font-black shrink-0 self-start sm:self-center">
              참여자 코드: <span className="text-amber-300">{participantCode}</span>
            </div>
          )}
        </div>

        {/* Section A: Background Info */}
        <div className="space-y-5 bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200/80">
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs flex items-center justify-center font-black">
              A
            </span>
            <span>학습자 배경 정보 (4문항)</span>
          </h2>

          {/* A-1. Affiliation */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-800 block">
              1. 현재 소속 과정 및 전공(또는 급수)을 입력해 주세요. <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {[
                { id: 'undergrad' as const, label: '대학 학부생 (전공 입력)' },
                { id: 'language_institute' as const, label: '대학 어학당 (급수 입력)' },
                { id: 'other' as const, label: '대학원생 / 기타' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAffiliationType(opt.id)}
                  className={`py-2.5 px-3 rounded-xl font-bold border text-left transition-all cursor-pointer ${
                    affiliationType === opt.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              value={affiliationDetail}
              onChange={(e) => setAffiliationDetail(e.target.value)}
              placeholder={
                affiliationType === 'undergrad'
                  ? '전공명을 입력해 주세요 (예: 경영학과, 미디어커뮤니케이션학과)'
                  : affiliationType === 'language_institute'
                  ? '현재 재학 중인 어학당 급수를 입력해 주세요 (예: 5급, 6급)'
                  : '소속 및 과정을 입력해 주세요 (예: 석사과정 국어국문학과)'
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* A-2. TOPIK Level */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-800 block">
              2. 현재 보유하고 있는 TOPIK(한국어능력시험) 급수는 무엇입니까? <span className="text-rose-600">*</span>
            </label>
            <div className="flex flex-wrap gap-2 text-xs">
              {(['6급', '5급', '4급', '3급 이하', '미응시'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setTopikLevel(lvl)}
                  className={`px-4 py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                    topikLevel === lvl
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* A-3. AI Usage Frequency */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-800 block">
              3. 평소 한국어 글쓰기(과제, 자기소개서 등)를 할 때 ChatGPT 등 AI를 얼마나 자주 사용합니까?{' '}
              <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {(['전혀 안 씀', '가끔', '보통', '자주'] as const).map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setAiUsageFrequency(freq)}
                  className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer ${
                    aiUsageFrequency === freq
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          {/* A-4. AI Usage Purpose (Multi-select) */}
          {aiUsageFrequency !== '전혀 안 씀' && (
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-800 block">
                4. 한국어 글쓰기에서 AI를 주로 어떤 목적으로 사용합니까? (복수 선택 가능){' '}
                <span className="text-rose-600">*</span>
              </label>
              <div className="flex flex-wrap gap-2 text-xs">
                {AI_USAGE_PURPOSE_OPTIONS.map((purpose) => {
                  const selected = aiUsagePurposes.includes(purpose);
                  return (
                    <button
                      key={purpose}
                      type="button"
                      onClick={() => togglePurpose(purpose)}
                      className={`px-3.5 py-2 rounded-xl font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        selected
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{purpose}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Section B: 10 Likert Scale Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs flex items-center justify-center font-black">
                B
              </span>
              <span>한국어 논증 쓰기 및 AI 피드백 인식 (5점 척도 · 총 10문항)</span>
            </h2>
            <span className="text-xs font-black text-indigo-600">
              응답 완료: {answeredCount} / {PRE_SURVEY_LIKERT_ITEMS.length}
            </span>
          </div>

          <div className="space-y-3">
            {PRE_SURVEY_LIKERT_ITEMS.map((item, idx) => {
              const selectedVal = likertResponses[item.code];
              return (
                <div
                  key={item.code}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
                    typeof selectedVal === 'number'
                      ? 'bg-indigo-50/30 border-indigo-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs sm:text-sm font-black text-slate-900 leading-relaxed">
                      <span className="text-indigo-600 mr-1.5">Q{idx + 1}.</span>
                      {item.text}
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 shrink-0">
                      {item.code}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-1">
                    {LIKERT_SCALE_LABELS.map((scale) => {
                      const active = selectedVal === scale.value;
                      return (
                        <button
                          key={scale.value}
                          type="button"
                          onClick={() => handleLikertSelect(item.code, scale.value)}
                          className={`py-2 px-1.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                            active
                              ? 'bg-indigo-600 border-indigo-600 text-white font-black shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium'
                          }`}
                        >
                          <span className="text-xs sm:text-sm font-black">{scale.value}점</span>
                          <span className="text-[10px] leading-tight hidden sm:block">
                            {scale.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Explicit Firestore Write Failure Notice */}
        {submitError && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-1.5">
            <div className="font-black text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>사전 설문 클라우드 DB 저장 실패 (재시도 필요)</span>
            </div>
            <p className="leading-relaxed">{submitError}</p>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={!isFormComplete || isSubmitting}
            className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>사전 설문 응답을 Cloud Firestore에 저장하는 중...</span>
              </>
            ) : (
              <>
                <span>사전 설문 제출 및 4주 논증 쓰기 클리닉 대시보드로 이동</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
