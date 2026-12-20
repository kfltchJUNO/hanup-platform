/**
 * 🎭 HanUp Official 6-Character Photorealistic Cast & Google Flow / Gemini Scene Prompt Builder
 * Keeps consistent friendly, diverse characters across all Korean textbook chapters!
 */

export interface HanUpCastMember {
  id: string;
  nameKo: string;
  nameEn: string;
  badge: string;
  ethnicityRole: string;
  matchedVoiceKo: string;
  shortPromptDesc: string; // inserted into multi-character scene prompts
  referencePortraitPrompt: string; // standalone portrait prompt for Google Flow Ingredients
}

export const HANUP_MASTER_STYLE_SUFFIX =
  'Korean lifestyle editorial photography, realistic candid photo shot on 35mm lens, soft natural Seoul daylight, warm clean color grading, shallow depth of field, authentic modern Korean setting, natural approachable smile, high detail skin texture, 16:9 aspect ratio, no text, no watermark, no logos';

export const HANUP_CAST_MEMBERS: HanUpCastMember[] = [
  {
    id: 'sujin',
    nameKo: '수진',
    nameEn: 'Sujin',
    badge: '🇰🇷 한국인 여성',
    ethnicityRole: '25세 · 한국인 멘토/대학원생',
    matchedVoiceKo: '👩 유진 (30대 서울)',
    shortPromptDesc:
      'Sujin (friendly 25-year-old Korean woman, shoulder-length soft dark brown hair, warm gentle smile, cream knit cardigan)',
    referencePortraitPrompt:
      'Medium close-up portrait of a friendly 25-year-old Korean woman named Sujin with shoulder-length soft dark brown hair, warm gentle eyes, natural light makeup, and an approachable genuine smile, wearing a cozy cream knit cardigan over a white t-shirt, standing inside a bright sunlit modern Seoul cafe, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'minsu',
    nameKo: '민수',
    nameEn: 'Minsu',
    badge: '🇰🇷 한국인 남성',
    ethnicityRole: '26세 · 한국인 친구/회사원',
    matchedVoiceKo: '👨 준호 / 민우 (서울)',
    shortPromptDesc:
      'Minsu (friendly 26-year-old Korean man, neat short dark hair, cheerful trustworthy smile, light blue oxford shirt and navy casual jacket)',
    referencePortraitPrompt:
      'Medium close-up portrait of a friendly 26-year-old Korean man named Minsu with neat modern Korean short dark hair, warm trustworthy eyes, and a relaxed cheerful smile, wearing a light blue oxford shirt layered under a navy casual jacket, standing on a clean tree-lined Seoul university street in soft afternoon sunlight, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'michael',
    nameKo: '마이클',
    nameEn: 'Michael',
    badge: '🇺🇸 백인 남성 유학생',
    ethnicityRole: '24세 · 미국/유럽권 교환학생',
    matchedVoiceKo: '👨 민우 (쾌활한 20대)',
    shortPromptDesc:
      'Michael (approachable 24-year-old American Caucasian male exchange student, neatly styled light brown hair, warm smile, olive overshirt over white tee and canvas backpack)',
    referencePortraitPrompt:
      'Medium close-up portrait of a warm approachable 24-year-old American Caucasian male university exchange student named Michael with neatly styled light brown hair, friendly smile, wearing a clean olive overshirt over a white tee and carrying a dark canvas backpack strap, standing near a modern Seoul subway station plaza, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'lin',
    nameKo: '린',
    nameEn: 'Lin',
    badge: '🌏 동아시아 여성 유학생',
    ethnicityRole: '23세 · 경영학과 유학생',
    matchedVoiceKo: '👩 채원 / 지안 (20대)',
    shortPromptDesc:
      'Lin (bright 23-year-old East Asian female international student, long straight black hair, delicate warm smile, pastel beige trench coat over striped top)',
    referencePortraitPrompt:
      'Medium close-up portrait of a bright intelligent 23-year-old East Asian female international student named Lin with long silky straight black hair, delicate warm smile, wearing a neat pastel beige trench coat over a striped top and holding a notebook, standing on a modern Korean university campus courtyard, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'lan',
    nameKo: '란',
    nameEn: 'Lan',
    badge: '🌏 동남아 여성 유학생',
    ethnicityRole: '23세 · 한국어 열정 유학생',
    matchedVoiceKo: '👩 서하 (나긋한 20대)',
    shortPromptDesc:
      'Lan (cheerful 23-year-old Southeast Asian female international student, warm tan skin, half-up dark wavy hair, bright engaging smile, sky-blue cotton blouse)',
    referencePortraitPrompt:
      'Medium close-up portrait of a cheerful friendly 23-year-old Southeast Asian female international student named Lan with warm tan skin, half-up dark wavy hair, bright engaging smile, wearing a soft sky-blue cotton blouse and carrying a tote bag, seated in a warm sunlit Korean neighborhood street cafe, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'amara',
    nameKo: '아마라',
    nameEn: 'Amara',
    badge: '🌍 흑인/글로벌 여성 유학생',
    ethnicityRole: '25세 · 미디어/사진 전공 유학생',
    matchedVoiceKo: '👩 지안 (당찬 20대)',
    shortPromptDesc:
      'Amara (radiant 25-year-old Black female international student, neat shoulder-length box braids, joyful smile, mustard knit sweater and denim jacket)',
    referencePortraitPrompt:
      'Medium close-up portrait of a radiant stylish 25-year-old Black female international student named Amara with neat shoulder-length box braids, expressive joyful smile, wearing a warm mustard knit sweater and denim jacket with a compact mirrorless camera strap around her shoulder, in a sunlit green park in Seoul, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'staff',
    nameKo: '한국인 직원/의사/사서',
    nameEn: 'Korean Staff',
    badge: '🇰🇷 한국인 조연',
    ethnicityRole: '30~40대 · 친절한 현지 직원/전문가',
    matchedVoiceKo: '👨 민수 / 👩 하린',
    shortPromptDesc:
      'a polite smiling 35-year-old Korean staff member in neat professional attire',
    referencePortraitPrompt:
      'Medium close-up portrait of a polite warm 35-year-old Korean shop manager / specialist with neat dark hair and welcoming smile, wearing clean smart-casual attire inside a bright modern Seoul shop, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
  {
    id: 'grandma',
    nameKo: '순분 할머니',
    nameEn: 'Grandmother Sunbun',
    badge: '🇰🇷 한국인 어르신',
    ethnicityRole: '70대 · 푸근한 한국 할머니',
    matchedVoiceKo: '👵 순분 (푸근한 할머니)',
    shortPromptDesc:
      'Grandmother Sunbun (kind warm-hearted 70-year-old Korean grandmother with silver-streaked tied hair and gentle smiling eyes, wearing soft pastel Korean hanbok or warm cardigan)',
    referencePortraitPrompt:
      'Medium close-up portrait of a warm-hearted 70-year-old Korean grandmother with gentle smiling eyes and neatly pinned hair, wearing a soft pastel traditional Korean hanbok in a sunlit wooden hanok living room, ' +
      HANUP_MASTER_STYLE_SUFFIX,
  },
];

export interface ChapterScenePreset {
  defaultCastIds: string[];
  sceneActionEn: string;
  defaultCaptionKo: string;
}

export const CHAPTER_SCENE_PRESETS: Record<string, ChapterScenePreset> = {
  ch_prep_01: {
    defaultCastIds: ['minsu', 'sujin'],
    sceneActionEn:
      'sitting across a wooden table at a bright sunlit cafe in Gangnam Seoul, checking their smartphone calendars and smiling warmly while arranging a weekend appointment, iced americano and latte on the table',
    defaultCaptionKo: '민수와 수진이 강남역 앞 카페에서 주말 약속 시간을 정하고 있어요.',
  },
  ch_prep_02: {
    defaultCastIds: ['lin', 'staff'],
    sceneActionEn:
      'inside a bright modern clothing boutique in Seoul, holding a neat folded sweater and paper shopping bag at the counter while politely discussing a size exchange with a friendly smile',
    defaultCaptionKo: '린이 서울 옷가게에서 친절한 직원과 옷 사이즈 교환을 이야기하고 있어요.',
  },
  ch_prep_03: {
    defaultCastIds: ['michael', 'sujin'],
    sceneActionEn:
      'standing inside a clean bright modern Seoul subway station near a colorful metro transfer map, Sujin pointing helpfully toward the transfer direction while Michael listens with an appreciative smile',
    defaultCaptionKo: '수진이 서울 지하철역 노선도 앞에서 마이클에게 환승 방법을 안내하고 있어요.',
  },
  ch_prep_04: {
    defaultCastIds: ['lan', 'minsu'],
    sceneActionEn:
      'seated at a clean cozy traditional-modern Korean restaurant table in Seoul with steaming bulgogi, doenjang-jjigae, rice bowls, and colorful banchan side dishes, smiling happily while looking at the menu and ordering',
    defaultCaptionKo: '란과 민수가 한국 식당에서 덜 매운 불고기와 반찬을 맛있게 주문하고 있어요.',
  },
  ch_prep_05: {
    defaultCastIds: ['amara', 'minsu'],
    sceneActionEn:
      'walking together along a sunlit green path in Seoul Forest Park on a crisp weekend afternoon, Amara holding a compact mirrorless camera taking scenic photos while both laugh naturally',
    defaultCaptionKo: '아마라와 민수가 주말에 공원에서 사진을 찍으며 즐겁게 산책하고 있어요.',
  },
  ch_prep_06: {
    defaultCastIds: ['lan', 'amara'],
    sceneActionEn:
      'strolling along a scenic Seoul street lined with autumn trees under a partly cloudy sky, wearing light jackets and holding reusable eco tumblers and a compact umbrella while chatting about the weather',
    defaultCaptionKo: '란과 아마라가 환절기 날씨 이야기를 나누며 개인 텀블러를 들고 걷고 있어요.',
  },
  ch_prep_07: {
    defaultCastIds: ['michael', 'lin', 'sujin'],
    sceneActionEn:
      'inside a warm cozy modern Korean apartment living room for a housewarming party, Michael and Lin happily handing traditional Korean housewarming gifts (boxed laundry detergent and tissue roll pack) to smiling Sujin at the table with fruit and tea',
    defaultCaptionKo: '마이클과 린이 수진의 새집 집들이에 세제와 휴지 선물을 들고 찾아왔어요.',
  },
  ch_prep_08: {
    defaultCastIds: ['lan', 'staff'],
    sceneActionEn:
      'inside a clean bright modern Korean pharmacy / clinic reception in Seoul, a friendly Korean pharmacist in a white coat explaining medicine packets and prescription instructions gently to Lan',
    defaultCaptionKo: '란이 약국에서 친절한 약사 선생님께 처방약 복용법을 설명 듣고 있어요.',
  },
  ch_prep_09: {
    defaultCastIds: ['lin', 'amara', 'michael'],
    sceneActionEn:
      'seated together around a bright Korean university campus study table with laptops, notebooks, and coffee cups, collaborating cheerfully on a group presentation',
    defaultCaptionKo: '린, 아마라, 마이클이 대학 강의실에서 수업 공지를 확인하고 발표를 준비하고 있어요.',
  },
  ch_prep_10: {
    defaultCastIds: ['michael', 'staff'],
    sceneActionEn:
      'at the bright wooden information desk of a modern Seoul public library filled with bookshelves, Michael smiling while receiving a library membership card and Korean books from a friendly librarian',
    defaultCaptionKo: '마이클이 공공 도서관에서 회원증을 발급받고 책을 빌리고 있어요.',
  },
  ch_prep_11: {
    defaultCastIds: ['sujin', 'lan', 'grandma'],
    sceneActionEn:
      'seated warmly together on a sunlit traditional Korean hanok wooden floor wearing pastel Korean hanbok, joyfully making half-moon songpyeon rice cakes for Chuseok holiday together',
    defaultCaptionKo: '수진과 란이 순분 할머니와 함께 한복을 입고 추석 송편을 빚고 있어요.',
  },
  ch_prep_12: {
    defaultCastIds: ['michael', 'lin', 'lan', 'amara'],
    sceneActionEn:
      'a diverse group of four happy international university students in a bright sunlit Seoul study lounge holding Korean study notebooks and exam admission tickets, giving cheerful thumbs-up and encouraging smiles',
    defaultCaptionKo: '마이클, 린, 란, 아마라가 TOPIK I 시험 합격을 응원하며 파이팅하고 있어요.',
  },
};

export function getDefaultCastForChapter(chapterId: string): string[] {
  return CHAPTER_SCENE_PRESETS[chapterId]?.defaultCastIds || ['sujin', 'michael'];
}

export function getDefaultCaptionForChapter(chapterId: string, chapterTitle: string): string {
  return (
    CHAPTER_SCENE_PRESETS[chapterId]?.defaultCaptionKo ||
    `상황 장면: ${chapterTitle} 학습 장면을 실사 화보로 확인해 보세요.`
  );
}

export function buildChapterScenePrompt(params: {
  chapterId: string;
  chapterTitle: string;
  koContent?: string;
  castIds: string[];
  customSceneFocus?: string;
}): string {
  const chosenCast = params.castIds
    .map((id) => HANUP_CAST_MEMBERS.find((c) => c.id === id))
    .filter((c): c is HanUpCastMember => Boolean(c));

  const castPhrase =
    chosenCast.length > 0
      ? chosenCast.map((c) => c.shortPromptDesc).join(', and ')
      : HANUP_CAST_MEMBERS[0].shortPromptDesc;

  const preset = CHAPTER_SCENE_PRESETS[params.chapterId];
  let sceneAction = params.customSceneFocus?.trim() || preset?.sceneActionEn || '';

  if (!sceneAction) {
    // Generic fallback derived from chapter title / passage keywords
    const text = `${params.chapterTitle} ${(params.koContent || '').slice(0, 220)}`;
    if (/(카페|약속|커피)/.test(text)) {
      sceneAction = 'chatting warmly at a bright sunlit modern Seoul cafe with coffee cups on the table';
    } else if (/(식당|음식|주문|요리)/.test(text)) {
      sceneAction = 'enjoying a delicious Korean meal together at a clean bright restaurant in Seoul';
    } else if (/(지하철|버스|교통|여행)/.test(text)) {
      sceneAction = 'standing at a clean modern Seoul subway station checking a map with friendly smiles';
    } else if (/(병원|약국|건강|감기)/.test(text)) {
      sceneAction = 'having a reassuring consultation inside a clean bright modern Korean clinic or pharmacy';
    } else if (/(도서관|공공|안내|규칙)/.test(text)) {
      sceneAction = 'at a bright modern Korean public library desk surrounded by warm wooden bookshelves';
    } else if (/(대학|수업|발표|논문|AI|학술)/.test(text)) {
      sceneAction = 'discussing academic study materials with laptops and notebooks in a bright modern Korean university seminar room';
    } else {
      sceneAction = `engaged in a natural friendly everyday Korean conversation related to "${params.chapterTitle}" in a bright modern Seoul setting`;
    }
  }

  return `Medium-wide candid lifestyle shot of ${castPhrase}, ${sceneAction}. ${HANUP_MASTER_STYLE_SUFFIX}`;
}
