import { HabitUiLang } from '../../types/researchHabit';

export interface HabitUiLanguageMeta {
  code: HabitUiLang;
  shortCode: string; // KO, EN, ZH, JP, MY, VI, FR
  flag: string;
  nativeName: string;
}

export const HABIT_UI_LANGUAGES: HabitUiLanguageMeta[] = [
  { code: 'ko', shortCode: 'KO', flag: '🇰🇷', nativeName: '한국어' },
  { code: 'en', shortCode: 'EN', flag: '🇺🇸', nativeName: 'English' },
  { code: 'zh', shortCode: 'ZH', flag: '🇨🇳', nativeName: '中文' },
  { code: 'ja', shortCode: 'JP', flag: '🇯🇵', nativeName: '日本語' },
  { code: 'my', shortCode: 'MY', flag: '🇲🇲', nativeName: 'မြန်မာ' },
  { code: 'vi', shortCode: 'VI', flag: '🇻🇳', nativeName: 'Tiếng Việt' },
  { code: 'fr', shortCode: 'FR', flag: '🇫🇷', nativeName: 'Français' },
];

export interface HabitPageTranslation {
  // Header & Stepper
  pageTitle: string;
  pageSubtitle: string;
  loadingText: string;
  langBarLabel: string;
  steps: {
    consent: string;
    writing: string;
    self_report: string;
    done: string;
  };
  // Done screen
  doneTitle: string;
  doneDesc: string;
  doneCodeLabel: string;
  doneSessionLabel: string;
  doneFooter: string;
  // Step 1: Consent
  s1Title: string;
  s1Subtitle: string;
  s1PurposeTitle: string;
  s1PurposeBody: string;
  s1AiGuideTitle: string;
  s1AiGuideBody: string;
  s1DataTitle: string;
  s1DataBody: string;
  s1PrivacyTitle: string;
  s1PrivacyBody: string;
  s1VoluntaryTitle: string;
  s1VoluntaryBody: string;
  s1ConsentCheckbox: string;
  // Step 1: PII
  s2Title: string;
  s2Subtitle: string;
  s2NameLabel: string;
  s2NamePlaceholder: string;
  s2StudentIdLabel: string;
  s2StudentIdPlaceholder: string;
  // Step 1: Background Profile
  s3Title: string;
  s3Subtitle: string;
  nationalityLabel: string;
  nationalityOtherPlaceholder: string;
  nativeLanguageLabel: string;
  topikLabel: string;
  durationLabel: string;
  durationPlaceholder: string;
  genderLabel: string;
  ageGroupLabel: string;
  deviceLabel: string;
  inputMethodLabel: string;
  typingLabel: string;
  genAiLabel: string;
  genAiYes: string;
  genAiNo: string;
  genAiFreqLabel: string;
  genAiPurposesLabel: string;
  // Errors & Submit
  errConsent: string;
  errPii: string;
  errSubmitFallback: string;
  submittingBtn: string;
  submitBtn: string;
  // Translated display labels for canonical Korean values (DB always stores canonical Korean)
  nationalities: Record<string, string>;
  nativeLanguages: Record<string, string>;
  topikOptions: Record<string, string>;
  genders: Record<string, string>;
  ageGroups: Record<string, string>;
  devices: Record<string, string>;
  inputMethods: Record<string, string>;
  typingLevels: [string, string, string, string, string];
  genAiFrequencies: Record<string, string>;
  genAiPurposes: Record<string, string>;
}

