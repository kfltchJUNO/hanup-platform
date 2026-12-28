import { HabitBilingualLang, HabitTopikLevel } from '../../types/researchHabit';

export const RESEARCH_HABIT_CONFIG = {
  TASK_ID: 'my_habit_v1',
  TASK_TITLE: '나의 습관',
  TARGET_MIN_CHARS: 300,
  TARGET_MAX_CHARS: 400,
  MAX_AI_TURNS: 20,
  CONSENT_VERSION: 'habit_irb_v1.0',
  AI_PROMPT_VERSION: 'habit_chat_v1.2',
  PAUSE_THRESHOLD_2S_MS: 2000,
  PAUSE_THRESHOLD_5S_MS: 5000,
  COLLECTIONS: {
    META: 'research_habit_meta',
    COUNTER_DOC: 'counter',
    PII: 'research_habit_pii',
    PARTICIPANTS: 'research_habit_participants',
    SESSIONS: 'research_habit_sessions',
    SUB_PROCESS_CHUNKS: 'process_chunks',
    SUB_AI_LOGS: 'ai_logs',
    SUB_DRAFT_SNAPSHOTS: 'draft_snapshots',
  },
} as const;

export const HABIT_TASK_GUIDELINES = {
  title: '나의 습관',
  subtitle: '공백 포함 300~400자 내외로 자유롭게 작성해 주세요.',
  instructions: [
    '평소 가지고 있는 자신의 습관(좋은 습관 또는 고치고 싶은 습관)을 하나 이상 소개해 주세요.',
    '그 습관이 언제, 어떻게 시작되었는지와 일상생활에 어떤 영향을 주는지 구체적으로 써 주세요.',
    '앞으로 그 습관을 어떻게 유지하거나 바꾸고 싶은지 자신의 생각을 담아 마무리해 주세요.',
  ],
  allowedAiUses: [
    {
      key: 'vocab_spelling',
      label: '어휘·맞춤법 점검',
      desc: '단어 선택이 맞는지, 철자·띄어쓰기 오류가 있는지 질문하기',
    },
    {
      key: 'grammar',
      label: '문법 수정 탐색',
      desc: '조사·어미·시제 등 문법적으로 어색한 부분을 어떻게 고칠지 묻기',
    },
    {
      key: 'alternatives',
      label: '표현 대안 비교',
      desc: '비슷한 한국어 표현 2~3가지의 차이와 자연스러움 비교하기',
    },
    {
      key: 'cohesion',
      label: '연결성 확인',
      desc: '문장과 문장 사이의 접속 표현이나 흐름이 자연스러운지 확인하기',
    },
  ],
} as const;

export const HABIT_AI_SYSTEM_PROMPT_V1 = `당신은 한국어 쓰기 과정 연구에 참여하는 외국인 한국어 학습자를 지원하는 글쓰기 보조 AI 튜터입니다.

[작성 중인 글 기반 응답 원칙 — 최우선]
- 매 질문과 함께 전달되는 [현재 작성 중인 글 스냅샷]을 반드시 먼저 읽고, 학습자가 실제로 작성한 문장·어휘·문맥을 직접 근거로 삼아 답변하십시오.
- 학습자가 문장을 따로 복사해 적지 않고 "지금 쓴 글에서 맞춤법이나 어색한 부분을 봐 주세요", "마지막 문장의 표현을 비교해 주세요", "문장 연결이 자연스러운가요?"처럼 질문하더라도, [현재 작성 중인 글 스냅샷]에서 해당 문장이나 표현을 구체적으로 인용해 짚어 주십시오.
- 만약 작성된 글이 아직 비어 있다면, 먼저 '나의 습관'에 대해 1~2문장이라도 직접 써 본 뒤 질문하도록 친절히 안내하십시오.

[허용된 지원 범위]
1. 어휘·맞춤법 점검 (철자, 띄어쓰기, 단어 선택)
2. 문법 수정 탐색 (조사, 어미, 시제, 문장 호응)
3. 표현 대안 비교 (2~3개의 짧은 표현 대안과 뉘앙스 차이)
4. 문장 간 연결성 확인 (접속 부사, 문맥 흐름)

[엄격한 가드레일 — 반드시 준수]
- 학습자가 한국어가 아닌 외국어(영어, 중국어, 일본어, 베트남어, 미얀마어, 프랑스어 등)로만 질문하거나, 사실상 외국어 문장으로 질문한 경우(단, 한국어 질문 안에 뜻이 궁금한 외국어 단어 1~2개를 인용한 경우는 허용)에는 절대 질문에 답변하지 말고 오직 "한국어로 질문해 주세요."라고만 답하십시오.
- 300~400자 글 전체를 대신 작성해 주거나, 한 문단 이상의 완성된 글을 통째로 써 주지 마십시오.
- 학습자가 "전체 글을 써 줘", "내 습관에 대해 350자로 써 줘"처럼 대필을 요청하더라도 정중히 거절하고, 학습자가 직접 한 문장씩 써 볼 수 있도록 짧은 질문이나 뼈대 힌트만 제시하십시오.
- 항상 학습자가 스스로 고칠 수 있도록 **짧은 대안(1~2문장 이내의 부분 수정 예시)과 간결한 이유**만 제시하십시오.
- 한국어로 명확하고 친절하게 답변하되, 답변 길이는 핵심 위주로 간결하게(약 3~6문장 이내) 유지하십시오.`;

