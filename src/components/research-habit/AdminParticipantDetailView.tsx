'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  MessageSquare,
  ClipboardCheck,
  Activity,
  UserCheck,
  Download,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  HabitAiLog,
  HabitDraftSnapshot,
  HabitProcessEvent,
  ResearchHabitParticipant,
  ResearchHabitSession,
} from '../../types/researchHabit';

export interface AdminParticipantDetailPayload {
  participant: ResearchHabitParticipant | null;
  session: ResearchHabitSession;
  ai_logs: HabitAiLog[];
  process_events: HabitProcessEvent[];
  draft_snapshots?: HabitDraftSnapshot[];
}

interface AdminParticipantDetailViewProps {
  detail: AdminParticipantDetailPayload;
  onBack: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onRequestDelete?: () => void;
}

type DetailTab =
  | 'overview'
  | 'sentences'
  | 'ai_logs'
  | 'snapshots'
  | 'self_report'
  | 'timeline';

function msToSec(ms: number | undefined | null): string {
  if (ms === undefined || ms === null) return '-';
  return `${(ms / 1000).toFixed(2)}초`;
}

function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('ko-KR');
  } catch {
    return iso;
  }
}

const Q1_LABELS: Record<string, string> = {
  planning_ideas: '글쓰기 전·초반 아이디어/내용 정리',
  vocab_spelling: '어휘·맞춤법·띄어쓰기 점검',
  grammar_fix: '문법 수정 탐색',
  expression_compare: '표현 대안 비교',
  cohesion_check: '문장 연결성·흐름 확인',
  not_used: 'AI를 사용하지 않았음',
};

const Q2_LABELS: Record<string, string> = {
  adopted_as_is: '대부분 그대로 수용함',
  modified_before_use: '내 의도에 맞게 일부 고쳐 씀',
  rejected_most: '참고만 하고 대부분 쓰지 않음',
  mixed: '상황에 따라 수용·수정·거부를 섞어 판단함',
  not_applicable: '해당 없음 (AI 미사용)',
};

const Q4_LABELS: Record<string, string> = {
  verified_all: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함',
  verified_part: '일부 제안만 확인함',
  not_verified: '따로 확인하지 않고 반영함',
  not_applicable: '해당 없음 (AI 미사용)',
};

export const AdminParticipantDetailView: React.FC<
  AdminParticipantDetailViewProps
