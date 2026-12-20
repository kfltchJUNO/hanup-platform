/**
 * 🎭 HanUp Official 11-Character Photorealistic Cast & Google Flow (@에셋명) / Gemini Prompt Builder
 * Exact Flow Asset Names: 수진, 민수, 마이클, 린, 유키, 마리아, 아마라, 남자직원, 여자직원, 할머니, 할아버지
 */

export interface HanUpCastMember {
  id: string;
  flowAssetName: string; // Exact asset name registered in Google Flow
  nameKo: string;
  nameEn: string;
  badge: string;
  ethnicityRole: string;
  matchedVoiceKo: string;
  signatureOutfitKo: string;
  shortPromptDesc: string; // inserted into plain Gemini prompts
  referencePortraitPrompt: string;
  fullBodyOutfitPrompt: string;
}

export const HANUP_MASTER_STYLE_SUFFIX =
  'Korean lifestyle editorial photography, realistic candid photo shot on 35mm lens, soft natural Seoul daylight, warm clean color grading, shallow depth of field, authentic modern Korean setting, natural approachable smile, high detail skin texture, 16:9 aspect ratio, no text, no watermark, no logos';

const FULL_BODY_STUDIO_SUFFIX =
  'full-body head-to-toe standing character reference photo showing shoes and full outfit clearly, relaxed natural standing pose facing camera with a friendly approachable smile, clean bright softly lit minimal Seoul studio / neutral off-white plaster backdrop, crisp fabric texture, realistic photography shot on 50mm lens, vertical 9:16 or 3:4 framing, no text, no watermark';

