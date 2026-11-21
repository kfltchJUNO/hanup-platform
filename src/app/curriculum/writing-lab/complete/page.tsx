'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  FileText,
  Gift,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { useHanUp } from '../../../../context/HanUpContext';
import { getParticipantByUserId } from '../../../../lib/writing-lab/db';
import { ResearchParticipantPII } from '../../../../types/writingLab';

export default function WritingLabCompletePage() {
  const { firebaseUser, currentUser, isLoggedIn } = useHanUp();
  const [participant, setParticipant] = useState<ResearchParticipantPII | null>(null);

  const effectiveUserId = firebaseUser?.uid || (isLoggedIn ? currentUser.uid : '');

  useEffect(() => {
    if (!effectiveUserId) return;
    getParticipantByUserId(effectiveUserId)
      .then((res) => setParticipant(res))
      .catch(() => {});
  }, [effectiveUserId]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-7 sm:p-10 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
          <Award className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>4주 AI 한국어 논증 작문 클리닉 전 과정 완주!</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            수고하셨습니다! 모든 회기와 설문이 최종 완료되었습니다
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
            지난 4주 동안 총 5회기의 논증 글쓰기와 사전·사후 설문에 성실히 참여해 주셔서 진심으로 감사드립니다.
          </p>
        </div>

        {participant && (
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold">
            <span>
              익명 참여자 코드:{' '}
              <strong className="text-amber-300 font-black">{participant.participant_code}</strong>
            </span>
            <span className="text-slate-500">|</span>
            <span>수령 이메일: {participant.email}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs">
          <div className="space-y-1.5">
            <div className="font-black text-slate-900 flex items-center gap-1.5 text-sm">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>1. 전문가 1:1 쓰기 진단 리포트 (PDF)</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              사전평가(1회기)부터 사후평가(5회기)까지의 문법·어휘 정확성, 논증 구조, 수정 양상을 한국어교육 전문가가 정밀 분석하여 등록하신 이메일로 발송해 드립니다.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-black text-slate-900 flex items-center gap-1.5 text-sm">
              <Gift className="w-4 h-4 text-emerald-600" />
              <span>2. 2만 원 상당 모바일 상품권 지급</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              완주 확인 후 등록해 주신 연락처(휴대폰 번호 또는 위챗 ID)로 2만 원 상당의 모바일 상품권이 순차 발송되며, 발송 완료 즉시 개인식별정보는 안전하게 파기됩니다.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-[11px] text-indigo-900 font-medium flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>
            작성하신 모든 회기별 원고와 AI 피드백 내역은 대시보드에서 언제든 다시 열람하실 수 있습니다.
          </span>
        </div>

        <div className="pt-2">
          <Link
            href="/curriculum/writing-lab/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>클리닉 대시보드로 돌아가기</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
