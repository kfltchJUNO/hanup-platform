import {
  WritingLabCurriculumTask,
  LikertItemSpec,
  OpenEndedItemSpec,
} from '../../types/writingLab';

/**
 * 1. 4주 커리큘럼 쓰기 과제 데이터 (총 5회기) - 명세서 섹션 5
 */
export const WRITING_LAB_CURRICULUM: WritingLabCurriculumTask[] = [
  {
    session_order: 1,
    week_number: 1,
    week_label: '1주차',
    session_type: 'pre_test',
    uses_ai: false,
    task_topic: '대학 교양 수업의 전면 온라인 전환 확대',
    instruction:
      "최근 여러 대학에서 교양 수업을 온라인(비대면)으로 운영하는 경우가 늘고 있습니다. 이에 대해 학습 효율이 높아진다는 의견과 교육의 질이 떨어진다는 의견이 맞서고 있습니다. '대학 교양 수업의 온라인 전환 확대'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오. (600~700자)",
    recommended_chars: [600, 700],
    min_chars: 300,
  },
  {
    session_order: 2,
    week_number: 2,
    week_label: '2주차',
    session_type: 'training',
    uses_ai: true,
    task_topic: '대학 리포트 작성 시 생성형 AI 사용 허용',
    instruction:
      "최근 대학생들이 리포트를 작성할 때 ChatGPT 등 생성형 AI를 활용하는 사례가 늘고 있습니다. 이에 대해 학습 효율을 높이는 도구로 허용해야 한다는 의견과 사고력 저하 및 부정행위를 우려하는 의견이 대립합니다. '대학 리포트 작성 시 생성형 AI의 공식적 허용'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오. (600~700자)",
    recommended_chars: [600, 700],
    min_chars: 300,
  },
  {
    session_order: 3,
    week_number: 3,
    week_label: '3주차',
    session_type: 'training',
    uses_ai: true,
    task_topic: '식당과 카페의 무인 주문기(키오스크) 전면 도입',
    instruction:
      "최근 한국 식당과 카페에서 직원 대신 무인 주문기(키오스크)를 도입하는 매장이 급증하고 있습니다. 인건비 절감과 주문 편의성을 강조하는 입장과 디지털 취약계층의 소외 및 소통 단절을 우려하는 입장이 맞섭니다. '식당·카페의 키오스크 전면 도입'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오. (600~700자)",
    recommended_chars: [600, 700],
    min_chars: 300,
  },
  {
    session_order: 4,
    week_number: 4,
    week_label: '4주차(초)',
    session_type: 'training',
    uses_ai: true,
    task_topic: '카페 내 일회용 컵 사용 전면 금지',
    instruction:
      "환경 오염을 줄이기 위해 카페 내 일회용 컵 사용을 전면 금지해야 한다는 목소리가 높습니다. 환경 보호를 위해 반드시 필요하다는 의견과 소비자 불편 및 소상공인의 부담이 크다는 의견이 대립합니다. '카페 내 일회용 컵 사용 전면 금지'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오. (600~700자)",
    recommended_chars: [600, 700],
    min_chars: 300,
  },
  {
    session_order: 5,
    week_number: 4,
    week_label: '4주차(말)',
    session_type: 'post_test',
    uses_ai: false,
    task_topic: '대학 수업에서 조별 과제 비중 확대',
    instruction:
      "최근 대학 수업에서 협업 능력을 기르기 위해 조별 과제(팀 프로젝트) 비중을 늘리는 추세입니다. 소통과 문제 해결 능력을 키울 수 있다는 의견과 무임승차 문제 및 평가 공정성 저하를 우려하는 의견이 맞섭니다. '대학 수업에서 조별 과제 비중 확대'에 대해 찬성 또는 반대 입장을 선택하고, 그 이유를 논리적으로 쓰십시오. (600~700자)",
    recommended_chars: [600, 700],
    min_chars: 300,
  },
];

/**
 * 2. IRB 전자 동의서 필수 체크박스 3종 & 강조 안내문 - 명세서 섹션 6.1
 */
