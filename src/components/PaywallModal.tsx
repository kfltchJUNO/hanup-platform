'use client';

import React, { useState } from 'react';
import {
  X,
  CreditCard,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Gift,
  Tag,
  Check,
  Globe,
  Mic,
  KeyRound,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { useHanUp, isMasterEmail } from '../context/HanUpContext';
import {
  GUMROAD_PLANS,
  GumroadPlanId,
  buildGumroadCheckoutUrl,
} from '../lib/gumroad';

export function PaywallModal() {
  const {
    isPaywallModalOpen,
    closePaywallModal,
    unlockProPass,
    unlockGumroadPlan,
    firebaseUser,
    currentUser,
    appliedCoupon,
    couponDiscountPercent,
    applyCoupon,
    removeCoupon,
    hasSoriTutorSub,
    verifySoriTutorSubscription,
  } = useHanUp();

  const [paymentMethodTab, setPaymentMethodTab] = useState<'gumroad' | 'smartstore' | 'wechat'>('gumroad');
  const [selectedPlan, setSelectedPlan] = useState<GumroadPlanId>('pass_60d');
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [licenseKeyInput, setLicenseKeyInput] = useState('');
  const [orderInput, setOrderInput] = useState('');
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifySuccessMsg, setVerifySuccessMsg] = useState<string | null>(null);
  const [soriVerifiedSuccess, setSoriVerifiedSuccess] = useState(false);

  if (!isPaywallModalOpen) return null;

  const activeEmail = firebaseUser?.email || currentUser.email || '';
  const isAdmin = isMasterEmail(activeEmail);

  const currentPlanObj =
    GUMROAD_PLANS.find((p) => p.id === selectedPlan) || GUMROAD_PLANS[GUMROAD_PLANS.length - 1];
  const discountMultiplier = couponDiscountPercent > 0 ? (100 - couponDiscountPercent) / 100 : 1;
  const finalUsd = (currentPlanObj.baseUsd * discountMultiplier).toFixed(2);
  const finalKrw = Math.round(currentPlanObj.baseKrw * discountMultiplier).toLocaleString();
  const finalCny = Math.round(currentPlanObj.baseCny * discountMultiplier);

  const gumroadCheckoutUrl = buildGumroadCheckoutUrl({
    planId: selectedPlan,
    userEmail: activeEmail,
    couponCode: appliedCoupon,
  });

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (res.valid) {
      setCouponMessage({ text: res.message });
    } else {
      setCouponMessage({ text: res.message, isError: true });
    }
  };

  const handleOpenGumroadCheckout = () => {
    setVerifyError(null);
    if (!gumroadCheckoutUrl) {
      setVerifyError(
        `아직 이 상품의 Gumroad 결제 URL(${currentPlanObj.envVarName})이 설정되지 않았습니다. Gumroad 스토어에 상품을 등록한 뒤 Vercel 환경 변수에 URL을 추가해 주세요.`
      );
      return;
    }
    window.open(gumroadCheckoutUrl, '_blank', 'noopener,noreferrer');
  };

  const handleVerifyGumroadLicense = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = licenseKeyInput.trim();
    if (!key) {
      setVerifyError('Gumroad 결제 완료 이메일로 받으신 라이선스 키를 입력해 주세요.');
      return;
    }

    setIsVerifyingPayment(true);
    setVerifyError(null);
    setVerifySuccessMsg(null);

    try {
      const res = await fetch('/api/payment/gumroad/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          licenseKey: key,
          planId: selectedPlan,
          userEmail: activeEmail,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setVerifyError(data.error || '라이선스 키 확인에 실패했습니다.');
        return;
      }

      setVerifySuccessMsg(
        `🎉 [${data.planTitle}] Gumroad 라이선스 인증 완료! (${data.validDays}일 수강 권한 즉시 해금)`
      );
      setTimeout(() => {
        unlockGumroadPlan(
          data.unlockedSeriesIds || currentPlanObj.unlockedSeriesIds,
          data.validDays || 60,
          data.planId || selectedPlan
        );
        setLicenseKeyInput('');
        setVerifySuccessMsg(null);
      }, 1000);
    } catch {
      setVerifyError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsVerifyingPayment(false);
    }
  };

  const handleManualOrderNotice = () => {
    if (!orderInput.trim()) {
      setVerifyError('주문번호 또는 입금자 닉네임을 먼저 입력해 주세요.');
      return;
    }
    setVerifyError(null);
    setVerifySuccessMsg(
      '✅ 수동 확인 요청이 접수되었습니다. 관리자 확인 후 1시간 이내에 계정이 승급됩니다. (즉시 해금은 Gumroad 카드/PayPal 결제를 이용해 주세요!)'
    );
  };

  const handleVerifySoriTutor = () => {
    verifySoriTutorSubscription();
    setSoriVerifiedSuccess(true);
    setTimeout(() => setSoriVerifiedSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200 print:hidden overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative overflow-hidden space-y-5 my-6 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={closePaywallModal}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all z-10 cursor-pointer"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 pt-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-pink-500/15 to-indigo-500/15 text-pink-900 border border-pink-200">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Gumroad Global Checkout &amp; HanUp Cross-Pass</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            한업(HanUp) 정식 수강권 &amp; Gumroad 글로벌 결제
          </h3>
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
            전 강좌 12강 전체 본문, 실전 확인 문항, 무제한 AI 쓰기 정밀 첨삭과 소리튜터 발음 교정까지 즉시 해금하세요.
          </p>
        </div>

        {/* Cross-Benefit Sori Tutor Banner */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border border-indigo-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-indigo-950 flex items-center gap-1.5">
                <span>소리튜터(Sori Tutor) 구독자이신가요?</span>
                {hasSoriTutorSub && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">
                    인증됨
                  </span>
                )}
              </span>
              <p className="text-[11px] text-indigo-700">
                소리튜터 유료 구독자는 한업 전 교재 20% 할인 프로모션 혜택을 받으실 수 있습니다.
              </p>
            </div>
          </div>
          {!hasSoriTutorSub ? (
            <button
              onClick={handleVerifySoriTutor}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-xl shrink-0 transition-colors shadow-xs cursor-pointer"
            >
              소리튜터 구독 인증
            </button>
          ) : (
            <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> 크로스 혜택 적용 중
            </span>
          )}
        </div>

        {soriVerifiedSuccess && (
          <div className="p-2.5 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold text-center animate-fade-in">
            🎉 소리튜터 구독 인증 완료! 20% 크로스 할인이 연동되었습니다.
          </div>
        )}

        {/* 5 Plans Selection Cards (Flagship Pass spans full width + 2x2 grid below) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {GUMROAD_PLANS.map((p) => {
            const isSelected = selectedPlan === p.id;
            const isHeroPass = p.id === 'pass_60d';
            const pDiscountedUsd = (p.baseUsd * discountMultiplier).toFixed(2);
            return (
              <div
                key={p.id}
                onClick={() => {
                  setSelectedPlan(p.id);
                  setVerifyError(null);
                }}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isHeroPass ? 'sm:col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-pink-600 bg-pink-50/50 shadow-sm ring-2 ring-pink-500/20'
                    : isHeroPass
                      ? 'border-indigo-300 bg-indigo-50/30 hover:border-indigo-400'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        p.isChallengeRewardEligible
                          ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {p.badgeKo}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 truncate">{p.subKo}</span>
                  </div>
                  <h4 className="font-black text-slate-900 text-sm mt-1.5">{p.titleKo}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{p.descKo}</p>
                </div>

                <div className="pt-2 mt-2 border-t border-slate-200/60 flex items-baseline justify-between">
                  <div>
                    <span className="text-base font-black text-pink-700">
                      ${pDiscountedUsd}
                      {p.isMonthly && <span className="text-[11px] font-bold text-slate-500">/월</span>}
                    </span>
                    {couponDiscountPercent > 0 && (
                      <span className="text-[10px] text-slate-400 line-through ml-1.5">
                        ${p.baseUsd.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    ₩{Math.round(p.baseKrw * discountMultiplier).toLocaleString()}
                    {p.isMonthly ? '/월' : ''} / ¥{Math.round(p.baseCny * discountMultiplier)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coupon Code Input & Application */}
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-amber-600" />
              <span>Gumroad 할인 코드 (WTP 설문 완료 시 20% 쿠폰: HANUP20WTP)</span>
            </span>
            {appliedCoupon && (
              <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                {couponDiscountPercent}% 할인 적용 중
              </span>
            )}
          </div>

          <form onSubmit={handleApplyCoupon} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="예: HANUP20WTP"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              적용
            </button>
            {appliedCoupon && (
              <button
                type="button"
                onClick={removeCoupon}
                className="px-2 py-1.5 text-slate-400 hover:text-rose-600 text-xs font-bold cursor-pointer"
              >
                해제
              </button>
            )}
          </form>

          {couponMessage && (
            <p
              className={`text-[11px] font-semibold ${
                couponMessage.isError ? 'text-rose-600' : 'text-emerald-700'
              }`}
            >
              {couponMessage.text}
            </p>
          )}
        </div>

        {/* Payment Method Selector Tabs */}
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-2xl text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setPaymentMethodTab('gumroad');
                setVerifyError(null);
              }}
              className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                paymentMethodTab === 'gumroad'
                  ? 'bg-white text-pink-700 shadow-sm font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>🛍️ Gumroad 글로벌</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPaymentMethodTab('smartstore');
                setVerifyError(null);
              }}
              className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                paymentMethodTab === 'smartstore'
                  ? 'bg-white text-emerald-800 shadow-sm font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>🇰🇷 스마트스토어</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPaymentMethodTab('wechat');
                setVerifyError(null);
              }}
              className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                paymentMethodTab === 'wechat'
                  ? 'bg-white text-green-700 shadow-sm font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>🇨🇳 微信 / 支付宝</span>
            </button>
          </div>

          {/* TAB 1: Gumroad Global Checkout + Instant License Key Unlock */}
          {paymentMethodTab === 'gumroad' && (
            <div className="p-4 rounded-2xl bg-pink-50/60 border border-pink-200 text-xs text-slate-800 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-extrabold text-pink-950 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-pink-600" />
                  Gumroad 공식 결제 ({currentPlanObj.titleKo})
                </span>
                <span className="text-[10px] font-bold text-pink-800 bg-white px-2 py-0.5 rounded border border-pink-200">
                  Visa · Mastercard · Apple Pay · Google Pay · PayPal
                </span>
              </div>

              {/* Step 1: Open Gumroad Checkout */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-pink-200">
                <div>
                  <span className="text-[10px] text-slate-500 block font-bold">
                    STEP 1 · Gumroad 안전 결제창 이동
                  </span>
                  <span className="text-lg font-black text-pink-700">${finalUsd} USD</span>
                </div>
                <button
                  type="button"
                  onClick={handleOpenGumroadCheckout}
                  className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-pink-600 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Gumroad에서 ${finalUsd} 결제하기</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Step 2: Verify Gumroad License Key */}
              <form
                onSubmit={handleVerifyGumroadLicense}
                className="bg-white p-3.5 rounded-xl border border-pink-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-slate-800 flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-pink-600" />
                    <span>STEP 2 · 결제 완료 후 받은 Gumroad 라이선스 키 입력</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">입력 즉시 자동 해금</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <input
                    type="text"
                    placeholder="예: 6F0E4C97-B72A4E69-A11B3F88-9C0D1234"
                    value={licenseKeyInput}
                    onChange={(e) => setLicenseKeyInput(e.target.value)}
                    className="w-full sm:flex-1 px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                  <button
                    type="submit"
                    disabled={isVerifyingPayment}
                    className="w-full sm:w-auto px-4 py-2 whitespace-nowrap rounded-xl bg-pink-600 hover:bg-pink-700 disabled:bg-slate-300 text-white font-black text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isVerifyingPayment ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>인증 중...</span>
                      </>
                    ) : (
                      <span>키 인증 &amp; 즉시 해금</span>
                    )}
                  </button>
                </div>
              </form>

              {/* Cross-Benefit Bonus Notice */}
              <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 flex items-center gap-2">
                <Gift className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  Gumroad 결제 완료 즉시 영수증 이메일로 <strong>라이선스 키</strong>와 <strong>소리튜터 30% 할인 코드(SORI30OFF)</strong>가 발송됩니다.
                </span>
              </div>
            </div>
          )}

          {/* TAB 2: Naver SmartStore */}
          {paymentMethodTab === 'smartstore' && (
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-emerald-950 flex items-center gap-1">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  네이버 스마트스토어 (₩{finalKrw})
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
                  신용카드 · 네이버페이
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                결제 후 <strong>주문번호(16자리)</strong>를 입력하시면 관리자 확인 후 수강 권한이 등록됩니다.
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="스마트스토어 주문번호 (예: 20261220-0019284)"
                  value={orderInput}
                  onChange={(e) => setOrderInput(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleManualOrderNotice}
                  className="px-4 py-2 whitespace-nowrap rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                >
                  확인 요청
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: WeChat Pay */}
          {paymentMethodTab === 'wechat' && (
            <div className="p-4 rounded-2xl bg-green-50/70 border border-green-200 text-xs text-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-green-950 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-green-600" />
                  微信收款码 / 支付宝 (¥{finalCny})
                </span>
                <span className="text-[10px] font-bold text-green-800 bg-white px-2 py-0.5 rounded border border-green-200">
                  即时到账
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                송금 메모에 회원 이메일(<strong>{activeEmail}</strong>)을 기재한 뒤, 아래에 <strong>위챗 닉네임</strong>을 입력해 주세요.
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="위챗 닉네임 또는 단호 (微信昵称/单号)"
                  value={orderInput}
                  onChange={(e) => setOrderInput(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  type="button"
                  onClick={handleManualOrderNotice}
                  className="px-4 py-2 whitespace-nowrap rounded-xl bg-green-700 hover:bg-green-600 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                >
                  위챗 송금 확인
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Error & Success Feedback */}
        {verifyError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 text-xs font-bold flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{verifyError}</span>
          </div>
        )}

        {verifySuccessMsg && (
          <div className="p-3 bg-emerald-100 border border-emerald-300 rounded-xl text-emerald-900 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{verifySuccessMsg}</span>
          </div>
        )}

        {/* Admin-Only Test Bypass (Hidden from regular users!) */}
        {isAdmin && (
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>🔓 관리자 전용 시연/테스트 원클릭 해금:</span>
            <button
              type="button"
              onClick={() => {
                unlockGumroadPlan(currentPlanObj.unlockedSeriesIds, currentPlanObj.validDays);
                unlockProPass();
              }}
              className="text-pink-600 hover:text-pink-800 font-black underline underline-offset-2 cursor-pointer"
            >
              [{currentPlanObj.titleKo}] 테스트 즉시 활성화
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