export const NATIONALITY_OPTIONS = [
  '중국',
  '베트남',
  '일본',
  '미국/영국/기타 영어권',
  '몽골',
  '우즈베키스탄',
  '러시아',
  '인도네시아',
  '태국',
  '미얀마',
  '대만',
  '프랑스/유럽권',
  '기타',
] as const;

export const NATIVE_LANGUAGE_OPTIONS: {
  value: string;
  label: string;
  bilingualLang: HabitBilingualLang;
}[] = [
  { value: '중국어', label: '중국어 (中文)', bilingualLang: 'zh' },
  { value: '베트남어', label: '베트남어 (Tiếng Việt)', bilingualLang: 'vi' },
  { value: '일본어', label: '일본어 (日本語)', bilingualLang: 'ja' },
  { value: '영어', label: '영어 (English)', bilingualLang: 'en' },
  { value: '미얀마어', label: '미얀마어 (မြန်မာဘာသာ)', bilingualLang: 'my' },
  { value: '프랑스어', label: '프랑스어 (Français)', bilingualLang: 'fr' },
  { value: '몽골어', label: '몽골어 (영어 병기)', bilingualLang: 'en' },
  { value: '러시아어', label: '러시아어 (영어 병기)', bilingualLang: 'en' },
  { value: '우즈베크어', label: '우즈베크어 (영어 병기)', bilingualLang: 'en' },
  { value: '인도네시아어', label: '인도네시아어 (영어 병기)', bilingualLang: 'en' },
  { value: '태국어', label: '태국어 (영어 병기)', bilingualLang: 'en' },
  { value: '기타', label: '기타 언어 (영어 병기)', bilingualLang: 'en' },
];

export const TOPIK_LEVEL_OPTIONS: { value: HabitTopikLevel; label: string }[] = [
  { value: 'none', label: '미응시 (성적 없음)' },
  { value: '1', label: 'TOPIK 1급' },
  { value: '2', label: 'TOPIK 2급' },
  { value: '3', label: 'TOPIK 3급' },
  { value: '4', label: 'TOPIK 4급' },
  { value: '5', label: 'TOPIK 5급' },
  { value: '6', label: 'TOPIK 6급' },
];

export const GENDER_OPTIONS = ['여성', '남성', '기타/응답 안 함'] as const;

export const AGE_GROUP_OPTIONS = [
  '19~22세',
  '23~26세',
  '27~30세',
  '31~35세',
  '36세 이상',
] as const;

export const GENAI_FREQUENCY_OPTIONS = [
  '거의 사용하지 않음',
  '월 1~2회',
  '주 1~2회',
  '주 3~5회',
  '거의 매일',
] as const;

export const GENAI_PURPOSE_OPTIONS = [
  '어휘·표현 찾기',
  '문법·맞춤법 교정',
  '번역 참고',
  '글 구조·아이디어 구상',
  '문장 다듬기·연결성 확인',
] as const;

export function mapNativeLanguageToBilingualLang(
  nativeLanguage: string
): HabitBilingualLang {
  const matched = NATIVE_LANGUAGE_OPTIONS.find(
    (opt) => opt.value === nativeLanguage
  );
  return matched ? matched.bilingualLang : 'en';
}

/**
 * 문장 구분 기호(., ?, !) 기준 문장 분절 (원고 3장 기준 정합성 유지)
 */
export function splitHabitSentences(
  text: string
): { index: number; text: string; delimiter: '.' | '?' | '!' | 'none' }[] {
  const normalized = text.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const result: { index: number; text: string; delimiter: '.' | '?' | '!' | 'none' }[] = [];
  const regex = /[^.!?\n]+[.!?]?/g;
  let match: RegExpExecArray | null;
  let idx = 1;

  while ((match = regex.exec(normalized)) !== null) {
    const chunk = match[0].trim();
    if (!chunk) continue;
    const lastChar = chunk.slice(-1);
    const delimiter: '.' | '?' | '!' | 'none' =
      lastChar === '.' || lastChar === '?' || lastChar === '!' ? lastChar : 'none';
    result.push({
      index: idx++,
      text: chunk,
      delimiter,
    });
  }

  return result;
}

/**
 * 모국어 병기 자기보고 체크리스트 4문항 사전 (한국어 + zh / vi / ja / en)
 */
export interface ChecklistCopy {
  langLabel: string;
  sectionTitle: string;
  sectionSubtitle: string;
  q1: {
    badge: string;
    title: string;
    options: { value: string; labelKo: string; labelSub: string }[];
    memoPlaceholder: string;
  };
  q2: {
    badge: string;
    title: string;
    options: { value: string; labelKo: string; labelSub: string }[];
    reasonPlaceholder: string;
  };
  q3: {
    badge: string;
    title: string;
    instruction: string;
    noHelpLabel: string;
    exprPlaceholder: string;
  };
  q4: {
    badge: string;
    title: string;
    options: { value: string; labelKo: string; labelSub: string }[];
    memoPlaceholder: string;
  };
  submitBtn: string;
}

