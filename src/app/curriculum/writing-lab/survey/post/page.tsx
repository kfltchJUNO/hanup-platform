'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ClipboardCheck,
  AlertCircle,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { useHanUp } from '../../../../../context/HanUpContext';
import {
  POST_SURVEY_LIKERT_ITEMS,
  POST_SURVEY_OPEN_ENDED_ITEMS,
  LIKERT_SCALE_LABELS,
} from '../../../../../lib/writing-lab/constants';
import {
  getParticipantByUserId,
  getSurveysByParticipantCode,
  submitResearchSurvey,
} from '../../../../../lib/writing-lab/db';

export default function WritingLabPostSurveyPage() {
  const router = useRouter();
  const { firebaseUser, currentUser, isLoggedIn } = useHanUp();

  // All hooks declared unconditionally before any return
  const [participantCode, setParticipantCode] = useState<string>('');
  const [isLoadingGate, setIsLoadingGate] = useState<boolean>(true);
  const [likertResponses, setLikertResponses] = useState<Record<string, number>>({});
  const [openEndedResponses, setOpenEndedResponses] = useState<Record<string, string>>({
    'OPEN-1': '',
    'OPEN-2': '',
    'OPEN-3': '',
    'OPEN-4': '',
  });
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
        if (active && surveys.post) {
          router.replace('/curriculum/writing-lab/complete');
          return;
        }
      } catch (err: any) {
        if (active) {
          setSubmitError(err?.message || '참여자 정보를 확인하는 중 오류가 발생했습니다.');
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

  const handleLikertSelect = (code: string, value: number) => {
    setLikertResponses((prev) => ({ ...prev, [code]: value }));
  };

  const handleOpenEndedChange = (code: string, value: string) => {
    setOpenEndedResponses((prev) => ({ ...prev, [code]: value }));
  };

  const answeredLikertCount = POST_SURVEY_LIKERT_ITEMS.filter(
    (item) => typeof likertResponses[item.code] === 'number'
  ).length;

  const answeredOpenCount = POST_SURVEY_OPEN_ENDED_ITEMS.filter(
    (item) => (openEndedResponses[item.code] || '').trim().length >= 5
  ).length;

  const isFormComplete =
    !!participantCode &&
    answeredLikertCount === POST_SURVEY_LIKERT_ITEMS.length &&
    answeredOpenCount === POST_SURVEY_OPEN_ENDED_ITEMS.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormComplete) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const cleanedOpen: Record<string, string> = {};
      POST_SURVEY_OPEN_ENDED_ITEMS.forEach((item) => {
        cleanedOpen[item.code] = (openEndedResponses[item.code] || '').trim();
      });

      await submitResearchSurvey({
        participantCode,
        surveyType: 'post',
        backgroundInfo: null,
        likertResponses,
        openEndedResponses: cleanedOpen,
      });

      router.push('/curriculum/writing-lab/complete');
    } catch (err: any) {
      setSubmitError(
        err?.message ||
          'Cloud Firestore에 사후 설문을 저장하는 중 오류가 발생했습니다. 다시 시도해 주세요.'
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
          참여자 상태 및 사후 설문 정보를 불러오고 있습니다...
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
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black">
              <ClipboardCheck className="w-4 h-4 text-emerald-600" />
              <span>FINAL STEP · 4주차 사후 설문조사 (Post-Survey)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              4주 AI 한국어 논증 작문 클리닉 경험 및 피드백 인식 설문
            </h1>
            <p className="text-xs text-slate-500">
              이 설문을 제출하시면 4주 전 과정이 최종 완료되며, 전문가 1:1 진단 리포트 및 2만 원 모바일 상품권 발송 대상자로 확정됩니다.
            </p>
          </div>
          {participantCode && (
            <div className="px-3.5 py-2 rounded-2xl bg-slate-900 text-white text-xs font-black shrink-0 self-start sm:self-center">
              참여자 코드: <span className="text-amber-300">{participantCode}</span>
            </div>
          )}
        </div>

        {/* Section A: 17 Likert Scale Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs flex items-center justify-center font-black">
                A
              </span>
              <span>논증 쓰기 자신감 및 AI 피드백 경험 평가 (5점 척도 · 총 17문항)</span>
            </h2>
            <span className="text-xs font-black text-indigo-600">
              응답 완료: {answeredLikertCount} / {POST_SURVEY_LIKERT_ITEMS.length}
            </span>
          </div>

          <div className="space-y-3">
            {POST_SURVEY_LIKERT_ITEMS.map((item, idx) => {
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

        {/* Section B: 4 Open-Ended Questions */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs flex items-center justify-center font-black">
                B
              </span>
              <span>개방형 주관식 문항 (총 4문항 · 각 5자 이상 작성)</span>
            </h2>
            <span className="text-xs font-black text-emerald-700">
              작성 완료: {answeredOpenCount} / {POST_SURVEY_OPEN_ENDED_ITEMS.length}
            </span>
          </div>

          <div className="space-y-4">
            {POST_SURVEY_OPEN_ENDED_ITEMS.map((item, idx) => (
              <div
                key={item.code}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <label className="text-xs sm:text-sm font-black text-slate-900 leading-relaxed">
                    <span className="text-emerald-700 mr-1.5">주관식 {idx + 1}.</span>
                    {item.question} <span className="text-rose-600">*</span>
                  </label>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-500 shrink-0">
                    {item.code}
                  </span>
                </div>
                <textarea
                  rows={3}
                  required
                  value={openEndedResponses[item.code] || ''}
                  onChange={(e) => handleOpenEndedChange(item.code, e.target.value)}
                  placeholder={item.placeholder}
                  className="w-full p-3.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Explicit Firestore Write Failure Notice */}
        {submitError && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-1.5">
            <div className="font-black text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>사후 설문 클라우드 DB 저장 실패 (재시도 필요)</span>
            </div>
            <p className="leading-relaxed">{submitError}</p>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={!isFormComplete || isSubmitting}
            className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>사후 설문을 Cloud Firestore에 저장하는 중...</span>
              </>
            ) : (
              <>
                <span>사후 설문 최종 제출 및 4주 완주 완료하기</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
