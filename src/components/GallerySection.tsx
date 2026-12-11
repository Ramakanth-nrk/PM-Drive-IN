import React, { useState } from 'react';
import { ArrowRight, Images, Play, X } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useSiteData } from '../hooks/useSiteData';
import type { GalleryPhoto } from '../types';

interface GallerySectionProps {
  onOpenLightbox: (photos: GalleryPhoto[], startIndex: number) => void;
}

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Venue',
  'Cricket',
  'Volleyball',
  'Pool',
  'Food Court',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const { galleryPhotos } = useSiteData();
  const [fullGalleryOpen, setFullGalleryOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryPhoto['category']>('All');

  useEscapeKey(fullGalleryOpen, () => setFullGalleryOpen(false));

  const previewPhotos = galleryPhotos.slice(0, 5);
  const filteredPhotos =
    activeCategory === 'All'
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === activeCategory);

  return (
    <section id="gallery" className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Compact Strip Matching Reference UI */}
      <div className="flex flex-col xl:flex-row xl:items-center gap-5">
        <div className="xl:w-64 shrink-0">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
            GALLERY
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-[26px] font-extrabold leading-tight text-white">
            Moments at PM Drive-In
          </h2>
        </div>

        {/* Responsive 6-tile Strip: 5 Photos + View Full Gallery Card */}
        <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {previewPhotos.map((photo, index) => {
            const isVideo = photo.mediaType === 'video';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(galleryPhotos, index)}
                className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#151719] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] cursor-pointer"
                aria-label={`View ${photo.title}`}
              >
                {isVideo ? (
                  <video
                    src={photo.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                )}
                {isVideo && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF8A00] text-[#090B0D] shadow-lg">
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </span>
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex items-end p-2.5">
                  <span className="truncate text-[11px] font-semibold text-white">
                    {isVideo ? `${photo.category} • Video` : photo.category}
                  </span>
                </div>
              </button>
            );
          })}

          {/* View Full Gallery Tile */}
          <button
            type="button"
            onClick={() => setFullGalleryOpen(true)}
            className="group flex flex-col items-center justify-center gap-1.5 aspect-[16/10] rounded-xl border border-white/10 bg-[#151719] px-3 text-center transition-all duration-200 hover:border-[#FF8A00]/60 hover:bg-[#1B1E22] cursor-pointer"
          >
            <Images className="h-5 w-5 text-[#FFB347] transition-transform duration-200 group-hover:scale-110" />
            <span className="text-xs font-semibold leading-tight text-white">
              View
              <br />
              Full Gallery <ArrowRight className="inline h-3.5 w-3.5 text-[#FF8A00]" />
            </span>
          </button>
        </div>
      </div>

      {/* Full Gallery Modal */}
      {fullGalleryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Full PM Drive-In Photo Gallery"
        >
          <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151719] shadow-2xl">
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#FF8A00] uppercase">
                  PM DRIVE-IN GALLERY
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  Venue, Sports &amp; Food Court ({filteredPhotos.length})
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setFullGalleryOpen(false)}
                className="rounded-lg border border-white/10 bg-[#090B0D] p-2 text-[#B0B0B0] hover:border-[#FF8A00]/50 hover:text-white transition-colors cursor-pointer"
                aria-label="Close full gallery"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/5 bg-[#090B0D]/40 px-6 py-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-[#FF8A00] text-[#090B0D]'
                      : 'border border-white/10 bg-[#090B0D] text-[#B0B0B0] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Responsive Photo Grid */}
            <div className="overflow-y-auto p-6">
              {filteredPhotos.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#B0B0B0]">
                  No photos in this category yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredPhotos.map((photo, idx) => {
                    const isVideo = photo.mediaType === 'video';
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => onOpenLightbox(filteredPhotos, idx)}
                        className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#090B0D] text-left cursor-pointer"
                      >
                        {isVideo ? (
                          <video
                            src={photo.src}
                            muted
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <img
                            src={photo.src}
                            alt={photo.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        )}
                        {isVideo && (
                          <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF8A00] text-[#090B0D] shadow-xl transition-transform group-hover:scale-110">
                              <Play className="h-5 w-5 fill-current ml-0.5" />
                            </span>
                          </span>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3">
                          <span className="inline-block rounded-full bg-[#FF8A00]/20 border border-[#FF8A00]/40 px-2 py-0.5 text-[10px] font-semibold text-[#FFB347]">
                            {isVideo ? `${photo.category} • Video` : photo.category}
                          </span>
                          <p className="mt-1 truncate text-xs font-medium text-white">
                            {photo.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
