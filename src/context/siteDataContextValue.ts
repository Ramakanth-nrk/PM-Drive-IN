import { createContext } from 'react';
import type { GalleryPhoto, MediaSlotKey, MenuItem, SiteMediaMap } from '../types';

export interface SiteDataContextValue {
  isLoading: boolean;
  media: Record<MediaSlotKey, string>;
  customMedia: Partial<SiteMediaMap>;
  galleryPhotos: GalleryPhoto[];
  customGalleryPhotos: GalleryPhoto[];
  menuItems: MenuItem[];
  uploadMediaSlot: (key: MediaSlotKey, file: File) => Promise<void>;
  removeMediaSlot: (key: MediaSlotKey) => Promise<void>;
  addGalleryPhotos: (
    files: File[],
    category: GalleryPhoto['category']
  ) => Promise<void>;
  removeGalleryPhoto: (id: string) => Promise<void>;
  updateMenuItems: (items: MenuItem[]) => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const SiteDataContext = createContext<SiteDataContextValue | null>(null);
