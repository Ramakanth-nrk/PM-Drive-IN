import { fetchGoogleReviewsFromServer } from '../server/googleReviewsProxy.ts';

export default async function handler(_req: unknown, res: {
  status: (code: number) => { json: (body: unknown) => void };
  setHeader: (name: string, value: string) => void;
}) {
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
  try {
    const payload = await fetchGoogleReviewsFromServer(process.env.GOOGLE_PLACES_API_KEY);
    res.status(200).json(payload);
  } catch (err) {
    res.status(502).json({
      status: 'error',
      placeId: 'ChIJnxltCgA_zDsRNeQLNqwoJXE',
      placeName: 'PM Drive-In',
      rating: null,
      totalReviewCount: null,
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=PM+Drive-In+Medak&query_place_id=ChIJnxltCgA_zDsRNeQLNqwoJXE',
      reviews: [],
      message: err instanceof Error ? err.message : 'Unable to load Google reviews.',
    });
  }
}
