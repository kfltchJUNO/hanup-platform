# AI 한국어 논증 작문 연구 모듈 (`writing-lab`) 개발 명세서

> **문서 목적:** 기존 한국어 교육 플랫폼 내에 SSCI 학술 연구(4주 비대면 논증 쓰기 클리닉)용 독립 커리큘럼 모듈을 비파괴적(Non-destructive)으로 통합하기 위한 기술 명세서입니다.

---

## 0. 앱 개발 에이전트용 실행 프롬프트 (복사하여 사용)

아래 프롬프트를 코딩 에이전트(Cursor, Windsurf, Claude Code 등)에 이 문서(`writing_lab_ssci_spec.md`)와 함께 전달하십시오.

```text
@writing_lab_ssci_spec.md 명세서를 바탕으로 기존 한국어 교육 플랫폼 내에 독립된 연구용 커리큘럼 모듈(`/curriculum/writing-lab`)을 구현해 줘.

[필수 선행 작업: 기존 앱 구조 점검 및 비파괴 원칙]
1. 코드를 한 줄이라도 작성하거나 수정하기 전에, 먼저 현재 프로젝트의 디렉토리 구조, 사용 중인 프레임워크/라우터, 인증(Auth) 방식, DB(Supabase/Firebase/Prisma 등), UI 컴포넌트 라이브러리, 기존 LLM API 호출 유틸리티를 분석해서 요약 보고해 줘.
2. 기존 앱의 핵심 라우트, 공용 레이아웃, 기존 DB 테이블 스키마, 기존 회원의 데이터 흐름을 절대 훼손하거나 변경하지 마.
3. 모든 신규 페이지, 컴포넌트, API 라우트, DB 테이블(또는 컬렉션)은 `writing-lab` 또는 `research_` 네임스페이스 하위에 철저히 격리(Isolate)하여 생성해 줘.
4. 기존 플랫폼의 인증(Auth)과 디자인 시스템(Tailwind/shadcn 등)만 재사용하되, 충돌 가능성이 있는 전역 상태(Global State)나 미들웨어 수정이 필요하다면 반드시 내 승인을 먼저 받아.
5. 분석 보고 후, 단계별 구현 계획(Phase 1: DB 스키마 -> Phase 2: 동의서/설문 게이트 -> Phase 3: 에디터/AI 피드백 -> Phase 4: 관리자 CSV 익스포트)을 제시하고 승인받으면 순차적으로 구현을 시작해 줘.
```

---

## 1. 프로젝트 개요 및 아키텍처 핵심 원칙

### 1.1. 연구 맥락 및 확장성
* **현재 버전 (SSCI 탐색 연구용):** 별도의 수사학 이론 스캐폴딩을 배제한 **범용(Baseline) 제로샷 AI 피드백** 웹앱을 4주간 운영하여, 학문목적 한국어 학습자(학부 유학생·어학당 고급반, 목표 모집 35명)의 쓰기 실력 변화와 AI 피드백 수용 양상을 측정함.
* **향후 확장 (박사학위논문용):** 추후 신수사학·툴민 논증 모형 기반 스캐폴딩 UI와 특화 프롬프트를 추가할 예정이므로, 프롬프트 엔진과 실험 모드를 **Feature Flag (`experiment_mode`)**로 분기할 수 있도록 추상화하여 설계함.

### 1.2. 비파괴적 통합 원칙
* **독립 라우트:** `/curriculum/writing-lab/**` 및 관리자용 `/admin/writing-lab/**` 경로에만 신규 기능 배치.
* **코호트 격리:** 기존 유저 테이블을 직접 수정하기보다, 별도의 `research_participants_pii` 테이블에 등록된 유저만 연구 참여자로 인식하도록 설계.
* **IRB 개인정보 분리:** 이름·이메일·연락처 등 개인식별정보(PII)는 연구 데이터(글·로그·설문)와 물리적으로 분리된 테이블에 저장하며, 모든 연구 데이터는 익명화 코드(`participant_code`, 예: `P001`)로만 연결함.

---

## 2. 데이터베이스(DB) 스키마 설계

