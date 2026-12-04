'use client';

import React from 'react';
import { BarChart3 } from 'lucide-react';

interface Topik53ChartSvgProps {
  chapterId: string;
}

/**
 * 실제 TOPIK II 쓰기 53번 시험지 스타일 SVG 도표·그래프 4세트
 * - ch_w53_01: [SVG 1] 기본 조사표(Table) — 단위 조사(%로 vs 명으로) 훈련
 * - ch_w53_02: [SVG 2] 꺾은선·막대그래프 — 연도별 증감 추이 & 배수 훈련
 * - ch_w53_03: [SVG 3] 원그래프(파이차트) 2종 대조 — 세대별 비율·순위 비교
 * - ch_w53_04: [SVG 4] 실전 복합 도표(막대그래프 + 원인/전망 박스) — 280자 실전 풀세트
 */
export function Topik53ChartSvg({ chapterId }: Topik53ChartSvgProps) {
  if (!chapterId.startsWith('ch_w53_')) return null;

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-800 shadow-md overflow-hidden my-4">
      {/* Exam Sheet Header Strip */}
      <div className="bg-slate-900 text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-black">
          <BarChart3 className="w-4 h-4 text-amber-400" />
          <span>
            {chapterId === 'ch_w53_01' &&
              '[실전 SVG 도표 1] 인주시 외국인 유학생 한국어 학습 방식 변화 조사'}
            {chapterId === 'ch_w53_02' &&
              '[실전 SVG 도표 2] 국내 전자책(e-book) 이용자 수 및 종이책 구매 비율 변화'}
            {chapterId === 'ch_w53_03' &&
              '[실전 SVG 도표 3] 20대 vs 50대 주말 여가 활동 선호 비율 비교'}
            {chapterId === 'ch_w53_04' &&
              '[실전 SVG 도표 4] 1인 가구 친환경 소비 지출 변화와 원인 및 향후 전망'}
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
          TOPIK II 쓰기 53번 (200–300자 · 30점)
        </span>
      </div>

      <div className="p-4 sm:p-6 bg-[#fdfdf9]">
        {/* =============================================================== */}
        {/* SVG 1: ch_w53_01 기본 조사표 (Table)                             */}
        {/* =============================================================== */}
        {chapterId === 'ch_w53_01' && (
          <svg
            viewBox="0 0 760 320"
            className="w-full h-auto"
            role="img"
            aria-label="인주시 외국인 유학생 한국어 학습 방식 변화 조사표"
          >
            <rect x="8" y="8" width="744" height="304" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <text x="380" y="42" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">
              &lt;인주시 외국인 유학생 한국어 학습 방식 변화&gt;
            </text>
            <text x="380" y="66" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
              조사 기관: 인주시 교육연구소  |  조사 대상: 외국인 유학생 500명
            </text>

            {/* Table Header */}
            <rect x="34" y="86" width="692" height="42" fill="#e2e8f0" stroke="#334155" strokeWidth="1.5" />
            <line x1="254" y1="86" x2="254" y2="254" stroke="#334155" strokeWidth="1.5" />
            <line x1="414" y1="86" x2="414" y2="254" stroke="#334155" strokeWidth="1.5" />
            <line x1="574" y1="86" x2="574" y2="254" stroke="#334155" strokeWidth="1.5" />

            <text x="144" y="112" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">주요 학습 방식</text>
            <text x="334" y="112" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">2020년 (명 / %)</text>
            <text x="494" y="112" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">2025년 (명 / %)</text>
            <text x="650" y="112" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">변화 추이</text>

            {/* Row 1 */}
            <rect x="34" y="128" width="692" height="42" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
            <text x="144" y="154" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e293b">대학 어학원 대면 수업</text>
            <text x="334" y="154" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">310명 (62%)</text>
            <text x="494" y="154" textAnchor="middle" fontSize="14" fontWeight="800" fill="#dc2626">190명 (38%)</text>
            <text x="650" y="154" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">▼ 120명 (-24%p) 감소</text>

            {/* Row 2 */}
            <rect x="34" y="170" width="692" height="42" fill="#eff6ff" stroke="#94a3b8" strokeWidth="1" />
            <text x="144" y="196" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">온라인·AI 앱 학습</text>
            <text x="334" y="196" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">120명 (24%)</text>
            <text x="494" y="196" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8">240명 (48%)</text>
            <text x="650" y="196" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1d4ed8">▲ 2배 (+24%p) 급증</text>

            {/* Row 3 */}
            <rect x="34" y="212" width="692" height="42" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
            <text x="144" y="238" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e293b">교재 독학 및 스터디</text>
            <text x="334" y="238" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">70명 (14%)</text>
            <text x="494" y="238" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">70명 (14%)</text>
            <text x="650" y="238" textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">― 변화 없음 (유지)</text>

            {/* Vertical grid lines over rows */}
            <line x1="254" y1="128" x2="254" y2="254" stroke="#94a3b8" strokeWidth="1" />
            <line x1="414" y1="128" x2="414" y2="254" stroke="#94a3b8" strokeWidth="1" />
            <line x1="574" y1="128" x2="574" y2="254" stroke="#94a3b8" strokeWidth="1" />

            {/* Bottom Key Checkpoint Strip */}
            <rect x="34" y="268" width="692" height="30" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
            <text x="380" y="288" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400e">
              ★ 핵심 조사 체크: 120명에서 240명&apos;으로&apos; (받침 O)  |  24%에서 48%&apos;로&apos; (받침 X)
            </text>
          </svg>
        )}

        {/* =============================================================== */}
        {/* SVG 2: ch_w53_02 꺾은선·막대그래프 (증감 추이)                    */}
        {/* =============================================================== */}
        {chapterId === 'ch_w53_02' && (
          <svg
            viewBox="0 0 760 340"
            className="w-full h-auto"
            role="img"
            aria-label="국내 전자책 이용자 수 및 종이책 구매 비율 변화 그래프"
          >
            <rect x="8" y="8" width="744" height="324" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <text x="380" y="38" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">
              &lt;국내 전자책(e-book) 이용자 수 및 종이책 구매 비율 추이&gt;
            </text>
            <text x="380" y="59" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#475569">
              조사 기관: 한국독서문화진흥원 (2020년–2025년)
            </text>

            {/* Left Chart: Bar Chart (전자책 이용자 수: 만 명) */}
            <rect x="26" y="76" width="345" height="236" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="198" y="100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#1e3a8a">
              [그래프 1] 전자책 이용자 수 (단위: 만 명)
            </text>
            {/* Axis */}
            <line x1="65" y1="272" x2="345" y2="272" stroke="#334155" strokeWidth="1.5" />
            <line x1="65" y1="120" x2="65" y2="272" stroke="#334155" strokeWidth="1.5" />

            {/* Bars: 320 -> 480 -> 760 */}
            <rect x="92" y="212" width="48" height="60" rx="4" fill="#93c5fd" />
            <text x="116" y="204" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e3a8a">320만</text>
            <text x="116" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2020년</text>

            <rect x="178" y="182" width="48" height="90" rx="4" fill="#3b82f6" />
            <text x="202" y="174" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e3a8a">480만</text>
            <text x="202" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2022년</text>

            <rect x="264" y="130" width="48" height="142" rx="4" fill="#1d4ed8" />
            <text x="288" y="122" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#1d4ed8">760만</text>
            <text x="288" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2025년</text>

            {/* Right Chart: Line Chart (종이책 구매 비율: %) */}
            <rect x="389" y="76" width="345" height="236" rx="12" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1.2" />
            <text x="562" y="100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#9a3412">
              [그래프 2] 종이책 구매 비율 (단위: %)
            </text>
            <line x1="428" y1="272" x2="708" y2="272" stroke="#334155" strokeWidth="1.5" />
            <line x1="428" y1="120" x2="428" y2="272" stroke="#334155" strokeWidth="1.5" />

            {/* Line: 68% -> 57% -> 45% */}
            <polyline
              points="478,142 564,172 650,208"
              fill="none"
              stroke="#ea580c"
              strokeWidth="4"
            />
            <circle cx="478" cy="142" r="6" fill="#ea580c" />
            <text x="478" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#9a3412">68%</text>
            <text x="478" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2020년</text>

            <circle cx="564" cy="172" r="6" fill="#ea580c" />
            <text x="564" y="160" textAnchor="middle" fontSize="13" fontWeight="900" fill="#9a3412">57%</text>
            <text x="564" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2022년</text>

            <circle cx="650" cy="208" r="6" fill="#c2410c" />
            <text x="650" y="196" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#c2410c">45%</text>
            <text x="650" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2025년</text>
          </svg>
        )}

        {/* =============================================================== */}
        {/* SVG 3: ch_w53_03 원그래프(파이차트) 2종 대조 (비율·순위 비교)       */}
        {/* =============================================================== */}
        {chapterId === 'ch_w53_03' && (
          <svg
            viewBox="0 0 760 350"
            className="w-full h-auto"
            role="img"
            aria-label="20대 vs 50대 주말 여가 활동 선호 비율 원그래프 비교"
          >
            <rect x="8" y="8" width="744" height="334" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <text x="380" y="38" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">
              &lt;연령대별 주말 여가 활동 선호 비율 비교 (20대 vs 50대)&gt;
            </text>
            <text x="380" y="59" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#475569">
              조사 기관: 국민여가생활연구소  |  조사 대상: 성인 남녀 1,000명
            </text>

            {/* Left Donut Chart: 20대 (44%, 30%, 18%, 8%) -> circumference = 2*pi*65 = 408.4 */}
            <rect x="26" y="76" width="345" height="248" rx="12" fill="#eef2ff" stroke="#c7d2fe" strokeWidth="1.2" />
            <text x="198" y="102" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#312e81">
              [20대 선호 여가 활동]
            </text>
            <g transform="translate(128, 204) rotate(-90)">
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#4f46e5" strokeWidth="36" strokeDasharray="160.3 364.4" strokeDashoffset="0" />
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#0ea5e9" strokeWidth="36" strokeDasharray="109.3 364.4" strokeDashoffset="-160.3" />
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#10b981" strokeWidth="36" strokeDasharray="65.6 364.4" strokeDashoffset="-269.6" />
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#f59e0b" strokeWidth="36" strokeDasharray="29.2 364.4" strokeDashoffset="-335.2" />
            </g>
            <text x="128" y="210" textAnchor="middle" fontSize="15" fontWeight="900" fill="#312e81">20대</text>

            {/* Legend 20s */}
            <rect x="218" y="146" width="12" height="12" rx="3" fill="#4f46e5" />
            <text x="236" y="157" fontSize="12.5" fontWeight="800" fill="#0f172a">OTT·영상 44%</text>
            <rect x="218" y="176" width="12" height="12" rx="3" fill="#0ea5e9" />
            <text x="236" y="187" fontSize="12.5" fontWeight="800" fill="#0f172a">여행·맛집 30%</text>
            <rect x="218" y="206" width="12" height="12" rx="3" fill="#10b981" />
            <text x="236" y="217" fontSize="12.5" fontWeight="800" fill="#0f172a">운동 18%</text>
            <rect x="218" y="236" width="12" height="12" rx="3" fill="#f59e0b" />
            <text x="236" y="247" fontSize="12.5" fontWeight="800" fill="#0f172a">독서 8%</text>

            {/* Right Donut Chart: 50대 (46%, 28%, 16%, 10%) */}
            <rect x="389" y="76" width="345" height="248" rx="12" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1.2" />
            <text x="562" y="102" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#065f46">
              [50대 선호 여가 활동]
            </text>
            <g transform="translate(490, 204) rotate(-90)">
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#059669" strokeWidth="36" strokeDasharray="167.6 364.4" strokeDashoffset="0" />
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#0d9488" strokeWidth="36" strokeDasharray="102.0 364.4" strokeDashoffset="-167.6" />
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#38bdf8" strokeWidth="36" strokeDasharray="58.3 364.4" strokeDashoffset="-269.6" />
              <circle r="58" cx="0" cy="0" fill="transparent" stroke="#6366f1" strokeWidth="36" strokeDasharray="36.5 364.4" strokeDashoffset="-327.9" />
            </g>
            <text x="490" y="210" textAnchor="middle" fontSize="15" fontWeight="900" fill="#065f46">50대</text>

            {/* Legend 50s */}
            <rect x="580" y="146" width="12" height="12" rx="3" fill="#059669" />
            <text x="598" y="157" fontSize="12.5" fontWeight="800" fill="#0f172a">등산·운동 46%</text>
            <rect x="580" y="176" width="12" height="12" rx="3" fill="#0d9488" />
            <text x="598" y="187" fontSize="12.5" fontWeight="800" fill="#0f172a">가족 모임 28%</text>
            <rect x="580" y="206" width="12" height="12" rx="3" fill="#38bdf8" />
            <text x="598" y="217" fontSize="12.5" fontWeight="800" fill="#0f172a">여행 16%</text>
            <rect x="580" y="236" width="12" height="12" rx="3" fill="#6366f1" />
            <text x="598" y="247" fontSize="12.5" fontWeight="800" fill="#0f172a">영상 시청 10%</text>
          </svg>
        )}

        {/* =============================================================== */}
        {/* SVG 4: ch_w53_04 실전 복합 도표 (그래프 + 원인/전망 박스)          */}
        {/* =============================================================== */}
        {chapterId === 'ch_w53_04' && (
          <svg
            viewBox="0 0 760 360"
            className="w-full h-auto"
            role="img"
            aria-label="1인 가구 친환경 제품 월평균 소비 지출 변화 및 원인·전망 복합 도표"
          >
            <rect x="8" y="8" width="744" height="344" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <text x="380" y="38" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">
              &lt;1인 가구 친환경 제품 월평균 소비 지출 변화와 원인 및 전망&gt;
            </text>
            <text x="380" y="59" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#475569">
              조사 기관: 한국소비자경제연구원 (단위: 만 원)
            </text>

            {/* Left: Bar Graph (15만 원 -> 24만 원 -> 36만 원) */}
            <rect x="26" y="76" width="330" height="254" rx="12" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.5" />
            <text x="191" y="102" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#166534">
              [월평균 친환경 소비 지출 변화]
            </text>
            <line x1="60" y1="286" x2="328" y2="286" stroke="#334155" strokeWidth="1.5" />
            <line x1="60" y1="122" x2="60" y2="286" stroke="#334155" strokeWidth="1.5" />

            <rect x="86" y="226" width="46" height="60" rx="4" fill="#86efac" />
            <text x="109" y="218" textAnchor="middle" fontSize="13" fontWeight="900" fill="#166534">15만 원</text>
            <text x="109" y="306" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2021년</text>

            <rect x="168" y="190" width="46" height="96" rx="4" fill="#22c55e" />
            <text x="191" y="182" textAnchor="middle" fontSize="13" fontWeight="900" fill="#166534">24만 원</text>
            <text x="191" y="306" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2023년</text>

            <rect x="250" y="142" width="46" height="144" rx="4" fill="#15803d" />
            <text x="273" y="134" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803d">36만 원</text>
            <text x="273" y="306" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2025년</text>

            {/* Right Top: Cause Box */}
            <rect x="374" y="76" width="360" height="126" rx="12" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="394" y="104" fontSize="14" fontWeight="900" fill="#1e3a8a">
              ■ 증가 원인 (Causes)
            </text>
            <text x="394" y="136" fontSize="13" fontWeight="800" fill="#0f172a">
              ① 기후 위기에 따른 환경 보호 의식 확산
            </text>
            <text x="394" y="166" fontSize="13" fontWeight="800" fill="#0f172a">
              ② 합리적인 가격의 소포장 친환경 제품 확대
            </text>

            {/* Right Bottom: Outlook Box */}
            <rect x="374" y="216" width="360" height="114" rx="12" fill="#fefce8" stroke="#fde047" strokeWidth="1.5" />
            <text x="394" y="244" fontSize="14" fontWeight="900" fill="#854d0e">
              ■ 향후 전망 (Outlook)
            </text>
            <text x="394" y="276" fontSize="13" fontWeight="800" fill="#0f172a">
              • 2028년 월평균 50만 원 이상으로 지속 확대
            </text>
            <text x="394" y="304" fontSize="13" fontWeight="800" fill="#0f172a">
              • 1인 가구 중심의 가치 소비 시장 성장 전망
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
