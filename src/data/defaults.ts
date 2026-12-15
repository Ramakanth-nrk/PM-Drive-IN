import type {
  GameConfig,
  GalleryPhoto,
  MenuItem,
  ProprietorConfig,
  SiteMediaMap,
} from '../types';

export const BUSINESS_INFO = {
  name: 'PM Drive-In',
  fullTitle: 'PM Drive-In – Eat & Play',
  tagline: 'Play • Eat',
  footerTagline: 'Eat • Play',
  eyebrow: 'SPORTS • FOOD • ENTERTAINMENT',
  heroDescription:
    'Your ultimate destination in Medak for sports, food and unforgettable hangouts with friends, family and teams.',
  aboutDescription:
    'PM Drive-In is a one-stop destination where sports, food and entertainment come together. Whether you’re looking for an exciting game with friends, a relaxed evening with family, or delicious food after the game, PM Drive-In has something for everyone.',
  address: 'Street Number 3, AP Housing Board Colony, Medak, Telangana 502110',
  shortLocation: 'PM Drive-In, Medak',
  displayPhone: '+91 9581464133',
  formattedPhone: '95814 64133',
  callHref: 'tel:+919581464133',
  callDisplay: '+91 9581464133',
  secondaryPhoneDisplay: '+91 7569966827',
  secondaryPhoneFormatted: '75699 66827',
  secondaryPhoneHref: 'tel:+917569966827',
  whatsappNumber: '919581464133',
  whatsappDisplay: '+91 95814 64133',
  whatsappDefaultMessage:
    'Hi PM Drive-In! I would like to know more about your games and facilities.',
  whatsappUrl: 'https://wa.me/919581464133',
  whatsappChatUrl:
    'https://wa.me/919581464133?text=Hi%20PM%20Drive-In!%20I%20would%20like%20to%20know%20more%20about%20your%20games%20and%20facilities.',
  instagramHandle: '@pmdrivein',
  instagramUrl: 'https://www.instagram.com/pmdrivein/',
  directionsUrl: 'https://maps.app.goo.gl/gwTHZw8FagL5fJZn8?g_st=iw',
  googlePlaceId: 'ChIJnxltCgA_zDsRNeQLNqwoJXE',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=PM+Drive-In+Medak&query_place_id=ChIJnxltCgA_zDsRNeQLNqwoJXE',
  googleWriteReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJnxltCgA_zDsRNeQLNqwoJXE',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=PM+Drive-In,+AP+Housing+Board+Colony,+Medak,+Telangana+502110&output=embed',
};

export const DEFAULT_MEDIA: Record<keyof SiteMediaMap, string> = {
  hero: '/images/hero-venue.jpg',
  boxCricket: '/images/box-cricket.jpg',
  beachVolleyball: '/images/beach-volleyball.jpg',
  poolTable: '/images/pool-table.jpg',
  foodCourt: '/images/food-court.jpg',
};

export const GAMES: GameConfig[] = [
  {
    id: 'box-cricket',
    slotKey: 'boxCricket',
    name: 'Box Cricket',
    description: 'Perfect for friendly matches, team practice and tournaments.',
    pricePerHour: 500,
    unitLabel: '/ hour',
    badgeIcon: 'cricket',
  },
  {
    id: 'beach-volleyball',
    slotKey: 'beachVolleyball',
    name: 'Beach Volleyball',
    description: 'Enjoy a fun and energetic game with your friends.',
    pricePerHour: 500,
    unitLabel: '/ hour',
    badgeIcon: 'volleyball',
  },
  {
    id: '8-ball-pool',
    slotKey: 'poolTable',
    name: '8 Ball Pool',
    description: 'Relax, compete and show your skill at the pool table.',
    pricePerHour: 200,
    unitLabel: '/ hour',
    badgeIcon: 'pool',
  },
];

