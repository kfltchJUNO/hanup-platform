/**
 * 🎭 HanUp Clean Dialogue & Listening Script Parser
 * - Splits chapter `koContent` into separate Situation / Dialogue units (`상황 1`, `상황 2`, `실전 대화문`, ...)
 * - Strictly excludes section titles (`[상황 1: ...]`), grammar explanations (`[핵심 문법 ...]`, `1. ...`, `• ...`, `⚠️ ...`),
 *   and TOPIK listening question instructions (`[듣기 1~4번 유형] 다음을 듣고...`)
 * - Recognizes named Korean speakers (`민수:`, `수진:`, `마이클:`, `직원:`, `여자:`, `남자:`...) and strips names from spoken text
 */

import {
  DEFAULT_FEMALE_VOICE_ID,
  DEFAULT_MALE_VOICE_ID,
  FEMALE_VOICES,
  MALE_VOICES,
} from './elevenLabsVoices';

export interface ParsedSpokenLine {
  speakerName: string; // e.g., '민수', '수진', '여자', '남자', '안내'
  genderHint: 'female' | 'male';
  suggestedVoiceId: string;
  text: string;
}

export interface ExtractedDialogueUnit {
  unitKey: string;       // e.g., 'ch_prep_01_dlg_1'
  title: string;         // e.g., '상황 1: 약속 시간 조정 대화'
  badge: string;         // e.g., '대화 1' or '지문 낭독'
  isDialogue: boolean;
  lines: ParsedSpokenLine[];
}

const EXCLUDED_SECTION_PATTERN =
  /(핵심\s*문법|문법\s*대조|문법\s*클리닉|문법\s*정리|문법\s*포인트|풀이\s*전략|풀이\s*공식|황금\s*공식|STEP\s*\d|주의\s*사항|감점|단위\s*조사|어휘\s*정리|핵심\s*표현|요약|해설)/i;

const INSTRUCTION_LINE_PATTERN =
  /^(\[[^\]]*유형[^\]]*\]|\[[^\]]*듣기[^\]]*\]|\[[^\]]*읽기[^\]]*\]|다음(?:을| 대화를| 글을)?\s*듣고|알맞은\s*(?:대답|그림|것)을\s*고르십시오|이어질\s*말을\s*고르십시오|물음에\s*답하십시오)/;

