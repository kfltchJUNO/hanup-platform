'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  Clock,
  Award,
  RefreshCw,
  AlertCircle,
  ClipboardCheck,
} from 'lucide-react';
import { useHanUp } from '../../../../context/HanUpContext';
import {
  ResearchParticipantPII,
  WritingSession,
} from '../../../../types/writingLab';
import { WRITING_LAB_CURRICULUM } from '../../../../lib/writing-lab/constants';
import {
  getParticipantByUserId,
  getSurveysByParticipantCode,
  getSessionsByParticipantCode,
} from '../../../../lib/writing-lab/db';

export default function WritingLabDashboardPage() {
  const router = useRouter();
  const { firebaseUser, currentUser, isLoggedIn } = useHanUp();

  // All hooks declared unconditionally at the top
  const [participant, setParticipant] = useState<ResearchParticipantPII | null>(null);
  const [sessions, setSessions] = useState<WritingSession[]>([]);
  const [hasPostSurvey, setHasPostSurvey] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const effectiveUserId = firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');

  const loadDashboardData = async () => {
    if (!effectiveUserId) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setLoadError(null);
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

      const sessionList = await getSessionsByParticipantCode(pii.participant_code);
      setParticipant(pii);
      setSessions(sessionList);
      setHasPostSurvey(!!surveys.post);
    } catch (err: any) {
      setLoadError(
        err?.message || '대시보드 데이터를 불러오는 중 오류가 발생했습니다.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [effectiveUserId]);

  if (isLoading) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
        <RefreshCw className="w-7 h-7 text-indigo-600 animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-600">
          4주 논증 쓰기 클리닉 진행 현황을 불러오고 있습니다...
        </p>
      </div>
    );
  }

  const sessionMap = new Map<number, WritingSession>();
  sessions.forEach((s) => sessionMap.set(s.session_order, s));

  const completedCount = WRITING_LAB_CURRICULUM.filter(
    (task) => sessionMap.get(task.session_order)?.status === 'completed'
  ).length;
  const remainingCount = Math.max(0, 5 - completedCount);
  const progressPercent = Math.round((completedCount / 5) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* 1. Top Completion Progress Gauge Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-black">
              <Sparkles className="w-3.5 h-3.5" />
              <span>4주 비대면 AI 한국어 논증 작문 클리닉</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              현재 {completedCount}/5회기 완료!{' '}
              <span className="text-amber-300">
                (전문가 1:1 진단 리포트 & 2만 원 보너스까지 {remainingCount}회 남음)
              </span>
            </h1>
          </div>

          {participant && (
            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 text-xs font-bold shrink-0 self-start sm:self-center">
              참여자 코드:{' '}
              <strong className="text-amber-300 font-black">
                {participant.participant_code}
              </strong>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-3.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-indigo-200 font-bold">
            <span>진행률 {progressPercent}%</span>
            <span>
              {completedCount === 5
                ? hasPostSurvey
                  ? '🎉 5회기 작문 및 사후 설문 모두 완주 완료!'
                  : '✨ 5회기 작문 완료! 아래 사후 설문만 제출하면 최종 완주됩니다.'
                : '순서대로 회기를 완료하면 다음 주차 과제가 자동으로 잠금 해제됩니다.'}
            </span>
          </div>
        </div>
      </div>

      {loadError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={loadDashboardData}
            className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-black text-xs"
          >
            재시도
          </button>
        </div>
      )}

      {/* 2. Post-Survey Banner when Session 5 is completed */}
      {completedCount === 5 && !hasPostSurvey && (
        <div className="p-6 rounded-3xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700">
              <ClipboardCheck className="w-4 h-4" />
              <span>5회기 사후평가 제출 완료 · 마지막 단계</span>
            </div>
            <h2 className="text-base sm:text-lg font-black">
              마지막 [사후 설문조사]를 제출하시면 1:1 리포트 및 2만 원 상품권 지급이 확정됩니다!
            </h2>
          </div>
          <Link
            href="/curriculum/writing-lab/survey/post"
            className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shrink-0 shadow-sm"
          >
            <span>사후 설문 작성하러 가기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {completedCount === 5 && hasPostSurvey && (
        <div className="p-5 rounded-3xl bg-indigo-50 border border-indigo-200 text-indigo-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-7 h-7 text-indigo-600 shrink-0" />
            <div>
              <div className="font-black text-sm">
                4주 전 과정 및 사후 설문을 모두 완주하셨습니다!
              </div>
              <p className="text-xs text-slate-600">
                전문가 1:1 쓰기 진단 리포트 및 모바일 상품권 발송 안내를 확인하실 수 있습니다.
              </p>
            </div>
          </div>
          <Link
            href="/curriculum/writing-lab/complete"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shrink-0"
          >
            완주 확인서 보기
          </Link>
        </div>
      )}

      {/* 3. 5-Session Curriculum Cards List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <span>4주 커리큘럼 회기별 쓰기 과제 (총 5회기)</span>
          </h2>
          <span className="text-xs text-slate-500">
            권장 분량: 회기당 600~700자
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {WRITING_LAB_CURRICULUM.map((task) => {
            const sessionData = sessionMap.get(task.session_order);
            const isCompleted = sessionData?.status === 'completed';
            const isFeedbackReady = sessionData?.status === 'feedback_ready';

            // Unlock rule: Session 1 is always unlocked; Session k is unlocked if Session k-1 is completed
            const prevCompleted =
              task.session_order === 1 ||
              sessionMap.get(task.session_order - 1)?.status === 'completed';
            const isUnlocked = prevCompleted || isCompleted || isFeedbackReady;

            const typeBadge =
              task.session_type === 'pre_test'
                ? {
                    label: '사전평가 (AI 미사용)',
                    cls: 'bg-amber-100 text-amber-800 border-amber-200',
                  }
                : task.session_type === 'post_test'
                ? {
                    label: '사후평가 (AI 미사용)',
                    cls: 'bg-purple-100 text-purple-800 border-purple-200',
                  }
                : {
                    label: 'AI 피드백 쓰기 훈련 (초안 ➔ AI 피드백 ➔ 수정본)',
                    cls: 'bg-indigo-100 text-indigo-800 border-indigo-200',
                  };

            return (
              <div
                key={task.session_order}
                className={`rounded-3xl border p-5 sm:p-6 transition-all ${
                  isCompleted
                    ? 'bg-white border-emerald-300 shadow-xs'
                    : isUnlocked
                    ? 'bg-white border-indigo-400 shadow-md ring-2 ring-indigo-500/10'
                    : 'bg-slate-100/80 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-black">
                        제{task.session_order}회기 · {task.week_label}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black border ${typeBadge.cls}`}
                      >
                        {typeBadge.label}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-black">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>제출 완료</span>
                        </span>
                      )}
                      {isFeedbackReady && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-black">
                          <Clock className="w-3.5 h-3.5 text-amber-700" />
                          <span>Step 2 수정본 작성 중</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      {task.task_topic}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {task.instruction}
                    </p>

                    {sessionData && (
                      <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-medium">
                        {sessionData.draft1_char_count != null && (
                          <span>
                            초안: <strong>{sessionData.draft1_char_count}자</strong> (
                            {sessionData.draft1_duration_sec}초)
                          </span>
                        )}
                        {sessionData.draft2_char_count != null &&
                          task.session_type === 'training' && (
                            <span>
                              수정본: <strong>{sessionData.draft2_char_count}자</strong> (
                              {sessionData.draft2_duration_sec}초)
                            </span>
                          )}
                      </div>
                    )}
                  </div>

                  <div className="shrink-0">
                    {!isUnlocked ? (
                      <div className="px-4 py-3 rounded-2xl bg-slate-200 text-slate-500 font-bold text-xs inline-flex items-center gap-1.5">
                        <Lock className="w-4 h-4" />
                        <span>이전 회기 완료 후 열림</span>
                      </div>
                    ) : (
                      <Link
                        href={`/curriculum/writing-lab/session/${task.session_order}`}
                        className={`px-5 py-3 rounded-2xl font-black text-xs inline-flex items-center gap-2 transition-all ${
                          isCompleted
                            ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                        }`}
                      >
                        <span>
                          {isCompleted
                            ? '제출한 글 & 피드백 보기'
                            : isFeedbackReady
                            ? 'Step 2: AI 피드백 보고 수정 이어하기'
                            : '글쓰기 시작하기'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
