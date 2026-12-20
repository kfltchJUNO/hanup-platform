/**
 * 🎧 HanUp Admin-Generated Listening Audio Store (IndexedDB + Cross-Tab BroadcastChannel)
 *
 * Why IndexedDB instead of localStorage?
 * - localStorage has a strict 5MB total limit shared with textbook edits (`hanup_authoring_overrides_v3`).
 * - High-quality ElevenLabs v4 MP3 tracks are ~150KB–500KB each, so localStorage silently failed after a few tracks!
 * - IndexedDB supports 500MB+ per origin and keeps localStorage completely free for textbook content.
 */

const DB_NAME = 'hanup_studio_audio_db_v1';
const STORE_NAME = 'audio_tracks';
const LEGACY_LS_KEY = 'hanup_custom_listening_audio_v1';
const CHANNEL_NAME = 'hanup_audio_sync_channel';

export interface StoredAudioTrack {
  targetKey: string; // e.g., 'ch_prep_01_dlg_1', 'ch_prep_01_dialogue', 'item_prep_03_listen_01'
  label: string;
  script: string;
  voiceMode: 'female' | 'male' | 'dialogue';
  audioUrl: string; // data:audio/mpeg;base64,... or https://...mp3
  engine: 'elevenlabs' | 'gemini_tts' | 'uploaded_url';
  modelId?: string;
  updatedAt: string;
}

// In-memory sync cache so synchronous callers (`getStoredAudioTrack`) work seamlessly once hydrated
const memoryCache: Record<string, StoredAudioTrack> = {};
let hasHydratedFromIdb = false;

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'targetKey' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function broadcastAudioUpdate(targetKey: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('hanup-audio-updated', { detail: { targetKey } }));
  try {
    if ('BroadcastChannel' in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: 'audio-updated', targetKey });
      ch.close();
    }
  } catch {
    // ignore
  }
}

export function subscribeToAudioUpdates(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onEvent = () => callback();
  window.addEventListener('hanup-audio-updated', onEvent);

  let channel: BroadcastChannel | null = null;
  try {
    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = () => {
        // Reload cache from IDB then notify subscriber
        loadAllStoredAudioTracksAsync().then(() => callback());
      };
    }
  } catch {
    // ignore
  }

  return () => {
    window.removeEventListener('hanup-audio-updated', onEvent);
    if (channel) channel.close();
  };
}

/**
 * Migrate any legacy localStorage audio tracks into IndexedDB and free localStorage immediately!
 */
async function migrateLegacyLocalStorageToIdb(db: IDBDatabase): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(LEGACY_LS_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      Object.values(parsed as Record<string, StoredAudioTrack>).forEach((track) => {
        if (track && track.targetKey && track.audioUrl) {
          store.put(track);
          memoryCache[track.targetKey] = track;
        }
      });
      await new Promise<void>((res) => {
        tx.oncomplete = () => res();
        tx.onerror = () => res();
      });
    }
    // Remove bulky audio data from localStorage so textbook edits never hit 5MB quota!
    localStorage.removeItem(LEGACY_LS_KEY);
  } catch {
    // ignore migration error
  }
}

export async function loadAllStoredAudioTracksAsync(): Promise<Record<string, StoredAudioTrack>> {
  const db = await openAudioDb();
  if (!db) return { ...memoryCache };

  await migrateLegacyLocalStorageToIdb(db);

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result || []) as StoredAudioTrack[];
        // Refresh cache cleanly
        Object.keys(memoryCache).forEach((k) => delete memoryCache[k]);
        rows.forEach((t) => {
          if (t && t.targetKey) memoryCache[t.targetKey] = t;
        });
        hasHydratedFromIdb = true;
        resolve({ ...memoryCache });
      };
      req.onerror = () => resolve({ ...memoryCache });
    } catch {
      resolve({ ...memoryCache });
    }
  });
}

export function loadAllStoredAudioTracks(): Record<string, StoredAudioTrack> {
  if (!hasHydratedFromIdb && typeof window !== 'undefined') {
    // Kick off background hydration
    loadAllStoredAudioTracksAsync().then(() => {
      window.dispatchEvent(new CustomEvent('hanup-audio-updated', { detail: { targetKey: '*' } }));
    });
  }
  return { ...memoryCache };
}

export function getStoredAudioTrack(targetKey: string): StoredAudioTrack | null {
  if (!hasHydratedFromIdb && typeof window !== 'undefined') {
    loadAllStoredAudioTracksAsync().then(() => {
      window.dispatchEvent(new CustomEvent('hanup-audio-updated', { detail: { targetKey } }));
    });
  }
  return memoryCache[targetKey] || null;
}

export async function saveStoredAudioTrackAsync(
  track: StoredAudioTrack
): Promise<{ ok: boolean; error?: string }> {
  memoryCache[track.targetKey] = track;
  const db = await openAudioDb();
  if (!db) {
    return { ok: false, error: '이 브라우저에서는 IndexedDB 오디오 저장소를 사용할 수 없습니다.' };
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(track);
      tx.oncomplete = () => {
        broadcastAudioUpdate(track.targetKey);
        resolve({ ok: true });
      };
      tx.onerror = () => {
        resolve({ ok: false, error: 'IndexedDB 음원 저장 중 오류가 발생했습니다.' });
      };
    } catch {
      resolve({ ok: false, error: '음원 저장에 실패했습니다.' });
    }
  });
}

export function saveStoredAudioTrack(track: StoredAudioTrack): { ok: boolean; error?: string } {
  // Optimistic memory write + async IDB persist
  memoryCache[track.targetKey] = track;
  void saveStoredAudioTrackAsync(track);
  return { ok: true };
}

export async function deleteStoredAudioTrackAsync(targetKey: string): Promise<void> {
  delete memoryCache[targetKey];
  const db = await openAudioDb();
  if (!db) {
    broadcastAudioUpdate(targetKey);
    return;
  }
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(targetKey);
      tx.oncomplete = () => {
        broadcastAudioUpdate(targetKey);
        resolve();
      };
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function deleteStoredAudioTrack(targetKey: string): void {
  delete memoryCache[targetKey];
  void deleteStoredAudioTrackAsync(targetKey);
}