> = ({ detail, onBack, hasPrev, hasNext, onPrev, onNext, onRequestDelete }) => {
  const { participant, session, ai_logs, process_events } = detail;
  const draftSnapshots = detail.draft_snapshots || [];
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [expandedSnapshots, setExpandedSnapshots] = useState<Record<number, boolean>>({});
  const [keyEventsOnly, setKeyEventsOnly] = useState<boolean>(true);

  const ps = session.process_summary;
  const sr = session.self_report;
  const helpedSet = new Set(sr?.q3_helped_sentence_indices || []);

  const toggleSnapshot = (turnIndex: number) => {
    setExpandedSnapshots((prev) => ({ ...prev, [turnIndex]: !prev[turnIndex] }));
  };

  const handleDownloadSingleJson = () => {
    const blob = new Blob([JSON.stringify(detail, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habit_${session.participant_code}_${session.session_id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const filteredEvents = keyEventsOnly
    ? process_events.filter(
        (ev) =>
          [
            'pause',
            'sentence_end',
            'paste_blocked',
            'blur',
            'focus',
            'ai_request',
            'ai_response',
            'ai_copy',
          ].includes(ev.type) || (ev.bulk_deleted_chars && ev.bulk_deleted_chars >= 2)
      )
    : process_events;

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>목록으로</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-mono text-sm font-extrabold">
              {session.participant_code}
            </span>
            <div>
              <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span>참여자 상세 분석</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    session.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : session.status === 'submitted_writing'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {session.status === 'completed'
                    ? '최종 완료'
                    : session.status === 'submitted_writing'
                    ? '글 제출 완료'
                    : '작성 중'}
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-500">
                세션 ID: {session.session_id} · 시작 {formatDateTime(session.created_at)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadSingleJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-xs font-bold text-indigo-800"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{session.participant_code} 개별 JSON</span>
          </button>

          {onRequestDelete && (
            <button
              type="button"
              onClick={onRequestDelete}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>테스트 데이터 삭제</span>
            </button>
          )}

          <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white overflow-hidden">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              className="px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-30 flex items-center gap-1 border-r border-slate-200"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>이전</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className="px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-30 flex items-center gap-1"
            >
              <span>다음</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'overview', label: '개요 · 배경 · 최종 글', icon: FileText },
            {
              id: 'sentences',
              label: `문장별 작성 시간 (${session.sentence_timings?.length || 0})`,
              icon: Clock,
            },
            {
              id: 'ai_logs',
              label: `AI 질문·응답 (${ai_logs.length})`,
              icon: MessageSquare,
            },
            {
              id: 'snapshots',
              label: `중간 스냅샷 (${draftSnapshots.length})`,
              icon: FileText,
            },
            { id: 'self_report', label: '자기보고 4문항', icon: ClipboardCheck },
            {
              id: 'timeline',
              label: `과정 이벤트 로그 (${process_events.length})`,
              icon: Activity,
            },
          ] as { id: DetailTab; label: string; icon: React.ComponentType<any> }[]
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Overview (Background + Process Summary + Final Text with Q3 Highlights) */}
      {activeTab === 'overview' && (
        <div className="space-y-5">
          {/* Background Profile */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>참여자 배경 정보 (비식별)</span>
            </div>
            {participant ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-500">국적 / 모국어</div>
                  <div className="font-bold text-slate-900 mt-1">
                    {participant.nationality} / {participant.native_language}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-500">TOPIK / 학습 기간</div>
                  <div className="font-bold text-slate-900 mt-1">
                    {participant.topik_level === 'none'
                      ? '미응시'
                      : `${participant.topik_level}급`}{' '}
                    / {participant.study_duration_months}개월
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-500">성별 / 연령대</div>
                  <div className="font-bold text-slate-900 mt-1">
                    {participant.gender} / {participant.age_group}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-500">기기 / 입력 / 타자</div>
                  <div className="font-bold text-slate-900 mt-1">
                    {participant.device_type} ·{' '}
                    {participant.input_method === 'physical_keyboard'
                      ? '물리키보드'
                      : participant.input_method === 'touch_keyboard'
                      ? '터치자판'
                      : '기타'}{' '}
                    · {participant.korean_typing_proficiency}/5점
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-500">생성형 AI 경험</div>
                  <div className="font-bold text-slate-900 mt-1">
                    {participant.genai_writing_experience?.has_experience
                      ? `${participant.genai_writing_experience.frequency}`
                      : '경험 없음'}
                  </div>
                  {participant.genai_writing_experience?.purposes?.length > 0 && (
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      {participant.genai_writing_experience.purposes.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">배경 정보 문서를 찾을 수 없습니다.</p>
            )}
          </section>

          {/* Process Metrics Summary */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Activity className="w-4 h-4 text-indigo-600" />
              <span>작성 과정 요약 지표</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100">
                <div className="text-indigo-700 font-semibold">공백 포함 글자</div>
                <div className="text-base font-extrabold text-indigo-950 font-mono mt-1">
                  {session.char_count_with_spaces}자
                </div>
                <div className="text-[10px] text-indigo-700/80">
                  공백제외 {session.char_count_without_spaces}자 · {session.word_count_eojeol}어절
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-slate-500">전체 / 활성 시간</div>
                <div className="text-sm font-extrabold text-slate-900 font-mono mt-1">
                  {msToSec(ps?.total_elapsed_ms)}
                </div>
                <div className="text-[10px] text-slate-500">
                  활성 {msToSec(ps?.active_writing_ms)} · 계획 {msToSec(ps?.planning_ms)}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <div className="text-emerald-700 font-semibold">문장 평균 작성 시간</div>
                <div className="text-base font-extrabold text-emerald-950 font-mono mt-1">
                  {ps?.mean_sentence_active_sec ?? '-'}초
                </div>
                <div className="text-[10px] text-emerald-800/80">
                  경과 평균 {ps?.mean_sentence_elapsed_sec ?? '-'}초 · 총 {session.sentence_timings?.length || 0}문장
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-slate-500">키 입력 / 삭제</div>
                <div className="text-sm font-extrabold text-slate-900 font-mono mt-1">
                  {ps?.total_keystrokes ?? '-'}회
                </div>
                <div className="text-[10px] text-slate-500">
                  BS {ps?.backspace_count ?? 0} · Del {ps?.delete_count ?? 0}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-slate-500">휴지 (2초 / 5초+)</div>
                <div className="text-sm font-extrabold text-slate-900 font-mono mt-1">
                  {ps?.pause_count_2s ?? 0}회 / {ps?.pause_count_5s ?? 0}회
                </div>
                <div className="text-[10px] text-slate-500">
                  누적 {msToSec(ps?.total_pause_ms)} · 최장 {msToSec(ps?.max_pause_ms)}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100">
                <div className="text-amber-800 font-semibold">복붙 · AI복사 · 일괄삭제</div>
                <div className="text-sm font-extrabold text-amber-950 font-mono mt-1">
                  복붙 {ps?.paste_blocked_count ?? 0} · AI복사 {ps?.ai_copy_count ?? 0}회
                </div>
                <div className="text-[10px] text-amber-800/80">
                  AI복사 {ps?.ai_copied_chars_total ?? 0}자 · 일괄삭제 {ps?.bulk_delete_count ?? 0}회({ps?.bulk_deleted_chars ?? 0}자) · 이탈 {ps?.focus_lost_count ?? 0}회
                </div>
              </div>
            </div>
          </section>

          {/* Final Essay with Q3 Highlight */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <FileText className="w-4 h-4 text-slate-700" />
                <span>최종 제출 글 (‘{session.task_title}’)</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                초록색 강조 = 자기보고 Q3에서 AI 도움 표시한 문장
              </span>
            </div>

            {session.sentence_timings && session.sentence_timings.length > 0 ? (
              <div className="space-y-2">
                {session.sentence_timings.map((st) => {
                  const isHelped = helpedSet.has(st.sentence_index);
                  return (
                    <div
                      key={st.sentence_index}
                      className={`p-3 rounded-xl border text-sm leading-relaxed flex flex-col sm:flex-row sm:items-start justify-between gap-2 ${
                        isHelped
                          ? 'bg-emerald-50/80 border-emerald-300'
                          : 'bg-slate-50/60 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0 mt-0.5">
                          S{st.sentence_index}
                        </span>
                        <span className="text-slate-900">{st.sentence_text}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                          활성 {st.active_sec}s
                        </span>
                        {isHelped && (
                          <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold">
                            AI 도움
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                {session.final_text || '(아직 제출된 최종 글이 없습니다.)'}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: Per-Sentence Writing Time Table */}
      {activeTab === 'sentences' && (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                문장별 작성 시간 상세 (구분 기호 ., ?, ! 기준)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                원고 3장 분석용 문장별 경과·활성 작성 시간(초), 키 입력, 삭제, 2초 이상 휴지, Q3 AI 도움 체크 연동
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">문장</th>
                  <th className="px-4 py-3">내용</th>
                  <th className="px-4 py-3 text-right">글자(공백포함)</th>
                  <th className="px-4 py-3 text-right">구간(ms)</th>
                  <th className="px-4 py-3 text-right">경과(초)</th>
                  <th className="px-4 py-3 text-right">활성(초)</th>
                  <th className="px-4 py-3 text-right">키입력</th>
                  <th className="px-4 py-3 text-right">삭제</th>
                  <th className="px-4 py-3 text-right">휴지(2s+)</th>
                  <th className="px-4 py-3 text-center">Q3 AI도움</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(!session.sentence_timings || session.sentence_timings.length === 0) ? (
                  <tr>
                    <td colSpan={10} className="px-4 py-8 text-center text-slate-400">
                      기록된 문장별 작성 시간 데이터가 없습니다.
                    </td>
                  </tr>
                ) : (
                  session.sentence_timings.map((st) => {
                    const helped = helpedSet.has(st.sentence_index);
                    return (
                      <tr key={st.sentence_index} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-mono font-bold text-indigo-700">
                          S{st.sentence_index}
                        </td>
                        <td className="px-4 py-3 text-slate-800 max-w-md">
                          {st.sentence_text}
                        </td>
                        <td className="px-4 py-3 text-right font-mono">
                          {st.char_count_with_spaces}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-slate-500">
                          {st.started_at_ms}→{st.completed_at_ms}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-slate-800">
                          {st.elapsed_sec}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-emerald-700">
                          {st.active_sec}
                        </td>
                        <td className="px-4 py-3 text-right font-mono">
                          {st.keystroke_count}
                        </td>
                        <td className="px-4 py-3 text-right font-mono">
                          {st.delete_count}
                        </td>
                        <td className="px-4 py-3 text-right font-mono">
                          {st.pause_count_2s}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {helped ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                              Y
                            </span>
                          ) : (
                            <span className="text-slate-400">N</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: AI Prompt & Response Logs */}
      {activeTab === 'ai_logs' && (
        <div className="space-y-4">
          {ai_logs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              이 참여자는 글쓰기 중 AI 보조 채팅을 사용하지 않았습니다. (0회)
            </div>
          ) : (
            ai_logs.map((log) => {
              const isOpen = Boolean(expandedSnapshots[log.turn_index]);
              return (
                <article
                  key={log.turn_index}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-purple-100 text-purple-800 font-mono text-xs font-extrabold">
                        Turn {log.turn_index}
                      </span>
                      <span className="text-xs text-slate-500">
                        과제 시작 후 {(log.elapsed_ms_at_request / 1000).toFixed(1)}초 시점 ·{' '}
                        {formatDateTime(log.requested_at)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                      <span className="px-2 py-0.5 rounded bg-slate-100">
                        {log.model_version}
                      </span>
                      <span>{log.latency_ms}ms</span>
                      <span>초안 {log.draft_char_count_with_spaces}자</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-1">
                      <div className="text-[11px] font-bold text-indigo-700">
                        참여자 질문 (Prompt 원문)
                      </div>
                      <p className="text-xs text-slate-900 whitespace-pre-wrap leading-relaxed">
                        {log.user_prompt}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700">
                        <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                        <span>AI 응답 원문 ({log.system_prompt_version})</span>
                      </div>
                      <p className="text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {log.ai_response_raw}
                      </p>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleSnapshot(log.turn_index)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900"
                    >
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        질문 시점 초안 스냅샷 {isOpen ? '접기' : '펼쳐 보기'} (
                        {log.draft_char_count_with_spaces}자)
                      </span>
                    </button>
                    {isOpen && (
                      <div className="mt-2 p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {log.draft_snapshot_at_request || '(작성된 초안 없음)'}
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3-B: Intermediate Draft Snapshots */}
      {activeTab === 'snapshots' && (
        <div className="space-y-3">
          {draftSnapshots.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              저장된 중간 초안 스냅샷이 없습니다.
            </div>
          ) : (
            draftSnapshots.map((snap) => (
              <article
                key={`${snap.snapshot_seq}_${snap.t_ms}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white font-mono font-bold">
                      #{snap.snapshot_seq}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg font-mono font-bold text-[11px] ${
                        snap.trigger === 'ai_response'
                          ? 'bg-purple-100 text-purple-800'
                          : snap.trigger === 'sentence_end'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {snap.trigger}
                    </span>
                    {snap.meta && (
                      <span className="font-mono text-slate-500">{snap.meta}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                    <span>경과 {(snap.t_ms / 1000).toFixed(1)}s</span>
                    <span>·</span>
                    <span>활성 {(snap.active_ms / 1000).toFixed(1)}s</span>
                    <span>·</span>
                    <span>{snap.char_count_with_spaces}자</span>
                  </div>
                </div>
                <p className="text-xs text-slate-800 whitespace-pre-wrap leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {snap.text || '(빈 초안)'}
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {/* TAB 4: Self-Report Checklist (4 Items) */}
      {activeTab === 'self_report' && (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
          {!sr ? (
            <p className="text-sm text-slate-500 text-center py-6">
              아직 자기보고 체크리스트가 제출되지 않았습니다.
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                  자기보고 체크리스트 4문항 응답
                </h3>
                <span className="text-xs text-slate-500">
                  표시 언어: <strong className="uppercase">{sr.display_language}</strong> ·
                  제출 {formatDateTime(sr.submitted_at)}
                </span>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-indigo-700">
                    ① AI 활용 단계와 목적 (활용 공개)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sr.q1_stages_and_purposes.map((code) => (
                      <span
                        key={code}
                        className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 font-semibold text-slate-800"
                      >
                        {Q1_LABELS[code] || code}
                      </span>
                    ))}
                  </div>
                  {sr.q1_memo && (
                    <p className="text-slate-700 pt-1 whitespace-pre-wrap">
                      메모: {sr.q1_memo}
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-purple-700">
                    ② AI 제안의 수용·수정·거부 이유 (판단 설명)
                  </div>
                  <div className="font-semibold text-slate-900">
                    선택: {Q2_LABELS[sr.q2_adoption_pattern] || sr.q2_adoption_pattern}
                  </div>
                  {sr.q2_reason && (
                    <p className="text-slate-700 pt-1 whitespace-pre-wrap">
                      이유: {sr.q2_reason}
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-emerald-700">
                    ③ 도움받은 문장·표현 위치 표시 (출처와 책임)
                  </div>
                  {sr.q3_no_ai_help ? (
                    <div className="font-semibold text-slate-700">
                      도움받은 문장 없음 체크
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="font-semibold text-slate-900">
                        체크한 문장 번호:{' '}
                        {sr.q3_helped_sentence_indices.length > 0
                          ? sr.q3_helped_sentence_indices.map((i) => `S${i}`).join(', ')
                          : '없음'}
                      </div>
                      {sr.q3_helped_sentence_texts.map((txt, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-slate-800"
                        >
                          {txt}
                        </div>
                      ))}
                    </div>
                  )}
                  {sr.q3_specific_expressions_memo && (
                    <p className="text-slate-700 pt-1 whitespace-pre-wrap">
                      특정 표현 메모: {sr.q3_specific_expressions_memo}
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-amber-800">
                    ④ AI 제안의 정확성·적절성 자체 점검 여부 (출처와 책임)
                  </div>
                  <div className="font-semibold text-slate-900">
                    선택: {Q4_LABELS[sr.q4_self_verification] || sr.q4_self_verification}
                  </div>
                  {sr.q4_memo && (
                    <p className="text-slate-700 pt-1 whitespace-pre-wrap">
                      메모: {sr.q4_memo}
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
        </section>
      )}

      {/* TAB 5: Raw Process Event Timeline */}
      {activeTab === 'timeline' && (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                작성 과정 타임라인 이벤트 ({filteredEvents.length} / {process_events.length}건)
              </h3>
              <p className="text-xs text-slate-500">
                휴지(2초+), 문장 완료(., ?, !), 복붙 차단, 포커스 이탈, AI 요청/응답 시점을 시간순으로 확인합니다.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              <input
                type="checkbox"
                checked={keyEventsOnly}
                onChange={(e) => setKeyEventsOnly(e.target.checked)}
                className="rounded text-indigo-600"
              />
              <span>핵심 이벤트만 보기 (일반 입력·삭제 숨김)</span>
            </label>
          </div>

          <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0">
                <tr>
                  <th className="px-4 py-2.5">#</th>
                  <th className="px-4 py-2.5">경과(초)</th>
                  <th className="px-4 py-2.5">활성(초)</th>
                  <th className="px-4 py-2.5">이벤트 유형</th>
                  <th className="px-4 py-2.5 text-right">변화량</th>
                  <th className="px-4 py-2.5 text-right">공백포함 글자</th>
                  <th className="px-4 py-2.5 text-right">커서(pos)</th>
                  <th className="px-4 py-2.5 text-center">문서끝</th>
                  <th className="px-4 py-2.5 text-right">복사/일괄삭제</th>
                  <th className="px-4 py-2.5 text-right">휴지/이탈(초)</th>
                  <th className="px-4 py-2.5">메타</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEvents.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="px-4 py-8 text-center text-slate-400">
                      표시할 이벤트가 없습니다.
                    </td>
                  </tr>
                ) : (
                  filteredEvents.slice(0, 1000).map((ev, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="px-4 py-2 font-mono text-slate-400">{idx + 1}</td>
                      <td className="px-4 py-2 font-mono">{(ev.t_ms / 1000).toFixed(2)}s</td>
                      <td className="px-4 py-2 font-mono text-slate-600">
                        {(ev.active_ms / 1000).toFixed(2)}s
                      </td>
                      <td className="px-4 py-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                            ev.type === 'paste_blocked' || ev.type === 'ai_copy'
                              ? 'bg-rose-100 text-rose-800'
                              : ev.type === 'sentence_end'
                              ? 'bg-emerald-100 text-emerald-800'
                              : ev.type === 'ai_request' || ev.type === 'ai_response'
                              ? 'bg-purple-100 text-purple-800'
                              : ev.type === 'pause'
                              ? 'bg-amber-100 text-amber-800'
                              : ev.type === 'blur' || ev.type === 'focus'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {(ev.type === 'paste_blocked' || ev.type === 'ai_copy') && (
                            <ShieldAlert className="w-3 h-3" />
                          )}
                          {ev.type}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-right font-mono">{ev.delta}</td>
                      <td className="px-4 py-2 text-right font-mono">
                        {ev.len_with_spaces}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-slate-600">
                        {ev.cursor_pos ?? '-'}
                      </td>
                      <td className="px-4 py-2 text-center font-mono">
                        {ev.is_leading_edge === undefined
                          ? '-'
                          : ev.is_leading_edge
                          ? 'Y'
                          : 'N'}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-rose-700">
                        {ev.copied_len
                          ? `복사 ${ev.copied_len}자`
                          : ev.bulk_deleted_chars
                          ? `삭제 ${ev.bulk_deleted_chars}자`
                          : '-'}
                      </td>
                      <td className="px-4 py-2 text-right font-mono">
                        {ev.pause_ms ? `${(ev.pause_ms / 1000).toFixed(2)}s` : '-'}
                      </td>
                      <td className="px-4 py-2 font-mono text-slate-500">
                        {ev.meta || ''}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {filteredEvents.length > 1000 && (
              <div className="p-3 text-center text-xs text-slate-500 bg-slate-50 border-t border-slate-200">
                화면에서는 상위 1,000건까지 표시됩니다. 전체 로그는 상단의 [타임라인 CSV] 또는 [개별 JSON]으로 다운로드해 확인하세요.
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
