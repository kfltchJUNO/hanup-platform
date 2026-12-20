import { NextRequest, NextResponse } from 'next/server';

/**
 * 🎙️ POST /api/ai/tts
 * Admin Listening Audio Generator for TOPIK Listening Items & Chapters.
 *
 * Engine Priority:
 * 1. ElevenLabs Studio TTS (uses ELEVENLABS_API_KEY + MALE/FEMALE voice IDs)
 *    - Supports Single Female, Single Male, AND 2-Speaker Dialogue ('여자:' / '남자:' turn-by-turn MP3 stitch!)
 * 2. Google Gemini 2.5 Flash Preview TTS (automatic fallback via GEMINI_API_KEY)
 */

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

async function synthesizeElevenLabsSegment(
  apiKey: string,
  voiceId: string,
  modelId: string,
  text: string
): Promise<Buffer | null> {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: {
        stability: 0.55,
        similarity_boost: 0.78,
      },
    }),
  });
  if (!res.ok) return null;
  const arrBuf = await res.arrayBuffer();
  return Buffer.from(arrBuf);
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

    if (!rawScript || rawScript.length < 4) {
      return NextResponse.json(
        { success: false, error: '음원으로 변환할 한국어 듣기 대본을 4자 이상 입력해 주세요.' },
        { status: 400 }
      );
    }

    const cleanedScript = rawScript
      .replace(/<[^>]+>/g, ' ')
      .replace(/─+/g, ' ')
      .slice(0, 2500);

    // ---------------------------------------------------------
    // 1순위: ElevenLabs Studio TTS (1인 낭독 & 남·여 2인 실전 대화 모두 지원!)
    // ---------------------------------------------------------
    const elevenApiKey = process.env.ELEVENLABS_API_KEY?.trim();
    if (elevenApiKey) {
      const femaleVoice =
        process.env.ELEVENLABS_VOICE_ID_FEMALE ||
        process.env.ELEVENLABS_VOICE_ID ||
        'uyVNoMrnUku1dZyVEXwD';
      const maleVoice =
        process.env.ELEVENLABS_VOICE_ID_MALE ||
        process.env.ELEVENLABS_VOICE_ID ||
        'srhGhMYcxqeTNVuSRvWg';
      const modelId = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';

      if (voiceMode === 'dialogue') {
        const turns = parseDialogueTurns(cleanedScript);
        const buffers: Buffer[] = [];
        let allOk = turns.length > 0;

        for (const turn of turns.slice(0, 12)) {
          const vid = turn.speaker === 'male' ? maleVoice : femaleVoice;
          const seg = await synthesizeElevenLabsSegment(elevenApiKey, vid, modelId, turn.text);
          if (!seg) {
            allOk = false;
            break;
          }
          buffers.push(seg);
        }

        if (allOk && buffers.length > 0) {
          const stitchedBase64 = Buffer.concat(buffers).toString('base64');
          return NextResponse.json({
            success: true,
            engine: 'elevenlabs',
            mimeType: 'audio/mpeg',
            extension: 'mp3',
            audioDataUrl: `data:audio/mpeg;base64,${stitchedBase64}`,
          });
        }
      } else {
        const voiceId = voiceMode === 'male' ? maleVoice : femaleVoice;
        const singleBuf = await synthesizeElevenLabsSegment(
          elevenApiKey,
          voiceId,
          modelId,
          cleanedScript
        );
        if (singleBuf) {
          return NextResponse.json({
            success: true,
            engine: 'elevenlabs',
            mimeType: 'audio/mpeg',
            extension: 'mp3',
            audioDataUrl: `data:audio/mpeg;base64,${singleBuf.toString('base64')}`,
          });
        }
      }
    }

    // ---------------------------------------------------------
    // 2순위: Google Gemini 2.5 Flash Preview TTS (자동 폴백)
    // ---------------------------------------------------------
    const geminiKey =
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.GEMINI_KEY_WRITING_2?.trim() ||
      '';

    if (!geminiKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            '서버에 ELEVENLABS_API_KEY 또는 GEMINI_API_KEY가 설정되어 있지 않습니다. 환경 변수를 확인해 주세요.',
        },
        { status: 503 }
      );
    }

    const hasDialogueSpeakers =
      voiceMode === 'dialogue' &&
      (cleanedScript.includes('여자:') || cleanedScript.includes('남자:'));

    const promptText = hasDialogueSpeakers
      ? `다음 한국어 TOPIK 듣기 평가 대화를 또박또박하고 자연스러운 아나운서 발음으로 읽어 주세요.\n\n${cleanedScript}`
      : `다음 한국어 TOPIK 듣기 지문을 학습자가 잘 들을 수 있도록 명확하고 차분한 표준 한국어 발음으로 낭독해 주세요:\n\n${cleanedScript}`;

    const speechConfig = hasDialogueSpeakers
      ? {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: '여자',
                voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
              },
              {
                speaker: '남자',
                voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } },
              },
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
    const inlineAudio =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.inlineData;

    if (!geminiRes.ok || !inlineAudio?.data) {
      const apiErrMsg =
        geminiData?.error?.message ||
        `Gemini TTS 응답 오류 (HTTP ${geminiRes.status})`;
      return NextResponse.json(
        {
          success: false,
          error: `AI 음원 생성 실패: ${apiErrMsg}`,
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
