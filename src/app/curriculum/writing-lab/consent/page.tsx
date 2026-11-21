'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  CheckSquare,
  Square,
  AlertCircle,
  Lock,
  ArrowRight,
  RefreshCw,
  LogIn,
} from 'lucide-react';
import { useHanUp } from '../../../../context/HanUpContext';
import {
  IRB_CONSENT_ITEMS,
  IRB_EMPHASIS_NOTICE,
} from '../../../../lib/writing-lab/constants';
import {
  getParticipantByUserId,
  submitParticipantConsentTransaction,
} from '../../../../lib/writing-lab/db';

export default function WritingLabConsentPage() {
  const router = useRouter();
  const { firebaseUser, currentUser, isLoggedIn, openAuthModal } = useHanUp();

  // All hooks declared unconditionally at the top
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({
    consent_1: false,
    consent_2: false,
    consent_3: false,
  });
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [isLoadingExisting, setIsLoadingExisting] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const effectiveUserId = firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');

  useEffect(() => {
    if (firebaseUser?.email && !email) {
      setEmail(firebaseUser.email);
    } else if (isLoggedIn && currentUser.email && !email) {
      setEmail(currentUser.email);
    }
    if (firebaseUser?.displayName && !fullName) {
      setFullName(firebaseUser.displayName);
    }
  }, [firebaseUser, isLoggedIn, currentUser]);

  useEffect(() => {
    let active = true;
    const checkExisting = async () => {
      if (!effectiveUserId) return;
      setIsLoadingExisting(true);
      try {
        const existing = await getParticipantByUserId(effectiveUserId);
        if (active && existing && existing.consent_all_agreed) {
          router.replace('/curriculum/writing-lab/survey/pre');
        }
      } catch {
        // User will see any error upon action
      } finally {
        if (active) setIsLoadingExisting(false);
      }
    };
    checkExisting();
    return () => {
      active = false;
    };
  }, [effectiveUserId, router]);

  const toggleCheck = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const allChecked = IRB_CONSENT_ITEMS.every((item) => checkedMap[item.id]);
    const nextVal = !allChecked;
    setCheckedMap({
      consent_1: nextVal,
      consent_2: nextVal,
      consent_3: nextVal,
    });
  };

  const allThreeChecked = IRB_CONSENT_ITEMS.every((item) => checkedMap[item.id]);
  const isFormValid =
    allThreeChecked &&
    fullName.trim().length >= 2 &&
    email.trim().includes('@') &&
    contactInfo.trim().length >= 3;

  const handleSubmitConsent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveUserId) {
      openAuthModal();
      return;
    }
    if (!isFormValid) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitParticipantConsentTransaction({
        userId: effectiveUserId,
        fullName,
        email,
        contactInfo,
      });
      router.push('/curriculum/writing-lab/survey/pre');
    } catch (err: any) {
      setSubmitError(
        err?.message ||
          'Cloud Firestore에 전자 동의서를 저장하는 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!effectiveUserId) {
    return (
      <div className="max-w-xl mx-auto my-14 p-8 bg-white rounded-3xl border border-slate-200 shadow-lg text-center space-y-4">
        <Lock className="w-10 h-10 text-indigo-600 mx-auto" />
        <h2 className="text-xl font-black text-slate-900">
          연구 참여를 위해 로그인이 필요합니다
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          IRB 전자 동의서 제출 및 익명 참여자 코드(P001~) 발급을 위해 먼저 로그인해 주세요.
        </p>
        <button
          type="button"
          onClick={openAuthModal}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs inline-flex items-center gap-2 cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          <span>로그인 창 열기</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <form
        onSubmit={handleSubmitConsent}
        className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-9 space-y-6"
      >
        {/* Header */}
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>STEP 1 / 2 · 생명윤리위원회(IRB) 연구 참여 전자 동의서</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            AI 한국어 논증 작문 클리닉 연구 참여 설명문 및 동의서
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            본 연구는 학문목적 한국어 학습자의 4주 비대면 논증 글쓰기 과정과 AI 피드백 활용 양상을 탐색하기 위해 진행됩니다.
          </p>
        </div>

        {/* IRB Emphasis Banner */}
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs sm:text-sm font-black leading-relaxed flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <span>{IRB_EMPHASIS_NOTICE}</span>
        </div>

        {/* Study Overview Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2.5 leading-relaxed">
          <div className="font-black text-slate-900 text-sm">연구 진행 및 개인정보 보호 안내</div>
          <ul className="list-disc pl-4 space-y-1.5">
            <li>
              <strong>참여 기간 및 구성:</strong> 총 4주간 5회기 비대면 온라인 진행 (1주차 사전설문·사전평가 ➔ 2~4주차 AI 피드백 쓰기 훈련 3회 ➔ 4주차 말 사후평가·사후설문)
            </li>
            <li>
              <strong>완주 혜택:</strong> 모든 회기와 설문을 완료하신 분께 <strong>전문가 1:1 쓰기 진단 리포트(PDF)</strong>와 <strong>2만 원 상당의 모바일 상품권</strong>을 지급합니다.
            </li>
            <li>
              <strong>익명화 및 분리 보관:</strong> 입력하신 성명·이메일·연락처는 익명화 코드(예: <code>P001</code>)와 물리적으로 분리된 보안 테이블에만 보관되며, <strong>4주 연구 종료 및 리포트·상품권 지급 완료 즉시 영구 파기</strong>됩니다.
            </li>
          </ul>
        </div>

        {/* Mandatory Checkboxes */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800">
              필수 동의 항목 (3개 항목 모두 체크 시 활성화)
            </span>
            <button
              type="button"
              onClick={toggleAll}
              className="text-xs font-black text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              {allThreeChecked ? '전체 해제' : '전체 동의하기'}
            </button>
          </div>

          <div className="space-y-2.5">
            {IRB_CONSENT_ITEMS.map((item) => {
              const checked = !!checkedMap[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 text-xs leading-relaxed select-none ${
                    checked
                      ? 'bg-indigo-50/70 border-indigo-500 text-slate-900 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Electronic Signature & Reward Delivery PII Fields */}
        <div className="space-y-4 pt-2 border-t border-slate-100">
          <div className="text-xs font-black text-slate-800">
            전자 서명 및 리포트·모바일 상품권 수령 정보 입력
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                성명 (전자 서명) <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="본인 실명을 입력해 주세요"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                이메일 (1:1 진단 리포트 PDF 수령용) <span className="text-rose-600">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@university.ac.kr"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              휴대폰 번호 또는 위챗(WeChat) ID (2만 원 모바일 상품권 발송용){' '}
              <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
              placeholder="예: 010-1234-5678 또는 WeChat ID"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Explicit Firestore Write Failure Banner (No silent local fallback) */}
        {submitError && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-1.5">
            <div className="font-black text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>동의서 클라우드 DB 저장 실패 (재시도 필요)</span>
            </div>
            <p className="leading-relaxed">{submitError}</p>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={!isFormValid || isSubmitting || isLoadingExisting}
            className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>익명 참여자 코드(P001~) 발급 및 동의서 저장 중...</span>
              </>
            ) : (
              <>
                <span>전자 동의서 제출 및 사전 설문으로 이동</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