export const HANUP_CAST_MEMBERS: HanUpCastMember[] = [
  {
    id: 'sujin',
    flowAssetName: '수진',
    nameKo: '수진',
    nameEn: 'Sujin',
    badge: '🇰🇷 한국인 여성',
    ethnicityRole: '25세 · 한국인 멘토/대학원생',
    matchedVoiceKo: '👩 유진 (30대 서울)',
    signatureOutfitKo: '크림색 니트 가디건 + 아이보리 티셔츠 + 베이지 와이드 슬랙스 + 로퍼',
    shortPromptDesc:
      'Sujin (friendly 25-year-old Korean woman, shoulder-length soft dark brown hair, warm gentle smile, cream knit cardigan over white tee and beige slacks)',
    referencePortraitPrompt:
      'Medium close-up portrait of a friendly 25-year-old Korean woman named Sujin with shoulder-length soft dark brown hair, warm gentle eyes, natural light makeup, and an approachable genuine smile, wearing a cozy cream knit cardigan over a white t-shirt, standing inside a bright sunlit modern Seoul cafe, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @수진 (Sujin), a friendly 25-year-old Korean woman with shoulder-length soft dark brown hair and warm gentle smile, wearing her signature neat Seoul mentor outfit: a cozy cream knit cardigan over a tucked-in white cotton t-shirt, high-waisted warm beige wide-leg slacks, brown leather loafers, and a small minimalist tan crossbody bag, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'minsu',
    flowAssetName: '민수',
    nameKo: '민수',
    nameEn: 'Minsu',
    badge: '🇰🇷 한국인 남성',
    ethnicityRole: '26세 · 한국인 친구/회사원',
    matchedVoiceKo: '👨 준호 / 민우 (서울)',
    signatureOutfitKo: '연청 옥스포드 셔츠 + 네이비 캐주얼 재킷 + 차콜 치노팬츠 + 화이트 스니커즈',
    shortPromptDesc:
      'Minsu (friendly 26-year-old Korean man, neat short dark hair, cheerful trustworthy smile, light blue oxford shirt under navy casual jacket)',
    referencePortraitPrompt:
      'Medium close-up portrait of a friendly 26-year-old Korean man named Minsu with neat modern Korean short dark hair, warm trustworthy eyes, and a relaxed cheerful smile, wearing a light blue oxford shirt layered under a navy casual jacket, standing on a clean tree-lined Seoul university street in soft afternoon sunlight, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @민수 (Minsu), a friendly 26-year-old Korean man with neat short dark Korean hairstyle and warm relaxed smile, wearing his signature smart-casual Seoul outfit: an unbuttoned navy tailored casual jacket over a crisp light blue oxford shirt, slim charcoal chino trousers, clean white leather sneakers, and a simple silver wristwatch, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'michael',
    flowAssetName: '마이클',
    nameKo: '마이클',
    nameEn: 'Michael',
    badge: '🇺🇸 백인 남성 유학생',
    ethnicityRole: '24세 · 미국/유럽권 교환학생',
    matchedVoiceKo: '👨 민우 (쾌활한 20대)',
    signatureOutfitKo: '올리브 셔츠재킷 + 화이트 티셔츠 + 생지 데님 + 캔버스 백팩 + 스니커즈',
    shortPromptDesc:
      'Michael (approachable 24-year-old American Caucasian male exchange student, neatly styled light brown hair, warm smile, olive overshirt over white tee and canvas backpack)',
    referencePortraitPrompt:
      'Medium close-up portrait of a warm approachable 24-year-old American Caucasian male university exchange student named Michael with neatly styled light brown hair, friendly smile, wearing a clean olive overshirt over a white tee and carrying a dark canvas backpack strap, standing near a modern Seoul subway station plaza, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @마이클 (Michael), a friendly 24-year-old American Caucasian male university exchange student with neatly styled light brown hair and warm smile, wearing his signature campus traveler outfit: an olive green cotton overshirt layered over a clean white crew-neck t-shirt, straight-fit dark blue jeans, beige suede casual sneakers, and a charcoal canvas backpack slung over one shoulder, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'lin',
    flowAssetName: '린',
    nameKo: '린',
    nameEn: 'Lin',
    badge: '🌏 동아시아 여성 유학생',
    ethnicityRole: '23세 · 경영학과 유학생',
    matchedVoiceKo: '👩 채원 / 지안 (20대)',
    signatureOutfitKo: '파스텔 베이지 트렌치코트 + 스트라이프 니트 + 네이비 미디스커트 + 토트백',
    shortPromptDesc:
      'Lin (bright 23-year-old East Asian female international student, long straight black hair, delicate warm smile, pastel beige trench coat over striped top)',
    referencePortraitPrompt:
      'Medium close-up portrait of a bright intelligent 23-year-old East Asian female international student named Lin with long silky straight black hair, delicate warm smile, wearing a neat pastel beige trench coat over a striped top and holding a notebook, standing on a modern Korean university campus courtyard, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @린 (Lin), a bright polished 23-year-old East Asian female international student with long straight silky black hair and warm smile, wearing her signature chic campus outfit: a tailored light beige mid-length trench coat worn open over a fine navy-and-white striped knit top, pleated dark navy midi skirt, white ankle socks with classic black Mary Jane flats, holding a structured cream tote bag, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'yuki',
    flowAssetName: '유키',
    nameKo: '유키',
    nameEn: 'Yuki',
    badge: '🇯🇵 일본 남성 유학생',
    ethnicityRole: '23세 · 디자인/한국문화 교환학생',
    matchedVoiceKo: '👨 민우 (쾌활한 20대)',
    signatureOutfitKo: '오트밀 니트 베스트 + 화이트 셔츠 + 다크 브라운 와이드 치노 + 그레이 스니커즈 + 은테 안경',
    shortPromptDesc:
      'Yuki (gentle stylish 23-year-old Japanese male exchange student, soft layered dark brown hair, thin silver round glasses, polite warm smile, oatmeal knit vest over crisp white shirt)',
    referencePortraitPrompt:
      'Medium close-up portrait of a gentle stylish 23-year-old Japanese male university exchange student named Yuki with soft layered dark brown hair, thin minimalist silver round glasses, kind polite eyes, and a warm approachable smile, wearing a cozy oatmeal-beige knit vest layered over a crisp white collared shirt, standing on a sunlit modern Seoul street lined with cozy cafes and bookstores, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @유키 (Yuki), a gentle stylish 23-year-old Japanese male university exchange student with soft layered dark brown hair, thin minimalist silver round glasses, and a warm polite smile, wearing his signature Japanese-minimalist Seoul campus outfit: a cozy oatmeal-beige knit sweater vest layered over a crisp white long-sleeve cotton shirt, relaxed dark espresso-brown wide-leg chino trousers, clean light gray suede sneakers, and a sleek black crossbody messenger bag, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'maria',
    flowAssetName: '마리아',
    nameKo: '마리아',
    nameEn: 'Maria',
    badge: '🇷🇺 러시아 여성 유학생',
    ethnicityRole: '24세 · 한국어·문화 전공 유학생',
    matchedVoiceKo: '👩 서하 / 채원 (20대)',
    signatureOutfitKo: '스카이블루 니트 + 화이트 카라 셔츠 + 연청 데님 + 아이보리 스니커즈',
    shortPromptDesc:
      'Maria (bright approachable 24-year-old Russian female international student, soft honey-blonde wavy hair tied half-up, clear light eyes, genuine warm smile, sky-blue knit sweater over white collared shirt)',
    referencePortraitPrompt:
      'Medium close-up portrait of a warm approachable 24-year-old Russian female international university student named Maria with soft honey-blonde wavy hair in a neat half-up style, bright friendly eyes, natural minimal makeup, and a genuine cheerful smile, wearing a cozy pastel sky-blue knit sweater layered over a white cotton shirt collar, standing in a bright sunlit Seoul neighborhood cafe street, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @마리아 (Maria), a bright friendly 24-year-old Russian female international university student with soft honey-blonde wavy hair tied half-up and cheerful warm smile, wearing her signature cozy campus outfit: a pastel sky-blue knit pullover layered over a crisp white collared shirt, straight-fit light wash blue denim jeans, clean ivory canvas sneakers, and a soft beige shoulder tote bag, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'amara',
    flowAssetName: '아마라',
    nameKo: '아마라',
    nameEn: 'Amara',
    badge: '🌍 흑인/글로벌 여성 유학생',
    ethnicityRole: '25세 · 미디어/사진 전공 유학생',
    matchedVoiceKo: '👩 지안 (당찬 20대)',
    signatureOutfitKo: '머스터드 니트 + 데님 재킷 + 카키 카고 팬츠 + 미러리스 카메라 + 스니커즈',
    shortPromptDesc:
      'Amara (radiant 25-year-old Black female international student, neat shoulder-length box braids, joyful smile, mustard knit sweater and denim jacket with compact camera)',
    referencePortraitPrompt:
      'Medium close-up portrait of a radiant stylish 25-year-old Black female international student named Amara with neat shoulder-length box braids, expressive joyful smile, wearing a warm mustard knit sweater and denim jacket with a compact mirrorless camera strap around her shoulder, in a sunlit green park in Seoul, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @아마라 (Amara), a radiant stylish 25-year-old Black female international university student with neat shoulder-length box braids and bright joyful smile, wearing her signature creative photography student outfit: a cropped medium-wash blue denim jacket over a warm mustard ribbed knit sweater, relaxed olive-khaki wide cargo pants, white-and-tan sporty sneakers, with a compact silver mirrorless camera hanging cleanly on a leather strap across her torso, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'staff_male',
    flowAssetName: '남자직원',
    nameKo: '남자직원',
    nameEn: 'Korean Male Staff',
    badge: '🇰🇷 한국인 남성 조연',
    ethnicityRole: '28세 · 훈훈한 현지 직원/매니저',
    matchedVoiceKo: '👨 민우 / 준호 (서울)',
    signatureOutfitKo: '화이트 셔츠 + 슬림 네이비 블레이저 + 차콜 슬랙스 + 블랙 로퍼',
    shortPromptDesc:
      'a handsome friendly 28-year-old Korean male staff member with neat modern styled dark hair, bright charismatic smile, crisp white shirt and slim navy blazer',
    referencePortraitPrompt:
      'Medium close-up portrait of a handsome, refined, friendly 28-year-old Korean man working as a modern Seoul cafe manager, boutique staff, or librarian, with stylish neat dark Korean hairstyle, bright clear eyes, well-groomed K-drama actor vibe, and a warm charming welcoming smile, wearing a crisp white button-down shirt under a slim tailored dark navy blazer, inside a sunlit modern Seoul interior, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @남자직원 (handsome, refined, friendly 28-year-old Korean male staff member) with stylish neat dark Korean hairstyle and warm charming smile, wearing sharp modern Seoul smart-professional attire: a crisp white button-down shirt, slim-fit tailored dark navy blazer, sleek charcoal dress slacks, minimalist leather belt, and polished black leather loafers, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'staff_female',
    flowAssetName: '여자직원',
    nameKo: '여자직원',
    nameEn: 'Korean Female Staff',
    badge: '🇰🇷 한국인 여성 조연',
    ethnicityRole: '27세 · 화사한 점원/사서/매니저',
    matchedVoiceKo: '👩 채원 / 유진 (서울)',
    signatureOutfitKo: '실키 아이보리 블라우스 + 슬림 네이비 재킷 + 하이웨이스트 슬랙스 + 로퍼',
    shortPromptDesc:
      'a pretty graceful 27-year-old Korean female staff member with neat glossy dark brown low ponytail, radiant warm smile, silky ivory blouse and tailored blazer',
    referencePortraitPrompt:
      'Medium close-up portrait of a pretty, graceful, radiant 27-year-old Korean woman working as a modern Seoul boutique manager, librarian, or clinic specialist, with glossy dark brown hair styled in a chic neat low ponytail with soft side bangs, clear bright eyes, refined K-drama actress vibe, natural glowing light makeup, and a warm welcoming smile, wearing a silky ivory blouse under a tailored soft navy blazer, inside a bright sunlit modern Seoul shop, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @여자직원 (pretty, graceful, radiant 27-year-old Korean female staff member) with glossy dark brown hair in a chic neat low ponytail and warm welcoming smile, wearing polished modern Seoul smart-professional attire: a silky ivory collared blouse tucked into tailored high-waisted black ankle-length slacks, a slim soft navy tailored blazer, and sleek black low-heel leather loafers, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'grandma',
    flowAssetName: '할머니',
    nameKo: '할머니',
    nameEn: 'Grandmother',
    badge: '🇰🇷 한국인 할머니',
    ethnicityRole: '70대 · 푸근한 한국 할머니',
    matchedVoiceKo: '👵 순분 (푸근한 할머니)',
    signatureOutfitKo: '파스텔 연분홍 저고리 + 연하늘 치마 한복',
    shortPromptDesc:
      'Grandmother Sunbun (kind warm-hearted 70-year-old Korean grandmother with silver-streaked tied hair and gentle smiling eyes, wearing soft pastel Korean hanbok)',
    referencePortraitPrompt:
      'Medium close-up portrait of a warm-hearted 70-year-old Korean grandmother with neatly tied silver-streaked hair, gentle laugh lines around kind smiling eyes, and a warm comforting smile, wearing a soft pastel pink traditional Korean hanbok jeogori collar, in a sunlit traditional-modern Korean living room, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @할머니 (warm-hearted 70-year-old Korean grandmother) with neatly tied silver-streaked hair and gentle loving smile, wearing a graceful pastel traditional Korean hanbok (soft blush-pink jeogori jacket with delicate ribbon tie and flowing pale sky-blue chima skirt) with white traditional Korean shoes (kkotsin), ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
  {
    id: 'grandpa',
    flowAssetName: '할아버지',
    nameKo: '할아버지',
    nameEn: 'Grandfather',
    badge: '🇰🇷 한국인 할아버지',
    ethnicityRole: '72세 · 인자한 한국 할아버지',
    matchedVoiceKo: '👴 두산 (구수한 할아버지)',
    signatureOutfitKo: '베이지 니트 가디건 + 하늘색 셔츠 + 네이비 면바지 + 브라운 로퍼',
    shortPromptDesc:
      'Grandfather Dusan (kind gentle 72-year-old Korean grandfather with neat silver hair, warm crinkled smiling eyes, soft beige knit cardigan over light-blue collared shirt)',
    referencePortraitPrompt:
      'Medium close-up portrait of a kind warm-hearted 72-year-old Korean grandfather with neat short silver-gray hair, warm crinkled smiling eyes, gentle friendly laugh lines, wearing a cozy oatmeal-beige knit cardigan over a soft light-blue collared shirt, standing in a sunlit Korean neighborhood park courtyard, ' +
      HANUP_MASTER_STYLE_SUFFIX,
    fullBodyOutfitPrompt:
      'Full-body standing portrait of @할아버지 (kind gentle 72-year-old Korean grandfather) with neat short silver-gray hair and warm grandfatherly smile, wearing neat comfortable Korean elder everyday attire: a warm oatmeal-beige knit cardigan layered over a light-blue collared button-down shirt, relaxed dark navy cotton trousers, comfortable dark brown leather walking loafers, and a classic leather-strap wristwatch, ' +
      FULL_BODY_STUDIO_SUFFIX,
  },
];

export interface ChapterScenePreset {
  defaultCastIds: string[];
  flowSceneActionEn: string;
  defaultCaptionKo: string;
}

export const CHAPTER_SCENE_PRESETS: Record<string, ChapterScenePreset> = {
  ch_prep_01: {
    defaultCastIds: ['minsu', 'sujin'],
    flowSceneActionEn:
      'sitting across a wooden table at a bright sunlit cafe in Gangnam Seoul, checking their smartphone calendars and smiling warmly while arranging a weekend appointment, iced americano and latte on the table',
    defaultCaptionKo: '민수와 수진이 강남역 앞 카페에서 주말 약속 시간을 정하고 있어요.',
  },
  ch_prep_02: {
    defaultCastIds: ['lin', 'staff_female'],
    flowSceneActionEn:
      'inside a bright modern clothing boutique in Seoul, @린 holding a neat folded sweater and paper shopping bag at the counter while @여자직원 assists politely with a size exchange and a warm smile',
    defaultCaptionKo: '린이 서울 옷가게에서 친절한 직원과 옷 사이즈 교환을 이야기하고 있어요.',
  },
  ch_prep_03: {
    defaultCastIds: ['michael', 'sujin'],
    flowSceneActionEn:
      'standing inside a clean bright modern Seoul subway station near a colorful metro transfer map, @수진 pointing helpfully toward the transfer direction while @마이클 listens with an appreciative smile',
    defaultCaptionKo: '수진이 서울 지하철역 노선도 앞에서 마이클에게 환승 방법을 안내하고 있어요.',
  },
  ch_prep_04: {
    defaultCastIds: ['maria', 'minsu'],
    flowSceneActionEn:
      'seated at a clean cozy traditional-modern Korean restaurant table in Seoul with steaming bulgogi, doenjang-jjigae, rice bowls, and colorful banchan side dishes, @마리아 and @민수 smiling happily while looking at the menu and ordering',
    defaultCaptionKo: '마리아와 민수가 한국 식당에서 덜 매운 불고기와 반찬을 맛있게 주문하고 있어요.',
  },
  ch_prep_05: {
    defaultCastIds: ['amara', 'minsu'],
    flowSceneActionEn:
      'walking together along a sunlit green path in Seoul Forest Park on a crisp weekend afternoon, @아마라 holding a compact mirrorless camera taking scenic photos while @민수 smiles beside her naturally',
    defaultCaptionKo: '아마라와 민수가 주말에 공원에서 사진을 찍으며 즐겁게 산책하고 있어요.',
  },
  ch_prep_06: {
    defaultCastIds: ['maria', 'amara'],
    flowSceneActionEn:
      'strolling along a scenic Seoul street lined with autumn trees under a partly cloudy sky, @마리아 and @아마라 holding reusable eco tumblers and a compact umbrella while chatting cheerfully about the weather',
    defaultCaptionKo: '마리아와 아마라가 환절기 날씨 이야기를 나누며 개인 텀블러를 들고 걷고 있어요.',
  },
  ch_prep_07: {
    defaultCastIds: ['michael', 'lin', 'sujin'],
    flowSceneActionEn:
      'inside a warm cozy modern Korean apartment living room for a housewarming party, @마이클 and @린 happily handing traditional Korean housewarming gifts (boxed laundry detergent and tissue roll pack) to smiling @수진',
    defaultCaptionKo: '마이클과 린이 수진의 새집 집들이에 세제와 휴지 선물을 들고 찾아왔어요.',
  },
  ch_prep_08: {
    defaultCastIds: ['maria', 'staff_male'],
    flowSceneActionEn:
      'inside a clean bright modern Korean pharmacy / clinic reception in Seoul, @남자직원 wearing a clean white pharmacist coat over his shirt explaining medicine packets and prescription instructions gently to @마리아',
    defaultCaptionKo: '마리아가 약국에서 친절한 약사님께 처방약 복용법을 설명 듣고 있어요.',
  },
  ch_prep_09: {
    defaultCastIds: ['lin', 'amara', 'michael'],
    flowSceneActionEn:
      'seated together around a bright Korean university campus study table with laptops, notebooks, and coffee cups, @린, @아마라, and @마이클 collaborating cheerfully on a group presentation',
    defaultCaptionKo: '린, 아마라, 마이클이 대학 강의실에서 수업 공지를 확인하고 발표를 준비하고 있어요.',
  },
  ch_prep_10: {
    defaultCastIds: ['yuki', 'staff_female'],
    flowSceneActionEn:
      'at the bright wooden information desk of a modern Seoul public library filled with bookshelves, @유키 smiling politely while receiving a library membership card and Korean books from @여자직원',
    defaultCaptionKo: '유키가 공공 도서관에서 회원증을 발급받고 책을 빌리고 있어요.',
  },
  ch_prep_11: {
    defaultCastIds: ['sujin', 'maria', 'grandma'],
    flowSceneActionEn:
      'seated warmly together on a sunlit traditional Korean hanok wooden floor wearing pastel Korean hanbok, @수진, @마리아, and @할머니 joyfully making half-moon songpyeon rice cakes for Chuseok holiday together',
    defaultCaptionKo: '수진과 마리아가 할머니와 함께 한복을 입고 추석 송편을 빚고 있어요.',
  },
  ch_prep_12: {
    defaultCastIds: ['michael', 'lin', 'yuki', 'maria', 'amara'],
    flowSceneActionEn:
      'in a bright sunlit Seoul university study lounge, @마이클, @린, @유키, @마리아, and @아마라 holding Korean study notebooks and exam admission tickets, giving cheerful thumbs-up and encouraging smiles together',
    defaultCaptionKo: '마이클, 린, 유키, 마리아, 아마라가 TOPIK I 시험 합격을 응원하며 파이팅하고 있어요.',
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
  promptFormat?: 'flow' | 'gemini';
}): string {
  const format = params.promptFormat || 'flow';
  const chosenCast = params.castIds
    .map((id) => HANUP_CAST_MEMBERS.find((c) => c.id === id))
    .filter((c): c is HanUpCastMember => Boolean(c));

  const castList = chosenCast.length > 0 ? chosenCast : [HANUP_CAST_MEMBERS[0]];

  const preset = CHAPTER_SCENE_PRESETS[params.chapterId];
  let sceneAction = params.customSceneFocus?.trim() || preset?.flowSceneActionEn || '';

  if (!sceneAction) {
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
      sceneAction =
        'discussing academic study materials with laptops and notebooks in a bright modern Korean university seminar room';
    } else {
      sceneAction = `engaged in a natural friendly everyday Korean conversation related to "${params.chapterTitle}" in a bright modern Seoul setting`;
    }
  }

  if (format === 'flow') {
    const flowHandles = castList.map((c) => `@${c.flowAssetName}`).join(', ');
    return `Medium-wide candid lifestyle photo featuring ${flowHandles}, ${sceneAction}. Keep each character's exact face and signature outfit consistent with the attached reference assets (${flowHandles}). ${HANUP_MASTER_STYLE_SUFFIX}`;
  }

  // Plain Gemini text-only prompt (no @ handles)
  const plainAction = sceneAction.replace(/@[가-힣A-Za-z]+/g, (tag) => {
    const name = tag.slice(1);
    const match = HANUP_CAST_MEMBERS.find((c) => c.flowAssetName === name);
    return match ? match.nameEn : name;
  });
  const castPhrase = castList.map((c) => c.shortPromptDesc).join(', and ');
  return `Medium-wide candid lifestyle shot of ${castPhrase}, ${plainAction}. ${HANUP_MASTER_STYLE_SUFFIX}`;
}
