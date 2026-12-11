import React, { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_GALLERY_PHOTOS,
  DEFAULT_MEDIA,
  DEFAULT_MENU_ITEMS,
} from '../data/defaults';
import {
  storageService,
  subscribeToStorageUpdates,
} from '../services/storage';
import type { GalleryPhoto, MediaSlotKey, MenuItem, SiteMediaMap } from '../types';
import { optimizeImageFile } from '../utils/image';
import { SiteDataContext } from './siteDataContextValue';

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [customMedia, setCustomMedia] = useState<Partial<SiteMediaMap>>({});
  const [customGalleryPhotos, setCustomGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU_ITEMS);

  const loadAll = useCallback(async () => {
    try {
      const [slots, gallery, menu] = await Promise.all([
        storageService.getMediaSlots(),
        storageService.getGalleryPhotos(),
        storageService.getMenuItems(),
      ]);
      setCustomMedia(slots);
      setCustomGalleryPhotos(gallery);
      setMenuItems(menu ?? DEFAULT_MENU_ITEMS);
    } catch (error) {
      console.error('Failed to load site media from IndexedDB:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getMediaSlots(),
      storageService.getGalleryPhotos(),
      storageService.getMenuItems(),
    ])
      .then(([slots, gallery, menu]) => {
        if (!active) return;
        setCustomMedia(slots);
        setCustomGalleryPhotos(gallery);
        setMenuItems(menu ?? DEFAULT_MENU_ITEMS);
      })
      .catch((error) => {
        console.error('Failed to load site media from IndexedDB:', error);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    const unsubscribe = subscribeToStorageUpdates(() => {
      void loadAll();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [loadAll]);

  const media: Record<MediaSlotKey, string> = {
    hero: customMedia.hero || DEFAULT_MEDIA.hero,
    boxCricket: customMedia.boxCricket || DEFAULT_MEDIA.boxCricket,
    beachVolleyball: customMedia.beachVolleyball || DEFAULT_MEDIA.beachVolleyball,
    poolTable: customMedia.poolTable || DEFAULT_MEDIA.poolTable,
    foodCourt: customMedia.foodCourt || DEFAULT_MEDIA.foodCourt,
  };

  const syncedDefaults: GalleryPhoto[] = DEFAULT_GALLERY_PHOTOS.map((photo) => {
    if (photo.id === 'default-cricket' && customMedia.boxCricket) {
      return { ...photo, src: customMedia.boxCricket };
    }
    if (photo.id === 'default-volleyball' && customMedia.beachVolleyball) {
      return { ...photo, src: customMedia.beachVolleyball };
    }
    if (photo.id === 'default-food' && customMedia.foodCourt) {
      return { ...photo, src: customMedia.foodCourt };
    }
    return photo;
  });

  const galleryPhotos: GalleryPhoto[] = [...customGalleryPhotos, ...syncedDefaults];

  const uploadMediaSlot = async (key: MediaSlotKey, file: File) => {
    const dataUrl = await optimizeImageFile(file);
    await storageService.saveMediaSlot(key, dataUrl);
    await loadAll();
  };

  const removeMediaSlot = async (key: MediaSlotKey) => {
    await storageService.deleteMediaSlot(key);
    await loadAll();
  };

  const addGalleryPhotos = async (
    files: File[],
    category: GalleryPhoto['category']
  ) => {
    for (let i = 0; i < files.length; i += 1) {
      const file = files[i];
      const isVideo = file.type.startsWith('video/');
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');

      if (isVideo) {
        const videoItem: GalleryPhoto = {
          id: `gallery-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          src: '',
          videoBlob: file,
          mediaType: 'video',
          title: cleanName || `${category} Video`,
          category,
          isCustom: true,
          createdAt: Date.now() + i,
        };
        await storageService.saveGalleryPhoto(videoItem);
      } else {
        const dataUrl = await optimizeImageFile(file, 1600, 0.85);
        const photo: GalleryPhoto = {
          id: `gallery-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          src: dataUrl,
          mediaType: 'image',
          title: cleanName || `${category} Photo`,
          category,
          isCustom: true,
          createdAt: Date.now() + i,
        };
        await storageService.saveGalleryPhoto(photo);
      }
    }
    await loadAll();
  };

  const removeGalleryPhoto = async (id: string) => {
    await storageService.deleteGalleryPhoto(id);
    await loadAll();
  };

  const updateMenuItems = async (items: MenuItem[]) => {
    await storageService.saveMenuItems(items);
    setMenuItems(items);
  };

  const resetAllData = async () => {
    await storageService.clearAll();
    await loadAll();
  };

  return (
    <SiteDataContext.Provider
      value={{
        isLoading,
        media,
        customMedia,
        galleryPhotos,
        customGalleryPhotos,
        menuItems,
        uploadMediaSlot,
        removeMediaSlot,
        addGalleryPhotos,
        removeGalleryPhoto,
        updateMenuItems,
        resetAllData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};