*(PostgreSQL / Supabase 기준입니다. 기존 앱이 Firebase Firestore를 사용 중이라면 아래 3개 테이블을 동일한 필드 구조의 최상위 컬렉션 3개로 변환하여 구현하십시오.)*

```sql
-- 1. 개인정보 및 IRB 전자 동의 테이블 (4주 종료 및 보상 지급 후 즉시 파기 대상)
CREATE TABLE research_participants_pii (
  participant_code VARCHAR(10) PRIMARY KEY, -- 익명화 고유 코드 (예: 'P001', 'P002')
  user_id UUID NOT NULL,                    -- 기존 플랫폼 auth.users.id 참조
  full_name VARCHAR(100) NOT NULL,          -- 전자 서명 성명
  email VARCHAR(255) NOT NULL,              -- 1:1 진단 리포트(PDF) 발송용
  contact_info VARCHAR(100),                -- 2만 원 모바일 상품권 발송용 (전화번호/위챗)
  consent_all_agreed BOOLEAN NOT NULL DEFAULT FALSE,
  consent_agreed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reward_sent BOOLEAN DEFAULT FALSE,        -- 모바일 상품권 발송 여부
  report_sent BOOLEAN DEFAULT FALSE         -- 전문가 PDF 리포트 발송 여부
);

-- 2. 사전·사후 설문 응답 테이블 (PII 삭제 후에도 익명 코드로 영구 보존)
CREATE TABLE research_surveys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_code VARCHAR(10) NOT NULL,
  survey_type VARCHAR(10) NOT NULL CHECK (survey_type IN ('pre', 'post')),
  background_info JSONB,                    -- 소속, 전공, TOPIK 급수, 평소 AI 빈도/목적 (pre만)
  likert_responses JSONB NOT NULL,          -- {"PRE-SE1": 4, "PRE-ETH1": 5, ...}
  open_ended_responses JSONB,               -- 주관식 4문항 응답 (post만)
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. 주차별 작문 및 AI 피드백 로그 테이블 (핵심 분석 데이터)
CREATE TABLE writing_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_code VARCHAR(10) NOT NULL,
  week_number INT NOT NULL CHECK (week_number BETWEEN 1 AND 4),
  session_order INT NOT NULL CHECK (session_order BETWEEN 1 AND 5), -- 총 5회기 순번
  session_type VARCHAR(20) NOT NULL CHECK (session_type IN ('pre_test', 'training', 'post_test')),

  -- 확장성 대비 버전 관리 필드
  experiment_mode VARCHAR(30) NOT NULL DEFAULT 'ssci_generic_baseline',
  prompt_version VARCHAR(20) NOT NULL DEFAULT 'v1.0_zeroshot',

  -- 과제 정보
  task_topic VARCHAR(100) NOT NULL,

  -- 초안 (Draft 1) 스냅샷 데이터
  draft1_text TEXT,
  draft1_char_count INT,
  draft1_duration_sec INT DEFAULT 0,        -- 초안 작성 순수 체류 시간(초)
  draft1_submitted_at TIMESTAMPTZ,

  -- AI 피드백 데이터 (training 회기만 기록, pre_test/post_test는 NULL)
  ai_model_used VARCHAR(50),                -- 실제 응답 생성 모델명 (폴백 시 실제 모델 기록)
  ai_temperature NUMERIC(2,1) DEFAULT 0.2,
  ai_feedback_text TEXT,
  ai_feedback_generated_at TIMESTAMPTZ,

  -- 수정본 (Draft 2) 데이터 (training 회기만 기록)
  draft2_text TEXT,
  draft2_char_count INT,
  draft2_duration_sec INT DEFAULT 0,        -- 피드백 수신 후 수정 체류 시간(초)
  paste_event_count INT DEFAULT 0,          -- 수정 단계 내 붙여넣기(onPaste) 발생 횟수

  status VARCHAR(20) NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress', 'feedback_ready', 'completed')),
  completed_at TIMESTAMPTZ
);
```

---

## 3. 프론트엔드 라우팅 및 UX 흐름도