export const IRB_CONSENT_ITEMS = [
  {
    id: 'consent_1',
    label:
      '[필수] 본인은 연구 참여 설명문(4주 비대면 진행, 전문가 1:1 진단 리포트 및 2만 원 상당 모바일 상품권 제공, 중도 포기 시 불이익 없음)을 충분히 읽고 이해하였으며, 자발적으로 연구 참여에 동의합니다.',
  },
  {
    id: 'consent_2',
    label:
      '[필수] 본인의 익명화된 글쓰기 데이터, 앱 내 수정 로그, 설문 응답이 학술 연구 및 논문 게재 목적으로 활용되는 것에 동의합니다.',
  },
  {
    id: 'consent_3',
    label:
      '[필수] 1:1 쓰기 진단 리포트 발송 및 완주 사례품 지급을 위해 이메일(또는 연락처)을 수집·이용하고, 지급 완료 후 파기하는 것에 동의합니다.',
  },
] as const;

export const IRB_EMPHASIS_NOTICE =
  '연구 참여 여부나 중도 포기는 정규 수업의 출석, 성적, 평가와 전혀 무관하며 어떠한 불이익도 발생하지 않습니다.';

/**
 * 3. 사전 설문 배경 정보 선택지 & 10개 리커트 문항 - 명세서 섹션 6.2
 */
export const AI_USAGE_PURPOSE_OPTIONS = [
  '문법·맞춤법 교정',
  '어휘·표현 찾기',
  '아이디어·개요 짜기',
  '번역',
  '논리 점검',
] as const;

export const LIKERT_SCALE_LABELS = [
  { value: 1, label: '전혀 그렇지 않다' },
  { value: 2, label: '그렇지 않다' },
  { value: 3, label: '보통이다' },
  { value: 4, label: '그렇다' },
  { value: 5, label: '매우 그렇다' },
] as const;

export const PRE_SURVEY_LIKERT_ITEMS: LikertItemSpec[] = [
  {
    code: 'PRE-SE1',
    text: '나는 한국어로 내 주장을 명확하게 쓰는 데 자신이 있다.',
    categoryLabel: '쓰기 자기효능감 (Self-Efficacy)',
  },
  {
    code: 'PRE-SE2',
    text: '나는 내 주장을 뒷받침하는 타당한 근거를 논리적으로 쓸 수 있다.',
    categoryLabel: '쓰기 자기효능감 (Self-Efficacy)',
  },
  {
    code: 'PRE-SE3',
    text: '나는 내 생각과 다른 의견(반론)을 고려하여 글을 쓸 수 있다.',
    categoryLabel: '쓰기 자기효능감 (Self-Efficacy)',
  },
  {
    code: 'PRE-SE4',
    text: '나는 한국어 논증 글쓰기에서 문법과 어휘를 정확하게 사용할 수 있다.',
    categoryLabel: '쓰기 자기효능감 (Self-Efficacy)',
  },
  {
    code: 'PRE-ANX1',
    text: '한국어로 논리적인 글을 써야 할 때 막막하고 부담스럽다.',
    reverseScored: true,
    categoryLabel: '쓰기 불안 (Writing Anxiety)',
  },
  {
    code: 'PRE-AI1',
    text: 'AI 피드백을 받으면 내 한국어 문법과 표현 실력이 좋아질 것 같다.',
    categoryLabel: 'AI 피드백 기대감 (AI Expectancy)',
  },
  {
    code: 'PRE-AI2',
    text: 'AI 피드백을 받으면 내 글의 논리성과 설득력이 높아질 것 같다.',
    categoryLabel: 'AI 피드백 기대감 (AI Expectancy)',
  },
  {
    code: 'PRE-ETH1',
    text: "글쓰기 과제에 AI의 도움을 받으면 '부정행위'나 '표절'로 의심받을까 봐 불안하다.",
    categoryLabel: 'AI 윤리·주체성 인식 (Ethics & Authorship)',
  },
  {
    code: 'PRE-ETH2',
    text: '한국어 글쓰기에서 AI를 어디까지 써도 되는지(허용 범위) 기준이 헷갈린다.',
    categoryLabel: 'AI 윤리·주체성 인식 (Ethics & Authorship)',
  },
  {
    code: 'PRE-AUTH1',
    text: "AI의 도움을 받아 글을 고치면 그 글이 온전히 '내가 쓴 글' 같지 않을 것 같다.",
    categoryLabel: 'AI 윤리·주체성 인식 (Ethics & Authorship)',
  },
];

