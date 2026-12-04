'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Gift,
  CalendarClock,
  Upload,
  Download,
  Lock,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  RotateCcw,
  BookOpen,
  Clock,
  Award,
  Trash2,
} from 'lucide-react';
import { useHanUp, isMasterEmail } from '../../../context/HanUpContext';
import {
  SYLLABUS_SERIES_METADATA,
  ALL_SYLLABUS_CHAPTERS,
} from '../../../mock/syllabusData';
import {
  ChallengePolicyConfig,
  ChallengeUnitScheduleItem,
} from '../../../types/challenge';
import {
  DEFAULT_CHALLENGE_POLICY,
  buildChallengeScheduleFromChapters,
  evaluateChallengeProgress,
} from '../../../lib/challenge/dripEngine';
import {
  renderHanUpVoucherCardToCanvas,
  downloadHanUpVoucherCardPng,
} from '../../../lib/challenge/voucherCardCanvas';

export default function AdminChallengePrepPage() {
  const { currentUser, firebaseUser, openAuthModal } = useHanUp();

  // All hooks declared unconditionally before any early return
  const [activeTab, setActiveTab] = useState<'voucher_card' | 'drip_rules'>(
    'voucher_card'
  );

  // =========================================================================
  // Tab 1 (2번): 한업 축하 금액권 바코드 카드 합성기 States
  // =========================================================================
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [recipientName, setRecipientName] = useState<string>('왕웨이');
  const [voucherSeriesId, setVoucherSeriesId] = useState<string>('hanup_topik_challenge');
  const [completionDateText, setCompletionDateText] = useState<string>(
    new Date().toISOString().slice(0, 10).replace(/-/g, '.')
  );
  const [voucherTitle, setVoucherTitle] = useState<string>(
    '네이버페이 / 스타벅스 모바일 금액권 (가격 추후 확정)'
  );
  const [voucherPinCode, setVoucherPinCode] = useState<string>('');
  const [topCongratsTitle, setTopCongratsTitle] = useState<string>(
    '🎉 정상 학습 완주를 진심으로 축하합니다!'
  );
  const [topCongratsSubtitle, setTopCongratsSubtitle] = useState<string>(
    '왕웨이님, [한업 TOPIK 도전편 (3~4급)] 전 차시 학습과 평가를 기한 내 성실히 완주하셨습니다.'
  );
  const [bottomCheerMessage, setBottomCheerMessage] = useState<string>(
    '끝까지 포기하지 않고 완주하신 노력을 진심으로 응원합니다! 앞으로도 한업과 함께 빛나는 한국어 실력을 키워가세요.'
  );
  const [graceUsedSummary, setGraceUsedSummary] = useState<string>(
    '정상 학습 완주 · 면제권 2/2회 보존'
  );
  const [barcodeImageDataUrl, setBarcodeImageDataUrl] = useState<string | null>(
    null
  );
  const [isDownloadingVoucher, setIsDownloadingVoucher] = useState<boolean>(false);

  // =========================================================================
  // Tab 2 (3번): 공개 후 3일 기한 + 지각/결석 면제권 2회 판정 시뮬레이터 States
  // =========================================================================
  const [simSeriesId, setSimSeriesId] = useState<string>('hanup_topik_challenge');
  const [policy, setPolicy] = useState<ChallengePolicyConfig>(
    DEFAULT_CHALLENGE_POLICY
  );
  const [simSchedule, setSimSchedule] = useState<ChallengeUnitScheduleItem[]>([]);
  const [simFinalEvalDone, setSimFinalEvalDone] = useState<boolean>(false);
  const [simDayOffset, setSimDayOffset] = useState<number>(10);

  const activeEmail = firebaseUser?.email || currentUser.email || '';
  const isMaster = isMasterEmail(activeEmail);

  const selectedVoucherSeries =
    SYLLABUS_SERIES_METADATA.find((s) => s.seriesId === voucherSeriesId) ||
    SYLLABUS_SERIES_METADATA[0];

  // Re-render live Voucher Card Preview Canvas whenever options change
  useEffect(() => {
    if (activeTab !== 'voucher_card' || !previewCanvasRef.current) return;
    renderHanUpVoucherCardToCanvas(previewCanvasRef.current, {
      recipientName,
      seriesTitle: selectedVoucherSeries.titleKo,
      completionDateText,
      voucherTitle,
      voucherPinCode,
      topCongratsTitle,
      topCongratsSubtitle,
      bottomCheerMessage,
      graceUsedSummary,
      barcodeImageDataUrl,
    });
  }, [
    activeTab,
    recipientName,
    selectedVoucherSeries.titleKo,
    completionDateText,
    voucherTitle,
    voucherPinCode,
    topCongratsTitle,
    topCongratsSubtitle,
    bottomCheerMessage,
    graceUsedSummary,
    barcodeImageDataUrl,
  ]);

  // Build initial Drip Schedule whenever series or policy changes
  const initSimulatorSchedule = (
    seriesId: string,
    nextPolicy: ChallengePolicyConfig
  ) => {
    const chaps = ALL_SYLLABUS_CHAPTERS.filter((c) => c.seriesId === seriesId);
    // Start date fixed at Day 0 = 2026-12-01 for clear visual testing
    const built = buildChallengeScheduleFromChapters(
      chaps,
      '2026-12-01T00:00:00.000Z',
      nextPolicy
    );
    setSimSchedule(built);
    setSimFinalEvalDone(false);
  };

  useEffect(() => {
    initSimulatorSchedule(simSeriesId, policy);
  }, [simSeriesId, policy.unlockIntervalDays, policy.validWindowDays, policy.maxGracePasses]);

  // Security Gate (After all hooks!)
  if (!isMaster) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 rounded-3xl bg-white border border-slate-200 shadow-xl text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-slate-900">
          연구책임자(Admin) 전용 완주 리워드·챌린지 준비 콘솔
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          한업 축하 금액권 바코드 카드 제작기 및 공개 후 3일·2회 면제권 규칙 시뮬레이터는 승인된 연구자 계정(
          <strong>ot.helper7@gmail.com</strong>)으로 로그인해야 접근할 수 있습니다.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
          >
            메인으로 돌아가기
          </Link>
          <button
            type="button"
            onClick={openAuthModal}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer"
          >
            연구자 계정으로 로그인
          </button>
        </div>
      </div>
    );
  }

  // Handle Barcode Image File Upload
  const handleUploadBarcode = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBarcodeImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadCard = async () => {
    setIsDownloadingVoucher(true);
    try {
      await downloadHanUpVoucherCardPng({
        recipientName,
        seriesTitle: selectedVoucherSeries.titleKo,
        completionDateText,
        voucherTitle,
        voucherPinCode,
        topCongratsTitle,
        topCongratsSubtitle,
        bottomCheerMessage,
        graceUsedSummary,
        barcodeImageDataUrl,
      });
    } finally {
      setIsDownloadingVoucher(false);
    }
  };

  // Simulator helpers
  const simNowDate = new Date('2026-12-01T12:00:00.000Z');
  simNowDate.setDate(simNowDate.getDate() + simDayOffset);

  const { evaluatedUnits, summary: simSummary } = evaluateChallengeProgress(
    simSchedule,
    simFinalEvalDone,
    policy,
    simNowDate
  );

  const handleSetSimUnitState = (
    chapterId: string,
    mode: 'on_time' | 'late' | 'clear'
  ) => {
    setSimSchedule((prev) =>
      prev.map((u) => {
        if (u.chapterId !== chapterId) return u;
        if (mode === 'clear') {
          return { ...u, completedAt: null };
        }
        if (mode === 'on_time') {
          // Completed 1 day after unlock (within 3-day window!)
          const d = new Date(u.unlockedAt);
          d.setDate(d.getDate() + 1);
          return { ...u, completedAt: d.toISOString() };
        }
        // Completed 2 days AFTER deadline (late -> uses 1 grace pass!)
        const dLate = new Date(u.deadlineAt);
        dLate.setDate(dLate.getDate() + 2);
        return { ...u, completedAt: dLate.toISOString() };
      })
    );
  };

  const handleMarkAllOnTime = () => {
    setSimSchedule((prev) =>
      prev.map((u) => {
        const d = new Date(u.unlockedAt);
        d.setDate(d.getDate() + 1);
        return { ...u, completedAt: d.toISOString() };
      })
    );
    setSimFinalEvalDone(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-black">
              <Gift className="w-3.5 h-3.5" />
              <span>한업 완주 금액권 챌린지 준비 콘솔 · /admin/challenge</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              한업 축하 금액권 바코드 카드 제작기 & 공개 후 3일·2회 면제권 판정 엔진
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              추후 커리큘럼 및 가격 확정 즉시 연결할 수 있도록, <strong>① 한업 로고·축하 멘트 금액권 바코드 합성기</strong>와{' '}
              <strong>② 공개 후 3일 이내 정상 학습 + 지각/결석 면제권 2회 판정 엔진</strong>을 독립 준비했습니다.
            </p>
          </div>

          <Link
            href="/admin/textbook-editor"
            className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs inline-flex items-center gap-1.5 shrink-0 self-start lg:self-center"
          >
            <BookOpen className="w-4 h-4" />
            <span>교재 편집기(커리큘럼 확정)로 이동</span>
          </Link>
        </div>

        {/* Tab Switcher */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('voucher_card')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'voucher_card'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span>🎁 1. 한업 축하 금액권 바코드 카드 합성기 (2번)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('drip_rules')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'drip_rules'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <CalendarClock className="w-4 h-4" />
            <span>📅 2. 공개 후 3일 기한 + 2회 면제권 판정 시뮬레이터 (3번)</span>
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: BRANDED GIFT VOUCHER BARCODE CARD COMPOSITOR (2번)         */}
      {/* ================================================================= */}
      {activeTab === 'voucher_card' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left (5 cols): Form Controls */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs text-xs">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>금액권 바코드 업로드 및 축하 문구 꾸미기</span>
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                기프티콘·금액권 바코드 이미지를 올리면 위·아래에 한업 공식 로고와 축하 멘트가 자동 합성됩니다.
              </p>
            </div>

            {/* Barcode Image Upload */}
            <div className="space-y-1.5">
              <label className="font-black text-slate-700 block">
                1. 상품권(금액권) 바코드 이미지 업로드 (PNG / JPG)
              </label>
              <div className="flex items-center gap-2">
                <label className="flex-1 py-3 px-4 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 font-black text-center cursor-pointer flex items-center justify-center gap-2 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>
                    {barcodeImageDataUrl
                      ? '다른 바코드 이미지로 교체하기'
                      : '금액권 바코드 이미지 선택 (클릭)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadBarcode}
                    className="hidden"
                  />
                </label>
                {barcodeImageDataUrl && (
                  <button
                    type="button"
                    onClick={() => setBarcodeImageDataUrl(null)}
                    className="p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                    title="바코드 제거"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-black text-slate-700 block">
                  2. 수령 학생 이름
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRecipientName(val);
                    setTopCongratsSubtitle(
                      `${val || '학습자'}님, [${selectedVoucherSeries.titleKo}] 전 차시 학습과 평가를 기한 내 성실히 완주하셨습니다.`
                    );
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-black text-slate-700 block">
                  3. 완주 날짜
                </label>
                <input
                  type="text"
                  value={completionDateText}
                  onChange={(e) => setCompletionDateText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                4. 완주 커리큘럼 선택 (12종 시리즈)
              </label>
              <select
                value={voucherSeriesId}
                onChange={(e) => {
                  const id = e.target.value;
                  setVoucherSeriesId(id);
                  const found = SYLLABUS_SERIES_METADATA.find(
                    (s) => s.seriesId === id
                  );
                  if (found) {
                    setTopCongratsSubtitle(
                      `${recipientName || '학습자'}님, [${found.titleKo}] 전 차시 학습과 평가를 기한 내 성실히 완주하셨습니다.`
                    );
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-bold text-slate-900"
              >
                {SYLLABUS_SERIES_METADATA.map((s) => (
                  <option key={s.seriesId} value={s.seriesId}>
                    {s.titleKo} ({s.totalChapters}차시)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                5. 금액권 명칭 / 금액 표시
              </label>
              <input
                type="text"
                value={voucherTitle}
                onChange={(e) => setVoucherTitle(e.target.value)}
                placeholder="예: 네이버페이 포인트 10,000원권 / 스타벅스 e카드 1만원권"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                6. 바코드 핀번호 / 교환 코드 (선택)
              </label>
              <input
                type="text"
                value={voucherPinCode}
                onChange={(e) => setVoucherPinCode(e.target.value)}
                placeholder="예: 9104-8271-5532 (입력 시 바코드 하단에 표시)"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                7. 상단 축하 타이틀 (한업 로고 바로 아래)
              </label>
              <input
                type="text"
                value={topCongratsTitle}
                onChange={(e) => setTopCongratsTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                8. 정상 학습 축하 멘트 (상단 본문)
              </label>
              <textarea
                rows={2}
                value={topCongratsSubtitle}
                onChange={(e) => setTopCongratsSubtitle(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-slate-900 leading-relaxed"
              />
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                9. 완주 인증 배지 텍스트 (면제권 보존 현황)
              </label>
              <input
                type="text"
                value={graceUsedSummary}
                onChange={(e) => setGraceUsedSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-black text-slate-700 block">
                10. 하단 응원 메시지 (바코드 아래 · 한업 로고 위)
              </label>
              <textarea
                rows={2}
                value={bottomCheerMessage}
                onChange={(e) => setBottomCheerMessage(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-slate-900 leading-relaxed"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={isDownloadingVoucher}
              className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                {isDownloadingVoucher
                  ? '고화질 PNG 생성 중...'
                  : '📥 한업 축하 금액권 카드 고화질 PNG 저장'}
              </span>
            </button>
          </div>

          {/* Right (7 cols): Live Canvas Preview */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs flex flex-col items-center">
            <div className="w-full flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-sm font-black text-slate-900">
                실시간 카드 미리보기 (출력 해상도 1080 × 1500px · 바코드 스캔 최적화)
              </span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                ● 실시간 자동 합성 중
              </span>
            </div>

            <div className="w-full max-w-[440px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950">
              <canvas
                ref={previewCanvasRef}
                className="w-full h-auto block"
              />
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              💡 바코드 영역 주변에 고대비 흰색 여백을 확보하여 오프라인 매장 스캐너 및 모바일 앱에서 100% 정상 인식되도록 설계되었습니다.
            </p>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: 3-DAY DRIP WINDOW + 2 GRACE PASSES ENGINE SIMULATOR (3번)  */}
      {/* ================================================================= */}
      {activeTab === 'drip_rules' && (
        <div className="space-y-6">
          {/* Policy Controls Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  공개 후 3일 정상 학습 인정 + 지각/결석 면제권 2회 판정 엔진 시뮬레이터
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  각 커리큘럼 시리즈의 차시 공개 일정과 3일 마감 기한, 그리고 2회 면제권 소모 시 금액권 자격 판정을 직접 테스트해 볼 수 있습니다.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleMarkAllOnTime}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs cursor-pointer"
                >
                  전 차시 정상 완주 시뮬레이션
                </button>
                <button
                  type="button"
                  onClick={() => initSimulatorSchedule(simSeriesId, policy)}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>초기화</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
              <div className="sm:col-span-2 space-y-1">
                <label className="font-black text-slate-700 block">
                  테스트할 커리큘럼 시리즈
                </label>
                <select
                  value={simSeriesId}
                  onChange={(e) => setSimSeriesId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-bold text-slate-900"
                >
                  {SYLLABUS_SERIES_METADATA.map((s) => (
                    <option key={s.seriesId} value={s.seriesId}>
                      {s.titleKo} ({s.totalChapters}차시)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-black text-slate-700 block">
                  차시 공개 간격 (일)
                </label>
                <input
                  type="number"
                  min={1}
                  max={7}
                  value={policy.unlockIntervalDays}
                  onChange={(e) =>
                    setPolicy((prev) => ({
                      ...prev,
                      unlockIntervalDays: Math.max(1, Number(e.target.value)),
                    }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-black text-indigo-700"
                />
              </div>

              <div className="space-y-1">
                <label className="font-black text-slate-700 block">
                  정상 학습 기한 (공개 후 N일)
                </label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={policy.validWindowDays}
                  onChange={(e) =>
                    setPolicy((prev) => ({
                      ...prev,
                      validWindowDays: Math.max(1, Number(e.target.value)),
                    }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-black text-indigo-700"
                />
              </div>

              <div className="space-y-1">
                <label className="font-black text-slate-700 block">
                  지각·결석 면제권 (최대 횟수)
                </label>
                <input
                  type="number"
                  min={0}
                  max={5}
                  value={policy.maxGracePasses}
                  onChange={(e) =>
                    setPolicy((prev) => ({
                      ...prev,
                      maxGracePasses: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-black text-amber-700"
                />
              </div>
            </div>

            {/* Virtual Current Day Slider + Final Eval Toggle */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center justify-between font-black text-slate-800">
                  <span>
                    가상 경과일 시뮬레이션: <strong>Day +{simDayOffset}일차</strong> (
                    {simNowDate.toISOString().slice(0, 10)})
                  </span>
                  <span className="text-slate-400">0일차 ~ 45일차</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={45}
                  value={simDayOffset}
                  onChange={(e) => setSimDayOffset(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 font-black text-slate-800 cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={simFinalEvalDone}
                  onChange={(e) => setSimFinalEvalDone(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>최종 평가 정상 완료 체크</span>
              </label>
            </div>

            {/* Live Eligibility Verdict Banner */}
            <div
              className={`p-5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                simSummary.isRewardEligible
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : simSummary.isDisqualified
                  ? 'bg-rose-50 border-rose-300 text-rose-950'
                  : 'bg-indigo-50 border-indigo-300 text-indigo-950'
              }`}
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-black flex items-center gap-2">
                  {simSummary.isRewardEligible ? (
                    <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : simSummary.isDisqualified ? (
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                  ) : (
                    <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
                  )}
                  <span>{simSummary.statusHeadline}</span>
                </div>
                <div className="text-xs opacity-85 font-bold">
                  정상 완료 {simSummary.completedOnTimeCount}강 · 지각(면제권 사용){' '}
                  {simSummary.completedLateCount}강 · 기한 경과 미완료{' '}
                  {simSummary.missedOverdueCount}강 · 남은 면제권{' '}
                  <strong>
                    {simSummary.remainingGracePasses} / {simSummary.maxGracePasses}회
                  </strong>
                </div>
              </div>

              {simSummary.isRewardEligible && (
                <button
                  type="button"
                  onClick={() => {
                    setVoucherSeriesId(simSeriesId);
                    const sMeta = SYLLABUS_SERIES_METADATA.find(
                      (s) => s.seriesId === simSeriesId
                    );
                    if (sMeta) {
                      setTopCongratsSubtitle(
                        `${recipientName || '학습자'}님, [${sMeta.titleKo}] 전 차시 학습과 평가를 기한 내 성실히 완주하셨습니다.`
                      );
                    }
                    setGraceUsedSummary(
                      `정상 완주 인증 · 면제권 ${simSummary.remainingGracePasses}/${simSummary.maxGracePasses}회 보존`
                    );
                    setActiveTab('voucher_card');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shrink-0 cursor-pointer"
                >
                  🎁 이 완주 정보로 금액권 카드 바로 만들기 →
                </button>
              )}
            </div>
          </div>

          {/* Interactive Chapter Schedule Table */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-black">
                    <th className="py-3.5 px-4">차시</th>
                    <th className="py-3.5 px-4">단원명</th>
                    <th className="py-3.5 px-4">공개 시점</th>
                    <th className="py-3.5 px-4">
                      정상 인정 마감 (공개 +{policy.validWindowDays}일)
                    </th>
                    <th className="py-3.5 px-4">현재 판정 상태</th>
                    <th className="py-3.5 px-4 text-right">시뮬레이션 조작</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {evaluatedUnits.map((unit) => {
                    const badge =
                      unit.status === 'completed_on_time'
                        ? {
                            text: '✓ 기한 내 정상 완료',
                            cls: 'bg-emerald-100 text-emerald-800',
                          }
                        : unit.status === 'completed_late_grace'
                        ? {
                            text: '🛡️ 지각 완료 (면제권 1회 사용)',
                            cls: 'bg-amber-100 text-amber-900',
                          }
                        : unit.status === 'missed_grace_used'
                        ? {
                            text: '⚠️ 3일 경과 미완료 (면제권 1회 소모)',
                            cls: 'bg-orange-100 text-orange-900',
                          }
                        : unit.status === 'missed_disqualified'
                        ? {
                            text: '❌ 면제권 초과 (금액권 탈락)',
                            cls: 'bg-rose-100 text-rose-800',
                          }
                        : unit.status === 'open_on_time'
                        ? {
                            text: '🟢 공개 중 (3일 정상 기한 내)',
                            cls: 'bg-indigo-100 text-indigo-800',
                          }
                        : {
                            text: '🔒 공개 예정',
                            cls: 'bg-slate-100 text-slate-500',
                          };

                    return (
                      <tr key={unit.chapterId} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-black text-slate-700">
                          {unit.chapterNumber}강
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {unit.titleKo}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-600">
                          Day +{unit.unlockDayOffset} ({unit.unlockedAt.slice(5, 10)})
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-indigo-700">
                          {unit.deadlineAt.slice(5, 10)} 까지
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full font-black text-[11px] ${badge.cls}`}
                          >
                            {badge.text}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              handleSetSimUnitState(unit.chapterId, 'on_time')
                            }
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-black text-[11px] cursor-pointer"
                          >
                            정상 완료
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleSetSimUnitState(unit.chapterId, 'late')
                            }
                            className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-black text-[11px] cursor-pointer"
                          >
                            지각 완료
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleSetSimUnitState(unit.chapterId, 'clear')
                            }
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-[11px] cursor-pointer"
                          >
                            미완료
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
