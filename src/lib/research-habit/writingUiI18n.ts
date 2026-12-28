import { HabitUiLang } from '../../types/researchHabit';

/**
 * 7-Language UI / Process Guidance Translations for Step 2 (Writing Stage)
 * NOTE: The writing task prompt itself ("나의 습관" and its 3 Korean instructions)
 * intentionally stays in Korean to preserve task validity.
 * Only difficult procedural/UI terms & AI usage instructions are translated here.
 */
export interface HabitWritingUiCopy {
  codeBadge: string;
  taskHeaderPrefix: string; // e.g., '쓰기 과제:'
  charWithSpaces: string;
  charUnit: string;
  recommendedRange: string;
  elapsedTime: string;
  editorAreaTitle: string;
  pasteRestrictedBadge: string;
  pasteBlockedMsg: string;
  dropBlockedMsg: string;
  editorPlaceholder: string;
  autoSavedAtPrefix: string;
  autoSaveHint: string;
  sentenceDelimiterHint: string;
  errTooShort: string;
  confirmUnderMin: (currentChars: number, minChars: number) => string;
  submitBtnLoading: string;
  submitBtn: string;
  // AI Panel
  aiPanelTitle: string;
  remainingTurnsLabel: (remaining: number, max: number) => string;
  autoLinkBadge: string;
  currentCharsBadge: (n: number) => string;
  allowedScopeTitle: string;
  allowedUses: {
    vocab_spelling: { label: string; desc: string };
    grammar: { label: string; desc: string };
    alternatives: { label: string; desc: string };
    cohesion: { label: string; desc: string };
  };
  koreanOnlyNotice: string;
  chatEmptyGuide: string;
  userLabel: string;
  aiLabel: string;
  aiThinking: string;
  chatInputPlaceholder: string;
  chatInputDisabled: string;
  maxTurnsErr: (max: number) => string;
}