/**
 * 4. 사후 설문 17개 리커트 문항 & 4개 개방형 주관식 문항 - 명세서 섹션 6.3
 */
export const POST_SURVEY_LIKERT_ITEMS: LikertItemSpec[] = [
  {
    code: 'POST-SE1',
    text: '나는 한국어로 내 주장을 명확하게 쓰는 데 자신이 있다.',
    categoryLabel: '사후 쓰기 자기효능감 (Post Self-Efficacy)',
  },
  {
    code: 'POST-SE2',
    text: '나는 내 주장을 뒷받침하는 타당한 근거를 논리적으로 쓸 수 있다.',
    categoryLabel: '사후 쓰기 자기효능감 (Post Self-Efficacy)',
  },
  {
    code: 'POST-SE3',
    text: '나는 내 생각과 다른 의견(반론)을 고려하여 글을 쓸 수 있다.',
    categoryLabel: '사후 쓰기 자기효능감 (Post Self-Efficacy)',
  },
  {
    code: 'POST-SE4',
    text: '나는 한국어 논증 글쓰기에서 문법과 어휘를 정확하게 사용할 수 있다.',
    categoryLabel: '사후 쓰기 자기효능감 (Post Self-Efficacy)',
  },
  {
    code: 'POST-ANX1',
    text: '한국어로 논리적인 글을 써야 할 때 막막하고 부담스럽다.',
    reverseScored: true,
    categoryLabel: '사후 쓰기 불안 (Post Writing Anxiety)',
  },
  {
    code: 'POST-S1',
    text: '앱의 AI 피드백은 내 글의 문법과 맞춤법 오류를 고치는 데 큰 도움이 되었다.',
    categoryLabel: 'AI 피드백 유용성 (표층·언어적 도움)',
  },
  {
    code: 'POST-S2',
    text: '앱의 AI 피드백은 더 자연스러운 한국어 어휘와 표현을 배우는 데 도움이 되었다.',
    categoryLabel: 'AI 피드백 유용성 (표층·언어적 도움)',
  },
  {
    code: 'POST-S3',
    text: 'AI 피드백을 즉시 받을 수 있어서 글쓰기에 대한 부담과 불안이 줄어들었다.',
    categoryLabel: 'AI 피드백 유용성 (표층·언어적 도움)',
  },
  {
    code: 'POST-W1',
    text: '앱의 AI 피드백은 내 주장의 논리적 약점이 무엇인지 구체적으로 알려주었다.',
    categoryLabel: 'AI 피드백 한계 인식 (심층·논증적 평가)',
  },
  {
    code: 'POST-W2',
    text: 'AI 피드백을 보고 내 글의 근거를 더 설득력 있게 보강하는 방법을 알 수 있었다.',
    categoryLabel: 'AI 피드백 한계 인식 (심층·논증적 평가)',
  },
  {
    code: 'POST-W3',
    text: 'AI 피드백은 내 글의 논리가 부족해도 대체로 좋게 평가(동의)하는 경향이 있었다.',
    categoryLabel: 'AI 피드백 한계 인식 (심층·논증적 평가)',
  },
  {
    code: 'POST-W4',
    text: 'AI가 제시한 내용 관련 피드백은 너무 추상적이어서 어떻게 고쳐야 할지 막막했다.',
    categoryLabel: 'AI 피드백 한계 인식 (심층·논증적 평가)',
  },
  {
    code: 'POST-AUTH1',
    text: "앱에서 초안을 직접 쓰고 AI 피드백을 참고해 고치니, 최종 글이 '내가 쓴 글'이라는 주체성이 느껴졌다.",
    categoryLabel: '작문 주체성 및 피드백 리터러시 (Authorship & Feedback Literacy)',
  },
  {
    code: 'POST-PROC1',
    text: "내가 쓴 초안과 수정 과정이 앱에 기록되는 방식은 AI를 '부정행위'가 아닌 '학습 도구'로 느끼게 해 주었다.",
    categoryLabel: '작문 주체성 및 피드백 리터러시 (Authorship & Feedback Literacy)',
  },
  {
    code: 'POST-FL1',
    text: '나는 AI가 제안한 문법·어휘 수정 내용을 대부분 그대로 받아들여 고쳤다.',
    categoryLabel: '작문 주체성 및 피드백 리터러시 (Authorship & Feedback Literacy)',
  },
  {
    code: 'POST-FL2',
    text: '나는 AI가 제안한 내용·논리 피드백이 타당한지 스스로 비판적으로 검토해 보았다.',
    categoryLabel: '작문 주체성 및 피드백 리터러시 (Authorship & Feedback Literacy)',
  },
  {
    code: 'POST-FL3',
    text: '앞으로 AI 작문 피드백을 받을 때, AI가 잘하는 것과 못 하는 것을 구분해서 활용할 수 있을 것 같다.',
    categoryLabel: '작문 주체성 및 피드백 리터러시 (Authorship & Feedback Literacy)',
  },
];