export const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'real-venue-courtyard',
    src: '/images/gallery/venue-night-courtyard.jpg',
    title: 'PM Drive-In Night Courtyard & Box Cricket Turf',
    category: 'Venue',
    mediaType: 'image',
    isCustom: false,
    createdAt: 10,
  },
  {
    id: 'real-snooker-pool',
    src: '/images/gallery/snooker-pool-lounge.jpg',
    title: '8 Ball Pool & Snooker Lounge',
    category: 'Pool',
    mediaType: 'image',
    isCustom: false,
    createdAt: 9,
  },
  {
    id: 'real-outdoor-screening',
    src: '/images/gallery/outdoor-screening-night.jpg',
    title: 'Outdoor Movie Screening & Night Courts',
    category: 'Venue',
    mediaType: 'image',
    isCustom: false,
    createdAt: 8,
  },
  {
    id: 'real-bonfire-seating',
    src: '/images/gallery/bonfire-seating-night.jpg',
    title: 'Bonfire Hangout & Evening Food Court Seating',
    category: 'Food Court',
    mediaType: 'image',
    isCustom: false,
    createdAt: 7,
  },
  {
    id: 'real-signage',
    src: '/images/gallery/pm-drive-in-signage.jpg',
    title: 'PM Drive-In Eat & Play',
    category: 'Venue',
    mediaType: 'image',
    isCustom: false,
    createdAt: 6,
  },
  {
    id: 'real-tournament',
    src: '/images/gallery/tournament-celebration.jpg',
    title: 'Sambaralu PM Drive-In Season-1 Tournament',
    category: 'Cricket',
    mediaType: 'image',
    isCustom: false,
    createdAt: 5,
  },
  {
    id: 'real-sambaralu-event',
    src: '/images/gallery/sambaralu-event-crowd.jpg',
    title: 'Community Events & Celebrations at PM Drive-In',
    category: 'Venue',
    mediaType: 'image',
    isCustom: false,
    createdAt: 4,
  },
  {
    id: 'default-volleyball',
    src: DEFAULT_MEDIA.beachVolleyball,
    title: 'Night Beach Volleyball Sand Court',
    category: 'Volleyball',
    mediaType: 'image',
    isCustom: false,
    createdAt: 3,
  },
  {
    id: 'default-food',
    src: DEFAULT_MEDIA.foodCourt,
    title: 'Food Court Bites & Refreshments',
    category: 'Food Court',
    mediaType: 'image',
    isCustom: false,
    createdAt: 2,
  },
  {
    id: 'default-cricket',
    src: DEFAULT_MEDIA.boxCricket,
    title: 'Box Cricket Arena Under Floodlights',
    category: 'Cricket',
    mediaType: 'image',
    isCustom: false,
    createdAt: 1,
  },
];

// Editable menu placeholders (no invented food items or prices; editable in /admin)
export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: 'placeholder-snacks',
    name: 'Snacks & Starters (Editable Placeholder)',
    category: 'Snacks & Starters',
    description: 'Add your freshly prepared snacks and starters from the Admin Menu Manager.',
    price: 'Editable in Admin',
    available: true,
    isPlaceholder: true,
  },
  {
    id: 'placeholder-mains',
    name: 'Meals & Combos (Editable Placeholder)',
    category: 'Meals & Combos',
    description: 'Update this section with your signature food court plates, wraps, or combos.',
    price: 'Editable in Admin',
    available: true,
    isPlaceholder: true,
  },
  {
    id: 'placeholder-drinks',
    name: 'Beverages & Refreshments (Editable Placeholder)',
    category: 'Beverages & Refreshments',
    description: 'Configure cold drinks, mocktails, shakes, and post-game coolers in Admin.',
    price: 'Editable in Admin',
    available: true,
    isPlaceholder: true,
  },
];

export const TIME_SLOTS = [
  '06:00 AM',
  '07:00 AM',
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
  '09:00 PM',
  '10:00 PM',
  '11:00 PM',
];

// Editable Proprietor's Message configuration (message treated as draft for proprietor approval)
export const PROPRIETOR_CONFIG: ProprietorConfig = {
  sectionLabel: 'A MESSAGE FROM OUR FOUNDERS',
  heading: 'The Vision Behind PM Drive-In',
  message:
    "PM Drive-In is more than just a place to play and eat. It's a place to connect, celebrate and create lasting memories with your loved ones. Our vision is to bring sports, food and entertainment together, creating a welcoming destination for everyone in Medak.",
  photo: '/images/proprietor.jpg',
  name: 'Gaddam Saketh Guptha',
  designation: 'Proprietor, PM Drive-In',
  location: 'Medak, Telangana',
  proprietors: [
    {
      photo: '/images/proprietor.jpg',
      name: 'Gaddam Saketh Guptha',
      designation: 'FOUNDER, PM Drive-In',
      location: 'Medak, Telangana',
    },
    {
      photo: '/images/proprietor-dhanush.jpg',
      name: 'Gaddam Dhanush Guptha',
      designation: 'CO-FOUNDER, PM Drive-In',
      location: 'Medak, Telangana',
    },
  ],
};