### 3.1. 진입 게이트 및 페이지 구조
```text
[기존 플랫폼 로그인]
       │
       ▼
/curriculum/writing-lab (진입 게이트: 동의 및 사전 설문 상태 자동 판별)
  ├── 미동의 시 ──▶ /curriculum/writing-lab/consent (IRB 전자 동의서)
  ├── 사전설문 미완 ──▶ /curriculum/writing-lab/survey/pre (1주차 사전 설문)
  └── 완료 시 ──▶ /curriculum/writing-lab/dashboard (4주 클리닉 대시보드)
                     │
                     ├── [1회기: 사전평가 / 5회기: 사후평가]
                     │     └─ /curriculum/writing-lab/session/[sessionOrder] (AI 미사용 단일 에디터)
                     │          └─ 5회기 제출 시 ──▶ /curriculum/writing-lab/survey/post 자동 이동
                     │
                     └── [2~4회기: AI 쓰기 훈련]
                           └─ /curriculum/writing-lab/session/[sessionOrder] (2단계 분할 화면)
                                ├─ Step 1: 좌측 에디터 초안 작성 → [초안 제출 및 AI 피드백 받기]
                                └─ Step 2: 우측 AI 피드백 출력 + 좌측 초안 수정 → [수정본 최종 제출]
                                     │
                                     ▼
/curriculum/writing-lab/complete (4주 완주 축하 화면 + 리포트/보너스 발송 안내)
```

### 3.2. 연구 데이터 무결성을 위한 필수 프론트엔드 기능
1. **완주 유도 진행률 UI (Dashboard):**
   * 상단에 진행 게이지 표시: `현재 X/5회기 완료! (전문가 1:1 진단 리포트 & 2만 원 보너스까지 Y회 남음)`
   * 이전 회기를 완료해야 다음 회기 카드가 잠금 해제(Unlock)되도록 제어.
2. **순수 체류 시간(`duration_sec`) 타이머:**
   * `document.visibilityState === 'visible'` 상태일 때만 1초씩 누적하여, 창을 켜두고 자리를 비운 시간이 기록되지 않도록 통제.
3. **초안(Draft 1)과 수정본(Draft 2)의 엄격한 분리:**
   * 훈련 회기(`training`)에서 `[초안 제출 및 AI 피드백 받기]` 클릭 시 `draft1_text`를 즉시 DB에 확정 저장(스냅샷).
   * 이후 에디터는 기존 초안 텍스트가 채워진 상태로 `Step 2(수정 모드)`로 전환되며, 타이머는 `draft2_duration_sec`로 새로 측정.
   * `Step 2` 에디터에 `onPaste` 이벤트 리스너를 달아 붙여넣기 횟수(`paste_event_count`)를 조용히 로깅(사용자에게 경고 표시 금지).
4. **자동 임시 저장 및 글자 수 카운터:**
   * 작성 중 이탈 방지를 위해 30초마다 로컬 스토리지 또는 DB에 임시 저장.
   * 에디터 하단에 공백 포함 실시간 글자 수 표시 (권장: `600~700자`, 최소 제출 기준: `300자 이상` 등 소프트 가드 설정).
5. **사전·사후 평가 통제 배너:**
   * `pre_test` 및 `post_test` 화면에는 AI 피드백 버튼이 절대 노출되지 않아야 하며, 상단에 *"본 평가는 실력 변화를 정확히 측정하기 위해 AI나 번역기를 사용하지 않고 혼자 작성해 주세요."* 안내 배너 고정.

---

## 4. AI 피드백 엔진 명세 (API Route)

* **엔드포인트:** `POST /api/writing-lab/feedback`
* **모델 설정:** 소논문 1에서 검증된 글로벌 추론/범용 모델(예: `gemini-2.5-pro` 또는 기존 앱에 연동된 최신 안정 모델) 사용.
* **파라미터 고정:** `temperature: 0.2` (일관성 통제).
* **폴백 로깅:** API 오류로 폴백 모델이 호출될 경우, 반드시 실제 응답을 생성한 모델명을 `ai_model_used`에 기록.

### 4.1. 시스템 프롬프트 (`prompt_version: 'v1.0_zeroshot'`)
> **주의:** 박사논문 핵심 이론(신수사학, 보편 청중, 툴민 6요소 등) 관련 용어를 절대 포함하지 말 것.

