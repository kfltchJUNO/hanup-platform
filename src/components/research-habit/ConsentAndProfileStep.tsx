'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  UserCheck,
  ArrowRight,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  AGE_GROUP_OPTIONS,
  GENAI_FREQUENCY_OPTIONS,
  GENAI_PURPOSE_OPTIONS,
  GENDER_OPTIONS,
  NATIONALITY_OPTIONS,
  NATIVE_LANGUAGE_OPTIONS,
  TOPIK_LEVEL_OPTIONS,
} from '../../lib/research-habit/constants';
import {
  HabitBilingualLang,
  HabitDeviceType,
  HabitInputMethod,
  HabitTopikLevel,
} from '../../types/researchHabit';

export interface RegistrationResult {
  participant_code: string;
  session_id: string;
  session_token: string;
  bilingual_lang: HabitBilingualLang;
  max_ai_turns: number;
}

interface ConsentAndProfileStepProps {
  onRegistered: (result: RegistrationResult) => void;
}

export const ConsentAndProfileStep: React.FC<ConsentAndProfileStepProps> = ({
  onRegistered,
}) => {
  const [consentChecked, setConsentChecked] = useState(false);

  // Separated PII (encrypted server-side)
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');

  // Research background profile
  const [nationality, setNationality] = useState<string>('중국');
  const [nationalityOther, setNationalityOther] = useState('');
  const [nativeLanguage, setNativeLanguage] = useState<string>('중국어');
  const [topikLevel, setTopikLevel] = useState<HabitTopikLevel>('4');
  const [studyDurationMonths, setStudyDurationMonths] = useState<string>('18');
  const [gender, setGender] = useState<string>('여성');
  const [ageGroup, setAgeGroup] = useState<string>('19~22세');
  const [deviceType, setDeviceType] = useState<HabitDeviceType>('pc');
  const [inputMethod, setInputMethod] =
    useState<HabitInputMethod>('physical_keyboard');
  const [typingProficiency, setTypingProficiency] = useState<number>(3);
  const [hasGenAiExp, setHasGenAiExp] = useState<boolean>(true);
  const [genAiFreq, setGenAiFreq] = useState<string>('주 1~2회');
  const [genAiPurposes, setGenAiPurposes] = useState<string[]>([
    '문법·맞춤법 교정',
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const togglePurpose = (purpose: string) => {
    setGenAiPurposes((prev) =>
      prev.includes(purpose)
        ? prev.filter((p) => p !== purpose)
        : [...prev, purpose]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!consentChecked) {
      setErrorMsg('사전 고지 내용을 읽고 자발적 참여에 동의해 주세요.');
      return;
    }
    if (!fullName.trim() || !studentId.trim()) {
      setErrorMsg('이름과 학번을 모두 입력해 주세요.');
      return;
    }

    const finalNationality =
      nationality === '기타' && nationalityOther.trim()
        ? nationalityOther.trim()
        : nationality;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/research/habit/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consent_agreed: true,
          full_name: fullName.trim(),
          student_id: studentId.trim(),
          nationality: finalNationality,
          native_language: nativeLanguage,
          topik_level: topikLevel,
          study_duration_months: Number(studyDurationMonths) || 0,
          gender,
          age_group: ageGroup,
          device_type: deviceType,
          input_method: inputMethod,
          korean_typing_proficiency: typingProficiency,
          genai_writing_experience: {
            has_experience: hasGenAiExp,
            frequency: hasGenAiExp ? genAiFreq : '거의 사용하지 않음',
            purposes: hasGenAiExp ? genAiPurposes : [],
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '등록 처리에 실패했습니다.');
      }

      onRegistered({
        participant_code: data.participant_code,
        session_id: data.session_id,
        session_token: data.session_token,
        bilingual_lang: data.bilingual_lang,
        max_ai_turns: data.max_ai_turns,
      });
    } catch (err: any) {
      setErrorMsg(
        err?.message || '서버 연결 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 1. 사전 고지 및 자발적 동의 */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              1. 연구 안내 및 자발적 참여 동의
            </h2>
            <p className="text-xs text-slate-500">
              한국어 쓰기 과정 및 생성형 AI 활용 양상 연구
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 space-y-2.5 leading-relaxed">
          <p>
            <strong>• 연구 목적 및 절차:</strong> 외국인 한국어 학습자가
            ‘나의 습관’ 주제로 짧은 글(공백 포함 300~400자)을 작성하는 과정과
            AI 보조 도구를 활용하는 방식을 분석하기 위한 학술 연구입니다.
            (배경 설문 → 글쓰기 → 자기보고 체크리스트 4문항, 총 약 20~30분 소요)
          </p>
          <p>
            <strong>• 기록되는 자료:</strong> 최종 작성 글, 글쓰기 과정
            로그(글자 수 변화, 경과·문장별 작성 시간, 키 입력·삭제·휴지,
            붙여넣기 시도), 화면 내 AI 질문·응답 내역, 사후 자기보고 응답이
            연구 코드(예: <code className="font-mono font-bold">S01</code>)로
            저장됩니다.
          </p>
          <p>
            <strong>• 가명처리 및 개인정보 보호:</strong> 입력하신 이름과
            학번은 참여 확인 목적 외에 사용되지 않으며, 서버에서 즉시 암호화되어
            분석용 자료와 물리적으로 분리 보관됩니다. 연구 분석 및 논문 발표 시
            개인을 식별할 수 있는 정보는 일절 공개되지 않습니다.
          </p>
          <p>
            <strong>• 자발적 참여 및 철회:</strong> 참여는 전적으로
            자발적이며, 참여 여부나 글쓰기 내용은 수업 성적·평가에 어떠한
            불이익도 주지 않습니다. 원할 경우 언제든 참여를 중단하거나 자료
            삭제를 요청할 수 있습니다.
          </p>
        </div>

        <label className="flex items-start gap-3 p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 cursor-pointer">
          <input
            type="checkbox"
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-sm font-semibold text-slate-800">
            위 연구 안내 및 개인정보 분리·가명처리, 작성 과정·AI 대화 기록 수집
            내용을 충분히 이해하였으며 자발적으로 참여하는 것에 동의합니다.
            <span className="text-rose-600 ml-1">*</span>
          </span>
        </label>
      </section>

      {/* 2. 참여 확인 정보 (별도 암호화 분리 보관) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              2. 참여 확인 정보 (암호화 분리 보관)
            </h2>
            <p className="text-xs text-slate-500">
              이름과 학번은 AES-256 암호화되어 분석용 데이터와 완전히 분리되며,
              분석에는 자동 발급되는 고유 연구 코드(S01, S02…)만 사용됩니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              이름 (성명) <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="예: 홍길동 / WANG MING"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              학번 <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="예: 2024123456"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* 3. 연구 배경 정보 (비식별 코드와 연결) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              3. 학습자 배경 정보 (연구 코드 연결)
            </h2>
            <p className="text-xs text-slate-500">
              선택한 모국어에 따라 마지막 자기보고 체크리스트가 한국어+모국어로
              함께 표시됩니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 국적 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              국적 <span className="text-rose-600">*</span>
            </label>
            <select
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {NATIONALITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {nationality === '기타' && (
              <input
                type="text"
                value={nationalityOther}
                onChange={(e) => setNationalityOther(e.target.value)}
                placeholder="국적을 직접 입력해 주세요"
                className="mt-2 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            )}
          </div>

          {/* 모국어 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              모국어 (제1언어) <span className="text-rose-600">*</span>
            </label>
            <select
              value={nativeLanguage}
              onChange={(e) => setNativeLanguage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {NATIVE_LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* TOPIK 급수 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              TOPIK 급수 <span className="text-rose-600">*</span>
            </label>
            <select
              value={topikLevel}
              onChange={(e) => setTopikLevel(e.target.value as HabitTopikLevel)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {TOPIK_LEVEL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* 한국어 학습 기간 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              총 한국어 학습 기간 (개월) <span className="text-rose-600">*</span>
            </label>
            <input
              type="number"
              min={0}
              max={600}
              required
              value={studyDurationMonths}
              onChange={(e) => setStudyDurationMonths(e.target.value)}
              placeholder="예: 18"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* 성별 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              성별 <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {GENDER_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${
                    gender === g
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* 연령대 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              연령대 <span className="text-rose-600">*</span>
            </label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {AGE_GROUP_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* 사용 기기 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              현재 사용 기기 <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { v: 'pc', l: 'PC/노트북' },
                  { v: 'tablet', l: '태블릿' },
                  { v: 'mobile', l: '모바일' },
                ] as { v: HabitDeviceType; l: string }[]
              ).map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={() => setDeviceType(item.v)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${
                    deviceType === item.v
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {item.l}
                </button>
              ))}
            </div>
          </div>

          {/* 입력 방식 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              입력 방식 <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { v: 'physical_keyboard', l: '물리 키보드' },
                  { v: 'touch_keyboard', l: '터치 자판' },
                  { v: 'other', l: '기타' },
                ] as { v: HabitInputMethod; l: string }[]
              ).map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={() => setInputMethod(item.v)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${
                    inputMethod === item.v
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {item.l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 한글 타자 자가 숙련도 */}
        <div className="pt-2 border-t border-slate-100">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            한글 타자 자가 숙련도 (1: 매우 서툼 ~ 5: 매우 능숙함){' '}
            <span className="text-rose-600">*</span>
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[
              { n: 1, label: '1 매우 서툼' },
              { n: 2, label: '2 서툼' },
              { n: 3, label: '3 보통' },
              { n: 4, label: '4 능숙함' },
              { n: 5, label: '5 매우 능숙' },
            ].map((item) => (
              <button
                key={item.n}
                type="button"
                onClick={() => setTypingProficiency(item.n)}
                className={`py-2.5 px-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  typingProficiency === item.n
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 생성형 AI 글쓰기 사용 경험 */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            생성형 AI(ChatGPT, Gemini 등) 글쓰기 사용 경험{' '}
            <span className="text-rose-600">*</span>
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setHasGenAiExp(true)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border ${
                hasGenAiExp
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              사용해 본 적 있음
            </button>
            <button
              type="button"
              onClick={() => setHasGenAiExp(false)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border ${
                !hasGenAiExp
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              사용해 본 적 없음
            </button>
          </div>

          {hasGenAiExp && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  평소 AI 글쓰기 활용 빈도
                </label>
                <select
                  value={genAiFreq}
                  onChange={(e) => setGenAiFreq(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {GENAI_FREQUENCY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  주 사용 목적 (복수 선택 가능)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {GENAI_PURPOSE_OPTIONS.map((purpose) => {
                    const active = genAiPurposes.includes(purpose);
                    return (
                      <button
                        key={purpose}
                        type="button"
                        onClick={() => togglePurpose(purpose)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {purpose}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {errorMsg && (
        <div className="flex items-start gap-2 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>연구 코드 발급 및 등록 중...</span>
            </>
          ) : (
            <>
              <span>동의하고 글쓰기 과제 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
