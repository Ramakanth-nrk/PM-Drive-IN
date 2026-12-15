export type MediaSlotKey =
  | 'hero'
  | 'boxCricket'
  | 'beachVolleyball'
  | 'poolTable'
  | 'foodCourt';

export type GameId = 'box-cricket' | 'beach-volleyball' | '8-ball-pool';

export interface GameConfig {
  id: GameId;
  slotKey: Extract<MediaSlotKey, 'boxCricket' | 'beachVolleyball' | 'poolTable'>;
  name: string;
  description: string;
  pricePerHour: number;
  unitLabel: string;
  badgeIcon: 'cricket' | 'volleyball' | 'pool';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Venue' | 'Cricket' | 'Volleyball' | 'Pool' | 'Food Court';
  mediaType?: 'image' | 'video';
  videoBlob?: Blob;
  isCustom: boolean;
  createdAt: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  available: boolean;
  isPlaceholder?: boolean;
}

export interface SiteMediaMap {
  hero: string | null;
  boxCricket: string | null;
  beachVolleyball: string | null;
  poolTable: string | null;
  foodCourt: string | null;
}

export interface BookingFormState {
  customerName: string;
  mobileNumber: string;
  gameId: GameId;
  bookingDate: string;
  preferredTime: string;
  durationHours: number;
}

export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorPhotoUrl: string;
  authorUrl?: string;
  rating: number;
  relativeTime: string;
  publishTime?: string;
  text: string;
}

export interface GoogleReviewsResponse {
  status: 'ok' | 'unconfigured' | 'empty' | 'error';
  placeId: string;
  placeName: string;
  rating: number | null;
  totalReviewCount: number | null;
  googleMapsUrl: string;
  reviews: GoogleReviewItem[];
  message?: string;
}

export interface ProprietorProfile {
  photo: string;
  name: string;
  designation: string;
  location: string;
}

export interface ProprietorConfig {
  sectionLabel: string;
  heading: string;
  message: string;
  photo: string;
  name: string;
  designation: string;
  location: string;
  proprietors?: ProprietorProfile[];
}