const NON_SPOKEN_EXPLANATION_LINE =
  /^(?:─+|=+|-+|•|·|▪|※|⚠️|💡|▶|\d+\.\s*['"‘’\-]|예문\s*:|주의\s*:|팁\s*:|공식\s*[A-Z]?\s*[:(])/;

const KNOWN_MALE_NAMES = new Set([
  '남자', '남', '남성', '나', '민수', '민호', '준호', '민우', '태오', '달수', '승규',
  '도현', '백호', '기준', '두산', '마이클', '철수', '영수', '지훈', '현우', '선생님',
  '교수님', '의사', '기사님', '할아버지', '아빠', '아버지', '오빠', '형',
]);

const KNOWN_FEMALE_NAMES = new Set([
  '여자', '여', '여성', '가', '수진', '유진', '지혜', '유미', '수아', '채원', '지안',
  '로나', '서하', '하린', '순분', '영희', '민지', '지영', '혜진', '직원', '점원',
  '간호사', '약사', '안내원', '할머니', '엄마', '어머니', '언니', '누나',
]);

function inferGenderFromSpeaker(speaker: string): 'female' | 'male' {
  const clean = speaker.trim();
  if (KNOWN_MALE_NAMES.has(clean)) return 'male';
  if (KNOWN_FEMALE_NAMES.has(clean)) return 'female';
  if (/(남|아저씨|할아버지|아빠|오빠|형|군$)/.test(clean)) return 'male';
  if (/(여|아주머니|할머니|엄마|언니|누나|양$)/.test(clean)) return 'female';
  return 'female';
}

function cleanSpokenQuotes(text: string): string {
  let s = text.trim();
  // Strip wrapping straight/curly quotation marks
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith('“') && s.endsWith('”')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

/**
 * Parse a block of lines into clean spoken lines with consistent per-character voice casting.
 * Drops section headers (`[...]`), exam instructions, and grammar explanation bullets.
 */
export function parseCleanSpokenLines(
  rawLines: string[],
  defaultFemaleId = DEFAULT_FEMALE_VOICE_ID,
  defaultMaleId = DEFAULT_MALE_VOICE_ID
): ParsedSpokenLine[] {
  const speakerVoiceCache = new Map<string, string>();
  let femalePoolIdx = 0;
  let malePoolIdx = 0;

  const getVoiceForSpeaker = (speakerName: string, gender: 'female' | 'male'): string => {
    const key = speakerName.trim();
    if (speakerVoiceCache.has(key)) {
      return speakerVoiceCache.get(key)!;
    }

    let picked: string;
    if (key === '할머니') {
      picked = '6nujAuiKYGdCoojlE7Vs'; // 순분 (할머니)
    } else if (key === '할아버지') {
      picked = 'xHd8GjAYTmREZ4nqu4Dr'; // 두산 (할아버지)
    } else if (gender === 'male') {
      if (malePoolIdx === 0) {
        picked = defaultMaleId;
      } else {
        const pool = MALE_VOICES.filter((v) => v.id !== defaultMaleId);
        picked = pool[(malePoolIdx - 1) % pool.length]?.id || defaultMaleId;
      }
      malePoolIdx += 1;
    } else {
      if (femalePoolIdx === 0) {
        picked = defaultFemaleId;
      } else {
        const pool = FEMALE_VOICES.filter((v) => v.id !== defaultFemaleId);
        picked = pool[(femalePoolIdx - 1) % pool.length]?.id || defaultFemaleId;
      }
      femalePoolIdx += 1;
    }

    speakerVoiceCache.set(key, picked);
    return picked;
  };

  const result: ParsedSpokenLine[] = [];

  for (const raw of rawLines) {
    const line = raw.trim();
    if (!line) continue;
    // Skip bracketed section titles like [상황 1: ...] or 【...】
    if (/^\[[^\]]+\]$/.test(line) || /^【[^】]+】$/.test(line)) continue;
    // Skip divider lines and grammar/explanation bullets
    if (NON_SPOKEN_EXPLANATION_LINE.test(line)) continue;
    // Skip TOPIK exam question instruction headers
    if (INSTRUCTION_LINE_PATTERN.test(line)) continue;

    // Match Korean/English speaker prefix before colon (1~8 chars, not a timestamp like 12:30 or grammar note)
    const speakerMatch = line.match(/^([가-힣A-Za-z]{1,8}(?:\s?\d)?)\s*[:：]\s*(.+)$/);
    if (speakerMatch) {
      const spk = speakerMatch[1].trim();
      const body = cleanSpokenQuotes(speakerMatch[2]);
      // Skip accidental non-speaker labels like "상황 1", "예문", "주의", "팁", "답", "힌트"
      if (/^(상황|대화|예문|주의|팁|힌트|정답|해설|공식|참고|주제|목표|단계|STEP)/i.test(spk)) {
        continue;
      }
      if (!body) continue;
      const gender = inferGenderFromSpeaker(spk);
      result.push({
        speakerName: spk,
        genderHint: gender,
        suggestedVoiceId: getVoiceForSpeaker(spk, gender),
        text: body,
      });
    } else {
      const cleaned = cleanSpokenQuotes(line);
      if (!cleaned || cleaned.length < 2) continue;
      // Plain narration line (no speaker prefix)
      result.push({
        speakerName: '낭독',
        genderHint: 'female',
        suggestedVoiceId: getVoiceForSpeaker('낭독', 'female'),
        text: cleaned,
      });
    }
  }

  return result;
}

/**
 * Extract clean individual dialogue / reading passage units from a chapter's `koContent`.
 * Automatically separates `[상황 1: ...]`, `[상황 2: ...]`, `[실전 대화문: ...]` into distinct units
 * and completely discards `[핵심 문법 ...]` / explanation blocks!
 */
export function extractDialogueUnitsFromPassage(
  chapterId: string,
  koContent: string,
  defaultFemaleId = DEFAULT_FEMALE_VOICE_ID,
  defaultMaleId = DEFAULT_MALE_VOICE_ID
): ExtractedDialogueUnit[] {
  if (!koContent || !koContent.trim()) return [];

  const allLines = koContent.split(/\r?\n/);
  interface RawSection {
    header: string;
    lines: string[];
  }

  const sections: RawSection[] = [];
  let current: RawSection = { header: '', lines: [] };

  for (const rawLine of allLines) {
    const trimmed = rawLine.trim();
    // Stop or start new section on horizontal divider
    if (/^─{4,}$/.test(trimmed) || /^={4,}$/.test(trimmed)) {
      if (current.lines.length > 0) {
        sections.push(current);
      }
      current = { header: '', lines: [] };
      continue;
    }

    // Detect bracketed section header: [상황 1: ...] or 【...】
    const headerMatch = trimmed.match(/^\[([^\]]+)\]$/) || trimmed.match(/^【([^】]+)】$/);
    if (headerMatch) {
      if (current.lines.length > 0) {
        sections.push(current);
      }
      current = { header: headerMatch[1].trim(), lines: [] };
      continue;
    }

    if (trimmed) {
      current.lines.push(trimmed);
    }
  }
  if (current.lines.length > 0) {
    sections.push(current);
  }

  const units: ExtractedDialogueUnit[] = [];
  let dialogueIdx = 0;

  for (const sec of sections) {
    // Drop grammar / strategy / explanation sections completely!
    if (sec.header && EXCLUDED_SECTION_PATTERN.test(sec.header)) {
      continue;
    }

    const spokenLines = parseCleanSpokenLines(sec.lines, defaultFemaleId, defaultMaleId);
    if (spokenLines.length === 0) continue;

    // Check if this section actually has spoken dialogue turns (speakerName !== '낭독')
    const hasDialogueSpeakers = spokenLines.some((l) => l.speakerName !== '낭독');

    // If a section had NO header and looks mostly like grammar rules, skip it
    if (!sec.header && !hasDialogueSpeakers && sec.lines.some((l) => /^\d+\./.test(l))) {
      continue;
    }

    dialogueIdx += 1;
    const cleanTitle = sec.header
      ? sec.header.replace(/^실전\s*(?:대화문|읽기\s*지문)\s*[:：]\s*/, '').trim()
      : hasDialogueSpeakers
        ? `본문 대화 ${dialogueIdx}`
        : `본문 지문 ${dialogueIdx}`;

    units.push({
      unitKey: `${chapterId}_dlg_${dialogueIdx}`,
      title: cleanTitle,
      badge: hasDialogueSpeakers ? `대화 ${dialogueIdx}` : `지문 ${dialogueIdx}`,
      isDialogue: hasDialogueSpeakers,
      lines: spokenLines,
    });
  }

  return units;
}

/**
 * Extract ONLY the spoken dialogue/narration lines from a TOPIK listening exam item,
 * removing `[듣기 1~4번 유형] 다음을 듣고 가장 알맞은 대답을 고르십시오.` instruction text.
 */
export function extractLinesFromListeningItem(
  rawStem: string,
  defaultFemaleId = DEFAULT_FEMALE_VOICE_ID,
  defaultMaleId = DEFAULT_MALE_VOICE_ID
): ParsedSpokenLine[] {
  if (!rawStem) return [];
  const rawLines = rawStem.split(/\r?\n/);
  return parseCleanSpokenLines(rawLines, defaultFemaleId, defaultMaleId);
}

/**
 * Replace the spoken lines of the Nth (1-based) dialogue unit inside `koContent`,
 * preserving the section header (`[상황 1: ...]`) and all grammar/other sections untouched!
 */
export function replaceDialogueUnitInPassage(
  koContent: string,
  unitIndex1Based: number,
  newLines: { speakerName: string; text: string }[]
): string {
  if (!koContent || unitIndex1Based < 1 || newLines.length === 0) return koContent;

  const formattedBody = newLines
    .filter((l) => l.text.trim().length > 0)
    .map((l) => {
      const cleanText = l.text.replace(/\[[a-zA-Z0-9,\s_-]{2,32}\]\s*/g, '').trim();
      if (!l.speakerName || l.speakerName === '낭독') return cleanText;
      return `${l.speakerName}: ${cleanText}`;
    })
    .join('\n');

  const lines = koContent.split(/\r?\n/);
  interface BlockSeg {
    headerLine: string | null;
    headerText: string;
    bodyLines: string[];
    dividerAfter: string | null;
  }

  const blocks: BlockSeg[] = [];
  let cur: BlockSeg = { headerLine: null, headerText: '', bodyLines: [], dividerAfter: null };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (/^─{4,}$/.test(trimmed) || /^={4,}$/.test(trimmed)) {
      cur.dividerAfter = raw;
      blocks.push(cur);
      cur = { headerLine: null, headerText: '', bodyLines: [], dividerAfter: null };
      continue;
    }
    const headerMatch = trimmed.match(/^\[([^\]]+)\]$/) || trimmed.match(/^【([^】]+)】$/);
    if (headerMatch) {
      if (cur.headerLine !== null || cur.bodyLines.some((b) => b.trim().length > 0)) {
        blocks.push(cur);
      }
      cur = { headerLine: raw, headerText: headerMatch[1].trim(), bodyLines: [], dividerAfter: null };
      continue;
    }
    cur.bodyLines.push(raw);
  }
  if (cur.headerLine !== null || cur.bodyLines.some((b) => b.trim().length > 0)) {
    blocks.push(cur);
  }

  let matchedIdx = 0;
  for (const blk of blocks) {
    if (blk.headerText && EXCLUDED_SECTION_PATTERN.test(blk.headerText)) continue;
    const spoken = parseCleanSpokenLines(blk.bodyLines);
    if (spoken.length === 0) continue;
    const hasDialogueSpeakers = spoken.some((s) => s.speakerName !== '낭독');
    if (!blk.headerText && !hasDialogueSpeakers && blk.bodyLines.some((l) => /^\d+\./.test(l.trim()))) {
      continue;
    }
    matchedIdx += 1;
    if (matchedIdx === unitIndex1Based) {
      blk.bodyLines = formattedBody.split('\n');
      break;
    }
  }

  return blocks
    .map((b) => {
      const parts: string[] = [];
      if (b.headerLine !== null) parts.push(b.headerLine);
      parts.push(...b.bodyLines.filter((l, i, arr) => !(l.trim() === '' && i === arr.length - 1)));
      if (b.dividerAfter) {
        parts.push('');
        parts.push(b.dividerAfter);
      }
      return parts.join('\n');
    })
    .join('\n\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
