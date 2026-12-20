import { NextRequest, NextResponse } from 'next/server';

/**
 * 🎙️ POST /api/ai/tts
 * Admin Listening Audio Generator for TOPIK Listening Items & Chapters.
 *
 * Engine Priority:
 * 1. ElevenLabs v4 Studio TTS (`eleven_v4` / `eleven_v4_turbo` / `eleven_v3`)
 *    - Supports inline Audio/Emotion Tags (`[warmly]`, `[curious]`, `[excited]`, `[worried]`, `[pause]`, etc.)
 *    - Supports Single Female, Single Male, AND 2-Speaker Dialogue (`여자:` / `남자:` turn-by-turn MP3 stitch!)
 *    - Safe automatic cascade: requested model (eleven_v4) -> eleven_v3 -> eleven_multilingual_v2 (auto-strips tags)
 * 2. Google Gemini 2.5 Flash Preview TTS (automatic fallback if ElevenLabs fails or quota exceeded)
 */

type ElevenModelChoice = 'eleven_v4' | 'eleven_v4_turbo' | 'eleven_v3';
type EmotionMode = 'auto' | 'manual' | 'none';

function pcmToWavBase64(
  pcmBase64: string,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
): string {
  const pcmBuffer = Buffer.from(pcmBase64, 'base64');
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]).toString('base64');
}

/**
 * Strip inline [emotion] tags when falling back to older models (e.g., eleven_multilingual_v2 or Gemini)
 * so the voice never reads bracketed English tags out loud.
 */
function stripAudioTags(text: string): string {
  return text.replace(/\[[a-zA-Z0-9,\s_-]{2,32}\]\s*/g, '').replace(/\s{2,}/g, ' ').trim();
}

/**
 * Automatically infer natural ElevenLabs v4 emotion tag for a Korean utterance
 * if the line does not already start with an explicit `[...]` tag.
 */
function inferKoreanEmotionTag(line: string): string {
  const trimmed = line.trim();
  if (/^\[[a-zA-Z,\s_-]+\]/.test(trimmed)) {
    return trimmed; // already has explicit tag
  }

  if (/(죄송|미안|실례|부탁드립니다)/.test(trimmed)) {
    return `[apologetic] ${trimmed}`;
  }
  if (/(우와|와!|정말요|축하|최고|멋지|좋아요!|기쁘|행복|신나)/.test(trimmed)) {
    return `[excited] ${trimmed}`;
  }
  if (/(아프|열이|기침|감기|걱정|큰일|늦을 뻔|힘들|스트레스|불편|안 됩니다|조심)/.test(trimmed)) {
    return `[worried] ${trimmed}`;
  }
  if (/(어서 오세요|감사합니다|고마워|환영|안녕하세요|반갑)/.test(trimmed)) {
    return `[warmly] ${trimmed}`;
  }
  if (/(안내|공지|알려 드립니다|이용해 주십시오|규칙|점검|휴관|방송)/.test(trimmed)) {
    return `[calm] ${trimmed}`;
  }
  if (/\?/.test(trimmed) || /(어때요|있어요|인가요|할까요|어디|몇 시|무엇)/.test(trimmed)) {
    return `[curious] ${trimmed}`;
  }
  return `[warmly] ${trimmed}`;
}

function applyEmotionStrategy(
  text: string,
  emotionMode: EmotionMode,
  selectedTag: string
): string {
  if (emotionMode === 'none') {
    return stripAudioTags(text);
  }
  if (emotionMode === 'manual') {
    const cleanTag = selectedTag.trim();
    if (!cleanTag) return text;
    if (/^\[[a-zA-Z,\s_-]+\]/.test(text.trim())) return text;
    return `${cleanTag} ${text}`;
  }
  // auto
  return inferKoreanEmotionTag(text);
}

interface ElevenSegmentResult {
  buffer: Buffer;
  usedModelId: string;
}

async function synthesizeElevenLabsWithCascade(
  apiKey: string,
  voiceId: string,
  preferredModel: ElevenModelChoice,
  textWithTags: string
): Promise<{ result: ElevenSegmentResult | null; lastError: string }> {
  const modelChain: string[] = Array.from(
    new Set([preferredModel, 'eleven_v4', 'eleven_v3', 'eleven_multilingual_v2'])
  );
  let lastError = '';

  for (const modelId of modelChain) {
    const supportsTags = modelId.startsWith('eleven_v4') || modelId.startsWith('eleven_v3');
    const finalPayloadText = supportsTags ? textWithTags : stripAudioTags(textWithTags);

    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: finalPayloadText,
          model_id: modelId,
          voice_settings: {
            stability: supportsTags ? 0.5 : 0.55,
            similarity_boost: 0.78,
          },
        }),
      });

      if (res.ok) {
        const arrBuf = await res.arrayBuffer();
        return {
          result: {
            buffer: Buffer.from(arrBuf),
            usedModelId: modelId,
          },
          lastError: '',
        };
      }

      const errText = await res.text().catch(() => '');
      lastError = `${modelId} (HTTP ${res.status}): ${errText.slice(0, 180)}`;
      // If auth error (401/403), don't waste calls retrying other models
      if (res.status === 401 || res.status === 403) {
        break;
      }
    } catch (e) {
      lastError = `${modelId}: ${e instanceof Error ? e.message : 'network error'}`;
    }
  }

  return { result: null, lastError };
}