```text
당신은 외국인 유학생의 한국어 글쓰기를 돕는 친절한 한국어 작문 교사입니다.
학습자가 작성한 논증적 글쓰기 초안을 읽고, 아래 세 가지 항목에 따라 한국어로 피드백을 제공하십시오.

1. 문법 및 어휘: 맞춤법, 조사, 어미, 어색한 어휘나 표현을 찾아 자연스럽게 고치는 방법을 알려주십시오.
2. 내용 및 논리: 글의 주장이 명확한지, 근거와 내용 전개가 자연스러운지 검토하고 보완할 점을 제안하십시오.
3. 총평: 글의 장점과 수정할 때 가장 먼저 신경 써야 할 점을 2~3문장으로 요약하십시오.

[주의사항]
- 학습자가 이해하기 쉬운 명확한 한국어(해요체 또는 합쇼체)로 작성하십시오.
- 학습자의 글 전체를 대신 새로 써주지(전면 재작성) 마십시오. 학습자가 스스로 고칠 수 있도록 방향과 부분적인 예시만 제시하십시오.
```

### 4.2. 유저 프롬프트 템플릿
```text
[쓰기 과제 주제]
{{taskTopic}}

[학습자 초안]
{{draft1Text}}

위 초안을 읽고 피드백을 작성해 주세요.
```

---

## 5. 4주 커리큘럼 쓰기 과제 데이터 (총 5회기)

| 회기 (`session_order`) | 주차 (`week_number`) | 유형 (`session_type`) | AI 사용 | 과제 주제 (`task_topic`) | 에디터 상단 지시문 |
| :---: | :---: | :---: | :---: | :--- | :--- |
| **1** | 1주차 | `pre_test` | 미사용 | 대학 교양 수업의 전면 온라인 전환 확대 | 최근 여러 대학에서 교양 수업을 온라인(비대면)으로 운영하는 경우가 늘고 있습니다. 이에 대해 학습 효율이 높아진다는 의견과 교육의 질이 떨어진다는 의견이 맞서고 있습니다. **'대학 교양 수업의 온라인 전환 확대'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오.** (600~700자) |
| **2** | 2주차 | `training` | 사용 | 대학 리포트 작성 시 생성형 AI 사용 허용 | 최근 대학생들이 리포트를 작성할 때 ChatGPT 등 생성형 AI를 활용하는 사례가 늘고 있습니다. 이에 대해 학습 효율을 높이는 도구로 허용해야 한다는 의견과 사고력 저하 및 부정행위를 우려하는 의견이 대립합니다. **'대학 리포트 작성 시 생성형 AI의 공식적 허용'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오.** (600~700자) |
| **3** | 3주차 | `training` | 사용 | 식당과 카페의 무인 주문기(키오스크) 전면 도입 | 최근 한국 식당과 카페에서 직원 대신 무인 주문기(키오스크)를 도입하는 매장이 급증하고 있습니다. 인건비 절감과 주문 편의성을 강조하는 입장과 디지털 취약계층의 소외 및 소통 단절을 우려하는 입장이 맞섭니다. **'식당·카페의 키오스크 전면 도입'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오.** (600~700자) |
| **4** | 4주차(초) | `training` | 사용 | 카페 내 일회용 컵 사용 전면 금지 | 환경 오염을 줄이기 위해 카페 내 일회용 컵 사용을 전면 금지해야 한다는 목소리가 높습니다. 환경 보호를 위해 반드시 필요하다는 의견과 소비자 불편 및 소상공인의 부담이 크다는 의견이 대립합니다. **'카페 내 일회용 컵 사용 전면 금지'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오.** (600~700자) |
| **5** | 4주차(말) | `post_test` | 미사용 | 대학 수업에서 조별 과제 비중 확대 | 최근 대학 수업에서 협업 능력을 기르기 위해 조별 과제(팀 프로젝트) 비중을 늘리는 추세입니다. 소통과 문제 해결 능력을 키울 수 있다는 의견과 무임승차 문제 및 평가 공정성 저하를 우려하는 의견이 맞섭니다. **'대학 수업에서 조별 과제 비중 확대'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오.** (600~700자) |

