'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Clock,
  Save,
  Send,
  FileText,
  RefreshCw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useHanUp } from '../../../../../context/HanUpContext';
import { WritingSession } from '../../../../../types/writingLab';
import { WRITING_LAB_CURRICULUM } from '../../../../../lib/writing-lab/constants';
import {
  getParticipantByUserId,
  getSurveysByParticipantCode,
  getSessionsByParticipantCode,
  submitAssessmentSessionToFirestore,
  saveTrainingDraft1AndFeedbackToFirestore,
  submitTrainingDraft2ToFirestore,
  saveEditorAutoDraft,
  loadEditorAutoDraft,
  clearEditorAutoDraft,
} from '../../../../../lib/writing-lab/db';

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function WritingLabSessionEditorPage() {
  const params = useParams();
  const router = useRouter();
  const { firebaseUser, currentUser, isLoggedIn } = useHanUp();

  const rawOrder = Number(params.sessionOrder || 1);
  const sessionOrder =
    Number.isFinite(rawOrder) && rawOrder >= 1 && rawOrder <= 5 ? rawOrder : 1;

  const taskSpec =
    WRITING_LAB_CURRICULUM.find((t) => t.session_order === sessionOrder) ||
    WRITING_LAB_CURRICULUM[0];

  // All hooks declared unconditionally before any early returns
  const [participantCode, setParticipantCode] = useState<string>('');
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(true);
  const [sessionRecord, setSessionRecord] = useState<WritingSession | null>(null);

  // Step state: 'draft1' (Initial draft) vs 'draft2' (Training revision after AI feedback) vs 'completed'
  const [editorStep, setEditorStep] = useState<'draft1' | 'draft2' | 'completed'>('draft1');

  // Draft 1 state
  const [draft1Text, setDraft1Text] = useState<string>('');
  const [draft1DurationSec, setDraft1DurationSec] = useState<number>(0);

  // AI Feedback & Draft 2 state (Training sessions 2~4 only)
  const [aiFeedbackText, setAiFeedbackText] = useState<string>('');
  const [aiModelUsed, setAiModelUsed] = useState<string>('');
  const [draft2Text, setDraft2Text] = useState<string>('');
  const [draft2DurationSec, setDraft2DurationSec] = useState<number>(0);
  const [pasteEventCount, setPasteEventCount] = useState<number>(0);
  const [showOriginalDraft1, setShowOriginalDraft1] = useState<boolean>(false);

  // Status & Error Banners
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [lastAutoSavedAt, setLastAutoSavedAt] = useState<string | null>(null);

  // Refs for 30-second auto-save interval
  const latestStateRef = useRef({
    participantCode: '',
    editorStep: 'draft1' as 'draft1' | 'draft2' | 'completed',
    draft1Text: '',
    draft1DurationSec: 0,
    draft2Text: '',
    draft2DurationSec: 0,
    pasteEventCount: 0,
  });

  useEffect(() => {
    latestStateRef.current = {
      participantCode,
      editorStep,
      draft1Text,
      draft1DurationSec,
      draft2Text,
      draft2DurationSec,
      pasteEventCount,
    };
  }, [
    participantCode,
    editorStep,
    draft1Text,
    draft1DurationSec,
    draft2Text,
    draft2DurationSec,
    pasteEventCount,
  ]);

  const effectiveUserId = firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');

  // 1. Load Participant & Existing Session from Cloud Firestore
  useEffect(() => {
    let active = true;
    const initSession = async () => {
      if (!effectiveUserId) {
        setIsLoadingPage(false);
        return;
      }
      setIsLoadingPage(true);
      setErrorBanner(null);
      try {
        const pii = await getParticipantByUserId(effectiveUserId);
        if (!active) return;
        if (!pii || !pii.consent_all_agreed) {
          router.replace('/curriculum/writing-lab/consent');
          return;
        }

        const surveys = await getSurveysByParticipantCode(pii.participant_code);
        if (!active) return;
        if (!surveys.pre) {
          router.replace('/curriculum/writing-lab/survey/pre');
          return;
        }

        setParticipantCode(pii.participant_code);

        const allSessions = await getSessionsByParticipantCode(pii.participant_code);
        if (!active) return;

        // Verify sequential unlock rule
        if (sessionOrder > 1) {
          const prevSession = allSessions.find(
            (s) => s.session_order === sessionOrder - 1
          );
          if (!prevSession || prevSession.status !== 'completed') {
            router.replace('/curriculum/writing-lab/dashboard');
            return;
          }
        }

        const existing = allSessions.find((s) => s.session_order === sessionOrder) || null;
        if (existing) {
          setSessionRecord(existing);
          setDraft1Text(existing.draft1_text || '');
          setDraft1DurationSec(existing.draft1_duration_sec || 0);
          setAiFeedbackText(existing.ai_feedback_text || '');
          setAiModelUsed(existing.ai_model_used || '');
          setDraft2Text(existing.draft2_text ?? existing.draft1_text ?? '');
          setDraft2DurationSec(existing.draft2_duration_sec || 0);
          setPasteEventCount(existing.paste_event_count || 0);

          if (existing.status === 'completed') {
            setEditorStep('completed');
          } else if (existing.status === 'feedback_ready') {
            setEditorStep('draft2');
            // Check if there is a newer 30s local auto-save for draft2
            const tempD2 = loadEditorAutoDraft(
              pii.participant_code,
              sessionOrder,
              'draft2'
            );
            if (tempD2 && tempD2.text.trim().length > 0) {
              setDraft2Text(tempD2.text);
              setDraft2DurationSec(
                Math.max(existing.draft2_duration_sec || 0, tempD2.durationSec)
              );
              setPasteEventCount(
                Math.max(existing.paste_event_count || 0, tempD2.pasteCount)
              );
            }
          } else {
            setEditorStep('draft1');
          }
        } else {
          // Check if there is a 30s local auto-save for draft1
          const tempD1 = loadEditorAutoDraft(
            pii.participant_code,
            sessionOrder,
            'draft1'
          );
          if (tempD1) {
            setDraft1Text(tempD1.text);
            setDraft1DurationSec(tempD1.durationSec || 0);
          }
          setEditorStep('draft1');
        }
      } catch (err: any) {
        if (active) {
          setErrorBanner(
            err?.message || '회기 정보를 불러오는 중 오류가 발생했습니다.'
          );
        }
      } finally {
        if (active) setIsLoadingPage(false);
      }
    };

    initSession();
    return () => {
      active = false;
    };
  }, [effectiveUserId, sessionOrder, router]);

  // 2. Pure Active Duration Timer (Only ticks when document.visibilityState === 'visible')
  useEffect(() => {
    if (isLoadingPage || isProcessing || editorStep === 'completed') return;

    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        if (editorStep === 'draft1') {
          setDraft1DurationSec((prev) => prev + 1);
        } else if (editorStep === 'draft2') {
          setDraft2DurationSec((prev) => prev + 1);
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isLoadingPage, isProcessing, editorStep]);

  // 3. 30-Second Auto-Save to localStorage (Strictly for Editor Recovery Only)
  useEffect(() => {
    if (isLoadingPage || editorStep === 'completed') return;

    const autoSaveInterval = setInterval(() => {
      const st = latestStateRef.current;
      if (!st.participantCode || st.editorStep === 'completed') return;

      if (st.editorStep === 'draft1' && st.draft1Text.trim().length > 0) {
        saveEditorAutoDraft(st.participantCode, sessionOrder, 'draft1', {
          text: st.draft1Text,
          durationSec: st.draft1DurationSec,
          pasteCount: 0,
        });
        setLastAutoSavedAt(new Date().toLocaleTimeString('ko-KR'));
      } else if (st.editorStep === 'draft2' && st.draft2Text.trim().length > 0) {
        saveEditorAutoDraft(st.participantCode, sessionOrder, 'draft2', {
          text: st.draft2Text,
          durationSec: st.draft2DurationSec,
          pasteCount: st.pasteEventCount,
        });
        setLastAutoSavedAt(new Date().toLocaleTimeString('ko-KR'));
      }
    }, 30000);

    return () => clearInterval(autoSaveInterval);
  }, [isLoadingPage, editorStep, sessionOrder]);

  const handleManualTempSave = () => {
    if (!participantCode || editorStep === 'completed') return;
    if (editorStep === 'draft1') {
      saveEditorAutoDraft(participantCode, sessionOrder, 'draft1', {
        text: draft1Text,
        durationSec: draft1DurationSec,
        pasteCount: 0,
      });
    } else if (editorStep === 'draft2') {
      saveEditorAutoDraft(participantCode, sessionOrder, 'draft2', {
        text: draft2Text,
        durationSec: draft2DurationSec,
        pasteCount: pasteEventCount,
      });
    }
    setLastAutoSavedAt(new Date().toLocaleTimeString('ko-KR'));
  };

  // 4. Submit Pre-test (Session 1) or Post-test (Session 5) directly to Firestore
  const handleSubmitAssessment = async () => {
    if (!participantCode || taskSpec.session_type === 'training') return;
    if (draft1Text.trim().length < taskSpec.min_chars) {
      setErrorBanner(
        `최소 제출 기준(${taskSpec.min_chars}자 이상, 현재 ${draft1Text.length}자)을 충족한 후 제출해 주세요. (권장 분량: 600~700자)`
      );
      return;
    }

    setIsProcessing(true);
    setErrorBanner(null);
    try {
      const saved = await submitAssessmentSessionToFirestore({
        participantCode,
        weekNumber: taskSpec.week_number,
        sessionOrder: taskSpec.session_order,
        sessionType: taskSpec.session_type,
        taskTopic: taskSpec.task_topic,
        draft1Text,
        draft1DurationSec,
      });

      clearEditorAutoDraft(participantCode, sessionOrder, 'draft1');
      setSessionRecord(saved);
      setEditorStep('completed');

      // Spec 3.1: 5회기(post_test) 제출 시 /curriculum/writing-lab/survey/post 자동 이동
      if (taskSpec.session_order === 5) {
        router.push('/curriculum/writing-lab/survey/post');
      } else {
        router.push('/curriculum/writing-lab/dashboard');
      }
    } catch (err: any) {
      setErrorBanner(
        err?.message ||
          'Cloud Firestore에 평가 답안을 저장하는 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  // 5. Training Session (Sessions 2~4) Step 1: Lock Draft 1 Snapshot & Request Zero-Shot AI Feedback
  const handleSubmitDraft1AndRequestAi = async () => {
    if (!participantCode || taskSpec.session_type !== 'training') return;
    if (draft1Text.trim().length < taskSpec.min_chars) {
      setErrorBanner(
        `초안 최소 제출 기준(${taskSpec.min_chars}자 이상, 현재 ${draft1Text.length}자)을 충족한 후 AI 피드백을 요청해 주세요. (권장 분량: 600~700자)`
      );
      return;
    }

    setIsProcessing(true);
    setErrorBanner(null);
    try {
      // 1) Request Zero-Shot AI Feedback (`POST /api/writing-lab/feedback`)
      const res = await fetch('/api/writing-lab/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskTopic: taskSpec.task_topic,
          draft1Text,
          experimentMode: 'ssci_generic_baseline',
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success || !json.ai_feedback_text) {
        throw new Error(
          json.error || 'AI 피드백 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.'
        );
      }

      // 2) Immediately lock Draft 1 Snapshot & AI Feedback into Cloud Firestore
      const savedSession = await saveTrainingDraft1AndFeedbackToFirestore({
        participantCode,
        weekNumber: taskSpec.week_number,
        sessionOrder: taskSpec.session_order,
        taskTopic: taskSpec.task_topic,
        draft1Text,
        draft1DurationSec,
        aiModelUsed: json.ai_model_used || 'gemini-2.5-pro',
        aiTemperature: Number(json.ai_temperature ?? 0.2),
        aiFeedbackText: json.ai_feedback_text,
      });

      clearEditorAutoDraft(participantCode, sessionOrder, 'draft1');
      setSessionRecord(savedSession);
      setAiFeedbackText(json.ai_feedback_text);
      setAiModelUsed(json.ai_model_used || '');
      setDraft2Text(draft1Text); // Pre-fill Step 2 editor with Draft 1
      setDraft2DurationSec(0); // Reset timer for Step 2 revision duration
      setPasteEventCount(0);
      setEditorStep('draft2');
    } catch (err: any) {
      setErrorBanner(
        err?.message ||
          '초안 스냅샷 저장 또는 AI 피드백 호출 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  // 6. Training Session (Sessions 2~4) Step 2: Finalize Draft 2 Revision to Cloud Firestore
  const handleSubmitDraft2Final = async () => {
    if (!participantCode || taskSpec.session_type !== 'training') return;
    if (draft2Text.trim().length < taskSpec.min_chars) {
      setErrorBanner(
        `수정본 최소 제출 기준(${taskSpec.min_chars}자 이상, 현재 ${draft2Text.length}자)을 충족한 후 최종 제출해 주세요.`
      );
      return;
    }

    setIsProcessing(true);
    setErrorBanner(null);
    try {
      await submitTrainingDraft2ToFirestore({
        participantCode,
        sessionOrder: taskSpec.session_order,
        draft2Text,
        draft2DurationSec,
        pasteEventCount,
      });

      clearEditorAutoDraft(participantCode, sessionOrder, 'draft2');
      setEditorStep('completed');
      router.push('/curriculum/writing-lab/dashboard');
    } catch (err: any) {
      setErrorBanner(
        err?.message ||
          'Cloud Firestore에 수정본(Draft 2)을 저장하는 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoadingPage) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
        <RefreshCw className="w-7 h-7 text-indigo-600 animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-600">
          제{sessionOrder}회기 쓰기 과제 환경을 불러오고 있습니다...
        </p>
      </div>
    );
  }

  const isAssessment =
    taskSpec.session_type === 'pre_test' || taskSpec.session_type === 'post_test';
  const activeText = editorStep === 'draft2' ? draft2Text : draft1Text;
  const activeCharCount = activeText.length;
  const activeDurationSec =
    editorStep === 'draft2' ? draft2DurationSec : draft1DurationSec;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Navigation & Session Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/curriculum/writing-lab/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-black text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>4주 클리닉 대시보드로 돌아가기</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {participantCode && (
            <span className="px-3 py-1 rounded-xl bg-slate-900 text-white font-black">
              참여자: <span className="text-amber-300">{participantCode}</span>
            </span>
          )}
          <span className="px-3 py-1 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 font-black flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-indigo-600" />
            <span>
              {editorStep === 'draft2' ? '수정 체류 시간' : '초안 체류 시간'}:{' '}
              {formatSeconds(activeDurationSec)}
            </span>
          </span>
          {lastAutoSavedAt && editorStep !== 'completed' && (
            <span className="text-[11px] text-slate-500 font-medium">
              자동 임시저장됨 ({lastAutoSavedAt})
            </span>
          )}
        </div>
      </div>

      {/* Mandatory Pre/Post Test Control Banner (Spec 3.2 #5) */}
      {isAssessment && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-amber-950 flex items-start gap-3 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs sm:text-sm">
            <div className="font-black">
              [{taskSpec.session_type === 'pre_test' ? '1회기 사전평가' : '5회기 사후평가'} 통제 안내]
            </div>
            <p className="font-bold leading-relaxed">
              본 평가는 실력 변화를 정확히 측정하기 위해 AI나 번역기를 사용하지 않고 혼자 작성해 주세요.
            </p>
          </div>
        </div>
      )}

      {/* Task Prompt Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-slate-900 text-white text-xs font-black">
              제{taskSpec.session_order}회기 ({taskSpec.week_label})
            </span>
            <span
              className={`px-3 py-1 rounded-xl text-xs font-black ${
                isAssessment
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-indigo-100 text-indigo-900'
              }`}
            >
              {taskSpec.session_type === 'pre_test'
                ? '사전평가 (AI 미사용 단일 에디터)'
                : taskSpec.session_type === 'post_test'
                ? '사후평가 (AI 미사용 단일 에디터)'
                : editorStep === 'draft1'
                ? 'AI 쓰기 훈련 · Step 1: 초안(Draft 1) 작성'
                : editorStep === 'draft2'
                ? 'AI 쓰기 훈련 · Step 2: AI 피드백 참고 및 수정본(Draft 2) 작성'
                : 'AI 쓰기 훈련 · 제출 완료'}
            </span>
          </div>

          <span className="text-xs font-bold text-slate-500">
            권장 분량: {taskSpec.recommended_chars[0]}~{taskSpec.recommended_chars[1]}자 (최소 {taskSpec.min_chars}자)
          </span>
        </div>

        <h1 className="text-lg sm:text-xl font-black text-slate-900">
          논제: {taskSpec.task_topic}
        </h1>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
          {taskSpec.instruction}
        </div>
      </div>

      {/* Explicit Error Banner (Firestore Write Failure / Validation Error) */}
      {errorBanner && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-1">
          <div className="font-black text-rose-700 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>확인 및 재시도가 필요합니다</span>
          </div>
          <p className="leading-relaxed">{errorBanner}</p>
        </div>
      )}

      {/* ================================================================= */}
      {/* CASE A: COMPLETED VIEW (Read-only review of submitted work)       */}
      {/* ================================================================= */}
      {editorStep === 'completed' && (
        <div className="space-y-6">
          <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                제{taskSpec.session_order}회기 답안이 Cloud Firestore에 최종 제출 완료되었습니다.
              </span>
            </div>
            <Link
              href="/curriculum/writing-lab/dashboard"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shrink-0 self-start sm:self-center"
            >
              대시보드로 이동
            </Link>
          </div>

          <div
            className={`grid grid-cols-1 ${
              taskSpec.session_type === 'training' ? 'lg:grid-cols-2' : ''
            } gap-6`}
          >
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-black text-slate-900">
                  {taskSpec.session_type === 'training'
                    ? '제출된 초안 (Draft 1) 및 최종 수정본 (Draft 2)'
                    : '최종 제출 답안'}
                </h3>
                <span className="text-xs font-bold text-slate-500">
                  {taskSpec.session_type === 'training'
                    ? `수정본 ${draft2Text.length}자`
                    : `${draft1Text.length}자`}
                </span>
              </div>

              {taskSpec.session_type === 'training' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="text-xs font-black text-slate-600">
                    [초안 (Draft 1) · {draft1Text.length}자]
                  </div>
                  <p className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">
                    {draft1Text}
                  </p>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-1.5">
                {taskSpec.session_type === 'training' && (
                  <div className="text-xs font-black text-indigo-900">
                    [최종 수정본 (Draft 2) · {draft2Text.length}자]
                  </div>
                )}
                <p className="text-xs sm:text-sm text-slate-900 whitespace-pre-wrap leading-relaxed">
                  {taskSpec.session_type === 'training' ? draft2Text : draft1Text}
                </p>
              </div>
            </div>

            {taskSpec.session_type === 'training' && aiFeedbackText && (
              <div className="bg-white rounded-3xl border border-indigo-200 p-6 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-indigo-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span>제공된 AI 작문 교사 피드백</span>
                  </h3>
                </div>
                <div className="text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed bg-indigo-50/30 p-4 rounded-2xl border border-indigo-100">
                  {aiFeedbackText}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CASE B: STEP 1 (Pre/Post Single Editor OR Training Draft 1)       */}
      {/* ================================================================= */}
      {editorStep === 'draft1' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>
                {isAssessment
                  ? '논증 글쓰기 평가 답안 작성 (AI 미사용)'
                  : 'Step 1. 논증 글쓰기 초안(Draft 1) 작성'}
              </span>
            </h2>
            <button
              type="button"
              onClick={handleManualTempSave}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>임시 저장</span>
            </button>
          </div>

          <textarea
            rows={14}
            value={draft1Text}
            onChange={(e) => setDraft1Text(e.target.value)}
            disabled={isProcessing}
            placeholder="위 논제에 대해 찬성 또는 반대 입장을 명확히 밝히고, 타당한 근거를 들어 600~700자 분량으로 논리적인 글을 작성해 주세요."
            className="w-full p-4 sm:p-5 rounded-2xl border border-slate-300 bg-[#fcfaf2] text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Real-time Character Counter & Action Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3 text-xs">
              <span
                className={`px-3 py-1.5 rounded-xl font-black ${
                  activeCharCount >= taskSpec.recommended_chars[0] &&
                  activeCharCount <= taskSpec.recommended_chars[1]
                    ? 'bg-emerald-100 text-emerald-800'
                    : activeCharCount >= taskSpec.min_chars
                    ? 'bg-indigo-100 text-indigo-800'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                공백 포함 글자 수: {activeCharCount}자
              </span>
              <span className="text-slate-500">
                (권장: {taskSpec.recommended_chars[0]}~{taskSpec.recommended_chars[1]}자 / 최소:{' '}
                {taskSpec.min_chars}자 이상)
              </span>
            </div>

            {isAssessment ? (
              <button
                type="button"
                onClick={handleSubmitAssessment}
                disabled={isProcessing || draft1Text.trim().length < taskSpec.min_chars}
                className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>평가 답안을 Cloud Firestore에 제출하는 중...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>
                      {taskSpec.session_order === 1
                        ? '1회기 사전평가 최종 제출하기'
                        : '5회기 사후평가 최종 제출 및 사후설문 이동'}
                    </span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitDraft1AndRequestAi}
                disabled={isProcessing || draft1Text.trim().length < taskSpec.min_chars}
                className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>초안 스냅샷 저장 및 AI 작문 교사 피드백 생성 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>초안 제출 및 AI 피드백 받기</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CASE C: STEP 2 (Training 2-Column Split Screen: Revision + AI)    */}
      {/* ================================================================= */}
      {editorStep === 'draft2' && taskSpec.session_type === 'training' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (7 cols): Draft 2 Revision Editor with Silent onPaste Logger */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-indigo-400 shadow-md p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-black text-indigo-600 uppercase">
                  STEP 2 · 초안 수정 및 보완 (Draft 2)
                </span>
                <h2 className="text-sm sm:text-base font-black text-slate-900">
                  우측 AI 피드백을 참고하여 내 초안을 더 설득력 있게 고쳐 보세요
                </h2>
              </div>
              <button
                type="button"
                onClick={handleManualTempSave}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>수정본 임시 저장</span>
              </button>
            </div>

            <textarea
              rows={16}
              value={draft2Text}
              onChange={(e) => setDraft2Text(e.target.value)}
              onPaste={() => {
                // Spec 3.2 #3: 조용히 붙여넣기 횟수만 로깅 (사용자에게 경고 표시 금지)
                setPasteEventCount((prev) => prev + 1);
              }}
              disabled={isProcessing}
              className="w-full p-4 sm:p-5 rounded-2xl border border-slate-300 bg-[#fcfaf2] text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`px-3 py-1.5 rounded-xl font-black ${
                    draft2Text.length >= taskSpec.recommended_chars[0] &&
                    draft2Text.length <= taskSpec.recommended_chars[1]
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-indigo-100 text-indigo-800'
                  }`}
                >
                  수정본 글자 수: {draft2Text.length}자
                </span>
                <span className="text-slate-500">
                  (초안: {draft1Text.length}자)
                </span>
              </div>

              <button
                type="button"
                onClick={handleSubmitDraft2Final}
                disabled={isProcessing || draft2Text.trim().length < taskSpec.min_chars}
                className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>수정본을 Cloud Firestore에 최종 저장하는 중...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>수정본 최종 제출</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): AI Feedback Output & Original Draft 1 Reference */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-b from-indigo-950 to-slate-900 text-white rounded-3xl p-6 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-black">AI 한국어 작문 교사 피드백</h3>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-indigo-200">
                  1. 문법·어휘 / 2. 내용·논리 / 3. 총평
                </span>
              </div>

              <div className="text-xs sm:text-sm text-slate-100 whitespace-pre-wrap leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/10 max-h-[420px] overflow-y-auto">
                {aiFeedbackText}
              </div>

              <p className="text-[11px] text-indigo-200/90 leading-relaxed">
                💡 위 피드백에서 제안된 방향과 예시를 참고하여 좌측 에디터의 글을 스스로 다듬어 보세요.
              </p>
            </div>

            {/* Collapsible Draft 1 Snapshot Reference */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <button
                type="button"
                onClick={() => setShowOriginalDraft1((prev) => !prev)}
                className="w-full flex items-center justify-between text-xs font-black text-slate-700 cursor-pointer"
              >
                <span>내가 제출했던 초안(Draft 1) 원문 보기 ({draft1Text.length}자)</span>
                {showOriginalDraft1 ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {showOriginalDraft1 && (
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                  {draft1Text}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
