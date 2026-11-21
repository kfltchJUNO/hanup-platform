'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  ShieldCheck,
  Sparkles,
  LogIn,
  AlertCircle,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { useHanUp } from '../../../context/HanUpContext';
import {
  getParticipantByUserId,
  getSurveysByParticipantCode,
  formatWritingLabFirestoreError,
} from '../../../lib/writing-lab/db';

export default function WritingLabEntryGatePage() {
  const router = useRouter();
  const { firebaseUser, currentUser, isLoggedIn, openAuthModal } = useHanUp();

  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const effectiveUserId = firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');

  const checkParticipantStatus = async () => {
    if (!effectiveUserId) return;
    setIsChecking(true);
    setErrorMessage(null);
    try {
      const pii = await getParticipantByUserId(effectiveUserId);
      if (!pii || !pii.consent_all_agreed) {
        router.replace('/curriculum/writing-lab/consent');
        return;
      }

      const surveys = await getSurveysByParticipantCode(pii.participant_code);
      if (!surveys.pre) {
        router.replace('/curriculum/writing-lab/survey/pre');
        return;
      }

      router.replace('/curriculum/writing-lab/dashboard');
    } catch (err: any) {
      setErrorMessage(
        err?.message || formatWritingLabFirestoreError(err, '참여자 상태 조회')
      );
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    if (effectiveUserId) {
      checkParticipantStatus();
    }
  }, [effectiveUserId]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-black">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>학문목적 한국어 학습자를 위한 4주 비대면 논증 쓰기 클리닉</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            AI 한국어 논증 작문 연구 클리닉 (Writing Lab)
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            본 과정은 4주간 총 5회기(사전평가 1회 · AI 피드백 쓰기 훈련 3회 · 사후평가 1회)에 걸쳐
            학문목적 한국어 논증 글쓰기 실력을 진단하고 훈련하는 연구용 커리큘럼입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs">
          <div className="space-y-1">
            <div className="font-black text-slate-900 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>참여 혜택 1: 전문가 1:1 쓰기 진단 리포트</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              4주 과정 완주 시 한국어교육 전문가가 분석한 개인별 논증 쓰기 성장 진단 리포트(PDF)를 발송해 드립니다.
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-black text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>참여 혜택 2: 완주 사례품 (2만 원 모바일 상품권)</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              사전·사후 설문 및 5회기 작문을 모두 완료한 참여자 전원에게 2만 원 상당의 모바일 상품권을 드립니다.
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-2">
            <div className="font-black flex items-center gap-1.5 text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>데이터베이스 연결 확인이 필요합니다</span>
            </div>
            <p className="leading-relaxed">{errorMessage}</p>
            <button
              type="button"
              onClick={checkParticipantStatus}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>다시 시도하기</span>
            </button>
          </div>
        )}

        {!effectiveUserId ? (
          <div className="pt-2 space-y-3">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium leading-relaxed">
              연구 참여 및 회기별 글쓰기 이력 보호를 위해 먼저 로그인이 필요합니다. 아래 버튼을 눌러 Google 계정 또는 이메일로 로그인해 주세요.
            </div>
            <button
              type="button"
              onClick={openAuthModal}
              className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>로그인하고 4주 논증 쓰기 클리닉 시작하기</span>
            </button>
          </div>
        ) : (
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
              {isChecking ? (
                <>
                  <RefreshCw className="w-4 h-4 text-indigo-600 animate-spin" />
                  <span>참여자 동의 및 설문 진행 상태를 확인하고 있습니다...</span>
                </>
              ) : (
                <span>로그인 계정: {firebaseUser?.email || currentUser.email}</span>
              )}
            </div>
            <button
              type="button"
              onClick={checkParticipantStatus}
              disabled={isChecking}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>클리닉 입장하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
