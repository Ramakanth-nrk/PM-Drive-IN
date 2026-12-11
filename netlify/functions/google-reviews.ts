import { fetchGoogleReviewsFromServer } from '../../server/googleReviewsProxy.ts';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: {
        'Content-Type': 'application/json',
        Allow: 'GET, HEAD',
      },
    });
  }

  try {
    const payload = await fetchGoogleReviewsFromServer(process.env.GOOGLE_PLACES_API_KEY);
    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300, s-maxage=900',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        status: 'error',
        placeId: 'ChIJnxltCgA_zDsRNeQLNqwoJXE',
        placeName: 'PM Drive-In',
        rating: null,
        totalReviewCount: null,
        googleMapsUrl:
          'https://www.google.com/maps/search/?api=1&query=PM+Drive-In+Medak&query_place_id=ChIJnxltCgA_zDsRNeQLNqwoJXE',
        reviews: [],
        message: err instanceof Error ? err.message : 'Unable to fetch Google reviews.',
      }),
      {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
