/**
 * 🎧 HanUp Admin-Generated Listening Audio Store
 * Stores admin-generated or uploaded audio URLs / WAV data URLs keyed by itemId or chapterId.
 * Works seamlessly across `/admin/textbook-editor`, `EBookReaderSpread`, and `/clinic`.
 */

const STORAGE_KEY = 'hanup_custom_listening_audio_v1';

export interface StoredAudioTrack {
  targetKey: string; // e.g., 'item_prep_03_list_01' or 'ch_prep_01'
  label: string;
  script: string;
  voiceMode: 'female' | 'male' | 'dialogue';
  audioUrl: string; // data:audio/wav;base64,... or https://...mp3
  engine: 'elevenlabs' | 'gemini_tts' | 'uploaded_url';
  updatedAt: string;
}

export function loadAllStoredAudioTracks(): Record<string, StoredAudioTrack> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function getStoredAudioTrack(targetKey: string): StoredAudioTrack | null {
  const all = loadAllStoredAudioTracks();
  return all[targetKey] || null;
}

export function saveStoredAudioTrack(track: StoredAudioTrack): { ok: boolean; error?: string } {
  if (typeof window === 'undefined') return { ok: false, error: 'Browser storage unavailable' };
  try {
    const all = loadAllStoredAudioTracks();
    all[track.targetKey] = track;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    window.dispatchEvent(new CustomEvent('hanup-audio-updated', { detail: { targetKey: track.targetKey } }));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        '브라우저 저장 용량(5MB)을 초과했습니다. 음원 파일을 다운로드해 호스팅/Firebase Storage에 올린 뒤 MP3 URL로 연결해 주세요.',
    };
  }
}

export function deleteStoredAudioTrack(targetKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadAllStoredAudioTracks();
    delete all[targetKey];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    window.dispatchEvent(new CustomEvent('hanup-audio-updated', { detail: { targetKey } }));
  } catch {
    // ignore
  }
}
