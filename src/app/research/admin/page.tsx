'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  LogOut,
  Download,
  FileJson,
  FileSpreadsheet,
  RefreshCw,
  ShieldAlert,
  Users,
  CheckCircle2,
  MessageSquare,
  Clock,
  AlertCircle,
  Loader2,
  KeyRound,
  Eye,
  QrCode,
  Copy,
  Check,
  ExternalLink,
  Trash2,
  X,
} from 'lucide-react';
import {
  AdminParticipantDetailPayload,
  AdminParticipantDetailView,
} from '../../../components/research-habit/AdminParticipantDetailView';

interface AdminStatsSummary {
  total_participants: number;
  total_sessions: number;
  submitted_writing_count: number;
  completed_count: number;
  total_ai_turns: number;
}

interface AdminPreviewRow {
  participant_code: string;
  session_id: string;
  status: string;
  nationality: string;
  native_language: string;
  topik_level: string;
  device_type: string;
  char_count_with_spaces: number;
  sentence_count: number;
  total_elapsed_sec: number;
  active_writing_sec: number;
  mean_sentence_active_sec: number;
  ai_turn_count: number;
  paste_blocked_count: number;
  text_preview?: string;
  created_at: string;
  completed_at: string | null;
}

export default function ResearchAdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [summary, setSummary] = useState<AdminStatsSummary | null>(null);
  const [rows, setRows] = useState<AdminPreviewRow[]>([]);
  const [loadingStats, setLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Confidential PII double-gate state
  const [piiPassword, setPiiPassword] = useState('');
  const [piiDownloading, setPiiDownloading] = useState(false);
  const [piiError, setPiiError] = useState<string | null>(null);

  // Recruitment QR generator state
  const [showQrPanel, setShowQrPanel] = useState(false);
  const [qrTargetUrl, setQrTargetUrl] = useState(
    'https://hanup-platform.vercel.app/research/habit'
  );
  const [qrCardTitle, setQrCardTitle] = useState('한국어 쓰기 과정 연구 참여');
  const [qrCardSubtitle, setQrCardSubtitle] = useState(
    '주제: ‘나의 습관’ (300~400자) · 로그인 없이 바로 참여'
  );
  const [qrCenterLabel, setQrCenterLabel] = useState('연구참여');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      if (origin && !origin.includes('localhost')) {
        setQrTargetUrl(`${origin}/research/habit`);
      }
    }
  }, []);

  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=420x420&ecc=H&margin=12&data=${encodeURIComponent(
    qrTargetUrl.trim() || 'https://hanup-platform.vercel.app/research/habit'
  )}`;

  const handleCopyStudentLink = async () => {
    try {
      await navigator.clipboard.writeText(qrTargetUrl.trim());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleDownloadQrCardPng = (withCardFrame: boolean) => {
    const cleanUrl =
      qrTargetUrl.trim() || 'https://hanup-platform.vercel.app/research/habit';
    const src = `https://api.qrserver.com/v1/create-qr-code/?size=420x420&ecc=H&margin=12&data=${encodeURIComponent(
      cleanUrl
    )}`;
    const drawCenterBadge = (
      ctx: CanvasRenderingContext2D,
      centerX: number,
      centerY: number,
      label: string
    ) => {
      const cleanLabel = label.trim();
      if (!cleanLabel) return;

      ctx.font = '900 20px "Pretendard", "Malgun Gothic", sans-serif';
      const measured = ctx.measureText(cleanLabel).width;
      const badgeW = Math.max(88, Math.min(184, Math.ceil(measured) + 32));
      const badgeH = 42;
      const badgeX = centerX - badgeW / 2;
      const badgeY = centerY - badgeH / 2;

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(badgeX - 6, badgeY - 6, badgeW + 12, badgeH + 12, 14);
      ctx.fill();

      ctx.fillStyle = '#4f46e5';
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 10);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cleanLabel, centerX, centerY + 1, badgeW - 14);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      if (!withCardFrame) {
        canvas.width = 480;
        canvas.height = 480;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 480, 480);
        ctx.drawImage(img, 30, 30, 420, 420);
        drawCenterBadge(ctx, 240, 240, qrCenterLabel);
        const link = document.createElement('a');
        link.download = qrCenterLabel.trim()
          ? `research_habit_QR_${qrCenterLabel.trim()}.png`
          : 'research_habit_QR_raw.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        return;
      }

      const W = 600;
      const H = 760;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // White card background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Top indigo header strip
      ctx.fillStyle = '#4f46e5';
      ctx.fillRect(0, 0, W, 128);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '900 28px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillText(qrCardTitle.trim() || '한국어 쓰기 과정 연구 참여', W / 2, 58);

      ctx.font = '600 16px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillText(
        qrCardSubtitle.trim() ||
          '주제: ‘나의 습관’ (300~400자) · 로그인 없이 바로 참여',
        W / 2,
        94
      );

      // Centered ECC-H QR
      const qrSize = 420;
      const qrX = (W - qrSize) / 2;
      const qrY = 160;
      ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

      // Optional centered badge inside 30% ECC-H tolerance (omitted when blank)
      drawCenterBadge(ctx, W / 2, qrY + qrSize / 2, qrCenterLabel);

      // Footer instruction & URL
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 18px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillText('스마트폰 카메라로 QR 코드를 스캔해 참여해 주세요', W / 2, 634);

      ctx.fillStyle = '#4f46e5';
      ctx.font = '600 14px monospace';
      ctx.fillText(cleanUrl, W / 2, 672);

      ctx.fillStyle = '#64748b';
      ctx.font = '500 13px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillText(
        '자발적 참여 · 가명처리(S01~) 및 개인정보 분리 암호화 보호',
        W / 2,
        716
      );

      const link = document.createElement('a');
      link.download = 'research_habit_QR_card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.onerror = () => {
      window.open(src, '_blank');
    };
    img.src = src;
  };

  // Per-participant detail view state
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [detailPayload, setDetailPayload] =
    useState<AdminParticipantDetailPayload | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  // Safe test-code full delete modal state
  const [deleteTarget, setDeleteTarget] = useState<AdminPreviewRow | null>(null);
  const [deleteCheckedPreview, setDeleteCheckedPreview] = useState(false);
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const openDeleteModal = (row: AdminPreviewRow) => {
    setDeleteTarget(row);
    setDeleteCheckedPreview(false);
    setDeleteConfirmInput('');
    setDeleteError(null);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
    setDeleteCheckedPreview(false);
    setDeleteConfirmInput('');
    setDeleteError(null);
  };

  const handleConfirmDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteTarget) return;
    setDeleteError(null);

    const normalizedInput = deleteConfirmInput.trim().toUpperCase();
    const expectedCode = deleteTarget.participant_code.toUpperCase();
    if (!deleteCheckedPreview) {
      setDeleteError('글 초반부 미리보기 내용을 확인했다는 체크박스를 먼저 선택해 주세요.');
      return;
    }
    if (normalizedInput !== expectedCode) {
      setDeleteError(`삭제 확인을 위해 연구 코드 "${expectedCode}"를 정확히 입력해 주세요.`);
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch('/api/research/admin/export', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: deleteTarget.session_id,
          confirm_code: normalizedInput,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '삭제 처리에 실패했습니다.');
      }

      if (selectedSessionId === deleteTarget.session_id) {
        setSelectedSessionId(null);
        setDetailPayload(null);
      }
      setDeleteTarget(null);
      setDeleteCheckedPreview(false);
      setDeleteConfirmInput('');
      await loadStats();
    } catch (err: any) {
      setDeleteError(err?.message || '삭제 중 오류가 발생했습니다.');
    } finally {
      setIsDeleting(false);
    }
  };

  const openParticipantDetail = useCallback(async (sessionId: string) => {
    setSelectedSessionId(sessionId);
    setLoadingDetail(true);
    setDetailError(null);
    try {
      const res = await fetch(
        `/api/research/admin/export?mode=detail&sessionId=${encodeURIComponent(
          sessionId
        )}`,
        { cache: 'no-store' }
      );
      if (res.status === 401) {
        setAuthenticated(false);
        setSelectedSessionId(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '상세 조회에 실패했습니다.');
      setDetailPayload(data as AdminParticipantDetailPayload);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setDetailError(err?.message || '참여자 상세 정보를 불러오지 못했습니다.');
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const loadStats = useCallback(async () => {
    setLoadingStats(true);
    setStatsError(null);
    try {
      const res = await fetch('/api/research/admin/export?mode=stats', {
        cache: 'no-store',
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '통계 조회에 실패했습니다.');
      setSummary(data.summary);
      setRows(data.rows || []);
    } catch (err: any) {
      setStatsError(err?.message || '데이터를 불러오지 못했습니다.');
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/research/admin/auth', { cache: 'no-store' });
        const data = await res.json();
        if (data?.authenticated) {
          setAuthenticated(true);
          void loadStats();
        }
      } catch {
        // ignore
      } finally {
        setCheckingAuth(false);
      }
    };
    void checkSession();
  }, [loadStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/research/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        throw new Error(data.error || '인증에 실패했습니다.');
      }
      setPassword('');
      setAuthenticated(true);
      void loadStats();
    } catch (err: any) {
      setAuthError(err?.message || '비밀번호 확인 중 오류가 발생했습니다.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/research/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setSummary(null);
    setRows([]);
    setPiiPassword('');
    setSelectedSessionId(null);
    setDetailPayload(null);
  };

  const triggerDownload = (format: string) => {
    window.location.href = `/api/research/admin/export?format=${encodeURIComponent(
      format
    )}`;
  };

  const handleDownloadPii = async (e: React.FormEvent) => {
    e.preventDefault();
    setPiiError(null);
    if (!piiPassword.trim()) {
      setPiiError('가명 매핑표 다운로드를 위해 연구자 비밀번호를 다시 입력해 주세요.');
      return;
    }

    setPiiDownloading(true);
    try {
      const res = await fetch('/api/research/admin/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: piiPassword }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || '가명 매핑표 다운로드에 실패했습니다.');
      }

      const blob = await res.blob();
      const disp = res.headers.get('Content-Disposition') || '';
      const match = disp.match(/filename="([^"]+)"/);
      const filename = match ? match[1] : 'habit_pii_mapping_CONFIDENTIAL.csv';

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setPiiPassword('');
    } catch (err: any) {
      setPiiError(err?.message || '복호화 내보내기 중 오류가 발생했습니다.');
    } finally {
      setPiiDownloading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
        인증 상태를 확인하는 중...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-7 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">
                쓰기 과정 연구 관리자
              </h1>
              <p className="text-xs text-slate-500">
                /research/admin · 비밀번호 인증 후 데이터 다운로드 가능
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              연구자 비밀번호
            </label>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="서버에 설정된 연구자 비밀번호 입력"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>

          {authError && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>비밀번호 확인 중...</span>
              </>
            ) : (
              <span>관리자 대시보드 열기</span>
            )}
          </button>
        </form>
      </div>
    );
  }

  const selectedIndex = selectedSessionId
    ? rows.findIndex((r) => r.session_id === selectedSessionId)
    : -1;

  const renderDeleteConfirmModal = () => {
    if (!deleteTarget) return null;
    const expectedCode = deleteTarget.participant_code.toUpperCase();
    const codeMatches =
      deleteConfirmInput.trim().toUpperCase() === expectedCode;

    return (
      <div
        className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={closeDeleteModal}
      >
        <form
          onSubmit={handleConfirmDelete}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-white rounded-2xl border border-rose-200 shadow-2xl overflow-hidden"
        >
          <div className="px-6 py-4 bg-rose-50 border-b border-rose-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-800">
              <Trash2 className="w-5 h-5" />
              <h3 className="text-base font-extrabold">
                테스트 코드 전체 영구 삭제 ({deleteTarget.participant_code})
              </h3>
            </div>
            <button
              type="button"
              onClick={closeDeleteModal}
              className="p-1 rounded-lg text-rose-600 hover:bg-rose-100"
              aria-label="닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-4 text-xs">
            <p className="text-slate-700 leading-relaxed">
              삭제를 진행하면{' '}
              <strong className="font-mono text-rose-700">
                {deleteTarget.participant_code}
              </strong>{' '}
              코드에 연결된{' '}
              <strong>
                배경 설문 · 가명 PII · 최종 작문 · 과정 타임라인 로그 · AI
                질문/응답 · 자기보고 체크리스트가 모두 영구 삭제
              </strong>
              되며 복구할 수 없습니다.
            </p>

            {/* Step 1: Essay Opening Preview Box */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-600">
                <span>
                  {deleteTarget.nationality} / {deleteTarget.native_language} ·{' '}
                  {deleteTarget.topik_level === 'none'
                    ? 'TOPIK 미응시'
                    : `TOPIK ${deleteTarget.topik_level}급`}
                </span>
                <span className="font-mono text-slate-500">
                  공백포함 {deleteTarget.char_count_with_spaces}자 · AI{' '}
                  {deleteTarget.ai_turn_count}회
                </span>
              </div>
              <div className="text-[11px] font-bold text-indigo-700">
                작성 글 초반부 미리보기 (실제 연구 참여자 글인지 반드시 확인하세요)
              </div>
              <div className="p-3 rounded-lg bg-white border border-slate-200 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap max-h-36 overflow-y-auto">
                {deleteTarget.text_preview
                  ? deleteTarget.text_preview
                  : '(아직 제출된 작문 원문이 없습니다 — 설문/작성 중 이탈된 테스트 세션)'}
              </div>
            </div>

            {/* Step 2: Mandatory Preview Check */}
            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-amber-200 bg-amber-50/70 cursor-pointer">
              <input
                type="checkbox"
                checked={deleteCheckedPreview}
                onChange={(e) => setDeleteCheckedPreview(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
              />
              <span className="text-xs font-bold text-amber-950 leading-snug">
                위 글 초반부 내용을 직접 확인했으며, 실제 연구 참여자가 아닌
                테스트용 데이터임을 확인했습니다.
              </span>
            </label>

            {/* Step 3: Code Type-to-Confirm */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                확인을 위해 삭제할 연구 코드{' '}
                <code className="font-mono px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                  {expectedCode}
                </code>
                를 입력해 주세요
              </label>
              <input
                type="text"
                value={deleteConfirmInput}
                onChange={(e) => setDeleteConfirmInput(e.target.value)}
                placeholder={expectedCode}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-sm uppercase focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {deleteError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {deleteError}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={isDeleting || !deleteCheckedPreview || !codeMatches}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white text-xs font-bold transition-colors"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>영구 삭제 중...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{expectedCode} 전체 영구 삭제</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  };

  if (selectedSessionId) {
    const activeRowForDelete: AdminPreviewRow | null =
      rows.find((r) => r.session_id === selectedSessionId) ||
      (detailPayload
        ? {
            participant_code: detailPayload.session.participant_code,
            session_id: detailPayload.session.session_id,
            status: detailPayload.session.status,
            nationality: detailPayload.participant?.nationality || '',
            native_language: detailPayload.participant?.native_language || '',
            topik_level: detailPayload.participant?.topik_level || '',
            device_type: detailPayload.participant?.device_type || '',
            char_count_with_spaces:
              detailPayload.session.char_count_with_spaces || 0,
            sentence_count: detailPayload.session.sentence_timings?.length || 0,
            total_elapsed_sec: 0,
            active_writing_sec: 0,
            mean_sentence_active_sec: 0,
            ai_turn_count: detailPayload.session.ai_turn_count || 0,
            paste_blocked_count: 0,
            text_preview: (detailPayload.session.final_text || '').slice(0, 140),
            created_at: detailPayload.session.created_at,
            completed_at: detailPayload.session.completed_at,
          }
        : null);

    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {loadingDetail ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 flex items-center justify-center gap-2 text-sm text-slate-600">
              <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
              <span>참여자 상세 데이터를 불러오는 중...</span>
            </div>
          ) : detailError || !detailPayload ? (
            <div className="bg-white rounded-2xl border border-rose-200 p-8 space-y-4 text-center">
              <p className="text-sm text-rose-700 font-semibold">
                {detailError || '상세 데이터를 표시할 수 없습니다.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSessionId(null);
                  setDetailPayload(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                목록으로 돌아가기
              </button>
            </div>
          ) : (
            <AdminParticipantDetailView
              detail={detailPayload}
              onBack={() => {
                setSelectedSessionId(null);
                setDetailPayload(null);
              }}
              hasPrev={selectedIndex > 0}
              hasNext={selectedIndex >= 0 && selectedIndex < rows.length - 1}
              onPrev={() => {
                if (selectedIndex > 0) {
                  void openParticipantDetail(rows[selectedIndex - 1].session_id);
                }
              }}
              onNext={() => {
                if (selectedIndex >= 0 && selectedIndex < rows.length - 1) {
                  void openParticipantDetail(rows[selectedIndex + 1].session_id);
                }
              }}
              onRequestDelete={
                activeRowForDelete
                  ? () => openDeleteModal(activeRowForDelete)
                  : undefined
              }
            />
          )}
        </div>
        {renderDeleteConfirmModal()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Bar */}
        <header className="bg-white rounded-2xl border border-slate-200 shadow-sm px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              한국어 쓰기 과정 연구 데이터 관리 (‘나의 습관’)
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              참여자 경로: <code className="font-mono">/research/habit</code> ·
              비식별 분석 데이터 일괄 내보내기 및 가명 매핑 분리 관리
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowQrPanel((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                showQrPanel
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>배포용 모집 QR</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopyStudentLink()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">링크 복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>학생 링크 복사</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => void loadStats()}
              disabled={loadingStats}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`}
              />
              <span>새로고침</span>
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>잠금 / 로그아웃</span>
            </button>
          </div>
        </header>

        {/* Expandable Recruitment QR Generator Panel */}
        {showQrPanel && (
          <section className="bg-white rounded-2xl border border-indigo-200 shadow-sm p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Left: Live QR Preview */}
              <div className="md:col-span-5 flex flex-col items-center justify-center bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="relative bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrImageSrc}
                    alt="연구 참여자 모집 QR 코드"
                    className="w-52 h-52 object-contain"
                  />
                  {qrCenterLabel.trim() && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-extrabold ring-4 ring-white shadow-sm max-w-[140px] truncate">
                        {qrCenterLabel.trim()}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  고인식 QR (ECC Level H · 30% 복원 적용)
                </span>
              </div>

              {/* Right: URL & Poster Card Controls */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-indigo-600" />
                    <span>연구 참여자 모집용 QR 코드 및 접속 링크</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    강의실 PPT, 모집 포스터, 카카오톡/에브리타임 공지에 바로 붙여넣을 수 있는 인쇄용 카드 PNG와 순수 QR 이미지를 내려받을 수 있습니다.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      학생 참여 접속 주소 (URL)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={qrTargetUrl}
                        onChange={(e) => setQrTargetUrl(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <a
                        href={qrTargetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>열기</span>
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        포스터 카드 제목
                      </label>
                      <input
                        type="text"
                        value={qrCardTitle}
                        onChange={(e) => setQrCardTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        포스터 카드 부제
                      </label>
                      <input
                        type="text"
                        value={qrCardSubtitle}
                        onChange={(e) => setQrCardSubtitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      QR 코드 가운데 문구 (비워 두면 가운데 문구 없이 생성 · 권장 2~8자)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={14}
                        value={qrCenterLabel}
                        onChange={(e) => setQrCenterLabel(e.target.value)}
                        placeholder="예: 연구참여, 쓰기연구 (비우면 문구 없음)"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={() => setQrCenterLabel('')}
                        disabled={!qrCenterLabel}
                        className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold text-slate-700 shrink-0"
                      >
                        문구 삭제
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleDownloadQrCardPng(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>인쇄용 모집 QR 카드 PNG 다운로드</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadQrCardPng(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>순수 QR 이미지만 다운로드 (PPT/포스터 삽입용)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyStudentLink()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold transition-colors"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>복사 완료!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>참여 링크 복사</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Users className="w-4 h-4 text-indigo-600" />
              <span>등록 참여자 (S01~)</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">
              {summary?.total_participants ?? '-'}명
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>글 제출 완료</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">
              {summary?.submitted_writing_count ?? '-'}건
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>자기보고까지 최종 완료</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">
              {summary?.completed_count ?? '-'}건
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <MessageSquare className="w-4 h-4 text-purple-600" />
              <span>누적 AI 질문·응답 턴</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">
              {summary?.total_ai_turns ?? '-'}회
            </p>
          </div>
        </div>

        {/* 1. Analysis Exports (De-identified, NO PII) */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              비식별 분석 데이터 일괄 다운로드 (이름·학번 제외)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              연구 코드(S01, S02…) 기준으로 배경 정보, 최종 글, 문장별 작성
              시간(초), 작성 로그, AI 프롬프트·응답, 자기보고 4문항이 통합
              제공됩니다. (UTF-8 BOM CSV / JSON)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => triggerDownload('json')}
              className="flex items-start gap-3 p-4 rounded-xl border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/70 text-left transition-colors"
            >
              <FileJson className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-indigo-950">
                  통합 분석 원본 JSON
                </div>
                <div className="text-[11px] text-indigo-800/80 mt-0.5">
                  배경 + 글 + 문장별 시간 + AI 로그 + 과정 이벤트 전체 통합
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => triggerDownload('csv_summary')}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-colors"
            >
              <FileSpreadsheet className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  세션 요약 CSV (1행 = 1명)
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  배경 + 글자수 + 과정 요약 + 자기보고 Q1~Q4 + 최종 글
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => triggerDownload('csv_sentences')}
              className="flex items-start gap-3 p-4 rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/70 text-left transition-colors"
            >
              <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-emerald-950">
                  문장별 작성 시간 CSV (., ?, !)
                </div>
                <div className="text-[11px] text-emerald-800/80 mt-0.5">
                  문장별 경과/활성 시간(초), 키·삭제·휴지, Q3 AI 도움 체크 여부
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => triggerDownload('csv_ai_logs')}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  AI 프롬프트·응답 원문 CSV
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  턴별 질문, 요청 시점 초안 스냅샷, 모델 버전, 응답 원문
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => triggerDownload('csv_process_events')}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-colors"
            >
              <Download className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  키·삭제·휴지 타임라인 CSV
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  cursor_pos·leading_edge·AI복사·일괄삭제 포함 전체 이벤트
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => triggerDownload('csv_draft_snapshots')}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-colors"
            >
              <FileSpreadsheet className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  중간 초안 스냅샷 CSV
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  60초 간격·문장 완료·AI 응답 직후 초안 변화 이력 전체
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* 2. Separate Confidential PII Mapping Export (Double-Gated) */}
        <section className="bg-amber-50/70 rounded-2xl border border-amber-200 p-6 space-y-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-extrabold text-amber-950">
                [별도 보안 구역] 가명 매핑표 복호화 다운로드 (연구 코드 ↔ 이름·학번)
              </h2>
              <p className="text-xs text-amber-900/80 mt-0.5">
                참여 확인·사례 지급·동의 철회 처리 용도로만 사용해 주세요.
                분석용 파일과 별도로 보관해야 하며, 비밀번호를 다시 입력해야
                서버 메모리에서 복호화되어 다운로드됩니다.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleDownloadPii}
            className="flex flex-col sm:flex-row gap-2.5 pt-1"
          >
            <div className="relative flex-1 max-w-sm">
              <KeyRound className="w-4 h-4 text-amber-700 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={piiPassword}
                onChange={(e) => setPiiPassword(e.target.value)}
                placeholder="연구자 비밀번호 재입력"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-amber-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <button
              type="submit"
              disabled={piiDownloading}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 disabled:opacity-50 text-white text-xs font-bold transition-colors"
            >
              {piiDownloading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>복호화 생성 중...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>가명 매핑표 CSV 다운로드 (CONFIDENTIAL)</span>
                </>
              )}
            </button>
          </form>

          {piiError && (
            <p className="text-xs font-semibold text-rose-700">{piiError}</p>
          )}
        </section>

        {/* 3. Anonymized Live Table */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">
              수집 현황 목록 (비식별 코드 기준)
            </h2>
            <span className="text-xs text-slate-500">총 {rows.length}건</span>
          </div>

          {statsError && (
            <div className="m-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {statsError}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">코드</th>
                  <th className="px-4 py-3">상태</th>
                  <th className="px-4 py-3">국적 / 모국어</th>
                  <th className="px-4 py-3">TOPIK</th>
                  <th className="px-4 py-3">기기</th>
                  <th className="px-4 py-3 text-right">공백포함 글자</th>
                  <th className="px-4 py-3 text-right">문장 수</th>
                  <th className="px-4 py-3 text-right">활성시간(초)</th>
                  <th className="px-4 py-3 text-right">문장평균(초)</th>
                  <th className="px-4 py-3 text-right">AI 턴</th>
                  <th className="px-4 py-3 text-right">복붙차단</th>
                  <th className="px-4 py-3 text-center">상세</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={12}
                      className="px-4 py-10 text-center text-slate-400"
                    >
                      아직 수집된 세션이 없습니다.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr
                      key={r.session_id}
                      onClick={() => void openParticipantDetail(r.session_id)}
                      className="hover:bg-indigo-50/40 cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3 font-mono font-bold text-indigo-700">
                        {r.participant_code}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            r.status === 'completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : r.status === 'submitted_writing'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {r.status === 'completed'
                            ? '완료'
                            : r.status === 'submitted_writing'
                            ? '글제출'
                            : '작성중'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {r.nationality} / {r.native_language}
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {r.topik_level === 'none' ? '미응시' : `${r.topik_level}급`}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{r.device_type}</td>
                      <td className="px-4 py-3 text-right font-mono">
                        {r.char_count_with_spaces}
                      </td>
                      <td className="px-4 py-3 text-right font-mono">
                        {r.sentence_count}
                      </td>
                      <td className="px-4 py-3 text-right font-mono">
                        {r.active_writing_sec}
                      </td>
                      <td className="px-4 py-3 text-right font-mono">
                        {r.mean_sentence_active_sec}
                      </td>
                      <td className="px-4 py-3 text-right font-mono">
                        {r.ai_turn_count}
                      </td>
                      <td className="px-4 py-3 text-right font-mono">
                        {r.paste_blocked_count}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void openParticipantDetail(r.session_id);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[11px] border border-indigo-200"
                          >
                            <Eye className="w-3 h-3" />
                            <span>상세</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openDeleteModal(r);
                            }}
                            title="테스트 코드 전체 삭제"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] border border-rose-200"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>삭제</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      {renderDeleteConfirmModal()}
    </div>
  );
}
