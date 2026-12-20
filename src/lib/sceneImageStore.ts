/**
 * 🖼️ HanUp Admin Scene Image Store (IndexedDB + Cross-Tab BroadcastChannel)
 * Stores clipboard-pasted photorealistic scene photos per chapterId (500MB+ capacity, zero localStorage bloat).
 * Automatically optimizes pasted PNG/JPEG blobs to crisp 1280px JPEG via HTML5 Canvas.
 */

const DB_NAME = 'hanup_scene_images_db_v1';
const STORE_NAME = 'scene_images';
const CHANNEL_NAME = 'hanup_scene_image_sync_channel';

export interface StoredSceneImage {
  chapterId: string;
  imageDataUrl: string; // optimized data:image/jpeg;base64,...
  captionKo: string;
  promptUsed: string;
  castIds: string[];
  focalPoint?: 'top' | 'center' | 'bottom';
  captionGradient?: 'none' | 'soft' | 'strong';
  updatedAt: string;
}

const memoryImageCache: Record<string, StoredSceneImage> = {};

function openSceneImageDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'chapterId' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function broadcastSceneImageUpdate(chapterId: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('hanup-scene-image-updated', { detail: { chapterId } }));
  try {
    if ('BroadcastChannel' in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: 'scene-image-updated', chapterId });
      ch.close();
    }
  } catch {
    // ignore
  }
}

export function subscribeToSceneImageUpdates(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onEvent = () => callback();
  window.addEventListener('hanup-scene-image-updated', onEvent);

  let channel: BroadcastChannel | null = null;
  try {
    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = () => {
        void loadAllSceneImagesAsync().then(() => callback());
      };
    }
  } catch {
    // ignore
  }

  return () => {
    window.removeEventListener('hanup-scene-image-updated', onEvent);
    if (channel) channel.close();
  };
}

export async function loadAllSceneImagesAsync(): Promise<Record<string, StoredSceneImage>> {
  const db = await openSceneImageDb();
  if (!db) return { ...memoryImageCache };

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const rows = (req.result || []) as StoredSceneImage[];
        Object.keys(memoryImageCache).forEach((k) => delete memoryImageCache[k]);
        rows.forEach((r) => {
          if (r && r.chapterId) memoryImageCache[r.chapterId] = r;
        });
        resolve({ ...memoryImageCache });
      };
      req.onerror = () => resolve({ ...memoryImageCache });
    } catch {
      resolve({ ...memoryImageCache });
    }
  });
}

export async function getSceneImageAsync(chapterId: string): Promise<StoredSceneImage | null> {
  const all = await loadAllSceneImagesAsync();
  return all[chapterId] || null;
}

export async function saveSceneImageAsync(
  item: StoredSceneImage
): Promise<{ ok: boolean; error?: string }> {
  memoryImageCache[item.chapterId] = item;
  const db = await openSceneImageDb();
  if (!db) {
    return { ok: false, error: '이 브라우저에서는 IndexedDB 이미지 저장소를 사용할 수 없습니다.' };
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(item);
      tx.oncomplete = () => {
        broadcastSceneImageUpdate(item.chapterId);
        resolve({ ok: true });
      };
      tx.onerror = () => resolve({ ok: false, error: '이미지 저장 중 IndexedDB 오류가 발생했습니다.' });
    } catch {
      resolve({ ok: false, error: '이미지 저장에 실패했습니다.' });
    }
  });
}

export async function deleteSceneImageAsync(chapterId: string): Promise<void> {
  delete memoryImageCache[chapterId];
  const db = await openSceneImageDb();
  if (!db) {
    broadcastSceneImageUpdate(chapterId);
    return;
  }
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(chapterId);
      tx.oncomplete = () => {
        broadcastSceneImageUpdate(chapterId);
        resolve();
      };
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

/**
 * Convert a pasted Clipboard Blob or File into an optimized crisp JPEG data URL (max 1280px wide).
 */
export async function optimizeImageBlobToDataUrl(blob: Blob, maxWidth = 1280): Promise<string> {
  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = (e) => reject(e);
      el.src = objectUrl;
    });

    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D unavailable');
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.86);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
