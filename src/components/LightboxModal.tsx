import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../types';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = currentIndex !== null && photos.length > 0;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;

  const photo = photos[currentIndex];
  const handlePrev = () => onNavigate((currentIndex - 1 + photos.length) % photos.length);
  const handleNext = () => onNavigate((currentIndex + 1) % photos.length);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10 rounded-full border border-white/15 bg-[#151719] p-2.5 text-white hover:border-[#FF8A00] hover:text-[#FF8A00] transition-colors cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Previous Button */}
      {photos.length > 1 && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous photo"
          className="absolute left-3 sm:left-6 z-10 rounded-full border border-white/15 bg-[#151719]/90 p-3 text-white hover:border-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#090B0D] transition-all cursor-pointer"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      {/* Main Media Frame */}
      <div className="relative max-w-5xl w-full flex flex-col items-center">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#090B0D] shadow-2xl max-h-[75vh] w-full flex items-center justify-center">
          {photo.mediaType === 'video' ? (
            <video
              key={photo.id}
              src={photo.src}
              controls
              autoPlay
              playsInline
              className="max-h-[75vh] w-auto max-w-full"
            />
          ) : (
            <img
              src={photo.src}
              alt={photo.title}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
          )}
        </div>

        <div className="mt-4 flex w-full items-center justify-between gap-4 px-2">
          <div>
            <span className="inline-block rounded-full border border-[#FF8A00]/40 bg-[#FF8A00]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFB347]">
              {photo.mediaType === 'video' ? `${photo.category} • Video` : photo.category}
            </span>
            <p className="mt-1 text-sm sm:text-base font-semibold text-white">{photo.title}</p>
          </div>
          <span className="shrink-0 rounded-full border border-white/10 bg-[#151719] px-3 py-1 text-xs font-medium text-[#B0B0B0]">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>
      </div>

      {/* Next Button */}
      {photos.length > 1 && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next photo"
          className="absolute right-3 sm:right-6 z-10 rounded-full border border-white/15 bg-[#151719]/90 p-3 text-white hover:border-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#090B0D] transition-all cursor-pointer"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};
