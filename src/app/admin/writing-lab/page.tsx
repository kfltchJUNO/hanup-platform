'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Database,
  Download,
  Eye,
  EyeOff,
  CheckCircle2,
  Clock,
  Lock,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  FileSpreadsheet,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useHanUp, isMasterEmail } from '../../../context/HanUpContext';
import {
  ResearchParticipantPII,
  ResearchSurvey,
  WritingSession,
} from '../../../types/writingLab';
import {
  PRE_SURVEY_LIKERT_ITEMS,
  POST_SURVEY_LIKERT_ITEMS,
  POST_SURVEY_OPEN_ENDED_ITEMS,
} from '../../../lib/writing-lab/constants';
import {
  getAllResearchDataForAdmin,
  updateParticipantDeliveryFlag,
} from '../../../lib/writing-lab/db';

function escapeCsvCell(val: unknown): string {
  if (val === null || val === undefined) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
}

function downloadUtf8BomCsv(filename: string, rows: string[][]): void {
  const csvContent =
    '\uFEFF' + rows.map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function maskName(name: string): string {
  const trimmed = (name || '').trim();
  if (trimmed.length <= 1) return '*';
  if (trimmed.length === 2) return `${trimmed[0]}*`;
  return `${trimmed[0]}${'*'.repeat(trimmed.length - 2)}${trimmed[trimmed.length - 1]}`;
}

function maskContact(val: string): string {
  const trimmed = (val || '').trim();
  if (trimmed.length <= 4) return '****';
  return `${trimmed.slice(0, 3)}****${trimmed.slice(-2)}`;
}

export default function WritingLabAdminPage() {
  const { currentUser, firebaseUser, openAuthModal } = useHanUp();

  // All hooks declared unconditionally before any early return
  const [participants, setParticipants] = useState<ResearchParticipantPII[]>([]);
  const [surveys, setSurveys] = useState<ResearchSurvey[]>([]);
  const [sessions, setSessions] = useState<WritingSession[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [maskPii, setMaskPii] = useState<boolean>(true);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const activeEmail = firebaseUser?.email || currentUser.email || '';
  const isMaster = isMasterEmail(activeEmail);

  const fetchAllData = async () => {
    if (!isMaster) return;
    setIsLoading(true);
    setErrorBanner(null);
    try {
      const data = await getAllResearchDataForAdmin();
      setParticipants(data.participants);
      setSurveys(data.surveys);
      setSessions(data.sessions);
    } catch (err: any) {
      setErrorBanner(
        err?.message || '연구 데이터를 불러오는 중 오류가 발생했습니다.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isMaster) {
      fetchAllData();
    }
  }, [isMaster]);

  // Security Gate (After all hooks!)
  if (!isMaster) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 rounded-3xl bg-white border border-slate-200 shadow-xl text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-slate-900">
          연구책임자(Admin) 전용 Writing Lab 대시보드
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          SSCI 연구 참여자 현황 및 블라인드/통계 CSV 익스포트는 승인된 연구자 계정(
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

  const handleToggleFlag = async (
    participantCode: string,
    field: 'reward_sent' | 'report_sent',
    currentVal: boolean
  ) => {
    setUpdatingCode(`${participantCode}_${field}`);
    setErrorBanner(null);
    try {
      const nextVal = !currentVal;
      await updateParticipantDeliveryFlag({
        participantCode,
        field,
        value: nextVal,
      });
      setParticipants((prev) =>
        prev.map((p) =>
          p.participant_code === participantCode ? { ...p, [field]: nextVal } : p
        )
      );
    } catch (err: any) {
      setErrorBanner(
        err?.message || '발송 상태 업데이트 중 오류가 발생했습니다.'
      );
    } finally {
      setUpdatingCode(null);
    }
  };

  const handleCopyRecruitUrl = () => {
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://hanup-platform.vercel.app';
    navigator.clipboard?.writeText(`${origin}/curriculum/writing-lab`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // =========================================================================
  // CSV Export 1: 채점자용 블라인드 CSV + 매핑 키 CSV (pre_test & post_test 셔플)
  // =========================================================================
  const handleDownloadBlindRaterCsv = () => {
    const targetSessions = sessions.filter(
      (s) =>
        (s.session_type === 'pre_test' || s.session_type === 'post_test') &&
        s.status === 'completed' &&
        (s.draft1_text || '').trim().length > 0
    );

    // Fisher-Yates shuffle so raters cannot infer pre vs post or participant order
    const shuffled = [...targetSessions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const blindRows: string[][] = [
      ['blind_code', 'text', 'char_count'],
    ];
    const mappingKeyRows: string[][] = [
      [
        'blind_code',
        'participant_code',
        'session_order',
        'session_type',
        'task_topic',
        'char_count',
        'duration_sec',
        'completed_at',
      ],
    ];

    shuffled.forEach((s, idx) => {
      const blindCode = `BLIND-${String(idx + 1).padStart(3, '0')}`;
      const text = s.draft1_text || '';
      blindRows.push([blindCode, text, String(text.length)]);
      mappingKeyRows.push([
        blindCode,
        s.participant_code,
        String(s.session_order),
        s.session_type,
        s.task_topic,
        String(s.draft1_char_count ?? text.length),
        String(s.draft1_duration_sec ?? 0),
        s.completed_at || '',
      ]);
    });

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    downloadUtf8BomCsv(`writing_lab_1_blind_rater_texts_${dateTag}.csv`, blindRows);
    setTimeout(() => {
      downloadUtf8BomCsv(
        `writing_lab_1_blind_mapping_key_SECRET_${dateTag}.csv`,
        mappingKeyRows
      );
    }, 350);
  };

  // =========================================================================
  // CSV Export 2: 통계 분석용 전체 작문·로그 CSV (Spec 7.2 #2)
  // =========================================================================
  const handleDownloadFullSessionsCsv = () => {
    const header = [
      'participant_code',
      'week_number',
      'session_order',
      'session_type',
      'experiment_mode',
      'prompt_version',
      'task_topic',
      'draft1_text',
      'draft1_char_count',
      'draft1_duration_sec',
      'ai_model_used',
      'ai_temperature',
      'ai_feedback_text',
      'draft2_text',
      'draft2_char_count',
      'draft2_duration_sec',
      'paste_event_count',
      'status',
      'completed_at',
    ];

    const sorted = [...sessions].sort((a, b) => {
      const cmp = a.participant_code.localeCompare(b.participant_code);
      if (cmp !== 0) return cmp;
      return a.session_order - b.session_order;
    });

    const rows: string[][] = [header];
    sorted.forEach((s) => {
      rows.push([
        s.participant_code,
        String(s.week_number),
        String(s.session_order),
        s.session_type,
        s.experiment_mode || 'ssci_generic_baseline',
        s.prompt_version || 'v1.0_zeroshot',
        s.task_topic || '',
        s.draft1_text || '',
        s.draft1_char_count != null ? String(s.draft1_char_count) : '',
        String(s.draft1_duration_sec ?? 0),
        s.ai_model_used || '',
        s.ai_temperature != null ? String(s.ai_temperature) : '',
        s.ai_feedback_text || '',
        s.draft2_text || '',
        s.draft2_char_count != null ? String(s.draft2_char_count) : '',
        String(s.draft2_duration_sec ?? 0),
        String(s.paste_event_count ?? 0),
        s.status,
        s.completed_at || '',
      ]);
    });

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    downloadUtf8BomCsv(`writing_lab_2_sessions_full_log_${dateTag}.csv`, rows);
  };

  // =========================================================================
  // CSV Export 3: 사전·사후 설문 통합 CSV (participant_code 기준 행 병합)
  // =========================================================================
  const handleDownloadMergedSurveysCsv = () => {
    const preLikertCodes = PRE_SURVEY_LIKERT_ITEMS.map((i) => i.code);
    const postLikertCodes = POST_SURVEY_LIKERT_ITEMS.map((i) => i.code);
    const openCodes = POST_SURVEY_OPEN_ENDED_ITEMS.map((i) => i.code);

    const header = [
      'participant_code',
      'affiliation_type',
      'affiliation_detail',
      'topik_level',
      'ai_usage_frequency',
      'ai_usage_purposes',
      'pre_submitted_at',
      ...preLikertCodes,
      'post_submitted_at',
      ...postLikertCodes,
      ...openCodes,
    ];

    const surveyMap = new Map<
      string,
      { pre?: ResearchSurvey; post?: ResearchSurvey }
    >();

    participants.forEach((p) => {
      surveyMap.set(p.participant_code, {});
    });

    surveys.forEach((sv) => {
      const entry = surveyMap.get(sv.participant_code) || {};
      if (sv.survey_type === 'pre') entry.pre = sv;
      if (sv.survey_type === 'post') entry.post = sv;
      surveyMap.set(sv.participant_code, entry);
    });

    const allCodes = Array.from(surveyMap.keys()).sort();
    const rows: string[][] = [header];

    allCodes.forEach((code) => {
      const pair = surveyMap.get(code) || {};
      const pre = pair.pre;
      const post = pair.post;
      const bg = pre?.background_info;

      rows.push([
        code,
        bg?.affiliation_type || '',
        bg?.affiliation_detail || '',
        bg?.topik_level || '',
        bg?.ai_usage_frequency || '',
        bg?.ai_usage_purposes ? bg.ai_usage_purposes.join('; ') : '',
        pre?.submitted_at || '',
        ...preLikertCodes.map((c) =>
          pre?.likert_responses?.[c] != null ? String(pre.likert_responses[c]) : ''
        ),
        post?.submitted_at || '',
        ...postLikertCodes.map((c) =>
          post?.likert_responses?.[c] != null
            ? String(post.likert_responses[c])
            : ''
        ),
        ...openCodes.map((c) => post?.open_ended_responses?.[c] || ''),
      ]);
    });

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    downloadUtf8BomCsv(`writing_lab_3_surveys_merged_${dateTag}.csv`, rows);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 1. Top Header & Student Module Link Bar */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-amber-300 text-xs font-black">
            <Database className="w-3.5 h-3.5" />
            <span>SSCI 학술 연구 전용 관리 콘솔 · /admin/writing-lab</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">
            AI 한국어 논증 작문 클리닉 (4주 5회기) 연구자 대시보드
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            개인식별정보(PII) 분리 보관, 참여자별 1~5회기 및 설문 완주 현황 추적, UTF-8 BOM 인코딩 CSV 3종 원클릭 추출을 지원합니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyRecruitUrl}
            className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>참여 링크 복사됨!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-indigo-300" />
                <span>학생 배포용 링크 복사 (/curriculum/writing-lab)</span>
              </>
            )}
          </button>

          <Link
            href="/curriculum/writing-lab"
            target="_blank"
            className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center gap-1.5"
          >
            <span>학생용 클리닉 화면 열기</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={fetchAllData}
            disabled={isLoading}
            className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>새로고침</span>
          </button>
        </div>
      </div>

      {errorBanner && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorBanner}</span>
          </div>
          <button
            type="button"
            onClick={fetchAllData}
            className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-black text-xs"
          >
            다시 불러오기
          </button>
        </div>
      )}

      {/* 2. 1-Click UTF-8 BOM CSV Export Cards (3 Types) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Blind Rater CSV */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-black">
              ① 채점자용 블라인드 평가
            </span>
            <h3 className="text-sm font-black text-slate-900">
              사전·사후평가 블라인드 CSV (+ 매핑 키)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              <code>pre_test</code>와 <code>post_test</code> 원문만 무작위 셔플하여{' '}
              <code>BLIND-001</code>~ 코드로 추출합니다. (매핑 키 CSV 동시 다운로드)
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadBlindRaterCsv}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-black text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>① 블라인드 CSV + 매핑 키 다운로드</span>
          </button>
        </div>

        {/* Card 2: Full Writing & Log CSV */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-900 text-[11px] font-black">
              ② 통계 분석용 작문·행동 로그
            </span>
            <h3 className="text-sm font-black text-slate-900">
              전체 1~5회기 초안·피드백·수정본·시간 로그 CSV
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              초안/수정본 텍스트, 글자 수, 순수 체류시간(<code>duration_sec</code>), 실제 AI 모델명, 붙여넣기 횟수(<code>paste_event_count</code>)를 포함합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadFullSessionsCsv}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>② 통계 분석용 전체 작문·로그 CSV</span>
          </button>
        </div>

        {/* Card 3: Merged Pre/Post Survey CSV */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-black">
              ③ 사전·사후 설문 통합
            </span>
            <h3 className="text-sm font-black text-slate-900">
              참여자별 사전·사후 리커트 & 주관식 병합 CSV
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              <code>participant_code</code> 기준으로 배경 변인, 사전 10문항(<code>PRE-*</code>), 사후 17문항(<code>POST-*</code>), 주관식 4문항(<code>OPEN-*</code>)을 1행으로 병합합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadMergedSurveysCsv}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>③ 사전·사후 설문 통합 CSV</span>
          </button>
        </div>
      </div>

      {/* 3. Participant Progress Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-black text-slate-900">
              연구 참여자 진행 현황표 (총 {participants.length}명 / 목표 35명)
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setMaskPii((prev) => !prev)}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            {maskPii ? (
              <>
                <Eye className="w-3.5 h-3.5 text-indigo-600" />
                <span>성명·연락처 마스킹 해제 (실명 보기)</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 text-slate-600" />
                <span>성명·연락처 마스킹 켜기 (IRB 보호)</span>
              </>
            )}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-black">
                <th className="py-3.5 px-4">익명 코드</th>
                <th className="py-3.5 px-4">성명</th>
                <th className="py-3.5 px-4">이메일 / 연락처(위챗)</th>
                <th className="py-3.5 px-3 text-center">사전설문</th>
                <th className="py-3.5 px-3 text-center">1회기(사전)</th>
                <th className="py-3.5 px-3 text-center">2회기(훈련)</th>
                <th className="py-3.5 px-3 text-center">3회기(훈련)</th>
                <th className="py-3.5 px-3 text-center">4회기(훈련)</th>
                <th className="py-3.5 px-3 text-center">5회기(사후)</th>
                <th className="py-3.5 px-3 text-center">사후설문</th>
                <th className="py-3.5 px-4 text-center">1:1 리포트 발송</th>
                <th className="py-3.5 px-4 text-center">2만 원 상품권</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {participants.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-12 text-center text-slate-400 font-medium">
                    아직 등록된 연구 참여자가 없습니다. 학생들에게{' '}
                    <code>/curriculum/writing-lab</code> 링크를 안내해 주세요.
                  </td>
                </tr>
              ) : (
                participants.map((p) => {
                  const hasPre = surveys.some(
                    (sv) =>
                      sv.participant_code === p.participant_code &&
                      sv.survey_type === 'pre'
                  );
                  const hasPost = surveys.some(
                    (sv) =>
                      sv.participant_code === p.participant_code &&
                      sv.survey_type === 'post'
                  );
                  const pSessions = sessions.filter(
                    (s) => s.participant_code === p.participant_code
                  );

                  const renderSessionBadge = (order: number) => {
                    const found = pSessions.find((s) => s.session_order === order);
                    if (!found) {
                      return <span className="text-slate-300 font-bold">-</span>;
                    }
                    if (found.status === 'completed') {
                      return (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px]">
                          <CheckCircle2 className="w-3 h-3" />
                          완료
                        </span>
                      );
                    }
                    return (
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-black text-[10px]">
                        <Clock className="w-3 h-3" />
                        진행중
                      </span>
                    );
                  };

                  return (
                    <tr
                      key={p.participant_code}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-black text-indigo-700">
                        {p.participant_code}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        {maskPii ? maskName(p.full_name) : p.full_name}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <div>{maskPii ? maskContact(p.email) : p.email}</div>
                        <div className="text-[11px] text-slate-400">
                          {maskPii ? maskContact(p.contact_info) : p.contact_info}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        {hasPre ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px]">
                            완료
                          </span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-center">{renderSessionBadge(1)}</td>
                      <td className="py-3.5 px-3 text-center">{renderSessionBadge(2)}</td>
                      <td className="py-3.5 px-3 text-center">{renderSessionBadge(3)}</td>
                      <td className="py-3.5 px-3 text-center">{renderSessionBadge(4)}</td>
                      <td className="py-3.5 px-3 text-center">{renderSessionBadge(5)}</td>
                      <td className="py-3.5 px-3 text-center">
                        {hasPost ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px]">
                            완료
                          </span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={!!p.report_sent}
                          disabled={updatingCode === `${p.participant_code}_report_sent`}
                          onChange={() =>
                            handleToggleFlag(
                              p.participant_code,
                              'report_sent',
                              !!p.report_sent
                            )
                          }
                          className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                        />
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={!!p.reward_sent}
                          disabled={updatingCode === `${p.participant_code}_reward_sent`}
                          onChange={() =>
                            handleToggleFlag(
                              p.participant_code,
                              'reward_sent',
                              !!p.reward_sent
                            )
                          }
                          className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. IRB Ethics Reminder Footer */}
      <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2.5">
        <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
        <span>
          <strong>IRB 개인정보 보호 지침:</strong> 4주 연구 종료 및 1:1 진단 리포트·모바일 상품권 발송이 모두 완료된 후에는{' '}
          <code>research_participants_pii</code> 컬렉션만 파기하면, 모든 설문(<code>research_surveys</code>)과 작문 데이터(<code>writing_sessions</code>)는 익명 코드(<code>P001</code>~)로 안전하게 영구 보존됩니다.
        </span>
      </div>
    </div>
  );
}