export const POST_SURVEY_OPEN_ENDED_ITEMS: OpenEndedItemSpec[] = [
  {
    code: 'OPEN-1',
    question: '4주 동안 이 AI 작문 앱을 사용하면서 가장 도움이 되었던 점은 무엇입니까?',
    placeholder: '문법 교정, 표현 확장, 글쓰기 부담 감소 등 자유롭게 적어 주세요.',
  },
  {
    code: 'OPEN-2',
    question:
      'AI 피드백을 보고 글을 고칠 때 가장 아쉽거나, 이해하기 어렵거나, 도움이 되지 않았던 점은 무엇입니까?',
    placeholder: '피드백이 추상적이었던 점, 논리 보완의 어려움 등을 솔직하게 적어 주세요.',
  },
  {
    code: 'OPEN-3',
    question:
      '이 앱처럼 초안과 수정 과정을 거치며 AI 피드백을 받는 방식이 평소 느꼈던 AI 사용에 대한 부담(표절·부정행위 걱정)을 줄여주었나요? 그 이유는 무엇인가요?',
    placeholder: '초안 작성 후 수정하는 과정이 본인에게 어떤 느낌이었는지 적어 주세요.',
  },
  {
    code: 'OPEN-4',
    question:
      '앞으로 유학생을 위한 더 좋은 AI 한국어 쓰기 앱을 만든다면 어떤 기능이나 피드백 방식이 추가되면 좋겠습니까?',
    placeholder: '바라는 기능이나 개선 아이디어를 자유롭게 제안해 주세요.',
  },
];

/**
 * 5. 제로샷 AI 피드백 시스템 프롬프트 (`prompt_version: 'v1.0_zeroshot'`) - 명세서 섹션 4.1
 * 주의: 신수사학, 보편 청중, 툴민 6요소 등 박사논문 실험 처치 용어 절대 배제
 */
export const ZEROSHOT_SYSTEM_PROMPT_V1 = `당신은 외국인 유학생의 한국어 글쓰기를 돕는 친절한 한국어 작문 교사입니다.
학습자가 작성한 논증적 글쓰기 초안을 읽고, 아래 세 가지 항목에 따라 한국어로 피드백을 제공하십시오.

1. 문법 및 어휘: 맞춤법, 조사, 어미, 어색한 어휘나 표현을 찾아 자연스럽게 고치는 방법을 알려주십시오.
2. 내용 및 논리: 글의 주장이 명확한지, 근거와 내용 전개가 자연스러운지 검토하고 보완할 점을 제안하십시오.
3. 총평: 글의 장점과 수정할 때 가장 먼저 신경 써야 할 점을 2~3문장으로 요약하십시오.

[주의사항]
- 학습자가 이해하기 쉬운 명확한 한국어(해요체 또는 합쇼체)로 작성하십시오.
- 학습자의 글 전체를 대신 새로 써주지(전면 재작성) 마십시오. 학습자가 스스로 고칠 수 있도록 방향과 부분적인 예시만 제시하십시오.`;
