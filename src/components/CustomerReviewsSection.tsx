import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RefreshCw,
  Star,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/defaults';
import { fetchGoogleReviews } from '../services/reviews';
import type { GoogleReviewItem, GoogleReviewsResponse } from '../types';

const READ_MORE_THRESHOLD = 145;

const GoogleLogoIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const StarRow: React.FC<{ rating: number; size?: 'sm' | 'md' }> = ({
  rating,
  size = 'sm',
}) => {
  const starClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = rating >= starIndex - 0.25;
        return (
          <Star
            key={starIndex}
            className={`${starClass} ${
              filled
                ? 'fill-[#FF8A00] text-[#FF8A00]'
                : 'fill-transparent text-white/20'
            }`}
          />
        );
      })}
    </div>
  );
};

const ReviewCard: React.FC<{ review: GoogleReviewItem }> = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const isLong = review.text.length > READ_MORE_THRESHOLD;
  const displayedText =
    expanded || !isLong
      ? review.text
      : `${review.text.slice(0, READ_MORE_THRESHOLD).trimEnd()}...`;

  const initials = review.authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#151719] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8A00]/45 hover:shadow-xl hover:shadow-black/50">
      <div>
        {/* Card Header: Profile Photo, Name, Date & Google Mark */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {review.authorPhotoUrl && !avatarFailed ? (
              <img
                src={review.authorPhotoUrl}
                alt={review.authorName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-10 w-10 shrink-0 rounded-full object-cover border border-white/15 bg-[#090B0D]"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FF8A00]/35 bg-[#FF8A00]/15 text-xs font-bold text-[#FFB347]">
                {initials || 'G'}
              </div>
            )}

            <div className="min-w-0">
              {review.authorUrl ? (
                <a
                  href={review.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-sm font-bold text-white hover:text-[#FF8A00] transition-colors"
                >
                  {review.authorName}
                </a>
              ) : (
                <h3 className="truncate text-sm font-bold text-white">
                  {review.authorName}
                </h3>
              )}
              {review.relativeTime && (
                <p className="text-xs text-[#9CA3AF]">{review.relativeTime}</p>
              )}
            </div>
          </div>

          <span
            title="Verified Google Review"
            className="shrink-0 rounded-full bg-white/5 p-1.5 border border-white/10"
          >
            <GoogleLogoIcon className="h-4 w-4" />
          </span>
        </div>

        {/* Orange Star Rating */}
        <div className="mt-3.5">
          <StarRow rating={review.rating} size="sm" />
        </div>

        {/* Review Text */}
        <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] whitespace-pre-line">
          {displayedText || 'Rated PM Drive-In on Google.'}
        </p>
      </div>

      {/* Read More Toggle */}
      <div className="mt-4 pt-1">
        {isLong ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-semibold text-[#FF8A00] hover:text-[#FFB347] transition-colors cursor-pointer"
          >
            {expanded ? 'Show less' : 'Read More'}
          </button>
        ) : (
          <span className="inline-block text-[11px] text-[#71717A]">
            Posted on Google
          </span>
        )}
      </div>
    </article>
  );
};

export const CustomerReviewsSection: React.FC = () => {
  const [data, setData] = useState<GoogleReviewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState<number>(3);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive cards per view: 3 on desktop (>=1024px), 2 on tablet (>=768px), 1 on mobile
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const loadReviews = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const result = await fetchGoogleReviews(signal);
      setData(result);
      setCurrentIndex(0);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to load Google reviews right now.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchGoogleReviews(controller.signal)
      .then((result) => {
        setData(result);
        setCurrentIndex(0);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to load Google reviews right now.'
        );
      })
      .finally(() => {
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const reviews = data?.reviews ?? [];
  const maxIndex = Math.max(0, reviews.length - cardsPerView);
  const clampedIndex = Math.min(currentIndex, maxIndex);
  const totalPages = reviews.length > 0 ? maxIndex + 1 : 0;

  const canPrev = !loading && reviews.length > 0 && clampedIndex > 0;
  const canNext = !loading && reviews.length > 0 && clampedIndex < maxIndex;

  const handlePrev = () => {
    if (!canPrev) return;
    setCurrentIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  };

  const handleNext = () => {
    if (!canNext) return;
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  // Touch / swipe gestures on mobile & tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0]?.clientX ?? null;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const viewAllUrl = data?.googleMapsUrl || BUSINESS_INFO.googleReviewsUrl;
  const writeReviewUrl = BUSINESS_INFO.googleWriteReviewUrl;

  return (
    <section
      id="reviews"
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      aria-labelledby="reviews-heading"
    >
      <div className="rounded-2xl border border-white/10 bg-[#111316] p-5 sm:p-8 shadow-xl shadow-black/40">
        {/* Top Row: Heading + Carousel Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
              CUSTOMER REVIEWS
            </p>
            <h2
              id="reviews-heading"
              className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white"
            >
              What Our Customers Say
            </h2>
            <p className="mt-1.5 text-sm text-[#B0B0B0]">
              Discover what our customers love about PM Drive-In.
            </p>

            {/* Google Branding & Live Overall Rating */}
            <div className="mt-4 inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#151719] px-3.5 py-2">
              <GoogleLogoIcon className="h-5 w-5" />
              <span className="text-sm font-bold text-white">Google Reviews</span>

              {data?.rating !== null && data?.rating !== undefined && (
                <>
                  <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                  <span className="font-display text-sm font-extrabold text-white">
                    {data.rating.toFixed(1)}
                  </span>
                  <StarRow rating={data.rating} size="md" />
                  {data.totalReviewCount !== null && (
                    <span className="text-xs font-medium text-[#B0B0B0]">
                      ({data.totalReviewCount} reviews)
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Left & Right Circular Arrow Buttons (shown when reviews are loaded) */}
          {reviews.length > 0 && (
            <div className="flex items-center gap-2.5 self-start sm:self-end">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canPrev}
                aria-label="Previous review"
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                  canPrev
                    ? 'border-white/20 bg-[#151719] text-white hover:border-[#FF8A00] hover:text-[#FF8A00] cursor-pointer'
                    : 'border-white/10 bg-[#151719]/50 text-white/25 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canNext}
                aria-label="Next review"
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  canNext
                    ? 'bg-gradient-to-r from-[#FF8A00] to-[#FFB347] text-[#090B0D] shadow-md shadow-[#FF8A00]/20 hover:scale-105 cursor-pointer'
                    : 'bg-[#FF8A00]/25 text-[#090B0D]/40 cursor-not-allowed'
                }`}
              >
                <ChevronRight className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>

        {/* Review Cards / Loading Skeletons / Error State */}
        {(loading || errorMsg || reviews.length > 0) && (
          <div className="mt-6">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[0, 1, 2].map((skeleton) => (
                  <div
                    key={skeleton}
                    className={`rounded-xl border border-white/10 bg-[#151719] p-5 space-y-4 animate-pulse ${
                      skeleton === 1
                        ? 'hidden md:block'
                        : skeleton === 2
                          ? 'hidden lg:block'
                          : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white/10" />
                        <div className="space-y-1.5">
                          <div className="h-3.5 w-28 rounded bg-white/10" />
                          <div className="h-2.5 w-20 rounded bg-white/10" />
                        </div>
                      </div>
                      <div className="h-6 w-6 rounded-full bg-white/10" />
                    </div>
                    <div className="h-3.5 w-24 rounded bg-white/10" />
                    <div className="space-y-2">
                      <div className="h-3 w-full rounded bg-white/10" />
                      <div className="h-3 w-5/6 rounded bg-white/10" />
                      <div className="h-3 w-3/4 rounded bg-white/10" />
                    </div>
                  </div>
                ))}
              </div>
            ) : errorMsg ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-red-500/25 bg-[#151719] p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Unable to load live Google reviews
                    </p>
                    <p className="mt-1 text-xs text-[#B0B0B0]">{errorMsg}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => loadReviews()}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-[#090B0D] px-4 py-2 text-xs font-semibold text-white hover:border-[#FF8A00]/60 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            ) : (
              <>
                {/* Horizontal Swipeable Carousel Viewport */}
                <div
                  className="-mx-2 overflow-hidden touch-pan-y"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <div
                    className="flex items-stretch transition-transform duration-500 ease-out"
                    style={{
                      transform: `translateX(-${clampedIndex * (100 / cardsPerView)}%)`,
                    }}
                  >
                    {reviews.map((review) => (
                      <div
                        key={review.id}
                        className="shrink-0 px-2"
                        style={{ width: `${100 / cardsPerView}%` }}
                      >
                        <ReviewCard review={review} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pagination Indicators */}
                {totalPages > 1 && (
                  <div
                    className="mt-5 flex items-center justify-center gap-2"
                    role="tablist"
                    aria-label="Review pages"
                  >
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const isActive = idx === clampedIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Go to review slide ${idx + 1}`}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'w-7 bg-[#FF8A00]'
                              : 'w-2 bg-white/20 hover:bg-white/40'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Two Centered Google Review CTA Buttons (Always Functional) */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={viewAllUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#FF8A00] bg-transparent px-5 py-3 text-sm font-bold text-[#FFB347] transition-all duration-200 hover:bg-[#FF8A00]/12 hover:-translate-y-0.5"
          >
            <ExternalLink className="h-4 w-4 text-[#FF8A00]" />
            <span>View All Google Reviews</span>
          </a>

          <a
            href={writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-5 py-3 text-sm font-bold text-[#090B0D] shadow-lg shadow-[#FF8A00]/20 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5"
          >
            <Star className="h-4 w-4 stroke-[2.4]" />
            <span>Write a Review</span>
          </a>
        </div>
      </div>
    </section>
  );
};