---

## 6. IRB 전자 동의서 및 사전·사후 설문 데이터

### 6.1. IRB 전자 동의서 (`/consent`)
* **필수 체크박스 3개 (모두 체크 + 성명 입력 시 활성화):**
  1. `[필수]` 본인은 연구 참여 설명문(4주 비대면 진행, 전문가 1:1 진단 리포트 및 2만 원 상당 모바일 상품권 제공, 중도 포기 시 불이익 없음)을 충분히 읽고 이해하였으며, 자발적으로 연구 참여에 동의합니다.
  2. `[필수]` 본인의 익명화된 글쓰기 데이터, 앱 내 수정 로그, 설문 응답이 학술 연구 및 논문 게재 목적으로 활용되는 것에 동의합니다.
  3. `[필수]` 1:1 쓰기 진단 리포트 발송 및 완주 사례품 지급을 위해 이메일(또는 연락처)을 수집·이용하고, 지급 완료 후 파기하는 것에 동의합니다.
* **입력 필드:** 성명(`full_name`), 이메일(`email`), 연락처/위챗 ID(`contact_info`).
* **강조 안내문:** *"연구 참여 여부나 중도 포기는 정규 수업의 출석, 성적, 평가와 전혀 무관하며 어떠한 불이익도 발생하지 않습니다."*

### 6.2. 사전 설문 (`/survey/pre`)
* **A. 배경 정보 (`background_info`):**
  * 소속(대학 학부생-전공 입력 / 어학당-급수 입력 / 기타)
  * 보유 TOPIK 급수(6급 / 5급 / 4급 / 3급 이하 / 미응시)
  * 평소 한국어 글쓰기 시 AI 사용 빈도(전혀 안 씀 / 가끔 / 보통 / 자주)
  * 주 사용 목적(복수 선택: 문법·맞춤법 교정 / 어휘·표현 찾기 / 아이디어·개요 짜기 / 번역 / 논리 점검)
* **B. 5점 리커트 척도 문항 (`likert_responses`, 1: 전혀 그렇지 않다 ~ 5: 매우 그렇다):**
  * `PRE-SE1`: 나는 한국어로 내 주장을 명확하게 쓰는 데 자신이 있다.
  * `PRE-SE2`: 나는 내 주장을 뒷받침하는 타당한 근거를 논리적으로 쓸 수 있다.
  * `PRE-SE3`: 나는 내 생각과 다른 의견(반론)을 고려하여 글을 쓸 수 있다.
  * `PRE-SE4`: 나는 한국어 논증 글쓰기에서 문법과 어휘를 정확하게 사용할 수 있다.
  * `PRE-ANX1`: 한국어로 논리적인 글을 써야 할 때 막막하고 부담스럽다. *(역채점)*
  * `PRE-AI1`: AI 피드백을 받으면 내 한국어 문법과 표현 실력이 좋아질 것 같다.
  * `PRE-AI2`: AI 피드백을 받으면 내 글의 논리성과 설득력이 높아질 것 같다.
  * `PRE-ETH1`: 글쓰기 과제에 AI의 도움을 받으면 '부정행위'나 '표절'로 의심받을까 봐 불안하다.
  * `PRE-ETH2`: 한국어 글쓰기에서 AI를 어디까지 써도 되는지(허용 범위) 기준이 헷갈린다.
  * `PRE-AUTH1`: AI의 도움을 받아 글을 고치면 그 글이 온전히 '내가 쓴 글' 같지 않을 것 같다.