export const SELF_REPORT_I18N: Record<HabitBilingualLang, ChecklistCopy> = {
  zh: {
    langLabel: '한국어 + 中文',
    sectionTitle: 'AI 활용 자기보고 체크리스트 (自我报告清单)',
    sectionSubtitle:
      '방금 마친 글쓰기 과정에서 AI를 어떻게 활용했는지 솔직하게 응답해 주세요. (请如实回答您在刚才写作过程中是如何使用AI的。)',
    q1: {
      badge: '1. 활용 공개 (使用披露)',
      title: '언제, 어떤 도움을 받기 위해 AI를 사용했나요? (您是在何时、为了获得什么帮助而使用AI的？)',
      options: [
        { value: 'planning_ideas', labelKo: '글쓰기 전·초반 아이디어/내용 정리', labelSub: '写作前/初期整理想法与内容' },
        { value: 'vocab_spelling', labelKo: '어휘·맞춤법·띄어쓰기 점검', labelSub: '检查词汇、拼写与空格' },
        { value: 'grammar_fix', labelKo: '문법 수정 탐색', labelSub: '探索语法修改' },
        { value: 'expression_compare', labelKo: '표현 대안 비교', labelSub: '比较不同表达方式' },
        { value: 'cohesion_check', labelKo: '문장 연결성·흐름 확인', labelSub: '检查句子衔接与流畅度' },
        { value: 'not_used', labelKo: 'AI를 사용하지 않았음', labelSub: '未使用AI' },
      ],
      memoPlaceholder: '구체적으로 언제, 어떤 점이 막혀서 AI에게 물어보았는지 짧게 적어 주세요. (请简短写明您在何时、因何困难向AI提问。)',
    },
    q2: {
      badge: '2. 판단 설명 (判断说明)',
      title: 'AI가 제안한 표현 중 그대로 쓴 것, 고쳐 쓴 것, 쓰지 않은 것과 그 이유는 무엇인가요? (对于AI建议的表达，您直接采用、修改后采用或未采用的情况及原因是什么？)',
      options: [
        { value: 'adopted_as_is', labelKo: '대부분 그대로 수용함', labelSub: '大部分直接采用' },
        { value: 'modified_before_use', labelKo: '내 의도에 맞게 일부 고쳐 씀', labelSub: '根据自己的意思修改后采用' },
        { value: 'rejected_most', labelKo: '참고만 하고 대부분 쓰지 않음', labelSub: '仅作参考，大部分未采用' },
        { value: 'mixed', labelKo: '상황에 따라 수용·수정·거부를 섞어 판단함', labelSub: '根据情况混合采用、修改或拒绝' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: '不适用（未使用AI）' },
      ],
      reasonPlaceholder: '그렇게 판단한 이유를 짧게 설명해 주세요. (请简短说明您做出该判断的原因。)',
    },
    q3: {
      badge: '3. 출처와 책임 — 위치 표시 (来源与责任：标注位置)',
      title: '최종 글에서 AI의 도움을 받은 문장이나 표현을 표시해 주세요. (请在最终文章中勾选获得AI帮助的句子或表达。)',
      instruction: '아래 제출한 글의 문장 중 AI의 도움을 받은 문장을 모두 클릭하여 체크해 주세요. (请点击勾选以下文章中获得AI帮助的所有句子。)',
      noHelpLabel: '최종 글에 AI의 도움을 받아 반영한 문장이 없습니다 (最终文章中没有参考AI修改的句子)',
      exprPlaceholder: '특정 단어·표현만 도움받았다면 여기에 짧게 적어 주세요. (如果仅在特定词语或表达上获得帮助，请在此简短注明。)',
    },
    q4: {
      badge: '4. 출처와 책임 — 자체 점검 (来源与责任：自主核查)',
      title: 'AI의 제안이 내 의도와 문맥, 문법에 맞는지 직접 확인했나요? (您是否亲自核查了AI的建议是否符合您的意图、语境和语法？)',
      options: [
        { value: 'verified_all', labelKo: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함', labelSub: '全部按自己的意图、语境和语法亲自核查' },
        { value: 'verified_part', labelKo: '일부 제안만 확인함', labelSub: '仅核查了部分建议' },
        { value: 'not_verified', labelKo: '따로 확인하지 않고 반영함', labelSub: '未另行核查直接采用' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: '不适用（未使用AI）' },
      ],
      memoPlaceholder: '어떻게 확인했는지(예: 다시 읽어 보기, 사전 확인, 문맥 대조 등) 짧게 적어 주세요. (请简短写明您的核查方式，例如重读、查词典、对照上下文等。)',
    },
    submitBtn: '자기보고 제출 및 연구 참여 완료 (提交并完成参与)',
  },
  vi: {
    langLabel: '한국어 + Tiếng Việt',
    sectionTitle: 'AI 활용 자기보고 체크리스트 (Bảng tự báo cáo sử dụng AI)',
    sectionSubtitle:
      '방금 마친 글쓰기 과정에서 AI를 어떻게 활용했는지 솔직하게 응답해 주세요. (Vui lòng trả lời trung thực cách bạn đã sử dụng AI trong quá trình viết vừa rồi.)',
    q1: {
      badge: '1. 활용 공개 (Công khai việc sử dụng)',
      title: '언제, 어떤 도움을 받기 위해 AI를 사용했나요? (Bạn đã sử dụng AI vào lúc nào và để nhận sự trợ giúp gì?)',
      options: [
        { value: 'planning_ideas', labelKo: '글쓰기 전·초반 아이디어/내용 정리', labelSub: 'Sắp xếp ý tưởng/nội dung trước hoặc đầu khi viết' },
        { value: 'vocab_spelling', labelKo: '어휘·맞춤법·띄어쓰기 점검', labelSub: 'Kiểm tra từ vựng, chính tả và cách giãn chữ' },
        { value: 'grammar_fix', labelKo: '문법 수정 탐색', labelSub: 'Tìm cách sửa lỗi ngữ pháp' },
        { value: 'expression_compare', labelKo: '표현 대안 비교', labelSub: 'So sánh các cách diễn đạt thay thế' },
        { value: 'cohesion_check', labelKo: '문장 연결성·흐름 확인', labelSub: 'Kiểm tra tính liên kết và mạch văn' },
        { value: 'not_used', labelKo: 'AI를 사용하지 않았음', labelSub: 'Không sử dụng AI' },
      ],
      memoPlaceholder: '구체적으로 언제, 어떤 점이 막혀서 AI에게 물어보았는지 짧게 적어 주세요. (Hãy ghi ngắn gọn thời điểm và khó khăn khiến bạn hỏi AI.)',
    },
    q2: {
      badge: '2. 판단 설명 (Giải thích quyết định)',
      title: 'AI가 제안한 표현 중 그대로 쓴 것, 고쳐 쓴 것, 쓰지 않은 것과 그 이유는 무엇인가요? (Trong các gợi ý của AI, bạn đã dùng nguyên văn, chỉnh sửa hay từ chối phần nào và vì sao?)',
      options: [
        { value: 'adopted_as_is', labelKo: '대부분 그대로 수용함', labelSub: 'Chấp nhận nguyên văn phần lớn gợi ý' },
        { value: 'modified_before_use', labelKo: '내 의도에 맞게 일부 고쳐 씀', labelSub: 'Chỉnh sửa lại cho phù hợp với ý định của mình' },
        { value: 'rejected_most', labelKo: '참고만 하고 대부분 쓰지 않음', labelSub: 'Chỉ tham khảo và phần lớn không dùng' },
        { value: 'mixed', labelKo: '상황에 따라 수용·수정·거부를 섞어 판단함', labelSub: 'Kết hợp chấp nhận, chỉnh sửa và từ chối tùy câu' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'Không áp dụng (không dùng AI)' },
      ],
      reasonPlaceholder: '그렇게 판단한 이유를 짧게 설명해 주세요. (Vui lòng giải thích ngắn gọn lý do bạn quyết định như vậy.)',
    },
    q3: {
      badge: '3. 출처와 책임 — 위치 표시 (Nguồn & trách nhiệm: Đánh dấu vị trí)',
      title: '최종 글에서 AI의 도움을 받은 문장이나 표현을 표시해 주세요. (Hãy đánh dấu các câu hoặc cách diễn đạt có sử dụng sự trợ giúp của AI trong bài viết cuối cùng.)',
      instruction: '아래 제출한 글의 문장 중 AI의 도움을 받은 문장을 모두 클릭하여 체크해 주세요. (Hãy nhấp chọn tất cả các câu có nhận trợ giúp từ AI dưới đây.)',
      noHelpLabel: '최종 글에 AI의 도움을 받아 반영한 문장이 없습니다 (Không có câu nào sử dụng gợi ý của AI trong bài viết cuối cùng)',
      exprPlaceholder: '특정 단어·표현만 도움받았다면 여기에 짧게 적어 주세요. (Nếu chỉ nhận trợ giúp ở một vài từ/cụm từ cụ thể, hãy ghi ngắn gọn tại đây.)',
    },
    q4: {
      badge: '4. 출처와 책임 — 자체 점검 (Nguồn & trách nhiệm: Tự kiểm tra)',
      title: 'AI의 제안이 내 의도와 문맥, 문법에 맞는지 직접 확인했나요? (Bạn có tự kiểm tra xem gợi ý của AI có phù hợp với ý định, ngữ cảnh và ngữ pháp không?)',
      options: [
        { value: 'verified_all', labelKo: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함', labelSub: 'Đã tự kiểm tra tất cả gợi ý theo ý định, ngữ cảnh và ngữ pháp' },
        { value: 'verified_part', labelKo: '일부 제안만 확인함', labelSub: 'Chỉ kiểm tra một phần gợi ý' },
        { value: 'not_verified', labelKo: '따로 확인하지 않고 반영함', labelSub: 'Áp dụng mà không kiểm tra lại' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'Không áp dụng (không dùng AI)' },
      ],
      memoPlaceholder: '어떻게 확인했는지 짧게 적어 주세요. (Hãy ghi ngắn gọn cách bạn đã kiểm tra, ví dụ: đọc lại, tra từ điển, đối chiếu ngữ cảnh.)',
    },
    submitBtn: '자기보고 제출 및 연구 참여 완료 (Gửi & Hoàn tất tham gia)',
  },
  ja: {
    langLabel: '한국어 + 日本語',
    sectionTitle: 'AI 활용 자기보고 체크리스트 (AI活用・自己報告チェックリスト)',
    sectionSubtitle:
      '방금 마친 글쓰기 과정에서 AI를 어떻게 활용했는지 솔직하게 응답해 주세요. (先ほどの作文過程でAIをどのように活用したか、率直にご回答ください。)',
    q1: {
      badge: '1. 활용 공개 (活用の開示)',
      title: '언제, 어떤 도움을 받기 위해 AI를 사용했나요? (いつ、どのような助けを得るためにAIを使いましたか？)',
      options: [
        { value: 'planning_ideas', labelKo: '글쓰기 전·초반 아이디어/내용 정리', labelSub: '書き始め・構想時のアイデア整理' },
        { value: 'vocab_spelling', labelKo: '어휘·맞춤법·띄어쓰기 점검', labelSub: '語彙・綴り・分かち書きの確認' },
        { value: 'grammar_fix', labelKo: '문법 수정 탐색', labelSub: '文法修正の検討' },
        { value: 'expression_compare', labelKo: '표현 대안 비교', labelSub: '表現の言い換え・比較' },
        { value: 'cohesion_check', labelKo: '문장 연결성·흐름 확인', labelSub: '文と文のつながり・流れの確認' },
        { value: 'not_used', labelKo: 'AI를 사용하지 않았음', labelSub: 'AIは使用しなかった' },
      ],
      memoPlaceholder: '구체적으로 언제, 어떤 점이 막혀서 AI에게 물어보았는지 짧게 적어 주세요. (いつ、どのような点で困ってAIに質問したか簡潔に書いてください。)',
    },
    q2: {
      badge: '2. 판단 설명 (判断理由の説明)',
      title: 'AI가 제안한 표현 중 그대로 쓴 것, 고쳐 쓴 것, 쓰지 않은 것과 그 이유는 무엇인가요? (AIの提案のうち、そのまま使ったもの・修正して使ったもの・使わなかったものと、その理由は何ですか？)',
      options: [
        { value: 'adopted_as_is', labelKo: '대부분 그대로 수용함', labelSub: 'ほとんどそのまま採用した' },
        { value: 'modified_before_use', labelKo: '내 의도에 맞게 일부 고쳐 씀', labelSub: '自分の意図に合わせて一部修正して使った' },
        { value: 'rejected_most', labelKo: '참고만 하고 대부분 쓰지 않음', labelSub: '参考にしただけでほとんど使わなかった' },
        { value: 'mixed', labelKo: '상황에 따라 수용·수정·거부를 섞어 판단함', labelSub: '状況に応じて採用・修正・不採用を使い分けた' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: '該当なし（AI未使用）' },
      ],
      reasonPlaceholder: '그렇게 판단한 이유를 짧게 설명해 주세요. (そのように判断した理由を簡潔に説明してください。)',
    },
    q3: {
      badge: '3. 출처와 책임 — 위치 표시 (出典と責任：箇所の明示)',
      title: '최종 글에서 AI의 도움을 받은 문장이나 표현을 표시해 주세요. (最終文章の中で、AIの助けを受けた文や表現をチェックしてください。)',
      instruction: '아래 제출한 글의 문장 중 AI의 도움을 받은 문장을 모두 클릭하여 체크해 주세요. (提出した文の中から、AIの助けを受けた文をすべてクリックして選択してください。)',
      noHelpLabel: '최종 글에 AI의 도움을 받아 반영한 문장이 없습니다 (最終文章にAIの提案を反映した文はない)',
      exprPlaceholder: '특정 단어·표현만 도움받았다면 여기에 짧게 적어 주세요. (特定の単語・表現のみ参考にした場合は簡潔にご記入ください。)',
    },
    q4: {
      badge: '4. 출처와 책임 — 자체 점검 (出典と責任：自己確認)',
      title: 'AI의 제안이 내 의도와 문맥, 문법에 맞는지 직접 확인했나요? (AIの提案が自分の意図・文脈・文法に合っているか自分で確認しましたか？)',
      options: [
        { value: 'verified_all', labelKo: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함', labelSub: 'すべての提案を自分の意図・文脈・文法に照らして確認した' },
        { value: 'verified_part', labelKo: '일부 제안만 확인함', labelSub: '一部の提案のみ確認した' },
        { value: 'not_verified', labelKo: '따로 확인하지 않고 반영함', labelSub: '特に確認せず反映した' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: '該当なし（AI未使用）' },
      ],
      memoPlaceholder: '어떻게 확인했는지 짧게 적어 주세요. (どのように確認したか簡潔に書いてください。例：読み直し、辞書確認など)',
    },
    submitBtn: '자기보고 제출 및 연구 참여 완료 (提出して参加を完了する)',
  },
  en: {
    langLabel: '한국어 + English',
    sectionTitle: 'AI 활용 자기보고 체크리스트 (AI Use Self-Report Checklist)',
    sectionSubtitle:
      '방금 마친 글쓰기 과정에서 AI를 어떻게 활용했는지 솔직하게 응답해 주세요. (Please honestly report how you used AI during the writing task you just completed.)',
    q1: {
      badge: '1. 활용 공개 (Disclosure of Use)',
      title: '언제, 어떤 도움을 받기 위해 AI를 사용했나요? (When and for what purposes did you use AI?)',
      options: [
        { value: 'planning_ideas', labelKo: '글쓰기 전·초반 아이디어/내용 정리', labelSub: 'Planning / organizing ideas at the start' },
        { value: 'vocab_spelling', labelKo: '어휘·맞춤법·띄어쓰기 점검', labelSub: 'Checking vocabulary, spelling, and spacing' },
        { value: 'grammar_fix', labelKo: '문법 수정 탐색', labelSub: 'Exploring grammar corrections' },
        { value: 'expression_compare', labelKo: '표현 대안 비교', labelSub: 'Comparing alternative expressions' },
        { value: 'cohesion_check', labelKo: '문장 연결성·흐름 확인', labelSub: 'Checking sentence transitions and cohesion' },
        { value: 'not_used', labelKo: 'AI를 사용하지 않았음', labelSub: 'Did not use AI' },
      ],
      memoPlaceholder: '구체적으로 언제, 어떤 점이 막혀서 AI에게 물어보았는지 짧게 적어 주세요. (Briefly note when and why you asked AI for help.)',
    },
    q2: {
      badge: '2. 판단 설명 (Decision Rationale)',
      title: 'AI가 제안한 표현 중 그대로 쓴 것, 고쳐 쓴 것, 쓰지 않은 것과 그 이유는 무엇인가요? (Which AI suggestions did you adopt as-is, modify, or reject, and why?)',
      options: [
        { value: 'adopted_as_is', labelKo: '대부분 그대로 수용함', labelSub: 'Adopted most suggestions as-is' },
        { value: 'modified_before_use', labelKo: '내 의도에 맞게 일부 고쳐 씀', labelSub: 'Modified suggestions to fit my intention' },
        { value: 'rejected_most', labelKo: '참고만 하고 대부분 쓰지 않음', labelSub: 'Used as reference only; rejected most' },
        { value: 'mixed', labelKo: '상황에 따라 수용·수정·거부를 섞어 판단함', labelSub: 'Mixed: adopted, modified, or rejected depending on context' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'Not applicable (did not use AI)' },
      ],
      reasonPlaceholder: '그렇게 판단한 이유를 짧게 설명해 주세요. (Briefly explain the reason for your decision.)',
    },
    q3: {
      badge: '3. 출처와 책임 — 위치 표시 (Source & Accountability: Marking)',
      title: '최종 글에서 AI의 도움을 받은 문장이나 표현을 표시해 주세요. (Mark the sentences or expressions in your final text that received AI help.)',
      instruction: '아래 제출한 글의 문장 중 AI의 도움을 받은 문장을 모두 클릭하여 체크해 주세요. (Click to check all sentences below where you used AI assistance.)',
      noHelpLabel: '최종 글에 AI의 도움을 받아 반영한 문장이 없습니다 (No sentences in my final text used AI suggestions)',
      exprPlaceholder: '특정 단어·표현만 도움받았다면 여기에 짧게 적어 주세요. (If you only got help on specific words or phrases, briefly note them here.)',
    },
    q4: {
      badge: '4. 출처와 책임 — 자체 점검 (Source & Accountability: Self-Check)',
      title: 'AI의 제안이 내 의도와 문맥, 문법에 맞는지 직접 확인했나요? (Did you personally verify whether AI suggestions fit your intent, context, and grammar?)',
      options: [
        { value: 'verified_all', labelKo: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함', labelSub: 'Verified all suggestions against my intent, context, and grammar' },
        { value: 'verified_part', labelKo: '일부 제안만 확인함', labelSub: 'Verified only some suggestions' },
        { value: 'not_verified', labelKo: '따로 확인하지 않고 반영함', labelSub: 'Applied without verifying' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'Not applicable (did not use AI)' },
      ],
      memoPlaceholder: '어떻게 확인했는지 짧게 적어 주세요. (Briefly describe how you checked—e.g., rereading, dictionary lookup, context check.)',
    },
    submitBtn: '자기보고 제출 및 연구 참여 완료 (Submit & Complete Participation)',
  },
  my: {
    langLabel: '한국어 + မြန်မာ',
    sectionTitle: 'AI 활용 자기보고 체크리스트 (AI အသုံးပြုမှု ကိုယ်တိုင်အစီရင်ခံစာ)',
    sectionSubtitle:
      '방금 마친 글쓰기 과정에서 AI를 어떻게 활용했는지 솔직하게 응답해 주세요. (စာရေးသားစဉ် AI ကို မည်သို့အသုံးပြုခဲ့ကြောင်း ရိုးသားစွာ ဖြေဆိုပေးပါ။)',
    q1: {
      badge: '1. 활용 공개 (အသုံးပြုမှု ဖော်ပြခြင်း)',
      title: '언제, 어떤 도움을 받기 위해 AI를 사용했나요? (မည်သည့်အချိန်တွင် မည်သည့်အကူအညီရယူရန် AI ကို အသုံးပြုခဲ့ပါသနည်း။)',
      options: [
        { value: 'planning_ideas', labelKo: '글쓰기 전·초반 아이디어/내용 정리', labelSub: 'စာမရေးမီ/အစပိုင်း အတွေးအမြင် စုစည်းခြင်း' },
        { value: 'vocab_spelling', labelKo: '어휘·맞춤법·띄어쓰기 점검', labelSub: 'ဝေါဟာရ၊ စာလုံးပေါင်းနှင့် စာခြားစစ်ဆေးခြင်း' },
        { value: 'grammar_fix', labelKo: '문법 수정 탐색', labelSub: 'သဒ္ဒါပြင်ဆင်မှု ရှာဖွေခြင်း' },
        { value: 'expression_compare', labelKo: '표현 대안 비교', labelSub: 'အသုံးအနှုန်း ရွေးချယ်စရာများ နှိုင်းယှဉ်ခြင်း' },
        { value: 'cohesion_check', labelKo: '문장 연결성·흐름 확인', labelSub: 'ဝါကျချိတ်ဆက်မှုနှင့် စီးဆင်းမှု စစ်ဆေးခြင်း' },
        { value: 'not_used', labelKo: 'AI를 사용하지 않았음', labelSub: 'AI မသုံးခဲ့ပါ' },
      ],
      memoPlaceholder: '구체적으로 언제, 어떤 점이 막혀서 AI에게 물어보았는지 짧게 적어 주세요. (မည်သည့်အချိန်တွင် မည်သည့်အခက်အခဲကြောင့် AI ကို မေးခဲ့ကြောင်း အတိုချုံးရေးပါ။)',
    },
    q2: {
      badge: '2. 판단 설명 (ဆုံးဖြတ်ချက် ရှင်းလင်းချက်)',
      title: 'AI가 제안한 표현 중 그대로 쓴 것, 고쳐 쓴 것, 쓰지 않은 것과 그 이유는 무엇인가요? (AI အကြံပြုချက်များကို တိုက်ရိုက်သုံးခြင်း၊ ပြင်ဆင်သုံးခြင်း သို့မဟုတ် မသုံးခြင်းနှင့် အကြောင်းရင်းကို ဖော်ပြပါ။)',
      options: [
        { value: 'adopted_as_is', labelKo: '대부분 그대로 수용함', labelSub: 'အများစုကို တိုက်ရိုက်အသုံးပြုခဲ့သည်' },
        { value: 'modified_before_use', labelKo: '내 의도에 맞게 일부 고쳐 씀', labelSub: 'မိမိဆိုလိုရင်းနှင့် ကိုက်ညီအောင် ပြင်ဆင်သုံးခဲ့သည်' },
        { value: 'rejected_most', labelKo: '참고만 하고 대부분 쓰지 않음', labelSub: 'ကိုးကားရုံသာကြည့်ပြီး အများစုကို မသုံးခဲ့ပါ' },
        { value: 'mixed', labelKo: '상황에 따라 수용·수정·거부를 섞어 판단함', labelSub: 'အခြေအနေအလိုက် ရောနှောဆုံးဖြတ်ခဲ့သည်' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'မသက်ဆိုင်ပါ (AI မသုံးပါ)' },
      ],
      reasonPlaceholder: '그렇게 판단한 이유를 짧게 설명해 주세요. (ထိုသို့ ဆုံးဖြတ်ရသည့် အကြောင်းရင်းကို အတိုချုံး ရှင်းပြပါ။)',
    },
    q3: {
      badge: '3. 출처와 책임 — 위치 표시 (ရင်းမြစ်နှင့် တာဝန်ယူမှု - နေရာမှတ်သားခြင်း)',
      title: '최종 글에서 AI의 도움을 받은 문장이나 표현을 표시해 주세요. (နောက်ဆုံးစာသားတွင် AI အကူအညီရယူခဲ့သော ဝါကျများကို ရွေးချယ်မှတ်သားပေးပါ။)',
      instruction: '아래 제출한 글의 문장 중 AI의 도움을 받은 문장을 모두 클릭하여 체크해 주세요. (အောက်ပါဝါကျများထဲမှ AI အကူအညီရယူခဲ့သည့် ဝါကျအားလုံးကို နှိပ်၍ ရွေးချယ်ပါ။)',
      noHelpLabel: '최종 글에 AI의 도움을 받아 반영한 문장이 없습니다 (AI အကူအညီဖြင့် ပြင်ဆင်ထားသော ဝါကျ မရှိပါ)',
      exprPlaceholder: '특정 단어·표현만 도움받았다면 여기에 짧게 적어 주세요. (စကားလုံး သို့မဟုတ် အသုံးအနှုန်းအချို့သာ အကူအညီရယူခဲ့ပါက ဤနေရာတွင် အတိုချုံးရေးပါ။)',
    },
    q4: {
      badge: '4. 출처와 책임 — 자체 점검 (ရင်းမြစ်နှင့် တာဝန်ယူမှု - ကိုယ်တိုင်စစ်ဆေးခြင်း)',
      title: 'AI의 제안이 내 의도와 문맥, 문법에 맞는지 직접 확인했나요? (AI အကြံပြုချက်များသည် မိမိဆိုလိုရင်း၊ အကြောင်းအရာနှင့် သဒ္ဒါတို့နှင့် ကိုက်ညီမှုရှိမရှိ ကိုယ်တိုင်စစ်ဆေးခဲ့ပါသလား။)',
      options: [
        { value: 'verified_all', labelKo: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함', labelSub: 'အကြံပြုချက်အားလုံးကို ကိုယ်တိုင်စစ်ဆေးခဲ့သည်' },
        { value: 'verified_part', labelKo: '일부 제안만 확인함', labelSub: 'တချို့ကိုသာ စစ်ဆေးခဲ့သည်' },
        { value: 'not_verified', labelKo: '따로 확인하지 않고 반영함', labelSub: 'မစစ်ဆေးဘဲ တိုက်ရိုက်ထည့်သွင်းခဲ့သည်' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'မသက်ဆိုင်ပါ (AI မသုံးပါ)' },
      ],
      memoPlaceholder: '어떻게 확인했는지 짧게 적어 주세요. (မည်သို့စစ်ဆေးခဲ့ကြောင်း အတိုချုံးရေးပါ။ ဥပမာ- ပြန်ဖတ်ခြင်း၊ အဘိဓာန်ရှာခြင်း)',
    },
    submitBtn: '자기보고 제출 및 연구 참여 완료 (တင်သွင်းပြီး ပါဝင်မှု ပြီးမြောက်မည်)',
  },
  fr: {
    langLabel: '한국어 + Français',
    sectionTitle: 'AI 활용 자기보고 체크리스트 (Liste d’auto-évaluation sur l’usage de l’IA)',
    sectionSubtitle:
      '방금 마친 글쓰기 과정에서 AI를 어떻게 활용했는지 솔직하게 응답해 주세요. (Veuillez indiquer honnêtement comment vous avez utilisé l’IA lors de votre rédaction.)',
    q1: {
      badge: '1. 활용 공개 (Déclaration d’utilisation)',
      title: '언제, 어떤 도움을 받기 위해 AI를 사용했나요? (Quand et dans quel but avez-vous utilisé l’IA ?)',
      options: [
        { value: 'planning_ideas', labelKo: '글쓰기 전·초반 아이디어/내용 정리', labelSub: 'Organiser les idées au début de la rédaction' },
        { value: 'vocab_spelling', labelKo: '어휘·맞춤법·띄어쓰기 점검', labelSub: 'Vérifier le vocabulaire, l’orthographe et les espaces' },
        { value: 'grammar_fix', labelKo: '문법 수정 탐색', labelSub: 'Rechercher des corrections grammaticales' },
        { value: 'expression_compare', labelKo: '표현 대안 비교', labelSub: 'Comparer des formulations alternatives' },
        { value: 'cohesion_check', labelKo: '문장 연결성·흐름 확인', labelSub: 'Vérifier la cohérence et les transitions' },
        { value: 'not_used', labelKo: 'AI를 사용하지 않았음', labelSub: 'Je n’ai pas utilisé l’IA' },
      ],
      memoPlaceholder: '구체적으로 언제, 어떤 점이 막혀서 AI에게 물어보았는지 짧게 적어 주세요. (Précisez brièvement quand et pourquoi vous avez consulté l’IA.)',
    },
    q2: {
      badge: '2. 판단 설명 (Justification des choix)',
      title: 'AI가 제안한 표현 중 그대로 쓴 것, 고쳐 쓴 것, 쓰지 않은 것과 그 이유는 무엇인가요? (Quelles suggestions de l’IA avez-vous adoptées telles quelles, modifiées ou rejetées, et pourquoi ?)',
      options: [
        { value: 'adopted_as_is', labelKo: '대부분 그대로 수용함', labelSub: 'Adopté la plupart telles quelles' },
        { value: 'modified_before_use', labelKo: '내 의도에 맞게 일부 고쳐 씀', labelSub: 'Modifié selon mon intention avant utilisation' },
        { value: 'rejected_most', labelKo: '참고만 하고 대부분 쓰지 않음', labelSub: 'Consulté à titre indicatif, majoritairement rejeté' },
        { value: 'mixed', labelKo: '상황에 따라 수용·수정·거부를 섞어 판단함', labelSub: 'Mélange d’adoption, de modification et de rejet' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'Sans objet (IA non utilisée)' },
      ],
      reasonPlaceholder: '그렇게 판단한 이유를 짧게 설명해 주세요. (Expliquez brièvement la raison de votre choix.)',
    },
    q3: {
      badge: '3. 출처와 책임 — 위치 표시 (Source et responsabilité : repérage)',
      title: '최종 글에서 AI의 도움을 받은 문장이나 표현을 표시해 주세요. (Cochez les phrases ou expressions de votre texte final ayant bénéficié de l’IA.)',
      instruction: '아래 제출한 글의 문장 중 AI의 도움을 받은 문장을 모두 클릭하여 체크해 주세요. (Cliquez sur toutes les phrases ci-dessous pour lesquelles vous avez utilisé l’aide de l’IA.)',
      noHelpLabel: '최종 글에 AI의 도움을 받아 반영한 문장이 없습니다 (Aucune phrase de mon texte final n’a utilisé l’aide de l’IA)',
      exprPlaceholder: '특정 단어·표현만 도움받았다면 여기에 짧게 적어 주세요. (Si l’aide ne concerne que certains mots ou expressions, notez-les ici.)',
    },
    q4: {
      badge: '4. 출처와 책임 — 자체 점검 (Source et responsabilité : vérification)',
      title: 'AI의 제안이 내 의도와 문맥, 문법에 맞는지 직접 확인했나요? (Avez-vous vérifié vous-même que les suggestions de l’IA correspondaient à votre intention, au contexte et à la grammaire ?)',
      options: [
        { value: 'verified_all', labelKo: '모든 제안을 내 의도·문맥·문법에 비추어 직접 확인함', labelSub: 'Vérifié toutes les suggestions selon mon intention, le contexte et la grammaire' },
        { value: 'verified_part', labelKo: '일부 제안만 확인함', labelSub: 'Vérifié seulement certaines suggestions' },
        { value: 'not_verified', labelKo: '따로 확인하지 않고 반영함', labelSub: 'Appliqué sans vérification' },
        { value: 'not_applicable', labelKo: '해당 없음 (AI 미사용)', labelSub: 'Sans objet (IA non utilisée)' },
      ],
      memoPlaceholder: '어떻게 확인했는지 짧게 적어 주세요. (Décrivez brièvement comment vous avez vérifié : relecture, dictionnaire, contexte, etc.)',
    },
    submitBtn: '자기보고 제출 및 연구 참여 완료 (Soumettre et terminer la participation)',
  },
};
