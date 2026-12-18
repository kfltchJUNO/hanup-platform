'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Database,
  Sparkles,
  Download,
  CheckCircle2,
  Clock,
  Lock,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  FileSpreadsheet,
  BookOpen,
  Plus,
  Save,
  ShieldCheck,
  QrCode,
  BarChart3,
  Layers,
  Mail,
} from 'lucide-react';
import { useHanUp, isMasterEmail } from '../../../context/HanUpContext';
import {
  CorpusLearnerProfile,
  CorpusTopic,
  CorpusSubmission,
  CorpusProficiencyBand,
  SentenceErrorTagCode,
  SentenceAnnotationItem,
  AnalyticRubricScores,
} from '../../../types/corpus';
import {
  SENTENCE_ERROR_TAGS,
  ANALYTIC_RUBRIC_DIMENSIONS,
  applyAutoPiiMasking,
} from '../../../lib/corpus/constants';
import {
  getAllCorpusAdminData,
  saveAdminCorpusReviewToFirestore,
  upsertCorpusTopic,
  getLearnerNotifyEmailByCode,
} from '../../../lib/corpus/db';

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

export default function CorpusAdminWorkstationPage() {
  const { currentUser, firebaseUser, openAuthModal } = useHanUp();

  // All hooks declared unconditionally before any early return
  const [learners, setLearners] = useState<CorpusLearnerProfile[]>([]);
  const [topics, setTopics] = useState<CorpusTopic[]>([]);
  const [submissions, setSubmissions] = useState<CorpusSubmission[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Main Admin Tab: 'review' (문장별 오류 검수) vs 'topics' (12대 주제 & AI 주제 설계) vs 'balance' (말뭉치 균형 현황판)
  const [adminTab, setAdminTab] = useState<'review' | 'topics' | 'balance'>('review');
  const [copiedQrLink, setCopiedQrLink] = useState<boolean>(false);
  const [copiedNativeLink, setCopiedNativeLink] = useState<boolean>(false);
  const [showQrModal, setShowQrModal] = useState<boolean>(false);

  // CSV Export Option: Apply PII Masking ON / OFF (Optional, controlled by Admin)
  const [useMaskedTextInCsv, setUseMaskedTextInCsv] = useState<boolean>(false);

  // Tab 1: Review Workstation States
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'ai_graded_pending_admin' | 'admin_approved'
  >('all');
  const [bandFilter, setBandFilter] = useState<'all' | CorpusProficiencyBand>('all');
  const [speakerFilter, setSpeakerFilter] = useState<'all' | 'L2_LEARNER' | 'L1_NATIVE'>('all');
  const [selectedSubId, setSelectedSubId] = useState<string>('');
  const [editMaskedText, setEditMaskedText] = useState<string>('');
  const [editRubricScores, setEditRubricScores] = useState<AnalyticRubricScores>({
    content_score: 20,
    organization_score: 20,
    vocab_score: 20,
    grammar_score: 20,
    total_score: 80,
  });
  const [editSentences, setEditSentences] = useState<SentenceAnnotationItem[]>([]);
  const [editExpertFeedback, setEditExpertFeedback] = useState<string>('');
  const [isSavingReview, setIsSavingReview] = useState<boolean>(false);
  const [sendEmailOnApprove, setSendEmailOnApprove] = useState<boolean>(true);
  const [manualMailtoHref, setManualMailtoHref] = useState<string | null>(null);

  // Tab 2: AI Topic Designer & New Topic States
  const [newTopicBand, setNewTopicBand] =
    useState<CorpusProficiencyBand>('intermediate');
  const [newTopicGenreLabel, setNewTopicGenreLabel] =
    useState<string>('[찬반·의견]');
  const [newTopicKeyword, setNewTopicKeyword] = useState<string>('');
  const [newTopicTitle, setNewTopicTitle] = useState<string>('');
  const [newTopicIntro, setNewTopicIntro] = useState<string>('');
  const [newTopicQ1, setNewTopicQ1] = useState<string>('');
  const [newTopicQ2, setNewTopicQ2] = useState<string>('');
  const [newTopicQ3, setNewTopicQ3] = useState<string>('');
  const [newTopicMinChars, setNewTopicMinChars] = useState<number>(300);
  const [newTopicMaxChars, setNewTopicMaxChars] = useState<number>(500);
  const [newTopicQuota, setNewTopicQuota] = useState<number>(30);
  const [newTopicAutoClose, setNewTopicAutoClose] = useState<boolean>(true);
  const [isDesigningAiTopic, setIsDesigningAiTopic] = useState<boolean>(false);

  const activeEmail = firebaseUser?.email || currentUser.email || '';
  const isMaster = isMasterEmail(activeEmail);

  const loadAdminData = async () => {
    if (!isMaster) return;
    setIsLoading(true);
    setErrorBanner(null);
    try {
      const data = await getAllCorpusAdminData();
      setLearners(data.learners);
      setTopics(data.topics);
      setSubmissions(data.submissions);

      if (data.submissions.length > 0 && !selectedSubId) {
        selectSubmissionForEdit(data.submissions[0]);
      } else if (selectedSubId) {
        const current = data.submissions.find(
          (s) => s.submission_id === selectedSubId
        );
        if (current) selectSubmissionForEdit(current);
      }
    } catch (err: any) {
      setErrorBanner(
        err?.message || '코퍼스 데이터를 불러오는 중 오류가 발생했습니다.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isMaster) {
      loadAdminData();
    }
  }, [isMaster]);

  const selectSubmissionForEdit = (sub: CorpusSubmission) => {
    setSelectedSubId(sub.submission_id);
    setEditMaskedText(sub.masked_text || applyAutoPiiMasking(sub.raw_text));
    setEditRubricScores(sub.final_rubric_scores || sub.ai_rubric_scores);
    setEditSentences(
      (sub.final_sentences || sub.ai_sentences || []).map((s) => ({
        ...s,
        error_tags: [...(s.error_tags || [])],
      }))
    );
    setEditExpertFeedback(
      sub.expert_overall_feedback || sub.ai_overall_feedback || ''
    );
  };

  // Security Gate (After all hooks!)
  if (!isMaster) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 rounded-3xl bg-white border border-slate-200 shadow-xl text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-slate-900">
          연구책임자(Admin) 전용 한국어 학습자 말뭉치(Corpus) 워크스테이션
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          코퍼스 주제 설정, 문장별 8대 오류 태깅 검수 및 CSV 데이터 추출은 승인된 연구자 계정(
          <strong>ot.helper7@gmail.com</strong>)으로 로그인해야 접근하실 수 있습니다.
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

  // Real-time Summary Counts
  const totalSubmittedCount = submissions.length;
  const aiGradedCount = submissions.length;
  const pendingAdminCount = submissions.filter(
    (s) => s.review_status === 'ai_graded_pending_admin'
  ).length;
  const adminApprovedCount = submissions.filter(
    (s) => s.review_status === 'admin_approved'
  ).length;
  const totalEojeols = submissions.reduce(
    (acc, s) => acc + (s.eojeol_count || 0),
    0
  );
  const totalSentences = submissions.reduce(
    (acc, s) => acc + (s.sentence_count || 0),
    0
  );
  const l1SubmissionsCount = submissions.filter(
    (s) => (s.learner_snapshot.speaker_type || 'L2_LEARNER') === 'L1_NATIVE'
  ).length;
  const l2SubmissionsCount = submissions.length - l1SubmissionsCount;
  const l1LearnersCount = learners.filter(
    (l) => (l.speaker_type || 'L2_LEARNER') === 'L1_NATIVE'
  ).length;
  const l2LearnersCount = learners.length - l1LearnersCount;

  const filteredSubmissions = submissions.filter((s) => {
    if (statusFilter !== 'all' && s.review_status !== statusFilter) return false;
    const sType = s.learner_snapshot.speaker_type || 'L2_LEARNER';
    if (speakerFilter !== 'all' && sType !== speakerFilter) return false;
    if (
      bandFilter !== 'all' &&
      s.topic_snapshot.proficiency_band !== bandFilter
    )
      return false;
    return true;
  });

  const activeSub =
    submissions.find((s) => s.submission_id === selectedSubId) || null;

  // =========================================================================
  // Handlers for Sentence Error Tagging & Admin Review Save
  // =========================================================================
  const handleUpdateRubricDimension = (
    key: keyof Omit<AnalyticRubricScores, 'total_score'>,
    value: number
  ) => {
    const clamped = Math.max(0, Math.min(25, value));
    setEditRubricScores((prev) => {
      const next = { ...prev, [key]: clamped };
      next.total_score =
        next.content_score +
        next.organization_score +
        next.vocab_score +
        next.grammar_score;
      return next;
    });
  };

  const handleToggleSentenceErrorTag = (
    sentenceIdx: number,
    tagCode: SentenceErrorTagCode
  ) => {
    setEditSentences((prev) =>
      prev.map((item, idx) => {
        if (idx !== sentenceIdx) return item;
        const exists = item.error_tags.includes(tagCode);
        const nextTags = exists
          ? item.error_tags.filter((t) => t !== tagCode)
          : [...item.error_tags, tagCode];
        return { ...item, error_tags: nextTags };
      })
    );
  };

  const handleUpdateSentenceField = (
    sentenceIdx: number,
    field:
      | 'minimal_corrected_sentence'
      | 'natural_upgraded_sentence'
      | 'explanation_ko',
    val: string
  ) => {
    setEditSentences((prev) =>
      prev.map((item, idx) =>
        idx === sentenceIdx ? { ...item, [field]: val } : item
      )
    );
  };

  const handleSaveAdminReview = async () => {
    if (!activeSub) return;
    setIsSavingReview(true);
    setErrorBanner(null);
    setSaveNotice(null);
    setManualMailtoHref(null);
    try {
      await saveAdminCorpusReviewToFirestore({
        submissionId: activeSub.submission_id,
        maskedText: editMaskedText,
        finalRubricScores: editRubricScores,
        finalSentences: editSentences,
        expertOverallFeedback: editExpertFeedback,
      });

      const minimalJoined = editSentences
        .map((s) => s.minimal_corrected_sentence.trim())
        .join(' ');
      const naturalJoined = editSentences
        .map((s) => s.natural_upgraded_sentence.trim())
        .join(' ');

      setSubmissions((prev) =>
        prev.map((s) =>
          s.submission_id === activeSub.submission_id
            ? {
                ...s,
                masked_text: editMaskedText,
                final_rubric_scores: editRubricScores,
                final_sentences: editSentences,
                final_minimal_corrected_text: minimalJoined,
                final_natural_upgraded_text: naturalJoined,
                expert_overall_feedback: editExpertFeedback,
                review_status: 'admin_approved',
                admin_reviewed_at: new Date().toISOString(),
              }
            : s
        )
      );

      let emailNoticeSuffix = '';
      if (sendEmailOnApprove) {
        const learnerEmail = await getLearnerNotifyEmailByCode(
          activeSub.learner_code
        );
        if (learnerEmail) {
          const originUrl =
            typeof window !== 'undefined'
              ? `${window.location.origin}/corpus`
              : 'https://hanup-platform.vercel.app/corpus';
          try {
            const mailRes = await fetch('/api/corpus/notify-learner', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                recipientEmail: learnerEmail,
                topicTitle: activeSub.topic_snapshot.title,
                submissionId: activeSub.submission_id,
                totalScore: editRubricScores.total_score,
                expertFeedback: editExpertFeedback,
                portalUrl: originUrl,
              }),
            });
            const mailJson = await mailRes.json();
            if (
              mailJson?.channel === 'resend_email' ||
              mailJson?.channel === 'webhook_email'
            ) {
              emailNoticeSuffix =
                ' ✉️ 학습자 이메일로 [선생님 1:1 첨삭 완료] 알림 메일이 자동 발송되었습니다!';
            } else {
              const mailSubject = encodeURIComponent(
                `[한업 HanUp] 작성하신 한국어 글('${activeSub.topic_snapshot.title}')의 선생님 1:1 첨삭이 완료되었습니다!`
              );
              const mailBody = encodeURIComponent(
                `안녕하세요!\n\n작성하신 한국어 글('${activeSub.topic_snapshot.title}')의 한국어교육 전문가 1:1 첨삭이 완료되었습니다.\n종합 점수: ${editRubricScores.total_score}/100점\n\n아래 링크에서 문장별 교정 내역과 진단 성적표 이미지를 확인해 보세요:\n${originUrl}`
              );
              setManualMailtoHref(
                `mailto:${learnerEmail}?subject=${mailSubject}&body=${mailBody}`
              );
              emailNoticeSuffix =
                ' (자동 메일 발송을 위해 RESEND_API_KEY를 설정하거나, 우측 버튼으로 메일 앱에서 바로 알림을 보낼 수 있습니다)';
            }
          } catch {
            emailNoticeSuffix = ' (이메일 알림 발송 중 일시적 지연이 발생했습니다)';
          }
        } else {
          emailNoticeSuffix =
            ' (※ 이 학습자는 알림용 이메일이 등록되지 않아 화면에만 즉시 반영되었습니다)';
        }
      }

      setSaveNotice(
        `✅ [${activeSub.submission_id} / 학습자 ${activeSub.learner_code}] 문장별 오류 주석 및 최종 첨삭이 저장되었습니다!${emailNoticeSuffix}`
      );
    } catch (err: any) {
      setErrorBanner(err?.message || '검수 저장 중 오류가 발생했습니다.');
    } finally {
      setIsSavingReview(false);
    }
  };

  // =========================================================================
  // Handlers for Topic Management (ON/OFF Toggle, Quota, AI Topic Designer)
  // =========================================================================
  const handleToggleTopicActive = async (topic: CorpusTopic) => {
    const updated: CorpusTopic = {
      ...topic,
      is_active: !topic.is_active,
      updated_at: new Date().toISOString(),
    };
    try {
      await upsertCorpusTopic(updated);
      setTopics((prev) =>
        prev.map((t) => (t.topic_id === topic.topic_id ? updated : t))
      );
    } catch (err: any) {
      setErrorBanner(err?.message || '주제 노출 상태 변경에 실패했습니다.');
    }
  };

  const handleToggleTopicAutoClose = async (topic: CorpusTopic) => {
    const updated: CorpusTopic = {
      ...topic,
      auto_close_on_quota: !topic.auto_close_on_quota,
      updated_at: new Date().toISOString(),
    };
    try {
      await upsertCorpusTopic(updated);
      setTopics((prev) =>
        prev.map((t) => (t.topic_id === topic.topic_id ? updated : t))
      );
    } catch (err: any) {
      setErrorBanner(err?.message || '자동 마감 설정 변경에 실패했습니다.');
    }
  };

  const handleUpdateTopicQuota = async (topic: CorpusTopic, newQuota: number) => {
    const updated: CorpusTopic = {
      ...topic,
      target_quota: Math.max(1, newQuota),
      updated_at: new Date().toISOString(),
    };
    try {
      await upsertCorpusTopic(updated);
      setTopics((prev) =>
        prev.map((t) => (t.topic_id === topic.topic_id ? updated : t))
      );
    } catch (err: any) {
      setErrorBanner(err?.message || '목표 편수 변경에 실패했습니다.');
    }
  };

  const handleAiDesignTopic = async () => {
    if (!newTopicKeyword.trim()) return;
    setIsDesigningAiTopic(true);
    setErrorBanner(null);
    try {
      const res = await fetch('/api/corpus/design-topic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          proficiencyBand: newTopicBand,
          genreLabel: newTopicGenreLabel,
          keyword: newTopicKeyword,
        }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setNewTopicTitle(json.data.title || '');
        setNewTopicIntro(json.data.context_intro || '');
        setNewTopicQ1(json.data.guiding_questions?.[0] || '');
        setNewTopicQ2(json.data.guiding_questions?.[1] || '');
        setNewTopicQ3(json.data.guiding_questions?.[2] || '');
        setNewTopicMinChars(json.data.min_chars || 300);
        setNewTopicMaxChars(json.data.max_chars || 500);
      }
    } catch (err: any) {
      setErrorBanner(err?.message || 'AI 주제 설계 중 오류가 발생했습니다.');
    } finally {
      setIsDesigningAiTopic(false);
    }
  };

  const handleAddNewTopicToPool = async () => {
    if (!newTopicTitle.trim() || !newTopicIntro.trim() || !newTopicQ1.trim()) {
      setErrorBanner('새 주제의 제목, 2줄 도입 맥락, 하위 질문 3개를 모두 입력해 주세요.');
      return;
    }

    const prefix =
      newTopicBand === 'beginner'
        ? 'beg'
        : newTopicBand === 'intermediate'
        ? 'int'
        : 'adv';
    const newTopic: CorpusTopic = {
      topic_id: `topic_${prefix}_custom_${Date.now()}`,
      proficiency_band: newTopicBand,
      target_levels_label:
        newTopicBand === 'beginner'
          ? '초급 (1~2급)'
          : newTopicBand === 'intermediate'
          ? '중급 (3~4급)'
          : '고급 (5~6급)',
      genre:
        newTopicBand === 'advanced'
          ? 'academic_argument'
          : 'opinion_pros_cons',
      genre_label: newTopicGenreLabel,
      title: newTopicTitle.trim(),
      context_intro: newTopicIntro.trim(),
      guiding_questions: [
        newTopicQ1.trim(),
        newTopicQ2.trim() || '이에 대한 구체적인 이유나 사례는 무엇입니까?',
        newTopicQ3.trim() || '앞으로의 계획이나 자신의 생각을 정리해 쓰십시오.',
      ],
      min_chars: newTopicMinChars,
      max_chars: newTopicMaxChars,
      target_quota: newTopicQuota,
      current_count: 0,
      is_active: true,
      auto_close_on_quota: newTopicAutoClose,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      await upsertCorpusTopic(newTopic);
      setTopics((prev) => [...prev, newTopic]);
      setNewTopicKeyword('');
      setNewTopicTitle('');
      setNewTopicIntro('');
      setNewTopicQ1('');
      setNewTopicQ2('');
      setNewTopicQ3('');
      setSaveNotice(`✅ 새 주제 [${newTopic.title}]가 주제 풀에 추가되었습니다!`);
      setTimeout(() => setSaveNotice(null), 3500);
    } catch (err: any) {
      setErrorBanner(err?.message || '새 주제 등록 중 오류가 발생했습니다.');
    }
  };

  // =========================================================================
  // CSV Export 1: 문서(Essay) 단위 통합 코퍼스 CSV (비식별화 마스킹 ON/OFF 반영)
  // =========================================================================
  const handleExportEssayLevelCsv = () => {
    const header = [
      'submission_id',
      'learner_code',
      'speaker_type',
      'submission_seq',
      'review_status',
      'submitted_at',
      'admin_reviewed_at',
      'age_group_or_birth',
      'nationality_code',
      'nationality_label',
      'native_language',
      'topik_level',
      'topik_status',
      'proficiency_band',
      'study_duration_months',
      'residence_region',
      'learning_context',
      'learning_purpose',
      'l1_education_level',
      'l1_major_field',
      'topic_id',
      'topic_genre_label',
      'topic_title',
      'char_count',
      'eojeol_count',
      'sentence_count',
      'hangul_ratio',
      'planning_time_sec',
      'active_writing_sec',
      'focus_lost_count',
      'focus_lost_duration_sec',
      'backspace_count',
      'paste_blocked_count',
      'device_type',
      'reference_used_self_report',
      'final_total_score',
      'final_content_score',
      'final_organization_score',
      'final_vocab_score',
      'final_grammar_score',
      'ai_total_score',
      'ai_model_used',
      ...SENTENCE_ERROR_TAGS.map((t) => `err_${t.code}_count`),
      useMaskedTextInCsv ? 'learner_text_masked' : 'learner_text_raw',
      'final_minimal_corrected_text',
      'final_natural_upgraded_text',
      'expert_overall_feedback',
    ];

    const sorted = [...submissions].sort((a, b) => {
      const cmp = a.learner_code.localeCompare(b.learner_code);
      if (cmp !== 0) return cmp;
      return a.submission_seq - b.submission_seq;
    });

    const rows: string[][] = [header];
    sorted.forEach((s) => {
      const tagCounts: Record<SentenceErrorTagCode, number> = {
        ORT: 0,
        PRT: 0,
        END: 0,
        LEX: 0,
        SYN: 0,
        HON: 0,
        DSC: 0,
        L1: 0,
      };
      (s.final_sentences || []).forEach((sent) => {
        (sent.error_tags || []).forEach((code) => {
          if (tagCounts[code] !== undefined) {
            tagCounts[code] += 1;
          }
        });
      });

      const essayBody = useMaskedTextInCsv
        ? s.masked_text || applyAutoPiiMasking(s.raw_text)
        : s.raw_text;

      const speakerTypeVal = s.learner_snapshot.speaker_type || 'L2_LEARNER';
      const topikStatusVal =
        speakerTypeVal === 'L1_NATIVE'
          ? 'NATIVE'
          : s.learner_snapshot.topik_status_label || `${s.learner_snapshot.topik_level}급`;

      rows.push([
        s.submission_id,
        s.learner_code,
        speakerTypeVal,
        String(s.submission_seq),
        s.review_status,
        s.submitted_at,
        s.admin_reviewed_at || '',
        s.learner_snapshot.age_group_or_birth,
        s.learner_snapshot.nationality_code,
        s.learner_snapshot.nationality_label,
        s.learner_snapshot.native_language,
        speakerTypeVal === 'L1_NATIVE' ? 'NATIVE' : String(s.learner_snapshot.topik_level),
        topikStatusVal,
        s.learner_snapshot.proficiency_band,
        String(s.learner_snapshot.study_duration_months),
        s.learner_snapshot.residence_region,
        s.learner_snapshot.learning_context,
        s.learner_snapshot.learning_purpose,
        s.learner_snapshot.education_level || '',
        s.learner_snapshot.major_field || '',
        s.topic_id,
        s.topic_snapshot.genre_label,
        s.topic_snapshot.title,
        String(s.char_count),
        String(s.eojeol_count),
        String(s.sentence_count),
        String(s.hangul_ratio),
        String(s.process_metrics.planning_time_sec),
        String(s.process_metrics.active_writing_sec),
        String(s.process_metrics.focus_lost_count),
        String(s.process_metrics.focus_lost_duration_sec),
        String(s.process_metrics.backspace_count),
        String(s.process_metrics.paste_blocked_count),
        s.process_metrics.device_type,
        s.process_metrics.reference_used_self_report,
        String(s.final_rubric_scores.total_score),
        String(s.final_rubric_scores.content_score),
        String(s.final_rubric_scores.organization_score),
        String(s.final_rubric_scores.vocab_score),
        String(s.final_rubric_scores.grammar_score),
        String(s.ai_rubric_scores.total_score),
        s.ai_model_used,
        ...SENTENCE_ERROR_TAGS.map((t) => String(tagCounts[t.code])),
        essayBody,
        s.final_minimal_corrected_text,
        s.final_natural_upgraded_text,
        s.expert_overall_feedback,
      ]);
    });

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const maskTag = useMaskedTextInCsv ? 'MASKED' : 'RAW';
    downloadUtf8BomCsv(
      `hanup_corpus_1_essays_${maskTag}_${dateTag}.csv`,
      rows
    );
  };

  // =========================================================================
  // CSV Export 2: 문장(Sentence) 단위 오류 주석 코퍼스 CSV
  // =========================================================================
  const handleExportSentenceLevelCsv = () => {
    const header = [
      'submission_id',
      'learner_code',
      'speaker_type',
      'submission_seq',
      'nationality_code',
      'native_language',
      'topik_level',
      'proficiency_band',
      'topic_id',
      'topic_title',
      'review_status',
      'sentence_index',
      'original_sentence',
      'minimal_corrected_sentence',
      'natural_upgraded_sentence',
      'error_tags',
      'error_count',
      'explanation_ko',
    ];

    const sorted = [...submissions].sort((a, b) => {
      const cmp = a.learner_code.localeCompare(b.learner_code);
      if (cmp !== 0) return cmp;
      return a.submission_seq - b.submission_seq;
    });

    const rows: string[][] = [header];
    sorted.forEach((s) => {
      const speakerTypeVal = s.learner_snapshot.speaker_type || 'L2_LEARNER';
      (s.final_sentences || []).forEach((sent) => {
        const origSent = useMaskedTextInCsv
          ? applyAutoPiiMasking(sent.original_sentence)
          : sent.original_sentence;
        const minSent = useMaskedTextInCsv
          ? applyAutoPiiMasking(sent.minimal_corrected_sentence)
          : sent.minimal_corrected_sentence;
        const natSent = useMaskedTextInCsv
          ? applyAutoPiiMasking(sent.natural_upgraded_sentence)
          : sent.natural_upgraded_sentence;

        rows.push([
          s.submission_id,
          s.learner_code,
          speakerTypeVal,
          String(s.submission_seq),
          s.learner_snapshot.nationality_code,
          s.learner_snapshot.native_language,
          speakerTypeVal === 'L1_NATIVE' ? 'NATIVE' : String(s.learner_snapshot.topik_level),
          s.learner_snapshot.proficiency_band,
          s.topic_id,
          s.topic_snapshot.title,
          s.review_status,
          String(sent.sentence_index),
          origSent,
          minSent,
          natSent,
          (sent.error_tags || []).join(';'),
          String((sent.error_tags || []).length),
          sent.explanation_ko || '',
        ]);
      });
    });

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const maskTag = useMaskedTextInCsv ? 'MASKED' : 'RAW';
    downloadUtf8BomCsv(
      `hanup_corpus_2_sentences_annotation_${maskTag}_${dateTag}.csv`,
      rows
    );
  };

  const portalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/corpus`
      : 'https://hanup-platform.vercel.app/corpus';
  const learnerPortalUrl = `${portalUrl}?mode=learner`;
  const nativePortalUrl = `${portalUrl}?mode=native`;

  /**
   * Download high-resolution print-ready PNG QR card with centered "유학생" or "한국인" badge
   * Uses QR ECC Level H (30% error recovery) so center badge scans reliably on all phones!
   */
  const handleDownloadLabeledQrPng = (
    targetUrl: string,
    centerLabel: '유학생' | '한국인',
    accentHex: string,
    titleLine: string,
    subtitleLine: string
  ) => {
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=420x420&ecc=H&margin=12&data=${encodeURIComponent(
      targetUrl
    )}`;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const W = 600;
      const H = 740;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Card background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Top colored header strip
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, 118);

      // Header text
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '900 28px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillText(titleLine, W / 2, 54);
      ctx.font = '600 16px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillText(subtitleLine, W / 2, 88);

      // Draw ECC-H QR code centered
      const qrSize = 420;
      const qrX = (W - qrSize) / 2;
      const qrY = 152;
      ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

      // Draw crisp centered pill badge (covers ~18% width, well inside 30% ECC-H recovery tolerance)
      const badgeW = 104;
      const badgeH = 44;
      const badgeX = W / 2 - badgeW / 2;
      const badgeY = qrY + qrSize / 2 - badgeH / 2;

      // Outer white quiet ring
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(badgeX - 6, badgeY - 6, badgeW + 12, badgeH + 12, 14);
      ctx.fill();

      // Colored pill background
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 10);
      ctx.fill();

      // Center label text ("유학생" or "한국인")
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(centerLabel, W / 2, badgeY + badgeH / 2 + 1);

      // Footer URL & scan note
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 18px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillText('📱 카메라로 스캔하여 바로 글쓰기 참여', W / 2, 622);

      ctx.fillStyle = accentHex;
      ctx.font = '600 15px monospace';
      ctx.fillText(targetUrl, W / 2, 660);

      ctx.fillStyle = '#64748b';
      ctx.font = '500 13px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.fillText('한업(HanUp) 한국어 대조 말뭉치 학술 연구 포털 · 익명 보장', W / 2, 702);

      const link = document.createElement('a');
      link.download = `hanup_corpus_QR_${centerLabel}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.onerror = () => {
      window.open(qrSrc, '_blank');
    };
    img.src = qrSrc;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 1. Top Header & Real-time Status Bar */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-amber-300 text-xs font-black">
              <Database className="w-3.5 h-3.5" />
              <span>한국어 학습자 작문 말뭉치(Corpus) 연구자 워크스테이션 · /admin/corpus</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              제출 완료 {totalSubmittedCount}건 / AI 채점 완료 {aiGradedCount}건 /{' '}
              <span className="text-amber-300">
                관리자 확인 대기중 {pendingAdminCount}건
              </span>{' '}
              <span className="text-sm text-emerald-400 font-bold">
                (검수 완료 {adminApprovedCount}건)
              </span>
            </h1>
            <p className="text-xs text-slate-300">
              누적 참여자 <strong>{learners.length}명</strong> (L2 학습자{' '}
              <strong className="text-indigo-300">{l2LearnersCount}명·{l2SubmissionsCount}편</strong> /{' '}
              🇰🇷 L1 한국인 비교군{' '}
              <strong className="text-emerald-300">{l1LearnersCount}명·{l1SubmissionsCount}편</strong>) · 누적 말뭉치 규모{' '}
              <strong>{totalEojeols.toLocaleString()}어절</strong> ({totalSentences.toLocaleString()}문장)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowQrModal((prev) => !prev)}
              className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>배포용 QR 코드 (유학생 / 한국인)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(learnerPortalUrl);
                setCopiedQrLink(true);
                setTimeout(() => setCopiedQrLink(false), 2000);
              }}
              className="px-3.5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedQrLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>유학생 링크 복사됨!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-indigo-300" />
                  <span>🌏 유학생 링크 복사</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(nativePortalUrl);
                setCopiedNativeLink(true);
                setTimeout(() => setCopiedNativeLink(false), 2000);
              }}
              className="px-3.5 py-2.5 rounded-2xl bg-emerald-600/80 hover:bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedNativeLink ? (
                <>
                  <Check className="w-4 h-4 text-amber-300" />
                  <span>한국인 링크 복사됨!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-emerald-200" />
                  <span>🇰🇷 한국인 링크 복사</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={loadAdminData}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
              />
              <span>새로고침</span>
            </button>
          </div>
        </div>

        {/* Dual QR Code Expandable Box (ECC Level H + Centered "유학생" / "한국인" Badge) */}
        {showQrModal && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white text-slate-900 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <div className="font-black text-base text-slate-900">
                  배포용 고인식 QR 코드 2종 (ECC Level H 30% 복원 적용)
                </div>
                <p className="text-xs text-slate-500">
                  중앙에 <strong>[유학생]</strong> / <strong>[한국인]</strong> 표기가 들어가도 아이폰·갤럭시·위챗·카톡 카메라에서 즉시 인식되도록 오류 복원 최고 등급(H)으로 생성됩니다.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs shrink-0 cursor-pointer"
              >
                QR 닫기
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* 1. 유학생용 QR 카드 */}
              <div className="p-4 rounded-2xl bg-indigo-50/60 border-2 border-indigo-200 flex flex-col sm:flex-row items-center gap-4">
                <div className="relative w-36 h-36 rounded-2xl border-2 border-indigo-300 p-1.5 bg-white shrink-0 shadow-xs">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=280x280&ecc=H&margin=8&data=${encodeURIComponent(
                      learnerPortalUrl
                    )}`}
                    alt="유학생용 코퍼스 QR 코드"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white font-black text-[11px] ring-2 ring-white shadow-sm tracking-tight">
                      유학생
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-xs flex-1 min-w-0">
                  <div className="font-black text-sm text-indigo-950">
                    🌏 유학생(외국인 학습자 · L2) 전용 QR
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    스캔 시 <strong>한국어 학습자(L2)</strong> 탭이 자동 선택되며, 급수별 맞춤 주제와 무료 AI + 전문가 1:1 첨삭 화면으로 연결됩니다.
                  </p>
                  <div className="font-mono text-[11px] font-bold text-indigo-700 truncate">
                    {learnerPortalUrl}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadLabeledQrPng(
                          learnerPortalUrl,
                          '유학생',
                          '#4f46e5',
                          '🌏 한국어 글쓰기 무료 AI·전문가 첨삭',
                          '외국인 유학생 · 한국어 학습자(L2) 전용 참여 QR'
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[11px] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>유학생 QR 이미지 저장 (PNG)</span>
                    </button>
                    <Link
                      href="/corpus?mode=learner"
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 font-black text-[11px] inline-flex items-center gap-1"
                    >
                      <span>열기</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* 2. 한국인용 QR 카드 */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border-2 border-emerald-200 flex flex-col sm:flex-row items-center gap-4">
                <div className="relative w-36 h-36 rounded-2xl border-2 border-emerald-300 p-1.5 bg-white shrink-0 shadow-xs">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=280x280&ecc=H&margin=8&data=${encodeURIComponent(
                      nativePortalUrl
                    )}`}
                    alt="한국인용 코퍼스 QR 코드"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white font-black text-[11px] ring-2 ring-white shadow-sm tracking-tight">
                      한국인
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-xs flex-1 min-w-0">
                  <div className="font-black text-sm text-emerald-950">
                    🇰🇷 한국인(모어 화자 비교군 · L1) 전용 QR
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    스캔 시 <strong>한국어 모어 화자(L1)</strong> 탭이 자동 선택되며, 중·고급 주제 우선 배정 및 문체·논리력 정밀 진단 리포트로 연결됩니다.
                  </p>
                  <div className="font-mono text-[11px] font-bold text-emerald-700 truncate">
                    {nativePortalUrl}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadLabeledQrPng(
                          nativePortalUrl,
                          '한국인',
                          '#059669',
                          '🇰🇷 3분 글쓰기 문체·논리력 정밀 진단',
                          '한국어 모어 화자(L1 비교군) 학술 연구 참여 QR'
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[11px] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>한국인 QR 이미지 저장 (PNG)</span>
                    </button>
                    <Link
                      href="/corpus?mode=native"
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-700 font-black text-[11px] inline-flex items-center gap-1"
                    >
                      <span>열기</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sub-navigation Tabs & CSV Export Bar */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              {
                id: 'review' as const,
                label: `📝 문장별 오류 태깅 & 첨삭 검수 (대기 ${pendingAdminCount}건)`,
                icon: Layers,
              },
              {
                id: 'topics' as const,
                label: `📚 12대 표준 주제 ON/OFF · Quota · AI 주제 설계 (${topics.length}개)`,
                icon: BookOpen,
              },
              {
                id: 'balance' as const,
                label: '📊 국적·급수·오류별 말뭉치 균형 현황판',
                icon: BarChart3,
              },
            ].map((t) => {
              const Icon = t.icon;
              const active = adminTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAdminTab(t.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* CSV Export Controls with Optional PII Masking Toggle */}
          <div className="flex flex-wrap items-center gap-2.5 bg-white/10 p-2 rounded-2xl">
            <label className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 px-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={useMaskedTextInCsv}
                onChange={(e) => setUseMaskedTextInCsv(e.target.checked)}
                className="w-4 h-4 accent-amber-400 rounded"
              />
              <span>본문 내 개인정보 비식별화 마스킹 적용</span>
            </label>

            <button
              type="button"
              onClick={handleExportEssayLevelCsv}
              className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>① 문서(Essay) 단위 통합 CSV</span>
            </button>

            <button
              type="button"
              onClick={handleExportSentenceLevelCsv}
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>② 문장(Sentence) 단위 오류 주석 CSV</span>
            </button>
          </div>
        </div>
      </div>

      {errorBanner && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorBanner(null)}
            className="text-rose-600 font-black"
          >
            ✕
          </button>
        </div>
      )}

      {saveNotice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-black flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{saveNotice}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {manualMailtoHref && (
              <a
                href={manualMailtoHref}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs inline-flex items-center gap-1.5 shadow-xs"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>메일 앱으로 바로 알림 보내기</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setSaveNotice(null);
                setManualMailtoHref(null);
              }}
              className="text-emerald-700 hover:text-emerald-900 px-2"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 1: SENTENCE-BY-SENTENCE 8-ERROR ANNOTATION WORKSTATION        */}
      {/* ================================================================= */}
      {adminTab === 'review' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (4 cols): Submissions Queue */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 space-y-4 shadow-xs">
            <div className="space-y-2 border-b border-slate-100 pb-3">
              <div className="text-sm font-black text-slate-900">
                제출된 작문 목록 ({filteredSubmissions.length}건)
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  { id: 'all' as const, label: `전체 (${submissions.length})` },
                  {
                    id: 'ai_graded_pending_admin' as const,
                    label: `검수 대기 (${pendingAdminCount})`,
                  },
                  {
                    id: 'admin_approved' as const,
                    label: `검수 완료 (${adminApprovedCount})`,
                  },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`px-2.5 py-1 rounded-lg font-black cursor-pointer ${
                      statusFilter === f.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  { id: 'all' as const, label: `전체 화자 (${submissions.length})` },
                  { id: 'L2_LEARNER' as const, label: `🌏 L2 학습자 (${l2SubmissionsCount})` },
                  { id: 'L1_NATIVE' as const, label: `🇰🇷 L1 한국인 (${l1SubmissionsCount})` },
                ].map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSpeakerFilter(sp.id)}
                    className={`px-2.5 py-1 rounded-lg font-black cursor-pointer ${
                      speakerFilter === sp.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  { id: 'all' as const, label: '전 급수' },
                  { id: 'beginner' as const, label: '초급(1~2급)' },
                  { id: 'intermediate' as const, label: '중급(3~4급)' },
                  { id: 'advanced' as const, label: '고급(5~6급)' },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBandFilter(b.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      bandFilter === b.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[680px] overflow-y-auto space-y-2 pr-1">
              {filteredSubmissions.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  조건에 해당하는 제출 작문이 없습니다.
                </div>
              ) : (
                filteredSubmissions.map((sub) => {
                  const isSelected = sub.submission_id === selectedSubId;
                  const isApproved = sub.review_status === 'admin_approved';
                  return (
                    <button
                      key={sub.submission_id}
                      type="button"
                      onClick={() => selectSubmissionForEdit(sub)}
                      className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-black">
                        <span className="font-mono">
                          {sub.learner_code} (#{sub.submission_seq}회차)
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] ${
                            isApproved
                              ? isSelected
                                ? 'bg-amber-300 text-slate-950'
                                : 'bg-emerald-100 text-emerald-800'
                              : isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {isApproved ? '✓ 검수 완료' : '⏳ 검수 대기'}
                        </span>
                      </div>
                      <div className="text-xs font-black truncate">
                        {sub.topic_snapshot.title}
                      </div>
                      <div className="text-[11px] opacity-80 flex items-center justify-between">
                        <span>
                          {(sub.learner_snapshot.speaker_type || 'L2_LEARNER') === 'L1_NATIVE'
                            ? '🇰🇷 L1 한국인 비교군 · NATIVE'
                            : `${sub.learner_snapshot.nationality_label} · TOPIK ${sub.learner_snapshot.topik_level}급`}
                        </span>
                        <span>
                          {sub.char_count}자 ({sub.sentence_count}문장)
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column (8 cols): Sentence Annotation & Rubric Editor */}
          <div className="lg:col-span-8 space-y-5">
            {!activeSub ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-xs text-slate-400">
                좌측 목록에서 검수할 작문을 선택해 주세요.
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6 shadow-xs">
                {/* Header & Process Metrics Bar */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-black font-mono">
                        {activeSub.submission_id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-900 font-black font-mono">
                        학습자: {activeSub.learner_code} ({activeSub.submission_seq}번째 글)
                      </span>
                      <span className="text-slate-600 font-bold">
                        {activeSub.learner_snapshot.nationality_label} · 모국어:{' '}
                        {activeSub.learner_snapshot.native_language} · TOPIK{' '}
                        {activeSub.learner_snapshot.topik_level}급 · 학습{' '}
                        {activeSub.learner_snapshot.study_duration_months}개월
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900">
                      {activeSub.topic_snapshot.genre_label}{' '}
                      {activeSub.topic_snapshot.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveAdminReview}
                    disabled={isSavingReview}
                    className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs inline-flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>
                      {isSavingReview
                        ? '저장 중...'
                        : '검수 승인 완료 및 학습자 화면 반영'}
                    </span>
                  </button>
                </div>

                {/* 6 Writing Process Metrics Telemetry Box */}
                <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
                  <div className="text-[11px] font-black text-amber-300 uppercase">
                    백그라운드 자동 수집된 작문 과정(Process) 6대 행동 지표
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300">① 초기 계획 시간</div>
                      <div className="font-black text-sm">
                        {activeSub.process_metrics.planning_time_sec}초
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300">② 순수 작성 시간</div>
                      <div className="font-black text-sm">
                        {activeSub.process_metrics.active_writing_sec}초
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300">③ 다른 창 이탈 횟수</div>
                      <div className="font-black text-sm text-amber-300">
                        {activeSub.process_metrics.focus_lost_count}회
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300">④ 다른 창 체류 시간</div>
                      <div className="font-black text-sm text-amber-300">
                        {activeSub.process_metrics.focus_lost_duration_sec}초
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300">⑤ 백스페이스(수정)</div>
                      <div className="font-black text-sm">
                        {activeSub.process_metrics.backspace_count}회
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300">⑥ 붙여넣기 차단 시도</div>
                      <div className="font-black text-sm text-rose-300">
                        {activeSub.process_metrics.paste_blocked_count}회
                      </div>
                    </div>
                  </div>
                </div>

                {/* Raw Text vs Optional De-identified Masked Text Editor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-black text-slate-700 flex items-center justify-between">
                      <span>학습자 제출 원문 (Raw Text)</span>
                      <span>
                        {activeSub.char_count}자 / {activeSub.eojeol_count}어절
                      </span>
                    </div>
                    <p className="text-slate-800 whitespace-pre-wrap leading-relaxed">
                      {activeSub.raw_text}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-indigo-950">
                        비식별화 마스킹 본문 (선택 적용용)
                      </span>
                      <div className="flex items-center gap-1">
                        {(['[이름]', '[학교명]', '[지역명]'] as const).map(
                          (tok) => (
                            <button
                              key={tok}
                              type="button"
                              onClick={() =>
                                setEditMaskedText((prev) => `${prev} ${tok}`)
                              }
                              className="px-2 py-0.5 rounded bg-white border border-indigo-200 text-[10px] font-black text-indigo-700 cursor-pointer"
                            >
                              +{tok}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                    <textarea
                      rows={5}
                      value={editMaskedText}
                      onChange={(e) => setEditMaskedText(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-indigo-200 bg-white text-xs text-slate-900 leading-relaxed"
                    />
                  </div>
                </div>

                {/* 4-Dimension Analytic Rubric Score Adjuster */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">
                      4대 영역 분석적 채점 루브릭 검수 (각 0~25점 · 총점{' '}
                      <strong className="text-indigo-600">
                        {editRubricScores.total_score}/100점
                      </strong>
                      )
                    </span>
                    <span className="text-[11px] text-slate-500">
                      AI 1차 채점 총점: {activeSub.ai_rubric_scores.total_score}점
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                    {ANALYTIC_RUBRIC_DIMENSIONS.map((dim) => (
                      <div
                        key={dim.key}
                        className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5"
                      >
                        <label className="font-black text-slate-700 block text-[11px]">
                          {dim.title}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={0}
                            max={25}
                            value={editRubricScores[dim.key]}
                            onChange={(e) =>
                              handleUpdateRubricDimension(
                                dim.key,
                                Number(e.target.value)
                              )
                            }
                            className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 font-black text-indigo-700 text-sm"
                          />
                          <span className="text-slate-400 font-bold">/ 25점</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sentence-by-Sentence 8 Error Tagging & Minimal/Natural Dual Correction */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900">
                      문장 단위 8대 오류 주석 태깅 & 이중 교정문 검수 (총{' '}
                      {editSentences.length}문장)
                    </h3>
                    <span className="text-[11px] text-slate-500">
                      태그 클릭 시 즉시 ON/OFF 전환
                    </span>
                  </div>

                  <div className="space-y-4">
                    {editSentences.map((sent, idx) => (
                      <div
                        key={sent.sentence_index}
                        className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-black">
                            문장 S{sent.sentence_index}
                          </span>
                          {/* 8 Error Tag Toggle Pills */}
                          <div className="flex flex-wrap gap-1">
                            {SENTENCE_ERROR_TAGS.map((tag) => {
                              const active = sent.error_tags.includes(tag.code);
                              return (
                                <button
                                  key={tag.code}
                                  type="button"
                                  onClick={() =>
                                    handleToggleSentenceErrorTag(idx, tag.code)
                                  }
                                  title={tag.desc}
                                  className={`px-2 py-1 rounded-lg border text-[11px] font-black transition-all cursor-pointer ${
                                    active
                                      ? 'bg-rose-600 border-rose-600 text-white shadow-2xs'
                                      : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100'
                                  }`}
                                >
                                  {tag.code} ({tag.shortLabel})
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold">
                          <span className="text-slate-400 mr-2">[학습자 원문]</span>
                          {sent.original_sentence}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[11px] font-black text-amber-900 block">
                              ① 코퍼스 연구용 최소 문법 교정문 (Minimal Correction)
                            </label>
                            <input
                              type="text"
                              value={sent.minimal_corrected_sentence}
                              onChange={(e) =>
                                handleUpdateSentenceField(
                                  idx,
                                  'minimal_corrected_sentence',
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/40 text-slate-900 font-medium"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[11px] font-black text-indigo-900 block">
                              ② 학생 교육용 자연스러운 표현 추천 (Natural Upgrade)
                            </label>
                            <input
                              type="text"
                              value={sent.natural_upgraded_sentence}
                              onChange={(e) =>
                                handleUpdateSentenceField(
                                  idx,
                                  'natural_upgraded_sentence',
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50/40 text-slate-900 font-medium"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-slate-600 block">
                            학생에게 보여줄 문장 첨삭 설명
                          </label>
                          <input
                            type="text"
                            value={sent.explanation_ko}
                            onChange={(e) =>
                              handleUpdateSentenceField(
                                idx,
                                'explanation_ko',
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overall Expert Feedback */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <label className="text-xs font-black text-slate-900 block">
                    전문가 선생님 종합 첨삭 코멘트 (학생 재접속 시 상단에 표시)
                  </label>
                  <textarea
                    rows={3}
                    value={editExpertFeedback}
                    onChange={(e) => setEditExpertFeedback(e.target.value)}
                    className="w-full p-3.5 rounded-2xl border border-slate-300 text-xs text-slate-900 leading-relaxed"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={sendEmailOnApprove}
                      onChange={(e) => setSendEmailOnApprove(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 rounded"
                    />
                    <Mail className="w-3.5 h-3.5 text-indigo-600" />
                    <span>
                      검수 승인 완료 시 학습자 이메일로 <strong>[1:1 첨삭 도착 알림]</strong> 자동 발송
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={handleSaveAdminReview}
                    disabled={isSavingReview}
                    className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>
                      {isSavingReview
                        ? '검수 결과 저장 중...'
                        : '이 작문 검수 승인 완료 및 말뭉치 확정 저장'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: 12 STANDARD TOPICS ON/OFF, QUOTA & AI TOPIC DESIGNER       */}
      {/* ================================================================= */}
      {adminTab === 'topics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left (7 cols): Topic Pool List with ON/OFF & Quota Controls */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-black text-slate-900">
                급수별 표준 코퍼스 주제 풀 ({topics.length}개)
              </h2>
              <span className="text-xs text-slate-500">
                수동 노출 ON/OFF 및 목표 편수 자동 마감 제어
              </span>
            </div>

            <div className="space-y-3">
              {topics.map((t) => {
                const progressPct = Math.min(
                  100,
                  Math.round((t.current_count / Math.max(1, t.target_quota)) * 100)
                );
                return (
                  <div
                    key={t.topic_id}
                    className={`p-4 rounded-2xl border transition-all space-y-2.5 text-xs ${
                      t.is_active
                        ? 'bg-white border-slate-200'
                        : 'bg-slate-100/80 border-slate-200 opacity-75'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg font-black text-[11px] ${
                            t.proficiency_band === 'beginner'
                              ? 'bg-emerald-100 text-emerald-800'
                              : t.proficiency_band === 'intermediate'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {t.target_levels_label}
                        </span>
                        <span className="font-bold text-slate-500">
                          {t.genre_label}
                        </span>
                        <span className="text-slate-400">
                          ({t.min_chars}~{t.max_chars}자)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleTopicActive(t)}
                          className={`px-3 py-1 rounded-xl font-black text-[11px] cursor-pointer ${
                            t.is_active
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-300 text-slate-700'
                          }`}
                        >
                          {t.is_active ? '● 노출 ON' : '○ 노출 OFF (숨김)'}
                        </button>
                      </div>
                    </div>

                    <div className="text-sm font-black text-slate-900">
                      {t.title}
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      {t.context_intro}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-indigo-700">
                          수집 현황: {t.current_count}편
                        </span>
                        <span className="text-slate-400">/ 목표</span>
                        <input
                          type="number"
                          min={1}
                          max={1000}
                          value={t.target_quota}
                          onChange={(e) =>
                            handleUpdateTopicQuota(t, Number(e.target.value))
                          }
                          className="w-16 px-2 py-1 rounded-lg border border-slate-300 font-black text-center"
                        />
                        <span className="text-slate-500">편 ({progressPct}%)</span>
                      </div>

                      <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={t.auto_close_on_quota}
                          onChange={() => handleToggleTopicAutoClose(t)}
                          className="w-3.5 h-3.5 accent-indigo-600 rounded"
                        />
                        <span>목표 편수 도달 시 자동 노출 OFF</span>
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right (5 cols): [✨ AI 코퍼스 주제·지시문 자동 설계] */}
          <div className="lg:col-span-5 bg-gradient-to-b from-indigo-950 to-slate-900 text-white rounded-3xl p-6 space-y-4 shadow-lg">
            <div className="space-y-1 border-b border-white/10 pb-3">
              <span className="text-[10px] font-black text-amber-400 uppercase">
                AI CORPUS TOPIC DESIGNER
              </span>
              <h3 className="text-base font-black flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>✨ AI 코퍼스 주제·지시문 자동 설계</span>
              </h3>
              <p className="text-[11px] text-indigo-200 leading-relaxed">
                목표 급수와 키워드를 입력하면 해당 급수의 어휘·문법 난이도에 맞춘 [2줄 맥락 도입 + 3개 하위 질문 가이드] 표준 주제를 자동 설계합니다.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-indigo-200 block">
                    목표 급수 수준
                  </label>
                  <select
                    value={newTopicBand}
                    onChange={(e) => {
                      const band = e.target.value as CorpusProficiencyBand;
                      setNewTopicBand(band);
                      setNewTopicMinChars(
                        band === 'beginner'
                          ? 150
                          : band === 'intermediate'
                          ? 300
                          : 500
                      );
                      setNewTopicMaxChars(
                        band === 'beginner'
                          ? 300
                          : band === 'intermediate'
                          ? 500
                          : 800
                      );
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold"
                  >
                    <option value="beginner" className="text-slate-900">
                      초급 (1~2급 · 150~300자)
                    </option>
                    <option value="intermediate" className="text-slate-900">
                      중급 (3~4급 · 300~500자)
                    </option>
                    <option value="advanced" className="text-slate-900">
                      고급 (5~6급 · 500~800자)
                    </option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-indigo-200 block">
                    장르 태그
                  </label>
                  <input
                    type="text"
                    value={newTopicGenreLabel}
                    onChange={(e) => setNewTopicGenreLabel(e.target.value)}
                    placeholder="예: [찬반·의견]"
                    className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-indigo-200 block">
                  설계할 주제 핵심 키워드
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTopicKeyword}
                    onChange={(e) => setNewTopicKeyword(e.target.value)}
                    placeholder="예: 반려동물과 1인 가구 / 기후 변화와 친환경 소비"
                    className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400"
                  />
                  <button
                    type="button"
                    onClick={handleAiDesignTopic}
                    disabled={isDesigningAiTopic}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black shrink-0 cursor-pointer"
                  >
                    {isDesigningAiTopic ? '설계 중...' : '✨ AI 자동 설계'}
                  </button>
                </div>
              </div>

              <div className="space-y-1 pt-2 border-t border-white/10">
                <label className="font-bold text-indigo-200 block">
                  주제 제목
                </label>
                <input
                  type="text"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  placeholder="주제 제목"
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-indigo-200 block">
                  2줄 상황/맥락 도입 (급수별 어휘·문법 수준 맞춤)
                </label>
                <textarea
                  rows={3}
                  value={newTopicIntro}
                  onChange={(e) => setNewTopicIntro(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white leading-relaxed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-indigo-200 block">
                  3개 하위 질문 가이드
                </label>
                <input
                  type="text"
                  value={newTopicQ1}
                  onChange={(e) => setNewTopicQ1(e.target.value)}
                  placeholder="하위 질문 ①"
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white"
                />
                <input
                  type="text"
                  value={newTopicQ2}
                  onChange={(e) => setNewTopicQ2(e.target.value)}
                  placeholder="하위 질문 ②"
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white"
                />
                <input
                  type="text"
                  value={newTopicQ3}
                  onChange={(e) => setNewTopicQ3(e.target.value)}
                  placeholder="하위 질문 ③"
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] text-indigo-200 block">
                    최소 글자 수
                  </label>
                  <input
                    type="number"
                    value={newTopicMinChars}
                    onChange={(e) => setNewTopicMinChars(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-indigo-200 block">
                    권장 최대 글자
                  </label>
                  <input
                    type="number"
                    value={newTopicMaxChars}
                    onChange={(e) => setNewTopicMaxChars(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-indigo-200 block">
                    목표 편수(Quota)
                  </label>
                  <input
                    type="number"
                    value={newTopicQuota}
                    onChange={(e) => setNewTopicQuota(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddNewTopicToPool}
                className="w-full py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>이 주제를 코퍼스 주제 풀에 추가하기</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: CORPUS BALANCE DASHBOARD (Proficiency / Nationality / Tag) */}
      {/* ================================================================= */}
      {adminTab === 'balance' && (
        <div className="space-y-6">
          {/* Top L2 vs L1 Contrastive Corpus Summary */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-black text-slate-900">
                0. 대조 중간언어 분석(CIA) — 주제별 L2 학습자 vs 🇰🇷 L1 한국인 비교군 수집 현황
              </h3>
              <span className="text-xs font-bold text-slate-500">
                CSV 추출 시 <code>speaker_type</code> 컬럼으로 즉시 그룹 비교 가능
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {topics.map((t) => {
                const topicSubs = submissions.filter((s) => s.topic_id === t.topic_id);
                const l2Cnt = topicSubs.filter(
                  (s) => (s.learner_snapshot.speaker_type || 'L2_LEARNER') === 'L2_LEARNER'
                ).length;
                const l1Cnt = topicSubs.filter(
                  (s) => (s.learner_snapshot.speaker_type || 'L2_LEARNER') === 'L1_NATIVE'
                ).length;
                return (
                  <div
                    key={t.topic_id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="text-[11px] font-black text-slate-500">
                      {t.target_levels_label} · {t.genre_label}
                    </div>
                    <div className="font-black text-slate-900 truncate">{t.title}</div>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/80 font-bold">
                      <span className="text-indigo-700">🌏 L2: {l2Cnt} / {t.target_quota}편</span>
                      <span className="text-emerald-700">🇰🇷 L1 비교군: {l1Cnt}편</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Proficiency Band Distribution */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black text-slate-900">
              1. 숙달도(급수 구간)별 수집 균형
            </h3>
            <div className="space-y-3 text-xs">
              {(
                [
                  { band: 'beginner', label: '🟢 초급 (1~2급)' },
                  { band: 'intermediate', label: '🔵 중급 (3~4급)' },
                  { band: 'advanced', label: '🟣 고급 (5~6급)' },
                ] as const
              ).map((b) => {
                const subs = submissions.filter(
                  (s) => s.learner_snapshot.proficiency_band === b.band
                );
                const eojeols = subs.reduce(
                  (acc, s) => acc + (s.eojeol_count || 0),
                  0
                );
                return (
                  <div
                    key={b.band}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                  >
                    <span className="font-black text-slate-800">{b.label}</span>
                    <span className="font-bold text-indigo-700">
                      {subs.length}편 ({eojeols.toLocaleString()}어절)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Nationality Distribution */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black text-slate-900">
              2. 국적(패스코드 국가군)별 수집 현황
            </h3>
            <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
              {Object.entries(
                submissions.reduce<Record<string, number>>((acc, s) => {
                  const key = `${s.learner_snapshot.nationality_code} (${s.learner_snapshot.nationality_label})`;
                  acc[key] = (acc[key] || 0) + 1;
                  return acc;
                }, {})
              ).map(([natLabel, count]) => (
                <div
                  key={natLabel}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                >
                  <span className="font-bold text-slate-800">{natLabel}</span>
                  <span className="font-black text-indigo-700">{count}편</span>
                </div>
              ))}
              {submissions.length === 0 && (
                <div className="text-slate-400 py-8 text-center">
                  아직 수집된 작문이 없습니다.
                </div>
              )}
            </div>
          </div>

          {/* 3. 8 Error Tag Frequency across Corpus */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black text-slate-900">
              3. 8대 오류 주석 태그 누적 빈도
            </h3>
            <div className="space-y-2 text-xs">
              {SENTENCE_ERROR_TAGS.map((tag) => {
                let count = 0;
                submissions.forEach((s) => {
                  (s.final_sentences || []).forEach((sent) => {
                    if ((sent.error_tags || []).includes(tag.code)) {
                      count += 1;
                    }
                  });
                });
                return (
                  <div
                    key={tag.code}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                  >
                    <span className="font-bold text-slate-800">
                      {tag.label}
                    </span>
                    <span className="font-black text-rose-700">{count}회</span>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2.5">
        <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
        <span>
          <strong>코퍼스 데이터 무결성 안내:</strong> 동일 학습자가 여러 편의 글을 작성할 경우 모든 CSV 행에서 동일한{' '}
          <code>learner_code</code>(예: <code>JAP2918vf</code>)로 기록되며 <code>submission_seq</code>(1, 2, 3...)로 회차가 구분됩니다.
        </span>
      </div>
    </div>
  );
}
