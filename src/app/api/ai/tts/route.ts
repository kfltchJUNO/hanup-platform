import { NextRequest, NextResponse } from 'next/server';

/**
 * 🎙️ POST /api/ai/tts
 * Admin Listening Audio Generator for TOPIK Listening Items & Chapters.
 *
 * Engine Priority:
 * 1. ElevenLabs Studio TTS (if ELEVENLABS_API_KEY is set) -> MP3 data URL
 * 2. Google Gemini 2.5 Flash Preview TTS (uses existing GEMINI_API_KEY)
 *    - Supports Female ('Kore'), Male ('Puck'), and 2-Speaker Dialogue ('여자' + '남자')!
 *    - Wraps 24kHz 16-bit mono PCM into a standard downloadable .WAV data URL
 */

function pcmToWavBase64(pcmBase64: string, sampleRate = 24000, numChannels = 1, bitsPerSample = 16): string {
  const pcmBuffer = Buffer.from(pcmBase64, 'base64');
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (PCM)
  header.writeUInt16LE(1, 20);  // AudioFormat (1 = PCM)
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]).toString('base64');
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
    // 1순위: ElevenLabs Studio TTS (when ELEVENLABS_API_KEY is configured)
    // ---------------------------------------------------------
    const elevenApiKey = process.env.ELEVENLABS_API_KEY?.trim();
    if (elevenApiKey && voiceMode !== 'dialogue') {
      const voiceId =
        voiceMode === 'male'
          ? process.env.ELEVENLABS_VOICE_ID_MALE || process.env.ELEVENLABS_VOICE_ID || 'pNInz6obpgDQGcFmaJgB'
          : process.env.ELEVENLABS_VOICE_ID_FEMALE || process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';
      const modelId = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';

      const elevenRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': elevenApiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: cleanedScript,
          model_id: modelId,
          voice_settings: {
            stability: 0.55,
            similarity_boost: 0.78,
          },
        }),
      });

      if (elevenRes.ok) {
        const arrBuf = await elevenRes.arrayBuffer();
        const mp3Base64 = Buffer.from(arrBuf).toString('base64');
        return NextResponse.json({
          success: true,
          engine: 'elevenlabs',
          mimeType: 'audio/mpeg',
          extension: 'mp3',
          audioDataUrl: `data:audio/mpeg;base64,${mp3Base64}`,
        });
      }
    }

    // ---------------------------------------------------------
    // 2순위: Google Gemini 2.5 Flash Preview TTS (built-in Korean Single & 2-Speaker Dialogue!)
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
            '서버에 GEMINI_API_KEY 또는 ELEVENLABS_API_KEY가 설정되어 있지 않습니다. 브라우저 미리듣기 또는 외부 MP3 URL 연결을 이용해 주세요.',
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

    // Extract sample rate if specified (default 24000)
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
