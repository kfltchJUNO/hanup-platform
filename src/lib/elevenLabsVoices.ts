/**
 * 🎙️ HanUp × ElevenLabs 17-Voice Korean Cast Registry
 * (10 Male + 7 Female regional/age personas for realistic TOPIK listening dialogues)
 */

export interface KoreanVoicePreset {
  id: string;
  name: string;
  gender: 'male' | 'female';
  region: '서울' | '경상도' | '전라도' | '충청도';
  persona: string;
  shortLabel: string;
}

export const KOREAN_ELEVENLABS_VOICES: KoreanVoicePreset[] = [
  // ── 여성 성우 (7명) ──
  {
    id: 'EsM6qKItauOb9XNGEb9g',
    name: '유진',
    gender: 'female',
    region: '서울',
    persona: '차분한 30대 서울',
    shortLabel: '👩 유진 (차분한 30대 서울)',
  },
  {
    id: 'mTVOetWowFUodP946PJM',
    name: '채원',
    gender: 'female',
    region: '서울',
    persona: '높고 밝은 20대 서울',
    shortLabel: '👩 채원 (높고 밝은 20대 서울)',
  },
  {
    id: 'Swyj8gB17pHcw7sOXrbs',
    name: '지안',
    gender: 'female',
    region: '서울',
    persona: '당찬 20대 서울',
    shortLabel: '👩 지안 (당찬 20대 서울)',
  },
  {
    id: '2yv5yl2G9K2w9hnZmhzT',
    name: '로나',
    gender: 'female',
    region: '경상도',
    persona: '빠르고 괄괄한 20대 경상도',
    shortLabel: '👩 로나 (빠르고 괄괄한 20대 경상도)',
  },
  {
    id: 'Rj1c0adeGb6oeJm0bIyy',
    name: '서하',
    gender: 'female',
    region: '전라도',
    persona: '나긋한 20대 전라도',
    shortLabel: '👩 서하 (나긋한 20대 전라도)',
  },
  {
    id: 'u88vYvOZsQNCVn0rjtlT',
    name: '하린',
    gender: 'female',
    region: '충청도',
    persona: '느긋하고 차분 30대 충청도',
    shortLabel: '👩 하린 (느긋하고 차분 30대 충청도)',
  },
  {
    id: '6nujAuiKYGdCoojlE7Vs',
    name: '순분',
    gender: 'female',
    region: '전라도',
    persona: '푸근한 할머니',
    shortLabel: '👵 순분 (푸근한 할머니)',
  },

  // ── 남성 성우 (10명) ──
  {
    id: 'srhGhMYcxqeTNVuSRvWg',
    name: '준호',
    gender: 'male',
    region: '서울',
    persona: '차분한 30대 서울',
    shortLabel: '👨 준호 (차분한 30대 서울)',
  },
  {
    id: 'DAYXNdDncOaX81nsqMvp',
    name: '민우',
    gender: 'male',
    region: '서울',
    persona: '쾌활한 20대 서울',
    shortLabel: '👨 민우 (쾌활한 20대 서울)',
  },
  {
    id: 'XcfaHOFAHPCtX01rOOfv',
    name: '민수',
    gender: 'male',
    region: '서울',
    persona: '위엄있는 30대 후반 서울',
    shortLabel: '👨 민수 (위엄있는 30대 후반 서울)',
  },
  {
    id: 'YYUj8E77ogensd0O2VD0',
    name: '태오',
    gender: 'male',
    region: '경상도',
    persona: '거칠면서 정있는 40대 경상도',
    shortLabel: '👨 태오 (거칠면서 정있는 40대 경상도)',
  },
  {
    id: 'GBrOZEwUxUKcsvSvERky',
    name: '달수',
    gender: 'male',
    region: '전라도',
    persona: '구수한 50대 전라도',
    shortLabel: '👨 달수 (구수한 50대 전라도)',
  },
  {
    id: 'SqKbv8vxgkhlYm36w6I6',
    name: '승규',
    gender: 'male',
    region: '충청도',
    persona: '느린 40대 충청도',
    shortLabel: '👨 승규 (느린 40대 충청도)',
  },
  {
    id: 'rCSrkR363AhzUSzoTvzs',
    name: '도현',
    gender: 'male',
    region: '경상도',
    persona: '무뚝뚝한 저음 30대 경상도',
    shortLabel: '👨 도현 (무뚝뚝한 저음 30대 경상도)',
  },
  {
    id: 'I4canz0qeYnrSjXayfWZ',
    name: '백호',
    gender: 'male',
    region: '전라도',
    persona: '유쾌하고 능청스러운 20대 전라도',
    shortLabel: '👨 백호 (유쾌하고 능청스러운 20대 전라도)',
  },
  {
    id: 'NcjaqoZoYo0HApJTfp2T',
    name: '기준',
    gender: 'male',
    region: '서울',
    persona: '차가운 30대 서울',
    shortLabel: '👨 기준 (차가운 30대 서울)',
  },
  {
    id: 'xHd8GjAYTmREZ4nqu4Dr',
    name: '두산',
    gender: 'male',
    region: '충청도',
    persona: '구수한 할아버지',
    shortLabel: '👴 두산 (구수한 할아버지)',
  },
];

export const DEFAULT_FEMALE_VOICE_ID = 'EsM6qKItauOb9XNGEb9g'; // 유진 (차분한 30대 서울)
export const DEFAULT_MALE_VOICE_ID = 'srhGhMYcxqeTNVuSRvWg';   // 준호 (차분한 30대 서울)

export const FEMALE_VOICES = KOREAN_ELEVENLABS_VOICES.filter((v) => v.gender === 'female');
export const MALE_VOICES = KOREAN_ELEVENLABS_VOICES.filter((v) => v.gender === 'male');

export function getVoiceById(id: string): KoreanVoicePreset | undefined {
  return KOREAN_ELEVENLABS_VOICES.find((v) => v.id === id);
}
