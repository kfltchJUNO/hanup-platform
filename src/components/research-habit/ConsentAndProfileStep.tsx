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
import { HABIT_UI_TRANSLATIONS } from '../../lib/research-habit/uiI18n';
import {
  HabitBilingualLang,
  HabitDeviceType,
  HabitInputMethod,
  HabitTopikLevel,
  HabitUiLang,
} from '../../types/researchHabit';

export interface RegistrationResult {
  participant_code: string;
  session_id: string;
  session_token: string;
  bilingual_lang: HabitBilingualLang;
  max_ai_turns: number;
}

interface ConsentAndProfileStepProps {
  uiLang: HabitUiLang;
  onRegistered: (result: RegistrationResult) => void;
}

export const ConsentAndProfileStep: React.FC<ConsentAndProfileStepProps> = ({
  uiLang,
  onRegistered,
}) => {
  const t = HABIT_UI_TRANSLATIONS[uiLang] || HABIT_UI_TRANSLATIONS.ko;

  const [consentChecked, setConsentChecked] = useState(false);

  // Separated PII (encrypted server-side)
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');

  // Research background profile — ALWAYS stored as canonical Korean values for researcher view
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
      setErrorMsg(t.errConsent);
      return;
    }
    if (!fullName.trim() || !studentId.trim()) {
      setErrorMsg(t.errPii);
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
        throw new Error(data.error || t.errSubmitFallback);
      }

      onRegistered({
        participant_code: data.participant_code,
        session_id: data.session_id,
        session_token: data.session_token,
        bilingual_lang: data.bilingual_lang,
        max_ai_turns: data.max_ai_turns,
      });
    } catch (err: any) {
      setErrorMsg(err?.message || t.errSubmitFallback);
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
            <h2 className="text-lg font-bold text-slate-900">{t.s1Title}</h2>
            <p className="text-xs text-slate-500">{t.s1Subtitle}</p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 space-y-2.5 leading-relaxed">
          <p>
            <strong>• {t.s1PurposeTitle}</strong> {t.s1PurposeBody}
          </p>
          <p className="p-3 rounded-lg bg-indigo-50/80 border border-indigo-200/80 text-indigo-950">
            <strong>• {t.s1AiGuideTitle}</strong> {t.s1AiGuideBody}
          </p>
          <p>
            <strong>• {t.s1DataTitle}</strong> {t.s1DataBody}
          </p>
          <p>
            <strong>• {t.s1PrivacyTitle}</strong> {t.s1PrivacyBody}
          </p>
          <p>
            <strong>• {t.s1VoluntaryTitle}</strong> {t.s1VoluntaryBody}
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
            {t.s1ConsentCheckbox}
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
            <h2 className="text-lg font-bold text-slate-900">{t.s2Title}</h2>
            <p className="text-xs text-slate-500">{t.s2Subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.s2NameLabel} <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t.s2NamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.s2StudentIdLabel} <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder={t.s2StudentIdPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* 3. 연구 배경 정보 (비식별 코드와 연결 — 저장 값은 항상 표준 한국어) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t.s3Title}</h2>
            <p className="text-xs text-slate-500">{t.s3Subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 국적 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.nationalityLabel} <span className="text-rose-600">*</span>
            </label>
            <select
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {NATIONALITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {t.nationalities[opt] || opt}
                </option>
              ))}
            </select>
            {nationality === '기타' && (
              <input
                type="text"
                value={nationalityOther}
                onChange={(e) => setNationalityOther(e.target.value)}
                placeholder={t.nationalityOtherPlaceholder}
                className="mt-2 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            )}
          </div>

          {/* 모국어 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.nativeLanguageLabel} <span className="text-rose-600">*</span>
            </label>
            <select
              value={nativeLanguage}
              onChange={(e) => setNativeLanguage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {NATIVE_LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {t.nativeLanguages[opt.value] || opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* TOPIK 급수 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.topikLabel} <span className="text-rose-600">*</span>
            </label>
            <select
              value={topikLevel}
              onChange={(e) => setTopikLevel(e.target.value as HabitTopikLevel)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {TOPIK_LEVEL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {t.topikOptions[opt.value] || opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* 한국어 학습 기간 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.durationLabel} <span className="text-rose-600">*</span>
            </label>
            <input
              type="number"
              min={0}
              max={600}
              required
              value={studyDurationMonths}
              onChange={(e) => setStudyDurationMonths(e.target.value)}
              placeholder={t.durationPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* 성별 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.genderLabel} <span className="text-rose-600">*</span>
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
                  {t.genders[g] || g}
                </button>
              ))}
            </div>
          </div>

          {/* 연령대 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.ageGroupLabel} <span className="text-rose-600">*</span>
            </label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {AGE_GROUP_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {t.ageGroups[opt] || opt}
                </option>
              ))}
            </select>
          </div>

          {/* 사용 기기 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.deviceLabel} <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['pc', 'tablet', 'mobile'] as HabitDeviceType[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setDeviceType(v)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${
                    deviceType === v
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {t.devices[v] || v}
                </button>
              ))}
            </div>
          </div>

          {/* 입력 방식 */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.inputMethodLabel} <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                ['physical_keyboard', 'touch_keyboard', 'other'] as HabitInputMethod[]
              ).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setInputMethod(v)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${
                    inputMethod === v
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {t.inputMethods[v] || v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 한글 타자 자가 숙련도 */}
        <div className="pt-2 border-t border-slate-100">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            {t.typingLabel} <span className="text-rose-600">*</span>
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n, idx) => (
              <button
                key={n}
                type="button"
                onClick={() => setTypingProficiency(n)}
                className={`py-2.5 px-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  typingProficiency === n
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {t.typingLevels[idx]}
              </button>
            ))}
          </div>
        </div>

        {/* 생성형 AI 글쓰기 사용 경험 */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            {t.genAiLabel} <span className="text-rose-600">*</span>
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
              {t.genAiYes}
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
              {t.genAiNo}
            </button>
          </div>

          {hasGenAiExp && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  {t.genAiFreqLabel}
                </label>
                <select
                  value={genAiFreq}
                  onChange={(e) => setGenAiFreq(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {GENAI_FREQUENCY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {t.genAiFrequencies[opt] || opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  {t.genAiPurposesLabel}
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
                        {t.genAiPurposes[purpose] || purpose}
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
              <span>{t.submittingBtn}</span>
            </>
          ) : (
            <>
              <span>{t.submitBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