export const HABIT_WRITING_UI_I18N: Record<HabitUiLang, HabitWritingUiCopy> = {
  ko: {
    codeBadge: '코드',
    taskHeaderPrefix: '쓰기 과제:',
    charWithSpaces: '공백 포함',
    charUnit: '자',
    recommendedRange: '권장 300~400자',
    elapsedTime: '경과 시간',
    editorAreaTitle: '글 작성 영역',
    pasteRestrictedBadge: '외부 텍스트 붙여넣기 제한 (직접 입력)',
    pasteBlockedMsg: '외부 텍스트 붙여넣기는 제한되어 있습니다. 직접 입력해 주세요.',
    dropBlockedMsg: '텍스트 끌어다 놓기(드롭)는 제한되어 있습니다. 직접 입력해 주세요.',
    editorPlaceholder:
      '여기에 ‘나의 습관’에 대한 글을 직접 입력해 주세요. 문장이 끝날 때마다 마침표(.), 물음표(?), 느낌표(!)를 사용해 주세요.',
    autoSavedAtPrefix: '브라우저 임시 저장됨',
    autoSaveHint: '작성 중인 내용은 30초마다 브라우저에 임시 저장됩니다.',
    sentenceDelimiterHint: '문장 끝 부호(., ?, !) 기준으로 문장이 구분됩니다.',
    errTooShort:
      '글이 너무 짧습니다. 권장 분량(공백 포함 300~400자)에 맞추어 충분히 작성한 뒤 제출해 주세요.',
    confirmUnderMin: (c, min) =>
      `현재 글자 수가 ${c}자(공백 포함)로 권장 최소 분량(${min}자)보다 적습니다. 그래도 이대로 제출하시겠습니까?`,
    submitBtnLoading: '글 및 작성 로그 저장 중...',
    submitBtn: '글 제출하고 자기보고 체크리스트로 이동',
    aiPanelTitle: 'AI 글쓰기 보조 채팅',
    remainingTurnsLabel: (r, m) => `남은 질문 ${r}/${m}회`,
    autoLinkBadge: '✓ 왼쪽 작성 글 자동 연동 (질문 시 현재 글 기반 답변)',
    currentCharsBadge: (n) => `현재 ${n}자`,
    allowedScopeTitle: '허용된 AI 활용 범위 (글 전체 대필 불가)',
    allowedUses: {
      vocab_spelling: {
        label: '어휘·맞춤법 점검',
        desc: '단어 선택, 철자·띄어쓰기 오류 확인',
      },
      grammar: {
        label: '문법 수정 탐색',
        desc: '조사·어미·시제 등 문법 수정 방법 질문',
      },
      alternatives: {
        label: '표현 대안 비교',
        desc: '비슷한 한국어 표현 2~3가지 비교',
      },
      cohesion: {
        label: '연결성 확인',
        desc: '문장 간 접속 표현과 흐름 확인',
      },
    },
    koreanOnlyNotice: '※ AI에게는 반드시 한국어로 질문해 주세요.',
    chatEmptyGuide:
      '왼쪽에 작성 중인 글을 AI가 자동으로 함께 읽고 답변합니다. 글을 따로 복사해 넣지 않아도 한국어로 맞춤법·문법·표현 대안·연결성을 자유롭게 질문해 보세요. (글 전체 대필은 불가합니다.)',
    userLabel: '나',
    aiLabel: 'AI 튜터',
    aiThinking: 'AI가 답변을 정리하고 있습니다...',
    chatInputPlaceholder:
      '한국어로 질문해 주세요. 예: "방금 쓴 글에서 어색한 문법을 알려 주세요." (Enter 전송)',
    chatInputDisabled: '이 세션의 AI 질문 횟수를 모두 사용했습니다.',
    maxTurnsErr: (m) => `허용된 최대 질문 횟수(${m}회)를 모두 사용했습니다.`,
  },

  en: {
    codeBadge: 'Code',
    taskHeaderPrefix: 'Writing Task:',
    charWithSpaces: 'Chars (incl. spaces)',
    charUnit: '',
    recommendedRange: 'Target: 300–400 chars',
    elapsedTime: 'Elapsed Time',
    editorAreaTitle: 'Writing Editor',
    pasteRestrictedBadge: 'Copy-Paste Restricted (Type directly)',
    pasteBlockedMsg: 'Pasting external text is restricted. Please type directly.',
    dropBlockedMsg: 'Drag-and-drop text is restricted. Please type directly.',
    editorPlaceholder:
      'Type your Korean essay about “나의 습관” directly here. Please end each sentence with a period (.), question mark (?), or exclamation mark (!).',
    autoSavedAtPrefix: 'Auto-saved in browser',
    autoSaveHint: 'Your draft is auto-saved in your browser every 30 seconds.',
    sentenceDelimiterHint: 'Sentences are segmented by punctuation (., ?, !).',
    errTooShort:
      'Your essay is too short. Please write closer to the target length (300–400 chars incl. spaces) before submitting.',
    confirmUnderMin: (c, min) =>
      `Your current length is ${c} chars (incl. spaces), which is below the recommended minimum (${min} chars). Do you still want to submit?`,
    submitBtnLoading: 'Saving essay and process logs...',
    submitBtn: 'Submit Essay & Go to Self-Report Checklist',
    aiPanelTitle: 'AI Writing Assistant Chat',
    remainingTurnsLabel: (r, m) => `${r}/${m} questions left`,
    autoLinkBadge: '✓ Auto-linked to your draft (AI answers based on what you wrote)',
    currentCharsBadge: (n) => `${n} chars`,
    allowedScopeTitle: 'Allowed AI Uses (Full essay ghostwriting is prohibited)',
    allowedUses: {
      vocab_spelling: {
        label: 'Vocab & Spelling',
        desc: 'Check word choice, spelling, and spacing',
      },
      grammar: {
        label: 'Grammar Fixes',
        desc: 'Ask how to fix particles, endings, tense, etc.',
      },
      alternatives: {
        label: 'Compare Expressions',
        desc: 'Compare 2–3 natural Korean alternatives',
      },
      cohesion: {
        label: 'Check Cohesion',
        desc: 'Check connectors and flow between sentences',
      },
    },
    koreanOnlyNotice: '※ Please ask questions to the AI in Korean only.',
    chatEmptyGuide:
      'The AI automatically reads your draft on the left when answering. You do not need to re-type your text—just ask in Korean about spelling, grammar, expression alternatives, or sentence flow. (Full ghostwriting is not allowed.)',
    userLabel: 'Me',
    aiLabel: 'AI Tutor',
    aiThinking: 'AI is preparing a response...',
    chatInputPlaceholder:
      'Ask in Korean (e.g., "방금 쓴 글에서 어색한 문법을 알려 주세요.") — Press Enter to send',
    chatInputDisabled: 'You have used all allowed AI questions for this session.',
    maxTurnsErr: (m) => `You have reached the maximum of ${m} AI questions.`,
  },

  zh: {
    codeBadge: '代码',
    taskHeaderPrefix: '写作任务：',
    charWithSpaces: '含空格字数',
    charUnit: '字',
    recommendedRange: '建议 300~400字',
    elapsedTime: '已用时间',
    editorAreaTitle: '作文输入区',
    pasteRestrictedBadge: '禁止粘贴外部文本（请直接输入）',
    pasteBlockedMsg: '禁止粘贴外部文本，请直接输入。',
    dropBlockedMsg: '禁止拖拽文本，请直接输入。',
    editorPlaceholder:
      '请在此直接用韩语撰写关于“나의 습관”的文章。每句话结尾请使用句号(.)、问号(?)或感叹号(!)。',
    autoSavedAtPrefix: '已在浏览器临时保存',
    autoSaveHint: '您正在撰写的内容每30秒会自动暂存于浏览器中。',
    sentenceDelimiterHint: '系统将按句末标点(., ?, !)区分句子。',
    errTooShort: '文章字数过少，请尽量达到建议字数（含空格300~400字）后再提交。',
    confirmUnderMin: (c, min) =>
      `当前字数为 ${c} 字（含空格），少于建议最低字数（${min} 字）。确定要直接提交吗？`,
    submitBtnLoading: '正在保存文章与写作日志...',
    submitBtn: '提交文章并进入自我报告清单',
    aiPanelTitle: 'AI 写作辅助聊天',
    remainingTurnsLabel: (r, m) => `剩余提问 ${r}/${m}次`,
    autoLinkBadge: '✓ 自动关联左侧草稿（AI将根据您已写的内容回答）',
    currentCharsBadge: (n) => `当前 ${n}字`,
    allowedScopeTitle: '允许的 AI 辅助范围（禁止代写整篇文章）',
    allowedUses: {
      vocab_spelling: {
        label: '词汇·拼写检查',
        desc: '检查用词、拼写与空格错误',
      },
      grammar: {
        label: '语法修改探索',
        desc: '询问助词、词尾、时态等语法修改',
      },
      alternatives: {
        label: '表达替代比较',
        desc: '比较2~3种更自然的韩语表达',
      },
      cohesion: {
        label: '衔接流畅度检查',
        desc: '确认句间连接词与上下文流畅度',
      },
    },
    koreanOnlyNotice: '※ 向 AI 提问时请务必使用韩语。',
    chatEmptyGuide:
      'AI 会自动读取您左侧正在撰写的文章来作答。无需重复复制内容，直接用韩语询问拼写、语法、表达替换或句子衔接即可。（不支持代写整篇文章。）',
    userLabel: '我',
    aiLabel: 'AI 助手',
    aiThinking: 'AI 正在整理回答...',
    chatInputPlaceholder:
      '请用韩语提问（例："방금 쓴 글에서 어색한 문법을 알려 주세요." · Enter发送）',
    chatInputDisabled: '本次会话的 AI 提问次数已全部用完。',
    maxTurnsErr: (m) => `已达到本次允许的最大提问次数（${m}次）。`,
  },

  ja: {
    codeBadge: 'コード',
    taskHeaderPrefix: '作文課題：',
    charWithSpaces: '空白込み文字数',
    charUnit: '字',
    recommendedRange: '推奨 300〜400字',
    elapsedTime: '経過時間',
    editorAreaTitle: '作文入力エリア',
    pasteRestrictedBadge: '外部テキストの貼り付け制限（直接入力）',
    pasteBlockedMsg: '外部テキストの貼り付けは制限されています。直接入力してください。',
    dropBlockedMsg: 'ドラッグ＆ドロップは制限されています。直接入力してください。',
    editorPlaceholder:
      'ここに「나의 습관」についての韓国語の文章を直接入力してください。文の終わりにはピリオド(.)、疑問符(?)、感嘆符(!)を付けてください。',
    autoSavedAtPrefix: 'ブラウザに一時保存済み',
    autoSaveHint: '入力中の内容は30秒ごとにブラウザへ自動一時保存されます。',
    sentenceDelimiterHint: '文末記号(., ?, !)を基準に文が区切られます。',
    errTooShort:
      '文章が短すぎます。推奨分量（空白込み300〜400字）に合わせて十分に書いてから提出してください。',
    confirmUnderMin: (c, min) =>
      `現在の文字数は ${c}字（空白込み）で、推奨最小文字数（${min}字）より少ないです。このまま提出しますか？`,
    submitBtnLoading: '文章と作成ログを保存中...',
    submitBtn: '文章を提出して自己報告チェックリストへ進む',
    aiPanelTitle: 'AI 作文補助チャット',
    remainingTurnsLabel: (r, m) => `残り質問 ${r}/${m}回`,
    autoLinkBadge: '✓ 左の文章と自動連携（入力中の文章をもとに回答）',
    currentCharsBadge: (n) => `現在 ${n}字`,
    allowedScopeTitle: '許可されたAI活用範囲（全文の代筆は不可）',
    allowedUses: {
      vocab_spelling: {
        label: '語彙・綴り確認',
        desc: '単語選択・綴り・分かち書きの確認',
      },
      grammar: {
        label: '文法修正の検討',
        desc: '助詞・語尾・時制などの修正方法を質問',
      },
      alternatives: {
        label: '表現代案の比較',
        desc: '自然な韓国語表現2〜3案の比較',
      },
      cohesion: {
        label: 'つながりの確認',
        desc: '文と文の接続表現や流れを確認',
      },
    },
    koreanOnlyNotice: '※ AIへの質問は必ず韓国語で行ってください。',
    chatEmptyGuide:
      'AIは左側で作成中の文章を自動で読み取って回答します。文章を貼り付け直さなくても、韓国語で綴り・文法・表現代案・文のつながりを自由に質問できます。（全文の代筆はできません。）',
    userLabel: '自分',
    aiLabel: 'AIチューター',
    aiThinking: 'AIが回答を作成しています...',
    chatInputPlaceholder:
      '韓国語で質問してください（例："방금 쓴 글에서 어색한 문법을 알려 주세요." · Enter送信）',
    chatInputDisabled: 'このセッションのAI質問回数をすべて使い切りました。',
    maxTurnsErr: (m) => `許可された最大質問回数（${m}回）に達しました。`,
  },

  my: {
    codeBadge: 'ကုဒ်',
    taskHeaderPrefix: 'စာရေးသားမှု ခေါင်းစဉ် -',
    charWithSpaces: 'စာလုံးရေ (နေရာလွတ်အပါအဝင်)',
    charUnit: 'လုံး',
    recommendedRange: 'အကြံပြု 300~400 လုံး',
    elapsedTime: 'ကြာချိန်',
    editorAreaTitle: 'စာရေးသားရန် နေရာ',
    pasteRestrictedBadge: 'ပြင်ပစာသား Copy-Paste ကန့်သတ်ထားသည် (ကိုယ်တိုင်ရိုက်ပါ)',
    pasteBlockedMsg: 'ပြင်ပစာသား Paste လုပ်ခွင့်မရှိပါ။ ကျေးဇူးပြု၍ ကိုယ်တိုင်ရိုက်ထည့်ပါ။',
    dropBlockedMsg: 'စာသားဆွဲထည့်ခွင့်မရှိပါ။ ကိုယ်တိုင်ရိုက်ထည့်ပါ။',
    editorPlaceholder:
      '“나의 습관” ခေါင်းစဉ်အတွက် ကိုရီးယားစာကို ဤနေရာတွင် ကိုယ်တိုင်ရိုက်ထည့်ပါ။ ဝါကျတစ်ကြောင်းပြီးတိုင်း (.), (?), (!) ထည့်ပေးပါ။',
    autoSavedAtPrefix: 'ဘရောက်ဇာတွင် ယာယီသိမ်းဆည်းပြီး',
    autoSaveHint: 'ရေးသားနေသောစာကို စက္ကန့် ၃၀ တိုင်း ယာယီသိမ်းဆည်းပေးပါသည်။',
    sentenceDelimiterHint: 'ဝါကျအဆုံးသင်္ကေတ (., ?, !) ဖြင့် ဝါကျများကို ခွဲခြားပါသည်။',
    errTooShort:
      'စာတိုလွန်းနေပါသည်။ အကြံပြုစာလုံးရေ (300~400 လုံး) ခန့် ပြည့်မီအောင် ရေးသားပြီးမှ တင်သွင်းပါ။',
    confirmUnderMin: (c, min) =>
      `လက်ရှိစာလုံးရေမှာ ${c} လုံးဖြစ်ပြီး အကြံပြုအနည်းဆုံး (${min} လုံး) ထက် နည်းနေပါသည်။ ဤအတိုင်း တင်သွင်းမည်လား။`,
    submitBtnLoading: 'စာသားနှင့် မှတ်တမ်းများ သိမ်းဆည်းနေပါသည်...',
    submitBtn: 'စာတင်သွင်းပြီး ကိုယ်တိုင်အစီရင်ခံစာသို့ သွားမည်',
    aiPanelTitle: 'AI စာရေးသားမှု အကူအညီ ချတ်',
    remainingTurnsLabel: (r, m) => `ကျန်မေးခွန်း ${r}/${m} ကြိမ်`,
    autoLinkBadge: '✓ ဘယ်ဘက်ရေးနေသောစာနှင့် အလိုအလျောက်ချိတ်ဆက်ထားသည်',
    currentCharsBadge: (n) => `လက်ရှိ ${n} လုံး`,
    allowedScopeTitle: 'ခွင့်ပြုထားသော AI အသုံးပြုမှု (စာတစ်ပုဒ်လုံး ကိုယ်စားမရေးပေးပါ)',
    allowedUses: {
      vocab_spelling: {
        label: 'ဝေါဟာရ·စာလုံးပေါင်းစစ်',
        desc: 'စကားလုံးရွေးချယ်မှုနှင့် စာလုံးပေါင်းစစ်ဆေးခြင်း',
      },
      grammar: {
        label: 'သဒ္ဒါပြင်ဆင်မှုရှာ',
        desc: 'သဒ္ဒါအမှား ပြင်ဆင်နည်း မေးမြန်းခြင်း',
      },
      alternatives: {
        label: 'အသုံးအနှုန်း နှိုင်းယှဉ်',
        desc: 'ပိုမိုသဘာဝကျသော ကိုရီးယားအသုံးအနှုန်း ၂~၃ မျိုး နှိုင်းယှဉ်ခြင်း',
      },
      cohesion: {
        label: 'ဝါကျချိတ်ဆက်မှုစစ်',
        desc: 'ဝါကျများကြား ချိတ်ဆက်မှုနှင့် စီးဆင်းမှုစစ်ဆေးခြင်း',
      },
    },
    koreanOnlyNotice: '※ AI ကို ကိုရီးယားဘာသာဖြင့်သာ မေးမြန်းပေးပါ။',
    chatEmptyGuide:
      'AI သည် ဘယ်ဘက်တွင် ရေးသားနေသောစာကို အလိုအလျောက်ဖတ်ရှုပြီး ဖြေကြားပေးပါသည်။ ကိုရီးယားဘာသာဖြင့် စာလုံးပေါင်း၊ သဒ္ဒါ၊ အသုံးအနှုန်းနှင့် ဝါကျချိတ်ဆက်မှုတို့ကို မေးမြန်းနိုင်ပါသည်။',
    userLabel: 'ကျွန်ုပ်',
    aiLabel: 'AI ဆရာ',
    aiThinking: 'AI မှ အဖြေပြင်ဆင်နေပါသည်...',
    chatInputPlaceholder:
      'ကိုရီးယားဘာသာဖြင့် မေးမြန်းပါ (ဥပမာ- "방금 쓴 글에서 어색한 문법을 알려 주세요.")',
    chatInputDisabled: 'ဤအကြိမ်အတွက် AI မေးခွန်းအရေအတွက် ကုန်သွားပါပြီ။',
    maxTurnsErr: (m) => `ခွင့်ပြုထားသော အများဆုံးမေးခွန်း (${m} ကြိမ်) ပြည့်သွားပါပြီ။`,
  },

  vi: {
    codeBadge: 'Mã',
    taskHeaderPrefix: 'Đề bài viết:',
    charWithSpaces: 'Số ký tự (gồm dấu cách)',
    charUnit: 'ký tự',
    recommendedRange: 'Gợi ý 300–400 ký tự',
    elapsedTime: 'Thời gian đã trôi qua',
    editorAreaTitle: 'Khu vực viết bài',
    pasteRestrictedBadge: 'Hạn chế dán văn bản ngoài (Vui lòng tự gõ)',
    pasteBlockedMsg: 'Không được phép dán văn bản từ bên ngoài. Vui lòng tự gõ trực tiếp.',
    dropBlockedMsg: 'Không được phép kéo thả văn bản. Vui lòng tự gõ trực tiếp.',
    editorPlaceholder:
      'Hãy tự gõ bài viết tiếng Hàn về “나의 습관” tại đây. Kết thúc mỗi câu bằng dấu chấm (.), dấu hỏi (?) hoặc dấu chấm than (!).',
    autoSavedAtPrefix: 'Đã lưu tạm trên trình duyệt',
    autoSaveHint: 'Bài viết đang gõ sẽ được tự động lưu tạm mỗi 30 giây.',
    sentenceDelimiterHint: 'Hệ thống tách câu dựa trên dấu kết thúc câu (., ?, !).',
    errTooShort:
      'Bài viết còn quá ngắn. Vui lòng viết gần mức gợi ý (300–400 ký tự gồm dấu cách) trước khi nộp.',
    confirmUnderMin: (c, min) =>
      `Hiện tại bài viết có ${c} ký tự (gồm dấu cách), ít hơn mức tối thiểu gợi ý (${min} ký tự). Bạn vẫn muốn nộp chứ?`,
    submitBtnLoading: 'Đang lưu bài viết và nhật ký...',
    submitBtn: 'Nộp bài viết & Sang bảng tự báo cáo',
    aiPanelTitle: 'Trò chuyện AI hỗ trợ viết',
    remainingTurnsLabel: (r, m) => `Còn ${r}/${m} câu hỏi`,
    autoLinkBadge: '✓ Tự động liên kết bài đang viết (AI trả lời theo nội dung bạn viết)',
    currentCharsBadge: (n) => `Hiện có ${n} ký tự`,
    allowedScopeTitle: 'Phạm vi hỗ trợ của AI (Không viết hộ cả bài)',
    allowedUses: {
      vocab_spelling: {
        label: 'Từ vựng & Chính tả',
        desc: 'Kiểm tra cách dùng từ, chính tả, dấu cách',
      },
      grammar: {
        label: 'Tìm cách sửa ngữ pháp',
        desc: 'Hỏi cách sửa tiểu từ, đuôi câu, thì...',
      },
      alternatives: {
        label: 'So sánh cách diễn đạt',
        desc: 'So sánh 2–3 cách diễn đạt tự nhiên hơn',
      },
      cohesion: {
        label: 'Kiểm tra liên kết câu',
        desc: 'Xem từ nối và mạch văn giữa các câu',
      },
    },
    koreanOnlyNotice: '※ Vui lòng chỉ đặt câu hỏi cho AI bằng tiếng Hàn.',
    chatEmptyGuide:
      'AI sẽ tự động đọc bài bạn đang viết ở bên trái để trả lời. Không cần sao chép lại bài, bạn chỉ cần hỏi bằng tiếng Hàn về chính tả, ngữ pháp, cách diễn đạt hoặc liên kết câu. (AI không viết hộ cả bài.)',
    userLabel: 'Tôi',
    aiLabel: 'Trợ lý AI',
    aiThinking: 'AI đang chuẩn bị câu trả lời...',
    chatInputPlaceholder:
      'Hãy hỏi bằng tiếng Hàn (VD: "방금 쓴 글에서 어색한 문법을 알려 주세요." · Nhấn Enter để gửi)',
    chatInputDisabled: 'Bạn đã dùng hết số lượt hỏi AI cho phiên này.',
    maxTurnsErr: (m) => `Bạn đã dùng hết tối đa ${m} lượt hỏi AI.`,
  },

  fr: {
    codeBadge: 'Code',
    taskHeaderPrefix: 'Sujet de rédaction :',
    charWithSpaces: 'Caractères (espaces compris)',
    charUnit: '',
    recommendedRange: 'Conseillé : 300–400 car.',
    elapsedTime: 'Temps écoulé',
    editorAreaTitle: 'Zone de rédaction',
    pasteRestrictedBadge: 'Copier-coller désactivé (Saisie directe)',
    pasteBlockedMsg: 'Le collage de texte externe est bloqué. Veuillez saisir directement.',
    dropBlockedMsg: 'Le glisser-déposer est bloqué. Veuillez saisir directement.',
    editorPlaceholder:
      'Saisissez directement votre texte en coréen sur « 나의 습관 » ici. Terminez chaque phrase par un point (.), un point d’interrogation (?) ou d’exclamation (!).',
    autoSavedAtPrefix: 'Sauvegarde auto dans le navigateur',
    autoSaveHint: 'Votre brouillon est sauvegardé automatiquement toutes les 30 secondes.',
    sentenceDelimiterHint: 'Les phrases sont découpées selon la ponctuation finale (., ?, !).',
    errTooShort:
      'Votre texte est trop court. Veuillez vous rapprocher de la longueur conseillée (300–400 caractères espaces compris) avant de soumettre.',
    confirmUnderMin: (c, min) =>
      `Votre texte compte actuellement ${c} caractères (espaces compris), soit moins que le minimum conseillé (${min}). Voulez-vous quand même soumettre ?`,
    submitBtnLoading: 'Enregistrement du texte et des journaux...',
    submitBtn: 'Soumettre le texte et passer à l’auto-évaluation',
    aiPanelTitle: 'Chat assistant IA d’écriture',
    remainingTurnsLabel: (r, m) => `${r}/${m} questions restantes`,
    autoLinkBadge: '✓ Lié automatiquement à votre texte (l’IA répond selon votre brouillon)',
    currentCharsBadge: (n) => `${n} car.`,
    allowedScopeTitle: 'Usages autorisés de l’IA (Rédaction complète interdite)',
    allowedUses: {
      vocab_spelling: {
        label: 'Vocabulaire & Orthographe',
        desc: 'Vérifier les mots, l’orthographe et les espaces',
      },
      grammar: {
        label: 'Corrections grammaticales',
        desc: 'Explorer comment corriger particules, terminaisons, temps',
      },
      alternatives: {
        label: 'Comparer des formulations',
        desc: 'Comparer 2–3 expressions plus naturelles en coréen',
      },
      cohesion: {
        label: 'Vérifier la cohérence',
        desc: 'Vérifier les connecteurs et l’enchaînement des phrases',
      },
    },
    koreanOnlyNotice: '※ Veuillez poser vos questions à l’IA uniquement en coréen.',
    chatEmptyGuide:
      'L’IA lit automatiquement votre brouillon à gauche pour répondre. Sans recopier votre texte, posez vos questions en coréen sur l’orthographe, la grammaire, les expressions alternatives ou la cohérence. (L’IA ne rédige pas le texte entier.)',
    userLabel: 'Moi',
    aiLabel: 'Tuteur IA',
    aiThinking: 'L’IA prépare sa réponse...',
    chatInputPlaceholder:
      'Posez votre question en coréen (ex. : "방금 쓴 글에서 어색한 문법을 알려 주세요.") — Entrée pour envoyer',
    chatInputDisabled: 'Vous avez utilisé toutes les questions IA autorisées pour cette session.',
    maxTurnsErr: (m) => `Vous avez atteint la limite maximale de ${m} questions IA.`,
  },
};