export const HABIT_UI_TRANSLATIONS: Record<HabitUiLang, HabitPageTranslation> = {
  ko: {
    pageTitle: '한국어 쓰기 과정 연구 자료 수집',
    pageSubtitle: '과제: 나의 습관 (공백 포함 300~400자) · 연구 전용 독립 환경',
    loadingText: '연구 화면을 준비하고 있습니다...',
    langBarLabel: '안내 언어',
    steps: {
      consent: '동의 · 배경 설문',
      writing: '글쓰기 (‘나의 습관’)',
      self_report: '자기보고 체크리스트',
      done: '참여 완료',
    },
    doneTitle: '연구 참여가 모두 완료되었습니다',
    doneDesc:
      '소중한 시간을 내어 한국어 쓰기 과제와 자기보고 체크리스트에 참여해 주셔서 진심으로 감사합니다.',
    doneCodeLabel: '발급된 고유 연구 코드:',
    doneSessionLabel: '세션 ID:',
    doneFooter:
      '입력하신 이름과 학번은 암호화되어 분석 자료와 분리 보관되며, 모든 글쓰기 자료는 위 연구 코드로 안전하게 저장되었습니다. 이제 창을 닫으셔도 됩니다.',
    s1Title: '1. 연구 안내 및 자발적 참여 동의',
    s1Subtitle: '한국어 쓰기 과정 및 생성형 AI 활용 양상 연구',
    s1PurposeTitle: '연구 목적 및 절차:',
    s1PurposeBody:
      '외국인 한국어 학습자가 ‘나의 습관’ 주제로 짧은 글(공백 포함 300~400자)을 작성하는 과정과 AI 보조 도구를 활용하는 방식을 분석하기 위한 학술 연구입니다. (배경 설문 → 글쓰기 → 자기보고 체크리스트 4문항, 총 약 20~30분 소요)',
    s1AiGuideTitle: 'AI 보조 채팅 이용 안내 (작성 글 기반 답변):',
    s1AiGuideBody:
      '글쓰기 화면 옆의 AI 채팅창은 여러분이 현재 작성 중인 글을 자동으로 함께 읽고 답변합니다. 글을 따로 복사해 넣지 않아도 지금 쓴 문장을 바탕으로 어휘·맞춤법 점검, 문법 수정 탐색, 표현 대안 비교, 문장 연결성 확인을 질문할 수 있습니다. (단, 300~400자 글 전체를 대신 써 주지는 않으며, 스스로 고칠 수 있도록 짧은 대안과 이유만 제시합니다.)',
    s1DataTitle: '기록되는 자료:',
    s1DataBody:
      '최종 작성 글, 글쓰기 과정 로그(글자 수 변화, 경과·문장별 작성 시간, 키 입력·삭제·휴지, 붙여넣기 시도), 화면 내 AI 질문·응답 내역, 사후 자기보고 응답이 연구 코드(예: S01)로 저장됩니다.',
    s1PrivacyTitle: '가명처리 및 개인정보 보호:',
    s1PrivacyBody:
      '입력하신 이름과 학번은 참여 확인 목적 외에 사용되지 않으며, 서버에서 즉시 암호화되어 분석용 자료와 물리적으로 분리 보관됩니다. 연구 분석 및 논문 발표 시 개인을 식별할 수 있는 정보는 일절 공개되지 않습니다.',
    s1VoluntaryTitle: '자발적 참여 및 철회:',
    s1VoluntaryBody:
      '참여는 전적으로 자발적이며, 참여 여부나 글쓰기 내용은 수업 성적·평가에 어떠한 불이익도 주지 않습니다. 원할 경우 언제든 참여를 중단하거나 자료 삭제를 요청할 수 있습니다.',
    s1ConsentCheckbox:
      '위 연구 안내 및 개인정보 분리·가명처리, 작성 과정·AI 대화 기록 수집 내용을 충분히 이해하였으며 자발적으로 참여하는 것에 동의합니다.',
    s2Title: '2. 참여 확인 정보 (암호화 분리 보관)',
    s2Subtitle:
      '이름과 학번은 AES-256 암호화되어 분석용 데이터와 완전히 분리되며, 분석에는 자동 발급되는 고유 연구 코드(S01, S02…)만 사용됩니다.',
    s2NameLabel: '이름 (성명)',
    s2NamePlaceholder: '예: 홍길동 / WANG MING',
    s2StudentIdLabel: '학번',
    s2StudentIdPlaceholder: '예: 2024123456',
    s3Title: '3. 학습자 배경 정보 (연구 코드 연결)',
    s3Subtitle:
      '선택한 모국어에 따라 마지막 자기보고 체크리스트가 한국어+모국어로 함께 표시됩니다.',
    nationalityLabel: '국적',
    nationalityOtherPlaceholder: '국적을 직접 입력해 주세요',
    nativeLanguageLabel: '모국어 (제1언어)',
    topikLabel: 'TOPIK 급수',
    durationLabel: '총 한국어 학습 기간 (개월)',
    durationPlaceholder: '예: 18',
    genderLabel: '성별',
    ageGroupLabel: '연령대',
    deviceLabel: '현재 사용 기기',
    inputMethodLabel: '입력 방식',
    typingLabel: '한글 타자 자가 숙련도 (1: 매우 서툼 ~ 5: 매우 능숙함)',
    genAiLabel: '생성형 AI(ChatGPT, Gemini 등) 글쓰기 사용 경험',
    genAiYes: '사용해 본 적 있음',
    genAiNo: '사용해 본 적 없음',
    genAiFreqLabel: '평소 AI 글쓰기 활용 빈도',
    genAiPurposesLabel: '주 사용 목적 (복수 선택 가능)',
    errConsent: '사전 고지 내용을 읽고 자발적 참여에 동의해 주세요.',
    errPii: '이름과 학번을 모두 입력해 주세요.',
    errSubmitFallback: '서버 연결 중 오류가 발생했습니다. 다시 시도해 주세요.',
    submittingBtn: '연구 코드 발급 및 등록 중...',
    submitBtn: '동의하고 글쓰기 과제 시작하기',
    nationalities: {
      중국: '중국',
      베트남: '베트남',
      일본: '일본',
      '미국/영국/기타 영어권': '미국/영국/기타 영어권',
      몽골: '몽골',
      우즈베키스탄: '우즈베키스탄',
      러시아: '러시아',
      인도네시아: '인도네시아',
      태국: '태국',
      미얀마: '미얀마',
      대만: '대만',
      '프랑스/유럽권': '프랑스/유럽권',
      기타: '기타',
    },
    nativeLanguages: {
      중국어: '중국어 (中文)',
      베트남어: '베트남어 (Tiếng Việt)',
      일본어: '일본어 (日本語)',
      영어: '영어 (English)',
      미얀마어: '미얀마어 (မြန်မာဘာသာ)',
      프랑스어: '프랑스어 (Français)',
      몽골어: '몽골어 (영어 병기)',
      러시아어: '러시아어 (영어 병기)',
      우즈베크어: '우즈베크어 (영어 병기)',
      인도네시아어: '인도네시아어 (영어 병기)',
      태국어: '태국어 (영어 병기)',
      기타: '기타 언어 (영어 병기)',
    },
    topikOptions: {
      none: '미응시 (성적 없음)',
      '1': 'TOPIK 1급',
      '2': 'TOPIK 2급',
      '3': 'TOPIK 3급',
      '4': 'TOPIK 4급',
      '5': 'TOPIK 5급',
      '6': 'TOPIK 6급',
    },
    genders: {
      여성: '여성',
      남성: '남성',
      '기타/응답 안 함': '기타/응답 안 함',
    },
    ageGroups: {
      '19~22세': '19~22세',
      '23~26세': '23~26세',
      '27~30세': '27~30세',
      '31~35세': '31~35세',
      '36세 이상': '36세 이상',
    },
    devices: { pc: 'PC/노트북', tablet: '태블릿', mobile: '모바일' },
    inputMethods: {
      physical_keyboard: '물리 키보드',
      touch_keyboard: '터치 자판',
      other: '기타',
    },
    typingLevels: ['1 매우 서툼', '2 서툼', '3 보통', '4 능숙함', '5 매우 능숙'],
    genAiFrequencies: {
      '거의 사용하지 않음': '거의 사용하지 않음',
      '월 1~2회': '월 1~2회',
      '주 1~2회': '주 1~2회',
      '주 3~5회': '주 3~5회',
      '거의 매일': '거의 매일',
    },
    genAiPurposes: {
      '어휘·표현 찾기': '어휘·표현 찾기',
      '문법·맞춤법 교정': '문법·맞춤법 교정',
      '번역 참고': '번역 참고',
      '글 구조·아이디어 구상': '글 구조·아이디어 구상',
      '문장 다듬기·연결성 확인': '문장 다듬기·연결성 확인',
    },
  },

  en: {
    pageTitle: 'Korean Writing Process Research Study',
    pageSubtitle: 'Task: My Habit (300–400 Korean chars incl. spaces) · Dedicated Research Portal',
    loadingText: 'Preparing the research portal...',
    langBarLabel: 'Display Language',
    steps: {
      consent: 'Consent & Profile',
      writing: 'Writing (“My Habit”)',
      self_report: 'Self-Report Checklist',
      done: 'Completed',
    },
    doneTitle: 'Participation Completed',
    doneDesc:
      'Thank you sincerely for taking the time to complete the Korean writing task and self-report checklist.',
    doneCodeLabel: 'Assigned Research Code:',
    doneSessionLabel: 'Session ID:',
    doneFooter:
      'Your name and student ID are encrypted and stored separately from the analysis data. All writing records have been safely saved under your research code. You may now close this window.',
    s1Title: '1. Study Information & Voluntary Informed Consent',
    s1Subtitle: 'Research on Korean Writing Processes and Generative AI Assistance',
    s1PurposeTitle: 'Purpose & Procedure:',
    s1PurposeBody:
      'This academic study examines how learners of Korean write a short essay on “My Habit” (300–400 characters including spaces) and use an in-app AI writing assistant. (Background survey → Writing task → 4-item self-report checklist, approx. 20–30 min total)',
    s1AiGuideTitle: 'How the AI Assistant Works (Draft-Based Support):',
    s1AiGuideBody:
      'The AI chat next to the editor automatically reads your current draft when you ask a question. Without re-typing your essay, you can ask about vocabulary/spelling, grammar fixes, alternative expressions, and sentence flow based on what you wrote. (It will not write the entire essay for you; it provides short alternatives and brief reasons so you can revise on your own.)',
    s1DataTitle: 'Data Collected:',
    s1DataBody:
      'Your final text, writing process logs (character count changes, elapsed & per-sentence writing time, keystrokes, deletions, pauses, paste attempts), in-app AI prompts & responses, and post-task self-report are saved under an anonymized code (e.g., S01).',
    s1PrivacyTitle: 'Pseudonymization & Privacy:',
    s1PrivacyBody:
      'Your name and student ID are used solely for participation verification, immediately encrypted on the server, and stored separately from research data. No personally identifiable information will ever be published.',
    s1VoluntaryTitle: 'Voluntary Participation & Withdrawal:',
    s1VoluntaryBody:
      'Participation is completely voluntary and has zero impact on your class grades or evaluations. You may stop participating or request data deletion at any time without penalty.',
    s1ConsentCheckbox:
      'I have read and understood the study information, pseudonymized storage, and collection of writing process and AI chat logs, and I voluntarily agree to participate.',
    s2Title: '2. Participant Verification (Encrypted & Stored Separately)',
    s2Subtitle:
      'Your name and student ID are encrypted with AES-256 and separated from analysis records. Only an auto-assigned code (S01, S02…) is linked to research data.',
    s2NameLabel: 'Full Name',
    s2NamePlaceholder: 'e.g., WANG MING / Jane Doe',
    s2StudentIdLabel: 'Student ID',
    s2StudentIdPlaceholder: 'e.g., 2024123456',
    s3Title: '3. Learner Background Information (Linked to Research Code)',
    s3Subtitle:
      'The final self-report checklist will be displayed bilingually in Korean + your selected native language.',
    nationalityLabel: 'Nationality',
    nationalityOtherPlaceholder: 'Enter your nationality',
    nativeLanguageLabel: 'Native Language (L1)',
    topikLabel: 'TOPIK Level',
    durationLabel: 'Total Korean Study Duration (months)',
    durationPlaceholder: 'e.g., 18',
    genderLabel: 'Gender',
    ageGroupLabel: 'Age Group',
    deviceLabel: 'Device Used Now',
    inputMethodLabel: 'Input Method',
    typingLabel: 'Self-Rated Korean Typing Proficiency (1: Very Low ~ 5: Very High)',
    genAiLabel: 'Prior Experience Using Generative AI (ChatGPT, Gemini, etc.) for Writing',
    genAiYes: 'Yes, I have used it',
    genAiNo: 'No, never used it',
    genAiFreqLabel: 'Typical AI Writing Frequency',
    genAiPurposesLabel: 'Main Purposes (Select all that apply)',
    errConsent: 'Please read the information and check the consent box.',
    errPii: 'Please enter both your name and student ID.',
    errSubmitFallback: 'A server error occurred. Please try again.',
    submittingBtn: 'Issuing research code & registering...',
    submitBtn: 'Agree & Start Writing Task',
    nationalities: {
      중국: 'China',
      베트남: 'Vietnam',
      일본: 'Japan',
      '미국/영국/기타 영어권': 'USA / UK / English-speaking',
      몽골: 'Mongolia',
      우즈베키스탄: 'Uzbekistan',
      러시아: 'Russia',
      인도네시아: 'Indonesia',
      태국: 'Thailand',
      미얀마: 'Myanmar',
      대만: 'Taiwan',
      '프랑스/유럽권': 'France / Europe',
      기타: 'Other',
    },
    nativeLanguages: {
      중국어: 'Chinese (中文)',
      베트남어: 'Vietnamese (Tiếng Việt)',
      일본어: 'Japanese (日本語)',
      영어: 'English',
      미얀마어: 'Myanmar (မြန်မာဘာသာ)',
      프랑스어: 'French (Français)',
      몽골어: 'Mongolian (EN bilingual)',
      러시아어: 'Russian (EN bilingual)',
      우즈베크어: 'Uzbek (EN bilingual)',
      인도네시아어: 'Indonesian (EN bilingual)',
      태국어: 'Thai (EN bilingual)',
      기타: 'Other (EN bilingual)',
    },
    topikOptions: {
      none: 'Not taken (No score)',
      '1': 'TOPIK Level 1',
      '2': 'TOPIK Level 2',
      '3': 'TOPIK Level 3',
      '4': 'TOPIK Level 4',
      '5': 'TOPIK Level 5',
      '6': 'TOPIK Level 6',
    },
    genders: {
      여성: 'Female',
      남성: 'Male',
      '기타/응답 안 함': 'Other / Prefer not to say',
    },
    ageGroups: {
      '19~22세': '19–22',
      '23~26세': '23–26',
      '27~30세': '27–30',
      '31~35세': '31–35',
      '36세 이상': '36 or older',
    },
    devices: { pc: 'PC / Laptop', tablet: 'Tablet', mobile: 'Mobile' },
    inputMethods: {
      physical_keyboard: 'Physical Keyboard',
      touch_keyboard: 'Touch Keyboard',
      other: 'Other',
    },
    typingLevels: ['1 Very Low', '2 Low', '3 Average', '4 Good', '5 Very High'],
    genAiFrequencies: {
      '거의 사용하지 않음': 'Rarely',
      '월 1~2회': '1–2 times / month',
      '주 1~2회': '1–2 times / week',
      '주 3~5회': '3–5 times / week',
      '거의 매일': 'Almost every day',
    },
    genAiPurposes: {
      '어휘·표현 찾기': 'Vocabulary & expressions',
      '문법·맞춤법 교정': 'Grammar & spelling check',
      '번역 참고': 'Translation reference',
      '글 구조·아이디어 구상': 'Structure & brainstorming',
      '문장 다듬기·연결성 확인': 'Polishing & cohesion',
    },
  },

  zh: {
    pageTitle: '韩语写作过程研究数据收集',
    pageSubtitle: '写作题目：我的习惯（含空格 300~400字）· 研究专用独立界面',
    loadingText: '正在准备研究页面...',
    langBarLabel: '界面语言',
    steps: {
      consent: '同意 · 背景调查',
      writing: '写作（我的习惯）',
      self_report: '自我报告清单',
      done: '参与完成',
    },
    doneTitle: '研究参与已全部完成',
    doneDesc: '非常感谢您抽出宝贵时间完成韩语写作任务及自我报告清单。',
    doneCodeLabel: '已分配专属研究代码：',
    doneSessionLabel: '会话 ID：',
    doneFooter:
      '您填写的姓名与学号已加密并与分析数据分离保存，所有写作记录均已通过上述研究代码安全保存。现在可以关闭页面。',
    s1Title: '1. 研究说明与自愿参与同意书',
    s1Subtitle: '韩语写作过程及生成式AI辅助使用研究',
    s1PurposeTitle: '研究目的与流程：',
    s1PurposeBody:
      '本研究旨在分析外国韩语学习者围绕“我的习惯”撰写短文（含空格300~400字）的过程及使用AI辅助工具的方式。（背景调查 → 写作任务 → 4项自我报告清单，约需20~30分钟）',
    s1AiGuideTitle: 'AI 辅助聊天使用说明（基于所写内容回答）：',
    s1AiGuideBody:
      '写作区域旁的 AI 聊天框会自动读取您当前正在撰写的文章内容并给出针对性回答。您无需将文章重新复制粘贴到聊天框，即可直接针对已写句子询问词汇/拼写、语法修改、表达比较及句子衔接。（AI 不会代写整篇文章，只会提供简短修改建议与理由供您自主修改。）',
    s1DataTitle: '记录的数据：',
    s1DataBody:
      '最终作文、写作过程日志（字数变化、耗时及逐句写作时间、按键/删除/停顿、粘贴尝试）、页面内AI提问与回答记录、课后自我报告均以匿名研究代码（如 S01）保存。',
    s1PrivacyTitle: '假名化与隐私保护：',
    s1PrivacyBody:
      '姓名与学号仅用于参与确认，会在服务器端立即加密并与分析数据物理隔离。研究分析与论文发表中绝不公开任何可识别个人身份的信息。',
    s1VoluntaryTitle: '自愿参与及退出权利：',
    s1VoluntaryBody:
      '参与完全自愿，是否参与及写作内容均不影响课程成绩或评价。您可随时中止参与或申请删除数据。',
    s1ConsentCheckbox:
      '我已充分阅读并理解上述研究说明、个人信息加密隔离以及写作过程与AI对话记录的收集内容，自愿同意参与本研究。',
    s2Title: '2. 参与确认信息（加密隔离保存）',
    s2Subtitle:
      '姓名与学号采用 AES-256 加密并与分析数据完全分离，分析时仅使用自动分配的研究代码（S01、S02…）。',
    s2NameLabel: '姓名',
    s2NamePlaceholder: '例：王明 / WANG MING',
    s2StudentIdLabel: '学号',
    s2StudentIdPlaceholder: '例：2024123456',
    s3Title: '3. 学习者背景信息（关联研究代码）',
    s3Subtitle: '根据您选择的母语，最后的自我报告清单将以“韩语+母语”双语显示。',
    nationalityLabel: '国籍',
    nationalityOtherPlaceholder: '请输入您的国籍',
    nativeLanguageLabel: '母语（第一语言）',
    topikLabel: 'TOPIK 等级',
    durationLabel: '学习韩语总时长（个月）',
    durationPlaceholder: '例：18',
    genderLabel: '性别',
    ageGroupLabel: '年龄段',
    deviceLabel: '当前使用设备',
    inputMethodLabel: '输入方式',
    typingLabel: '韩语打字熟练度自评（1：非常生疏 ~ 5：非常熟练）',
    genAiLabel: '生成式 AI（ChatGPT、Gemini 等）写作使用经验',
    genAiYes: '使用过',
    genAiNo: '未使用过',
    genAiFreqLabel: '平时使用 AI 辅助写作的频率',
    genAiPurposesLabel: '主要使用目的（可多选）',
    errConsent: '请阅读研究说明并勾选自愿参与同意框。',
    errPii: '请完整填写姓名和学号。',
    errSubmitFallback: '服务器连接出错，请稍后重试。',
    submittingBtn: '正在生成研究代码并提交...',
    submitBtn: '同意并开始写作任务',
    nationalities: {
      중국: '中国',
      베트남: '越南',
      일본: '日本',
      '미국/영국/기타 영어권': '美国/英国/其他英语国家',
      몽골: '蒙古',
      우즈베키스탄: '乌兹别克斯坦',
      러시아: '俄罗斯',
      인도네시아: '印度尼西亚',
      태국: '泰国',
      미얀마: '缅甸',
      대만: '中国台湾',
      '프랑스/유럽권': '法国/欧洲地区',
      기타: '其他',
    },
    nativeLanguages: {
      중국어: '中文',
      베트남어: '越南语 (Tiếng Việt)',
      일본어: '日语 (日本語)',
      영어: '英语 (English)',
      미얀마어: '缅甸语 (မြန်မာဘာသာ)',
      프랑스어: '法语 (Français)',
      몽골어: '蒙古语（英韩双语）',
      러시아어: '俄语（英韩双语）',
      우즈베크어: '乌兹别克语（英韩双语）',
      인도네시아어: '印尼语（英韩双语）',
      태국어: '泰语（英韩双语）',
      기타: '其他语言（英韩双语）',
    },
    topikOptions: {
      none: '未参加（无成绩）',
      '1': 'TOPIK 1级',
      '2': 'TOPIK 2级',
      '3': 'TOPIK 3级',
      '4': 'TOPIK 4级',
      '5': 'TOPIK 5级',
      '6': 'TOPIK 6级',
    },
    genders: {
      여성: '女',
      남성: '男',
      '기타/응답 안 함': '其他/不愿透露',
    },
    ageGroups: {
      '19~22세': '19~22岁',
      '23~26세': '23~26岁',
      '27~30세': '27~30岁',
      '31~35세': '31~35岁',
      '36세 이상': '36岁以上',
    },
    devices: { pc: '电脑/笔记本', tablet: '平板电脑', mobile: '手机' },
    inputMethods: {
      physical_keyboard: '实体键盘',
      touch_keyboard: '触屏键盘',
      other: '其他',
    },
    typingLevels: ['1 非常生疏', '2 生疏', '3 一般', '4 熟练', '5 非常熟练'],
    genAiFrequencies: {
      '거의 사용하지 않음': '几乎不用',
      '월 1~2회': '每月1~2次',
      '주 1~2회': '每周1~2次',
      '주 3~5회': '每周3~5次',
      '거의 매일': '几乎每天',
    },
    genAiPurposes: {
      '어휘·표현 찾기': '查找词汇与表达',
      '문법·맞춤법 교정': '语法与拼写检查',
      '번역 참고': '翻译参考',
      '글 구조·아이디어 구상': '构思结构与想法',
      '문장 다듬기·연결성 확인': '润色句子与衔接检查',
    },
  },

  ja: {
    pageTitle: '韓国語ライティング過程研究 データ収集',
    pageSubtitle: '課題：私の習慣（空白込み 300〜400字）· 研究専用ページ',
    loadingText: '研究画面を準備しています...',
    langBarLabel: '表示言語',
    steps: {
      consent: '同意 · 背景アンケート',
      writing: '作文（「私の習慣」）',
      self_report: '自己報告チェックリスト',
      done: '参加完了',
    },
    doneTitle: '研究への参加が完了しました',
    doneDesc:
      'お忙しい中、韓国語作文課題および自己報告チェックリストにご協力いただき誠にありがとうございました。',
    doneCodeLabel: '発行された研究コード：',
    doneSessionLabel: 'セッションID：',
    doneFooter:
      'ご入力いただいた氏名・学籍番号は暗号化され、分析データとは分離して保管されます。すべての記録は上記コードで安全に保存されました。画面を閉じていただいて構いません。',
    s1Title: '1. 研究案内および自由意思による参加同意',
    s1Subtitle: '韓国語作文プロセスおよび生成AI活用に関する研究',
    s1PurposeTitle: '研究目的と手順：',
    s1PurposeBody:
      '外国人韓国語学習者が「私の習慣」をテーマに短文（空白込み300〜400字）を作成する過程とAI補助ツールの活用方法を分析する学術研究です。（背景アンケート → 作文 → 自己報告4問、約20〜30分）',
    s1AiGuideTitle: 'AI補助チャットのご案内（作成中の文章をもとに回答）：',
    s1AiGuideBody:
      '作文欄の横にあるAIチャットは、現在入力中の文章を自動で読み取って回答します。文章を改めて入力し直さなくても、書いた内容をもとに語彙・綴り確認、文法修正、表現の比較、文のつながりについて質問できます。（文章全体の代筆は行わず、自分で直せる短い代案と理由のみ提示します。）',
    s1DataTitle: '記録されるデータ：',
    s1DataBody:
      '最終作文、執筆過程ログ（文字数推移、経過・文別作成時間、キー入力・削除・休止、貼り付け試行）、画面内AI質問・回答履歴、事後自己報告が研究コード（例：S01）で保存されます。',
    s1PrivacyTitle: '仮名化と個人情報保護：',
    s1PrivacyBody:
      '氏名・学籍番号は参加確認のみに使用し、サーバーで即座に暗号化して分析データと物理的に分離保管します。分析や論文発表において個人を特定できる情報は一切公開されません。',
    s1VoluntaryTitle: '任意参加と撤回：',
    s1VoluntaryBody:
      '参加は完全に任意であり、参加の有無や作文内容は授業成績・評価に一切影響しません。いつでも参加を中止したり、データ削除を要請することができます。',
    s1ConsentCheckbox:
      '上記の研究案内、個人情報の分離・仮名化処理、作文過程およびAI対話記録の収集内容を十分に理解し、自由意思により参加に同意します。',
    s2Title: '2. 参加確認情報（暗号化・分離保管）',
    s2Subtitle:
      '氏名と学籍番号はAES-256で暗号化され分析データと完全分離されます。分析には自動発行される研究コード（S01、S02…）のみを使用します。',
    s2NameLabel: '氏名',
    s2NamePlaceholder: '例：山田 太郎 / YAMADA TARO',
    s2StudentIdLabel: '学籍番号',
    s2StudentIdPlaceholder: '例：2024123456',
    s3Title: '3. 学習者背景情報（研究コードと連携）',
    s3Subtitle:
      '選択した母語に応じて、最後の自己報告チェックリストが韓国語＋母語で併記表示されます。',
    nationalityLabel: '国籍',
    nationalityOtherPlaceholder: '国籍を直接入力してください',
    nativeLanguageLabel: '母語（第一言語）',
    topikLabel: 'TOPIK 級数',
    durationLabel: '韓国語の総学習期間（か月）',
    durationPlaceholder: '例：18',
    genderLabel: '性別',
    ageGroupLabel: '年代',
    deviceLabel: '使用中の機器',
    inputMethodLabel: '入力方法',
    typingLabel: 'ハングルタイピング熟練度の自己評価（1：とても苦手〜5：とても得意）',
    genAiLabel: '生成AI（ChatGPT、Geminiなど）を使った作文経験',
    genAiYes: '使ったことがある',
    genAiNo: '使ったことがない',
    genAiFreqLabel: '普段のAI作文活用頻度',
    genAiPurposesLabel: '主な使用目的（複数選択可）',
    errConsent: '研究案内をお読みのうえ、同意チェックを入れてください。',
    errPii: '氏名と学籍番号の両方を入力してください。',
    errSubmitFallback: 'サーバー通信中にエラーが発生しました。再度お試しください。',
    submittingBtn: '研究コードを発行・登録中...',
    submitBtn: '同意して作文課題を開始する',
    nationalities: {
      중국: '中国',
      베트남: 'ベトナム',
      일본: '日本',
      '미국/영국/기타 영어권': 'アメリカ・イギリス・その他英語圏',
      몽골: 'モンゴル',
      우즈베키스탄: 'ウズベキスタン',
      러시아: 'ロシア',
      인도네시아: 'インドネシア',
      태국: 'タイ',
      미얀마: 'ミャンマー',
      대만: '台湾',
      '프랑스/유럽권': 'フランス・ヨーロッパ圏',
      기타: 'その他',
    },
    nativeLanguages: {
      중국어: '中国語 (中文)',
      베트남어: 'ベトナム語 (Tiếng Việt)',
      일본어: '日本語',
      영어: '英語 (English)',
      미얀마어: 'ミャンマー語 (မြန်မာဘာသာ)',
      프랑스어: 'フランス語 (Français)',
      몽골어: 'モンゴル語（英語併記）',
      러시아어: 'ロシア語（英語併記）',
      우즈베크어: 'ウズベク語（英語併記）',
      인도네시아어: 'インドネシア語（英語併記）',
      태국어: 'タイ語（英語併記）',
      기타: 'その他（英語併記）',
    },
    topikOptions: {
      none: '未受験（級なし）',
      '1': 'TOPIK 1級',
      '2': 'TOPIK 2級',
      '3': 'TOPIK 3級',
      '4': 'TOPIK 4級',
      '5': 'TOPIK 5級',
      '6': 'TOPIK 6級',
    },
    genders: {
      여성: '女性',
      남성: '男性',
      '기타/응답 안 함': 'その他・回答しない',
    },
    ageGroups: {
      '19~22세': '19〜22歳',
      '23~26세': '23〜26歳',
      '27~30세': '27〜30歳',
      '31~35세': '31〜35歳',
      '36세 이상': '36歳以上',
    },
    devices: { pc: 'PC・ノートPC', tablet: 'タブレット', mobile: 'スマートフォン' },
    inputMethods: {
      physical_keyboard: '物理キーボード',
      touch_keyboard: 'タッチキーボード',
      other: 'その他',
    },
    typingLevels: ['1 とても苦手', '2 苦手', '3 普通', '4 得意', '5 とても得意'],
    genAiFrequencies: {
      '거의 사용하지 않음': 'ほとんど使わない',
      '월 1~2회': '月1〜2回',
      '주 1~2회': '週1〜2回',
      '주 3~5회': '週3〜5回',
      '거의 매일': 'ほぼ毎日',
    },
    genAiPurposes: {
      '어휘·표현 찾기': '語彙・表現探し',
      '문법·맞춤법 교정': '文法・綴りの確認',
      '번역 참고': '翻訳の参考',
      '글 구조·아이디어 구상': '構成・アイデア整理',
      '문장 다듬기·연결성 확인': '推敲・文のつながり確認',
    },
  },

  my: {
    pageTitle: 'ကိုရီးယားစာရေးသားမှု လုပ်ငန်းစဉ် သုတေသန',
    pageSubtitle: 'ခေါင်းစဉ် - ကျွန်ုပ်၏အလေ့အထ (စာလုံး ၃၀၀~၄၀၀) · သုတေသနသီးသန့် စာမျက်နှာ',
    loadingText: 'သုတေသန စာမျက်နှာကို ပြင်ဆင်နေပါသည်...',
    langBarLabel: 'ဘာသာစကား',
    steps: {
      consent: 'သဘောတူညီချက် · အချက်အလက်',
      writing: 'စာရေးသားခြင်း (나의 습관)',
      self_report: 'ကိုယ်တိုင်အစီရင်ခံစာ',
      done: 'ပြီးမြောက်ပါပြီ',
    },
    doneTitle: 'သုတေသန ပါဝင်မှု ပြီးမြောက်ပါပြီ',
    doneDesc:
      'အချိန်ပေး၍ ကိုရီးယားစာရေးသားခြင်းနှင့် ကိုယ်တိုင်အစီရင်ခံစာတွင် ပါဝင်ပေးသည့်အတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။',
    doneCodeLabel: 'သုတေသန ကုဒ်နံပါတ် -',
    doneSessionLabel: 'Session ID -',
    doneFooter:
      'သင်၏ အမည်နှင့် ကျောင်းသားနံပါတ်ကို ကုဒ်ဝှက်၍ သီးခြားသိမ်းဆည်းထားပြီး စာရေးသားမှုမှတ်တမ်းအားလုံးကို အထက်ပါကုဒ်ဖြင့် လုံခြုံစွာ သိမ်းဆည်းပြီးဖြစ်ပါသည်။',
    s1Title: '၁။ သုတေသန ရှင်းလင်းချက်နှင့် ဆန္ဒအလျောက် သဘောတူညီချက်',
    s1Subtitle: 'ကိုရီးယားစာရေးသားမှု လုပ်ငန်းစဉ်နှင့် AI အသုံးပြုပုံ သုတေသန',
    s1PurposeTitle: 'ရည်ရွယ်ချက်နှင့် လုပ်ငန်းစဉ် -',
    s1PurposeBody:
      'နိုင်ငံခြားသား ကိုရီးယားဘာသာ သင်ယူသူများ “나의 습관 (ကျွန်ုပ်၏အလေ့အထ)” ခေါင်းစဉ်ဖြင့် စာတို (စာလုံး ၃၀၀~၄၀၀) ရေးသားပုံနှင့် AI အကူအညီ သုံးစွဲပုံကို လေ့လာသည့် ပညာရေးသုတေသနဖြစ်ပါသည်။ (နောက်ခံအချက်အလက် → စာရေးသားခြင်း → မေးခွန်း ၄ ခု၊ စုစုပေါင်း မိနစ် ၂၀~၃၀ ခန့်)',
    s1AiGuideTitle: 'AI အကူအညီ ချတ်အသုံးပြုပုံ (ရေးသားနေသောစာအပေါ် အခြေခံဖြေကြားခြင်း) -',
    s1AiGuideBody:
      'စာရေးသားသည့်နေရာဘေးရှိ AI ချတ်သည် သင်လက်ရှိရေးသားနေသောစာကို အလိုအလျောက်ဖတ်ရှုပြီး ဖြေကြားပေးပါသည်။ စာကို ထပ်မံကူးထည့်ရန်မလိုဘဲ ရေးပြီးသားဝါကျများအပေါ် ဝေါဟာရ/စာလုံးပေါင်း၊ သဒ္ဒါပြင်ဆင်မှု၊ အသုံးအနှုန်းနှိုင်းယှဉ်မှုနှင့် ဝါကျချိတ်ဆက်မှုတို့ကို မေးမြန်းနိုင်ပါသည်။ (စာတစ်ပုဒ်လုံးကို ကိုယ်စားမရေးပေးဘဲ အတိုချုံးအကြံပြုချက်နှင့် အကြောင်းရင်းကိုသာ ဖော်ပြပါမည်။)',
    s1DataTitle: 'မှတ်တမ်းတင်မည့် အချက်အလက်များ -',
    s1DataBody:
      'နောက်ဆုံးရေးသားသည့်စာ၊ စာရေးသားမှု မှတ်တမ်း (စာလုံးရေ၊ ကြာချိန်၊ ဝါကျအလိုက်ကြာချိန်၊ ကီးနှိပ်/ဖျက်/ရပ်နားမှု၊ Paste စမ်းသပ်မှု)၊ AI မေးဖြေမှတ်တမ်းနှင့် ကိုယ်တိုင်အစီရင်ခံစာတို့ကို သုတေသနကုဒ် (ဥပမာ S01) ဖြင့် သိမ်းဆည်းပါမည်။',
    s1PrivacyTitle: 'ကိုယ်ရေးအချက်အလက် လုံခြုံရေး -',
    s1PrivacyBody:
      'အမည်နှင့် ကျောင်းသားနံပါတ်ကို ပါဝင်မှုအတည်ပြုရန်အတွက်သာ အသုံးပြုပြီး ဆာဗာတွင် ချက်ချင်းကုဒ်ဝှက်၍ သီးခြားသိမ်းဆည်းပါမည်။ သုတေသနစာတမ်းတွင် ကိုယ်ရေးအချက်အလက် လုံးဝဖော်ပြမည်မဟုတ်ပါ။',
    s1VoluntaryTitle: 'ဆန္ဒအလျောက် ပါဝင်မှုနှင့် ရပ်ဆိုင်းခွင့် -',
    s1VoluntaryBody:
      'ပါဝင်ခြင်းသည် လုံးဝဆန္ဒအလျောက်ဖြစ်ပြီး အတန်းအမှတ် သို့မဟုတ် အကဲဖြတ်မှုအပေါ် မည်သည့်သက်ရောက်မှုမျှ မရှိပါ။ အချိန်မရွေး ရပ်ဆိုင်းနိုင်ပါသည်။',
    s1ConsentCheckbox:
      'အထက်ပါ သုတေသနအချက်အလက်များ၊ ကိုယ်ရေးအချက်အလက် ကုဒ်ဝှက်သီးခြားသိမ်းဆည်းမှုနှင့် စာရေးသားမှု/AI မှတ်တမ်းကောက်ယူခြင်းကို နားလည်ပြီး ဆန္ဒအလျောက် ပါဝင်ရန် သဘောတူပါသည်။',
    s2Title: '၂။ ပါဝင်သူ အတည်ပြုအချက်အလက် (ကုဒ်ဝှက်၍ သီးခြားသိမ်းဆည်းမည်)',
    s2Subtitle:
      'အမည်နှင့် ကျောင်းသားနံပါတ်ကို AES-256 ဖြင့် ကုဒ်ဝှက်သီးခြားသိမ်းဆည်းပြီး သုတေသနခွဲခြမ်းစိတ်ဖြာမှုတွင် ကုဒ်နံပါတ် (S01, S02…) ကိုသာ အသုံးပြုပါမည်။',
    s2NameLabel: 'အမည်',
    s2NamePlaceholder: 'ဥပမာ - AUNG AUNG',
    s2StudentIdLabel: 'ကျောင်းသားနံပါတ်',
    s2StudentIdPlaceholder: 'ဥပမာ - 2024123456',
    s3Title: '၃။ သင်ယူသူ နောက်ခံအချက်အလက် (သုတေသနကုဒ်နှင့် ချိတ်ဆက်မည်)',
    s3Subtitle:
      'ရွေးချယ်ထားသော မိခင်ဘာသာစကားအလိုက် နောက်ဆုံးအဆင့် မေးခွန်း ၄ ခုကို ကိုရီးယား+မိခင်ဘာသာဖြင့် ဖော်ပြပေးပါမည်။',
    nationalityLabel: 'နိုင်ငံသား',
    nationalityOtherPlaceholder: 'နိုင်ငံသားကို ရိုက်ထည့်ပါ',
    nativeLanguageLabel: 'မိခင်ဘာသာစကား (L1)',
    topikLabel: 'TOPIK အဆင့်',
    durationLabel: 'ကိုရီးယားဘာသာ သင်ယူခဲ့သည့် ကာလ (လ)',
    durationPlaceholder: 'ဥပမာ - 18',
    genderLabel: 'ကျား/မ',
    ageGroupLabel: 'အသက်အပိုင်းအခြား',
    deviceLabel: 'လက်ရှိသုံးနေသော စက်ပစ္စည်း',
    inputMethodLabel: 'စာရိုက်သည့် နည်းလမ်း',
    typingLabel: 'ကိုရီးယားစာရိုက် ကျွမ်းကျင်မှု (၁: အလွန်နှေး ~ ၅: အလွန်ကျွမ်းကျင်)',
    genAiLabel: 'စာရေးသားရာတွင် Generative AI (ChatGPT, Gemini စသည်) သုံးဖူးသည့် အတွေ့အကြုံ',
    genAiYes: 'သုံးဖူးပါသည်',
    genAiNo: 'မသုံးဖူးပါ',
    genAiFreqLabel: 'ပုံမှန် AI အသုံးပြုသည့် အကြိမ်ရေ',
    genAiPurposesLabel: 'အဓိက အသုံးပြုသည့် ရည်ရွယ်ချက် (အများအပြား ရွေးနိုင်သည်)',
    errConsent: 'သုတေသနရှင်းလင်းချက်ကို ဖတ်ပြီး သဘောတူညီချက်ကို အမှန်ခြစ်ပေးပါ။',
    errPii: 'အမည်နှင့် ကျောင်းသားနံပါတ် နှစ်မျိုးလုံး ဖြည့်စွက်ပေးပါ။',
    errSubmitFallback: 'ဆာဗာချိတ်ဆက်မှု အမှားဖြစ်ပွားပါသည်။ ပြန်လည်ကြိုးစားပေးပါ။',
    submittingBtn: 'သုတေသနကုဒ် ထုတ်ပေးနေပါသည်...',
    submitBtn: 'သဘောတူပြီး စာရေးသားခြင်း စတင်မည်',
    nationalities: {
      중국: 'တရုတ်',
      베트남: 'ဗီယက်နမ်',
      일본: 'ဂျပန်',
      '미국/영국/기타 영어권': 'အမေရိကန်/ဗြိတိန်/အင်္ဂလိပ်စကားပြောနိုင်ငံများ',
      몽골: 'မွန်ဂိုလီးယား',
      우즈베키스탄: 'ဥဇဘက်ကစ္စတန်',
      러시아: 'ရုရှား',
      인도네시아: 'အင်ဒိုနီးရှား',
      태국: 'ထိုင်း',
      미얀마: 'မြန်မာ',
      대만: 'ထိုင်ဝမ်',
      '프랑스/유럽권': 'ပြင်သစ်/ဥရောပ',
      기타: 'အခြား',
    },
    nativeLanguages: {
      중국어: 'တရုတ်ဘာသာ (中文)',
      베트남어: 'ဗီယက်နမ်ဘာသာ (Tiếng Việt)',
      일본어: 'ဂျပန်ဘာသာ (日本語)',
      영어: 'အင်္ဂလိပ်ဘာသာ (English)',
      미얀마어: 'မြန်မာဘာသာ',
      프랑스어: 'ပြင်သစ်ဘာသာ (Français)',
      몽골어: 'မွန်ဂိုလီးယားဘာသာ (EN)',
      러시아어: 'ရုရှားဘာသာ (EN)',
      우즈베크어: 'ဥဇဘက်ဘာသာ (EN)',
      인도네시아어: 'အင်ဒိုနီးရှားဘာသာ (EN)',
      태국어: 'ထိုင်းဘာသာ (EN)',
      기타: 'အခြားဘာသာ (EN)',
    },
    topikOptions: {
      none: 'မဖြေဆိုဖူးသေးပါ',
      '1': 'TOPIK အဆင့် 1',
      '2': 'TOPIK အဆင့် 2',
      '3': 'TOPIK အဆင့် 3',
      '4': 'TOPIK အဆင့် 4',
      '5': 'TOPIK အဆင့် 5',
      '6': 'TOPIK အဆင့် 6',
    },
    genders: {
      여성: 'အမျိုးသမီး',
      남성: 'အမျိုးသား',
      '기타/응답 안 함': 'အခြား/မဖြေလိုပါ',
    },
    ageGroups: {
      '19~22세': '၁၉~၂၂ နှစ်',
      '23~26세': '၂၃~၂၆ နှစ်',
      '27~30세': '၂၇~၃၀ နှစ်',
      '31~35세': '၃၁~၃၅ နှစ်',
      '36세 이상': '၃၆ နှစ်နှင့်အထက်',
    },
    devices: { pc: 'PC / Laptop', tablet: 'Tablet', mobile: 'မိုဘိုင်းဖုန်း' },
    inputMethods: {
      physical_keyboard: 'ကီးဘုတ်အစစ်',
      touch_keyboard: 'Touch ကီးဘုတ်',
      other: 'အခြား',
    },
    typingLevels: ['1 အလွန်နှေး', '2 နှေး', '3 ပုံမှန်', '4 ကျွမ်းကျင်', '5 အလွန်ကျွမ်းကျင်'],
    genAiFrequencies: {
      '거의 사용하지 않음': 'မသုံးသလောက်နည်း',
      '월 1~2회': 'တစ်လ ၁~၂ ကြိမ်',
      '주 1~2회': 'တစ်ပတ် ၁~၂ ကြိမ်',
      '주 3~5회': 'တစ်ပတ် ၃~၅ ကြိမ်',
      '거의 매일': 'နေ့စဉ်နီးပါး',
    },
    genAiPurposes: {
      '어휘·표현 찾기': 'ဝေါဟာရနှင့် အသုံးအနှုန်းရှာခြင်း',
      '문법·맞춤법 교정': 'သဒ္ဒါနှင့် စာလုံးပေါင်းစစ်ခြင်း',
      '번역 참고': 'ဘာသာပြန် ကိုးကားခြင်း',
      '글 구조·아이디어 구상': 'စာဖွဲ့စည်းပုံနှင့် အတွေးစုစည်းခြင်း',
      '문장 다듬기·연결성 확인': 'ဝါကျချောမွေ့မှုနှင့် ချိတ်ဆက်မှုစစ်ခြင်း',
    },
  },

  vi: {
    pageTitle: 'Nghiên cứu Quá trình Viết Tiếng Hàn',
    pageSubtitle: 'Đề tài: Thói quen của tôi (300–400 ký tự gồm dấu cách) · Cổng nghiên cứu độc lập',
    loadingText: 'Đang chuẩn bị trang nghiên cứu...',
    langBarLabel: 'Ngôn ngữ hiển thị',
    steps: {
      consent: 'Đồng ý · Thông tin nền',
      writing: 'Viết bài (“Thói quen của tôi”)',
      self_report: 'Bảng tự báo cáo',
      done: 'Hoàn tất',
    },
    doneTitle: 'Đã hoàn tất tham gia nghiên cứu',
    doneDesc:
      'Chân thành cảm ơn bạn đã dành thời gian hoàn thành bài viết tiếng Hàn và bảng tự báo cáo.',
    doneCodeLabel: 'Mã nghiên cứu được cấp:',
    doneSessionLabel: 'Mã phiên (Session ID):',
    doneFooter:
      'Họ tên và mã sinh viên của bạn đã được mã hóa và lưu tách biệt khỏi dữ liệu phân tích. Toàn bộ bài viết đã được lưu an toàn theo mã nghiên cứu trên. Bạn có thể đóng cửa sổ này.',
    s1Title: '1. Thông tin nghiên cứu & Đồng ý tham gia tự nguyện',
    s1Subtitle: 'Nghiên cứu về quá trình viết tiếng Hàn và việc sử dụng AI tạo sinh',
    s1PurposeTitle: 'Mục đích & Quy trình:',
    s1PurposeBody:
      'Nghiên cứu học thuật nhằm phân tích quá trình người học tiếng Hàn viết bài ngắn về chủ đề “Thói quen của tôi” (300–400 ký tự gồm dấu cách) và cách sử dụng trợ lý AI. (Thông tin nền → Viết bài → Bảng tự báo cáo 4 câu, khoảng 20–30 phút)',
    s1AiGuideTitle: 'Hướng dẫn dùng AI trợ giúp (Trả lời dựa trên bài bạn đang viết):',
    s1AiGuideBody:
      'Khung chat AI bên cạnh ô viết bài sẽ tự động đọc nội dung bạn đang viết để trả lời. Bạn không cần sao chép lại bài viết vào khung chat mà có thể hỏi trực tiếp về từ vựng/chính tả, sửa ngữ pháp, so sánh cách diễn đạt và tính liên kết giữa các câu. (AI sẽ không viết hộ cả bài mà chỉ gợi ý phương án ngắn và giải thích lý do để bạn tự chỉnh sửa.)',
    s1DataTitle: 'Dữ liệu được ghi nhận:',
    s1DataBody:
      'Bài viết cuối cùng, nhật ký quá trình viết (số ký tự, thời gian tổng & theo từng câu, phím bấm/xóa/tạm dừng, thử dán văn bản), lịch sử hỏi đáp AI trên màn hình và bảng tự báo cáo được lưu dưới mã ẩn danh (ví dụ: S01).',
    s1PrivacyTitle: 'Ẩn danh hóa & Bảo mật thông tin:',
    s1PrivacyBody:
      'Họ tên và mã sinh viên chỉ dùng để xác nhận tham gia, được mã hóa ngay trên máy chủ và tách biệt hoàn toàn khỏi dữ liệu phân tích. Không có thông tin định danh cá nhân nào được công bố.',
    s1VoluntaryTitle: 'Tham gia tự nguyện & Quyền rút lui:',
    s1VoluntaryBody:
      'Việc tham gia hoàn toàn tự nguyện và không ảnh hưởng đến điểm số hay đánh giá môn học. Bạn có thể dừng tham gia hoặc yêu cầu xóa dữ liệu bất cứ lúc nào.',
    s1ConsentCheckbox:
      'Tôi đã đọc, hiểu rõ thông tin nghiên cứu, việc mã hóa tách biệt thông tin cá nhân và việc thu thập nhật ký viết/hội thoại AI, đồng thời tự nguyện đồng ý tham gia.',
    s2Title: '2. Thông tin xác nhận tham gia (Mã hóa & Lưu tách biệt)',
    s2Subtitle:
      'Họ tên và mã sinh viên được mã hóa AES-256 và tách biệt khỏi dữ liệu phân tích; chỉ mã nghiên cứu tự động (S01, S02…) được dùng khi phân tích.',
    s2NameLabel: 'Họ và tên',
    s2NamePlaceholder: 'VD: NGUYEN VAN A',
    s2StudentIdLabel: 'Mã số sinh viên',
    s2StudentIdPlaceholder: 'VD: 2024123456',
    s3Title: '3. Thông tin nền người học (Liên kết mã nghiên cứu)',
    s3Subtitle:
      'Bảng tự báo cáo ở bước cuối sẽ hiển thị song ngữ Tiếng Hàn + ngôn ngữ mẹ đẻ bạn chọn.',
    nationalityLabel: 'Quốc tịch',
    nationalityOtherPlaceholder: 'Nhập quốc tịch của bạn',
    nativeLanguageLabel: 'Tiếng mẹ đẻ (L1)',
    topikLabel: 'Cấp độ TOPIK',
    durationLabel: 'Tổng thời gian học tiếng Hàn (tháng)',
    durationPlaceholder: 'VD: 18',
    genderLabel: 'Giới tính',
    ageGroupLabel: 'Nhóm tuổi',
    deviceLabel: 'Thiết bị đang sử dụng',
    inputMethodLabel: 'Phương thức nhập liệu',
    typingLabel: 'Tự đánh giá kỹ năng gõ tiếng Hàn (1: Rất chậm ~ 5: Rất thành thạo)',
    genAiLabel: 'Kinh nghiệm dùng AI tạo sinh (ChatGPT, Gemini...) để viết',
    genAiYes: 'Đã từng sử dụng',
    genAiNo: 'Chưa từng sử dụng',
    genAiFreqLabel: 'Tần suất sử dụng AI viết bài thông thường',
    genAiPurposesLabel: 'Mục đích chính (Có thể chọn nhiều)',
    errConsent: 'Vui lòng đọc thông tin và đánh dấu đồng ý tham gia.',
    errPii: 'Vui lòng nhập đầy đủ họ tên và mã số sinh viên.',
    errSubmitFallback: 'Đã xảy ra lỗi kết nối máy chủ. Vui lòng thử lại.',
    submittingBtn: 'Đang cấp mã nghiên cứu và đăng ký...',
    submitBtn: 'Đồng ý và Bắt đầu viết bài',
    nationalities: {
      중국: 'Trung Quốc',
      베트남: 'Việt Nam',
      일본: 'Nhật Bản',
      '미국/영국/기타 영어권': 'Mỹ / Anh / Các nước nói tiếng Anh',
      몽골: 'Mông Cổ',
      우즈베키스탄: 'Uzbekistan',
      러시아: 'Nga',
      인도네시아: 'Indonesia',
      태국: 'Thái Lan',
      미얀마: 'Myanmar',
      대만: 'Đài Loan',
      '프랑스/유럽권': 'Pháp / Châu Âu',
      기타: 'Khác',
    },
    nativeLanguages: {
      중국어: 'Tiếng Trung (中文)',
      베트남어: 'Tiếng Việt',
      일본어: 'Tiếng Nhật (日本語)',
      영어: 'Tiếng Anh (English)',
      미얀마어: 'Tiếng Myanmar (မြန်မာဘာသာ)',
      프랑스어: 'Tiếng Pháp (Français)',
      몽골어: 'Tiếng Mông Cổ (song ngữ EN)',
      러시아어: 'Tiếng Nga (song ngữ EN)',
      우즈베크어: 'Tiếng Uzbek (song ngữ EN)',
      인도네시아어: 'Tiếng Indonesia (song ngữ EN)',
      태국어: 'Tiếng Thái (song ngữ EN)',
      기타: 'Ngôn ngữ khác (song ngữ EN)',
    },
    topikOptions: {
      none: 'Chưa thi (Không có chứng chỉ)',
      '1': 'TOPIK cấp 1',
      '2': 'TOPIK cấp 2',
      '3': 'TOPIK cấp 3',
      '4': 'TOPIK cấp 4',
      '5': 'TOPIK cấp 5',
      '6': 'TOPIK cấp 6',
    },
    genders: {
      여성: 'Nữ',
      남성: 'Nam',
      '기타/응답 안 함': 'Khác / Không trả lời',
    },
    ageGroups: {
      '19~22세': '19–22 tuổi',
      '23~26세': '23–26 tuổi',
      '27~30세': '27–30 tuổi',
      '31~35세': '31–35 tuổi',
      '36세 이상': 'Từ 36 tuổi trở lên',
    },
    devices: { pc: 'Máy tính / Laptop', tablet: 'Máy tính bảng', mobile: 'Điện thoại' },
    inputMethods: {
      physical_keyboard: 'Bàn phím rời/cứng',
      touch_keyboard: 'Bàn phím cảm ứng',
      other: 'Khác',
    },
    typingLevels: ['1 Rất chậm', '2 Chậm', '3 Trung bình', '4 Khá tốt', '5 Rất thành thạo'],
    genAiFrequencies: {
      '거의 사용하지 않음': 'Hầu như không dùng',
      '월 1~2회': '1–2 lần / tháng',
      '주 1~2회': '1–2 lần / tuần',
      '주 3~5회': '3–5 lần / tuần',
      '거의 매일': 'Gần như mỗi ngày',
    },
    genAiPurposes: {
      '어휘·표현 찾기': 'Tìm từ vựng & cách diễn đạt',
      '문법·맞춤법 교정': 'Kiểm tra ngữ pháp & chính tả',
      '번역 참고': 'Tham khảo dịch thuật',
      '글 구조·아이디어 구상': 'Lập dàn ý & tìm ý tưởng',
      '문장 다듬기·연결성 확인': 'Chỉnh câu & kiểm tra mạch văn',
    },
  },

  fr: {
    pageTitle: 'Étude sur le processus de rédaction en coréen',
    pageSubtitle: 'Sujet : Mon habitude (300–400 caractères espaces compris) · Portail de recherche dédié',
    loadingText: 'Préparation de l’interface de recherche...',
    langBarLabel: 'Langue d’affichage',
    steps: {
      consent: 'Consentement · Profil',
      writing: 'Rédaction (« Mon habitude »)',
      self_report: 'Auto-évaluation',
      done: 'Terminé',
    },
    doneTitle: 'Participation terminée',
    doneDesc:
      'Merci chaleureusement d’avoir pris le temps de compléter la tâche de rédaction en coréen et la liste d’auto-évaluation.',
    doneCodeLabel: 'Code de recherche attribué :',
    doneSessionLabel: 'ID de session :',
    doneFooter:
      'Votre nom et votre numéro d’étudiant sont chiffrés et conservés séparément des données d’analyse. Toutes les données ont été enregistrées en toute sécurité sous votre code de recherche. Vous pouvez fermer cette fenêtre.',
    s1Title: '1. Notice d’information et consentement volontaire',
    s1Subtitle: 'Étude sur le processus d’écriture en coréen et l’assistance par IA générative',
    s1PurposeTitle: 'Objectif et déroulement :',
    s1PurposeBody:
      'Cette étude académique analyse comment les apprenants de coréen rédigent un court texte sur « Mon habitude » (300–400 caractères espaces compris) et utilisent un assistant IA intégré. (Profil → Rédaction → Auto-évaluation en 4 questions, env. 20–30 min)',
    s1AiGuideTitle: 'Fonctionnement de l’assistant IA (Réponses basées sur votre texte) :',
    s1AiGuideBody:
      'Le chat IA situé à côté de l’éditeur lit automatiquement votre brouillon en cours pour vous répondre. Sans avoir à recopier votre texte, vous pouvez demander des vérifications de vocabulaire/orthographe, des corrections grammaticales, des comparaisons d’expressions et la cohérence entre phrases. (L’IA ne rédigera pas le texte entier à votre place ; elle propose uniquement de courtes alternatives et leurs raisons.)',
    s1DataTitle: 'Données recueillies :',
    s1DataBody:
      'Le texte final, les journaux du processus d’écriture (nombre de caractères, durée totale et par phrase, frappes, suppressions, pauses, tentatives de collage), les échanges avec l’IA et l’auto-évaluation sont enregistrés sous un code pseudonymisé (ex. : S01).',
    s1PrivacyTitle: 'Pseudonymisation et confidentialité :',
    s1PrivacyBody:
      'Votre nom et votre numéro d’étudiant servent uniquement à confirmer votre participation ; ils sont immédiatement chiffrés sur le serveur et séparés des données d’analyse. Aucune information personnelle identifiable ne sera publiée.',
    s1VoluntaryTitle: 'Participation volontaire et retrait :',
    s1VoluntaryBody:
      'Votre participation est entièrement volontaire et n’a aucune incidence sur vos notes ou évaluations de cours. Vous pouvez interrompre votre participation ou demander la suppression de vos données à tout moment.',
    s1ConsentCheckbox:
      'J’ai lu et compris les informations ci-dessus concernant la pseudonymisation et l’enregistrement du processus d’écriture et des échanges IA, et j’accepte volontairement de participer.',
    s2Title: '2. Vérification de participation (Chiffrée et séparée)',
    s2Subtitle:
      'Votre nom et votre numéro d’étudiant sont chiffrés en AES-256 et séparés des données d’analyse. Seul un code automatique (S01, S02…) est utilisé pour la recherche.',
    s2NameLabel: 'Nom complet',
    s2NamePlaceholder: 'ex. : Camille Martin',
    s2StudentIdLabel: 'Numéro d’étudiant',
    s2StudentIdPlaceholder: 'ex. : 2024123456',
    s3Title: '3. Informations générales (Associées au code de recherche)',
    s3Subtitle:
      'La liste d’auto-évaluation finale s’affichera en coréen + dans la langue maternelle sélectionnée.',
    nationalityLabel: 'Nationalité',
    nationalityOtherPlaceholder: 'Indiquez votre nationalité',
    nativeLanguageLabel: 'Langue maternelle (L1)',
    topikLabel: 'Niveau TOPIK',
    durationLabel: 'Durée totale d’apprentissage du coréen (mois)',
    durationPlaceholder: 'ex. : 18',
    genderLabel: 'Genre',
    ageGroupLabel: 'Tranche d’âge',
    deviceLabel: 'Appareil utilisé actuellement',
    inputMethodLabel: 'Méthode de saisie',
    typingLabel: 'Auto-évaluation de la saisie en hangeul (1 : Très faible ~ 5 : Très à l’aise)',
    genAiLabel: 'Expérience d’utilisation d’IA générative (ChatGPT, Gemini…) pour écrire',
    genAiYes: 'Oui, déjà utilisé',
    genAiNo: 'Non, jamais utilisé',
    genAiFreqLabel: 'Fréquence habituelle d’utilisation de l’IA',
    genAiPurposesLabel: 'Objectifs principaux (Choix multiples)',
    errConsent: 'Veuillez lire la notice et cocher la case de consentement.',
    errPii: 'Veuillez saisir votre nom et votre numéro d’étudiant.',
    errSubmitFallback: 'Erreur de connexion au serveur. Veuillez réessayer.',
    submittingBtn: 'Attribution du code de recherche...',
    submitBtn: 'Accepter et commencer la rédaction',
    nationalities: {
      중국: 'Chine',
      베트남: 'Vietnam',
      일본: 'Japon',
      '미국/영국/기타 영어권': 'États-Unis / Royaume-Uni / Pays anglophones',
      몽골: 'Mongolie',
      우즈베키스탄: 'Ouzbékistan',
      러시아: 'Russie',
      인도네시아: 'Indonésie',
      태국: 'Thaïlande',
      미얀마: 'Myanmar (Birmanie)',
      대만: 'Taïwan',
      '프랑스/유럽권': 'France / Europe',
      기타: 'Autre',
    },
    nativeLanguages: {
      중국어: 'Chinois (中文)',
      베트남어: 'Vietnamien (Tiếng Việt)',
      일본어: 'Japonais (日本語)',
      영어: 'Anglais (English)',
      미얀마어: 'Birman / Myanmar (မြန်မာဘာသာ)',
      프랑스어: 'Français',
      몽골어: 'Mongol (bilingue EN)',
      러시아어: 'Russe (bilingue EN)',
      우즈베크어: 'Ouzbek (bilingue EN)',
      인도네시아어: 'Indonésien (bilingue EN)',
      태국어: 'Thaï (bilingue EN)',
      기타: 'Autre langue (bilingue EN)',
    },
    topikOptions: {
      none: 'Non passé (Aucun score)',
      '1': 'TOPIK niveau 1',
      '2': 'TOPIK niveau 2',
      '3': 'TOPIK niveau 3',
      '4': 'TOPIK niveau 4',
      '5': 'TOPIK niveau 5',
      '6': 'TOPIK niveau 6',
    },
    genders: {
      여성: 'Femme',
      남성: 'Homme',
      '기타/응답 안 함': 'Autre / Préfère ne pas répondre',
    },
    ageGroups: {
      '19~22세': '19–22 ans',
      '23~26세': '23–26 ans',
      '27~30세': '27–30 ans',
      '31~35세': '31–35 ans',
      '36세 이상': '36 ans et plus',
    },
    devices: { pc: 'PC / Ordinateur portable', tablet: 'Tablette', mobile: 'Téléphone' },
    inputMethods: {
      physical_keyboard: 'Clavier physique',
      touch_keyboard: 'Clavier tactile',
      other: 'Autre',
    },
    typingLevels: ['1 Très faible', '2 Faible', '3 Moyen', '4 À l’aise', '5 Très à l’aise'],
    genAiFrequencies: {
      '거의 사용하지 않음': 'Presque jamais',
      '월 1~2회': '1–2 fois / mois',
      '주 1~2회': '1–2 fois / semaine',
      '주 3~5회': '3–5 fois / semaine',
      '거의 매일': 'Presque chaque jour',
    },
    genAiPurposes: {
      '어휘·표현 찾기': 'Vocabulaire et expressions',
      '문법·맞춤법 교정': 'Grammaire et orthographe',
      '번역 참고': 'Aide à la traduction',
      '글 구조·아이디어 구상': 'Plan et idées',
      '문장 다듬기·연결성 확인': 'Reformulation et cohérence',
    },
  },
};