### 6.3. 사후 설문 (`/survey/post`)
* **A. 5점 리커트 척도 문항 (`likert_responses`):**
  * `POST-SE1` ~ `POST-SE4`, `POST-ANX1`: 사전 설문 `PRE-SE1` ~ `PRE-ANX1`과 **완전히 동일한 문항**.
  * `POST-S1`: 앱의 AI 피드백은 내 글의 문법과 맞춤법 오류를 고치는 데 큰 도움이 되었다.
  * `POST-S2`: 앱의 AI 피드백은 더 자연스러운 한국어 어휘와 표현을 배우는 데 도움이 되었다.
  * `POST-S3`: AI 피드백을 즉시 받을 수 있어서 글쓰기에 대한 부담과 불안이 줄어들었다.
  * `POST-W1`: 앱의 AI 피드백은 내 주장의 논리적 약점이 무엇인지 구체적으로 알려주었다.
  * `POST-W2`: AI 피드백을 보고 내 글의 근거를 더 설득력 있게 보강하는 방법을 알 수 있었다.
  * `POST-W3`: AI 피드백은 내 글의 논리가 부족해도 대체로 좋게 평가(동의)하는 경향이 있었다.
  * `POST-W4`: AI가 제시한 내용 관련 피드백은 너무 추상적이어서 어떻게 고쳐야 할지 막막했다.
  * `POST-AUTH1`: 앱에서 초안을 직접 쓰고 AI 피드백을 참고해 고치니, 최종 글이 '내가 쓴 글'이라는 주체성이 느껴졌다.
  * `POST-PROC1`: 내가 쓴 초안과 수정 과정이 앱에 기록되는 방식은 AI를 '부정행위'가 아닌 '학습 도구'로 느끼게 해 주었다.
  * `POST-FL1`: 나는 AI가 제안한 문법·어휘 수정 내용을 대부분 그대로 받아들여 고쳤다.
  * `POST-FL2`: 나는 AI가 제안한 내용·논리 피드백이 타당한지 스스로 비판적으로 검토해 보았다.
  * `POST-FL3`: 앞으로 AI 작문 피드백을 받을 때, AI가 잘하는 것과 못 하는 것을 구분해서 활용할 수 있을 것 같다.
* **B. 개방형 주관식 문항 (`open_ended_responses`):**
  * `OPEN-1`: 4주 동안 이 AI 작문 앱을 사용하면서 **가장 도움이 되었던 점**은 무엇입니까?
  * `OPEN-2`: AI 피드백을 보고 글을 고칠 때 **가장 아쉽거나, 이해하기 어렵거나, 도움이 되지 않았던 점**은 무엇입니까?
  * `OPEN-3`: 이 앱처럼 초안과 수정 과정을 거치며 AI 피드백을 받는 방식이 평소 느꼈던 **AI 사용에 대한 부담(표절·부정행위 걱정)**을 줄여주었나요? 그 이유는 무엇인가요?
  * `OPEN-4`: 앞으로 유학생을 위한 더 좋은 AI 한국어 쓰기 앱을 만든다면 **어떤 기능이나 피드백 방식이 추가**되면 좋겠습니까?

---

## 7. 관리자(연구자) 전용 대시보드 (`/admin/writing-lab`)

기존 앱의 관리자 권한(Admin Role) 체크를 적용하여 연구자 본인만 접근 가능하도록 구현합니다.

1. **참여자 진행 현황표:** `participant_code`, 성명(마스킹 토글 가능), 1~5회기 완료 여부, 사후 설문 완료 여부, 리포트/상품권 발송 체크박스(`report_sent`, `reward_sent`).
2. **원클릭 CSV 다운로드 버튼 3종 (UTF-8 BOM 인코딩 필수 - 엑셀 한글 깨짐 방지):**
   * **① 채점자용 블라인드 CSV:** `pre_test`와 `post_test`의 텍스트만 추출하되, `participant_code`와 `session_type`을 숨기고 **무작위 셔플된 블라인드 코드(`BLIND-001`~)**와 `text`만 포함. (별도의 매핑 키 CSV 함께 다운로드)
   * **② 통계 분석용 전체 작문·로그 CSV:** `participant_code`, `week_number`, `session_type`, `draft1_text`, `draft1_char_count`, `draft1_duration_sec`, `ai_model_used`, `ai_feedback_text`, `draft2_text`, `draft2_char_count`, `draft2_duration_sec`, `paste_event_count`.
   * **③ 사전·사후 설문 통합 CSV:** `participant_code` 기준으로 사전·사후 리커트 점수 및 주관식 응답을 행(Row) 단위로 병합하여 출력.