function parseDialogueTurns(script: string): { speaker: 'female' | 'male'; text: string }[] {
  const lines = script
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const turns: { speaker: 'female' | 'male'; text: string }[] = [];

  for (const line of lines) {
    const fMatch = line.match(/^(?:여자|여|여성|가)\s*[:：]\s*(.+)$/);
    const mMatch = line.match(/^(?:남자|남|남성|나)\s*[:：]\s*(.+)$/);
    if (fMatch && fMatch[1].trim()) {
      turns.push({ speaker: 'female', text: fMatch[1].trim() });
    } else if (mMatch && mMatch[1].trim()) {
      turns.push({ speaker: 'male', text: mMatch[1].trim() });
    } else if (turns.length > 0) {
      turns[turns.length - 1].text += ' ' + line;
    } else {
      turns.push({ speaker: 'female', text: line });
    }
  }
  return turns;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawScript = String(body?.script || '').trim();
    const voiceMode = (body?.voiceMode || 'female') as 'female' | 'male' | 'dialogue';
    const emotionMode = (body?.emotionMode || 'auto') as EmotionMode;
    const selectedEmotionTag = String(body?.selectedEmotionTag || '').trim();
    const requestedModel = (body?.modelId ||
      (process.env.ELEVENLABS_MODEL_ID?.startsWith('eleven_v')
        ? process.env.ELEVENLABS_MODEL_ID
        : 'eleven_v4')) as ElevenModelChoice;

    if (!rawScript || rawScript.length < 4) {
      return NextResponse.json(
        { success: false, error: '음원으로 변환할 한국어 듣기 대본을 4자 이상 입력해 주세요.' },
        { status: 400 }
      );
    }

    const cleanedScript = rawScript
      .replace(/<[^>]+>/g, ' ')
      .replace(/─+/g, ' ')
      .slice(0, 2800);

    // ---------------------------------------------------------
    // 1순위: ElevenLabs v4 Studio TTS (1인 낭독 & 남·여 2인 실전 대화 + 감정 태그)
    // ---------------------------------------------------------
    const elevenApiKey = process.env.ELEVENLABS_API_KEY?.trim();
    let elevenDiagnostic = '';

    if (elevenApiKey) {
      const femaleVoice =
        process.env.ELEVENLABS_VOICE_ID_FEMALE ||
        process.env.ELEVENLABS_VOICE_ID ||
        'uyVNoMrnUku1dZyVEXwD';
      const maleVoice =
        process.env.ELEVENLABS_VOICE_ID_MALE ||
        process.env.ELEVENLABS_VOICE_ID ||
        'srhGhMYcxqeTNVuSRvWg';

      if (voiceMode === 'dialogue') {
        const turns = parseDialogueTurns(cleanedScript);
        const buffers: Buffer[] = [];
        const taggedLines: string[] = [];
        let usedModelId: string = requestedModel;
        let allOk = turns.length > 0;

        for (const turn of turns.slice(0, 12)) {
          const vid = turn.speaker === 'male' ? maleVoice : femaleVoice;
          const taggedText = applyEmotionStrategy(turn.text, emotionMode, selectedEmotionTag);
          taggedLines.push(`${turn.speaker === 'male' ? '남자' : '여자'}: ${taggedText}`);

          const { result, lastError } = await synthesizeElevenLabsWithCascade(
            elevenApiKey,
            vid,
            requestedModel,
            taggedText
          );
          if (!result) {
            elevenDiagnostic = lastError;
            allOk = false;
            break;
          }
          usedModelId = result.usedModelId;
          buffers.push(result.buffer);
        }

        if (allOk && buffers.length > 0) {
          const stitchedBase64 = Buffer.concat(buffers).toString('base64');
          return NextResponse.json({
            success: true,
            engine: 'elevenlabs',
            usedModelId,
            processedScript: taggedLines.join('\n'),
            mimeType: 'audio/mpeg',
            extension: 'mp3',
            audioDataUrl: `data:audio/mpeg;base64,${stitchedBase64}`,
          });
        }
      } else {
        const voiceId = voiceMode === 'male' ? maleVoice : femaleVoice;
        const processedLines = cleanedScript
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => applyEmotionStrategy(l, emotionMode, selectedEmotionTag));
        const processedText = processedLines.join(' ');

        const { result, lastError } = await synthesizeElevenLabsWithCascade(
          elevenApiKey,
          voiceId,
          requestedModel,
          processedText
        );
        if (result) {
          return NextResponse.json({
            success: true,
            engine: 'elevenlabs',
            usedModelId: result.usedModelId,
            processedScript: processedLines.join('\n'),
            mimeType: 'audio/mpeg',
            extension: 'mp3',
            audioDataUrl: `data:audio/mpeg;base64,${result.buffer.toString('base64')}`,
          });
        }
        elevenDiagnostic = lastError;
      }
    }

    // ---------------------------------------------------------
    // 2순위: Google Gemini 2.5 Flash Preview TTS (자동 폴백, 태그 제거 후 낭독)
    // ---------------------------------------------------------
    const geminiKey =
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.GEMINI_KEY_WRITING_2?.trim() ||
      '';

    if (!geminiKey) {
      return NextResponse.json(
        {
          success: false,
          error: `ElevenLabs 음원 생성 실패(${elevenDiagnostic || 'API 키 확인 필요'}) 및 Gemini 백업 키가 없습니다.`,
        },
        { status: 503 }
      );
    }

    const plainForGemini = stripAudioTags(cleanedScript);
    const hasDialogueSpeakers =
      voiceMode === 'dialogue' &&
      (plainForGemini.includes('여자:') || plainForGemini.includes('남자:'));

    const promptText = hasDialogueSpeakers
      ? `다음 한국어 TOPIK 듣기 평가 대화를 또박또박하고 자연스러운 아나운서 발음으로 읽어 주세요.\n\n${plainForGemini}`
      : `다음 한국어 TOPIK 듣기 지문을 학습자가 잘 들을 수 있도록 명확하고 차분한 표준 한국어 발음으로 낭독해 주세요:\n\n${plainForGemini}`;

    const speechConfig = hasDialogueSpeakers
      ? {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              { speaker: '여자', voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
              { speaker: '남자', voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
            ],
          },
        }
      : {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceMode === 'male' ? 'Puck' : 'Kore',
            },
          },
        };

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(
      geminiKey
    )}`;

    const geminiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig,
        },
      }),
    });

    const geminiData = await geminiRes.json().catch(() => null);
    const inlineAudio = geminiData?.candidates?.[0]?.content?.parts?.[0]?.inlineData;

    if (!geminiRes.ok || !inlineAudio?.data) {
      const apiErrMsg =
        geminiData?.error?.message || `Gemini TTS 응답 오류 (HTTP ${geminiRes.status})`;
      return NextResponse.json(
        {
          success: false,
          error: `ElevenLabs 오류(${elevenDiagnostic || '미응답'}) 후 Gemini 백업도 실패했습니다: ${apiErrMsg}`,
        },
        { status: 502 }
      );
    }

    const rawMime = String(inlineAudio.mimeType || 'audio/L16;codec=pcm;rate=24000');
    if (rawMime.includes('audio/wav') || rawMime.includes('audio/mpeg') || rawMime.includes('audio/mp3')) {
      const ext = rawMime.includes('mpeg') || rawMime.includes('mp3') ? 'mp3' : 'wav';
      return NextResponse.json({
        success: true,
        engine: 'gemini_tts',
        usedModelId: 'gemini-2.5-flash-preview-tts',
        fallbackReason: elevenDiagnostic || undefined,
        processedScript: plainForGemini,
        mimeType: rawMime,
        extension: ext,
        audioDataUrl: `data:${rawMime};base64,${inlineAudio.data}`,
      });
    }

    const rateMatch = rawMime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
    const wavBase64 = pcmToWavBase64(inlineAudio.data, sampleRate, 1, 16);

    return NextResponse.json({
      success: true,
      engine: 'gemini_tts',
      usedModelId: 'gemini-2.5-flash-preview-tts',
      fallbackReason: elevenDiagnostic || undefined,
      processedScript: plainForGemini,
      mimeType: 'audio/wav',
      extension: 'wav',
      audioDataUrl: `data:audio/wav;base64,${wavBase64}`,
    });
  } catch (err: unknown) {
    console.error('[api/ai/tts] Error:', err);
    return NextResponse.json(
      {
        success: false,
        error: '음원 생성 중 서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      },
      { status: 500 }
    );
  }
}
