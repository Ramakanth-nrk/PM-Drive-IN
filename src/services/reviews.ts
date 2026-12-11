import { BUSINESS_INFO } from '../data/defaults';
import type { GoogleReviewItem, GoogleReviewsResponse } from '../types';

/**
 * Fetches live Google reviews through the server-side proxy (`/api/google-reviews`)
 * or an optional compliant review widget JSON endpoint (`VITE_GOOGLE_REVIEWS_WIDGET_URL`).
 * Never exposes Google Places API keys in client code and never returns dummy reviews.
 */
export async function fetchGoogleReviews(signal?: AbortSignal): Promise<GoogleReviewsResponse> {
  const customWidgetUrl = import.meta.env.VITE_GOOGLE_REVIEWS_WIDGET_URL as string | undefined;
  const endpoint = customWidgetUrl?.trim() || '/api/google-reviews';

  const response = await fetch(endpoint, {
    signal,
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch Google reviews (${response.status})`);
  }

  const raw = (await response.json()) as Partial<GoogleReviewsResponse> & {
    reviews?: Array<Partial<GoogleReviewItem>>;
  };

  const normalizedReviews: GoogleReviewItem[] = (raw.reviews ?? [])
    .filter((item) => Boolean(item.authorName))
    .map((item, idx) => ({
      id: item.id || `review-${idx}`,
      authorName: item.authorName || 'Google User',
      authorPhotoUrl: item.authorPhotoUrl || '',
      authorUrl: item.authorUrl,
      rating: typeof item.rating === 'number' ? item.rating : 5,
      relativeTime: item.relativeTime || '',
      publishTime: item.publishTime,
      text: item.text || '',
    }));

  const status: GoogleReviewsResponse['status'] =
    raw.status ?? (normalizedReviews.length > 0 ? 'ok' : 'empty');

  return {
    status,
    placeId: raw.placeId || BUSINESS_INFO.googlePlaceId,
    placeName: raw.placeName || BUSINESS_INFO.name,
    rating: typeof raw.rating === 'number' ? raw.rating : null,
    totalReviewCount:
      typeof raw.totalReviewCount === 'number' ? raw.totalReviewCount : null,
    googleMapsUrl: raw.googleMapsUrl || BUSINESS_INFO.googleReviewsUrl,
    reviews: normalizedReviews,
    message: raw.message,
  };
}
