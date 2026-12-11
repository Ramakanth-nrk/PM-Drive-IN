import type { Plugin } from 'vite';
import { loadEnv } from 'vite';

const PLACE_ID = 'ChIJnxltCgA_zDsRNeQLNqwoJXE';
const GOOGLE_REVIEWS_URL = `https://www.google.com/maps/search/?api=1&query=PM+Drive-In+Medak&query_place_id=${PLACE_ID}`;
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedPayload {
  expiresAt: number;
  body: unknown;
}

let cachedResponse: CachedPayload | null = null;

interface GooglePlacesV1Review {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  publishTime?: string;
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

interface GooglePlacesV1Response {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlacesV1Review[];
}

export async function fetchGoogleReviewsFromServer(apiKey?: string) {
  if (!apiKey || !apiKey.trim()) {
    return {
      status: 'unconfigured' as const,
      placeId: PLACE_ID,
      placeName: 'PM Drive-In',
      rating: null,
      totalReviewCount: null,
      googleMapsUrl: GOOGLE_REVIEWS_URL,
      reviews: [],
      message:
        'Connect GOOGLE_PLACES_API_KEY on the server (or set VITE_GOOGLE_REVIEWS_WIDGET_URL) to stream live Google reviews.',
    };
  }

  if (cachedResponse && cachedResponse.expiresAt > Date.now()) {
    return cachedResponse.body;
  }

  const endpoint = `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`;
  const response = await fetch(endpoint, {
    headers: {
      'X-Goog-Api-Key': apiKey.trim(),
      'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
    },
  });

  if (!response.ok) {
    throw new Error(`Google Places API returned HTTP ${response.status}`);
  }

  const data = (await response.json()) as GooglePlacesV1Response;
  const reviews = (data.reviews ?? [])
    .filter((r) => Boolean(r.authorAttribution?.displayName))
    .map((r, index) => ({
      id: r.name || `google-review-${index}`,
      authorName: r.authorAttribution?.displayName || 'Google Reviewer',
      authorPhotoUrl: r.authorAttribution?.photoUri || '',
      authorUrl: r.authorAttribution?.uri,
      rating: typeof r.rating === 'number' ? r.rating : 5,
      relativeTime: r.relativePublishTimeDescription || '',
      publishTime: r.publishTime,
      text: r.text?.text || r.originalText?.text || '',
    }));

  const payload = {
    status: reviews.length > 0 ? ('ok' as const) : ('empty' as const),
    placeId: PLACE_ID,
    placeName: data.displayName?.text || 'PM Drive-In',
    rating: typeof data.rating === 'number' ? data.rating : null,
    totalReviewCount: typeof data.userRatingCount === 'number' ? data.userRatingCount : null,
    googleMapsUrl: data.googleMapsUri || GOOGLE_REVIEWS_URL,
    reviews,
  };

  cachedResponse = {
    expiresAt: Date.now() + CACHE_TTL_MS,
    body: payload,
  };

  return payload;
}

export function googleReviewsProxyPlugin(): Plugin {
  let serverApiKey = '';

  return {
    name: 'pm-drive-in-google-reviews-proxy',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, '');
      serverApiKey = env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_PLACES_API_KEY || '';
    },
    configureServer(server) {
      server.middlewares.use('/api/google-reviews', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'public, max-age=300');
        try {
          const payload = await fetchGoogleReviewsFromServer(serverApiKey);
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (err) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              status: 'error',
              placeId: PLACE_ID,
              placeName: 'PM Drive-In',
              rating: null,
              totalReviewCount: null,
              googleMapsUrl: GOOGLE_REVIEWS_URL,
              reviews: [],
              message: err instanceof Error ? err.message : 'Unable to fetch Google reviews.',
            })
          );
        }
      });
    },
  };
}
