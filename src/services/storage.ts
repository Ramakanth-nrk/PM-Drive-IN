import type { GalleryPhoto, MediaSlotKey, MenuItem, SiteMediaMap } from '../types';

const DB_NAME = 'pm_drive_in_db';
const DB_VERSION = 1;
const STORE_MEDIA = 'mediaSlots';
const STORE_GALLERY = 'gallery';
const STORE_MENU = 'menuItems';
const SYNC_CHANNEL = 'pm-drive-in-sync';

/**
 * Abstract storage adapter interface to allow seamless migration from
 * frontend IndexedDB persistence to authenticated cloud/backend storage.
 */
export interface MediaStorageAdapter {
  getMediaSlots(): Promise<Partial<SiteMediaMap>>;
  saveMediaSlot(key: MediaSlotKey, dataUrl: string): Promise<void>;
  deleteMediaSlot(key: MediaSlotKey): Promise<void>;
  getGalleryPhotos(): Promise<GalleryPhoto[]>;
  saveGalleryPhoto(photo: GalleryPhoto): Promise<void>;
  deleteGalleryPhoto(id: string): Promise<void>;
  getMenuItems(): Promise<MenuItem[] | null>;
  saveMenuItems(items: MenuItem[]): Promise<void>;
  clearAll(): Promise<void>;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_MEDIA)) {
        db.createObjectStore(STORE_MEDIA, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_GALLERY)) {
        db.createObjectStore(STORE_GALLERY, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_MENU)) {
        db.createObjectStore(STORE_MENU, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function broadcastUpdate(): void {
  if (typeof BroadcastChannel !== 'undefined') {
    const channel = new BroadcastChannel(SYNC_CHANNEL);
    channel.postMessage({ type: 'UPDATED', timestamp: Date.now() });
    channel.close();
  }
}

export function subscribeToStorageUpdates(callback: () => void): () => void {
  if (typeof BroadcastChannel === 'undefined') {
    return () => {};
  }
  const channel = new BroadcastChannel(SYNC_CHANNEL);
  channel.onmessage = () => callback();
  return () => channel.close();
}

class IndexedDBMediaAdapter implements MediaStorageAdapter {
  async getMediaSlots(): Promise<Partial<SiteMediaMap>> {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readonly');
      const store = tx.objectStore(STORE_MEDIA);
      const req = store.getAll();
      req.onsuccess = () => {
        const map: Partial<SiteMediaMap> = {};
        for (const entry of req.result as Array<{ key: MediaSlotKey; dataUrl: string }>) {
          map[entry.key] = entry.dataUrl;
        }
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async saveMediaSlot(key: MediaSlotKey, dataUrl: string): Promise<void> {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      tx.objectStore(STORE_MEDIA).put({ key, dataUrl, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    broadcastUpdate();
  }

  async deleteMediaSlot(key: MediaSlotKey): Promise<void> {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      tx.objectStore(STORE_MEDIA).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    broadcastUpdate();
  }

  async getGalleryPhotos(): Promise<GalleryPhoto[]> {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_GALLERY, 'readonly');
      const req = tx.objectStore(STORE_GALLERY).getAll();
      req.onsuccess = () => {
        const items = (req.result as GalleryPhoto[])
          .sort((a, b) => b.createdAt - a.createdAt)
          .map((item) => {
            if (item.mediaType === 'video' && item.videoBlob instanceof Blob) {
              return {
                ...item,
                src: URL.createObjectURL(item.videoBlob),
              };
            }
            return item;
          });
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async saveGalleryPhoto(photo: GalleryPhoto): Promise<void> {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_GALLERY, 'readwrite');
      tx.objectStore(STORE_GALLERY).put(photo);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    broadcastUpdate();
  }

  async deleteGalleryPhoto(id: string): Promise<void> {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_GALLERY, 'readwrite');
      tx.objectStore(STORE_GALLERY).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    broadcastUpdate();
  }

  async getMenuItems(): Promise<MenuItem[] | null> {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MENU, 'readonly');
      const req = tx.objectStore(STORE_MENU).getAll();
      req.onsuccess = () => {
        const records = req.result as Array<{ id: string; items?: MenuItem[] } & MenuItem>;
        if (!records.length) {
          resolve(null);
          return;
        }
        const wrapper = records.find((r) => r.id === '__menu_list__');
        if (wrapper && Array.isArray(wrapper.items)) {
          resolve(wrapper.items);
          return;
        }
        resolve(records);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async saveMenuItems(items: MenuItem[]): Promise<void> {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MENU, 'readwrite');
      const store = tx.objectStore(STORE_MENU);
      store.clear();
      store.put({ id: '__menu_list__', items });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    broadcastUpdate();
  }

  async clearAll(): Promise<void> {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_MEDIA, STORE_GALLERY, STORE_MENU], 'readwrite');
      tx.objectStore(STORE_MEDIA).clear();
      tx.objectStore(STORE_GALLERY).clear();
      tx.objectStore(STORE_MENU).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    broadcastUpdate();
  }
}

export const storageService: MediaStorageAdapter = new IndexedDBMediaAdapter();
