import heroCoastImg from '../assets/hero-coast.jpg';
import santoriniImg from '../assets/dest-santorini.jpg';
import maldivesImg from '../assets/dest-maldives.jpg';
import swissAlpsImg from '../assets/dest-swiss-alps.jpg';
import baliImg from '../assets/dest-bali.jpg';
import parisImg from '../assets/dest-paris.jpg';

export const HERO_IMAGE = heroCoastImg;

export const DESTINATIONS = [
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    category: 'Beach',
    tagline: 'Iconic cliffside sunsets over the azure Aegean Sea',
    description:
      'Perched atop volcanic cliffs in the Cyclades, Santorini blends crisp whitewashed architecture, sapphire-domed churches, and dramatic caldera vistas with world-class Mediterranean gastronomy.',
    rating: 4.9,
    reviews: 1248,
    priceFrom: 1180,
    recommendedDays: 5,
    bestTime: 'May – October',
    currency: 'EUR (€)',
    language: 'Greek / English',
    image: santoriniImg,
    featured: true,
    highlights: [
      'Oia cliffside sunset promenade',
      'Private caldera catamaran cruise',
      'Volcanic vineyard wine tasting',
      'Red Beach & Akrotiri ruins',
    ],
    dailyBudget: { budget: 140, moderate: 260, luxury: 540 },
    climate: '24°C Sunny',
    flightEstimate: '$680',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Indian Ocean',
    region: 'Asia',
    category: 'Luxury',
    tagline: 'Overwater villas above crystal-clear turquoise lagoons',
    description:
      'A sanctuary of serene coral atolls where powdery white sandbars meet shimmering sapphire waters. Ideal for restorative luxury escapes, vibrant reef diving, and candlelit oceanfront dining.',
    rating: 4.95,
    reviews: 982,
    priceFrom: 1890,
    recommendedDays: 6,
    bestTime: 'November – April',
    currency: 'MVR / USD',
    language: 'Dhivehi / English',
    image: maldivesImg,
    featured: true,
    highlights: [
      'Overwater pool villa with lagoon access',
      'Manta ray & coral garden snorkeling',
      'Sunset dolphin cruise',
      'Underwater gourmet dining experience',
    ],
    dailyBudget: { budget: 240, moderate: 440, luxury: 920 },
    climate: '29°C Tropical',
    flightEstimate: '$960',
  },
  {
    id: 'swiss-alps',
    name: 'Interlaken & Alps',
    country: 'Switzerland',
    region: 'Europe',
    category: 'Mountain',
    tagline: 'Snow-capped peaks, glacier lakes, and scenic rail routes',
    description:
      'Nestled between Lake Thun and Lake Brienz beneath the towering Jungfrau massif, this alpine wonderland delivers emerald valleys, cascading waterfalls, crisp mountain air, and iconic Swiss hospitality.',
    rating: 4.88,
    reviews: 864,
    priceFrom: 1420,
    recommendedDays: 6,
    bestTime: 'June – September / Dec – Mar',
    currency: 'CHF',
    language: 'German / English',
    image: swissAlpsImg,
    featured: true,
    highlights: [
      'Jungfraujoch Top of Europe railway',
      'Lauterbrunnen 72 waterfalls valley',
      'Lake Brienz emerald boat cruise',
      'Paragliding over alpine meadows',
    ],
    dailyBudget: { budget: 190, moderate: 340, luxury: 680 },
    climate: '14°C Crisp',
    flightEstimate: '$740',
  },
  {
    id: 'bali',
    name: 'Ubud & Bali',
    country: 'Indonesia',
    region: 'Asia',
    category: 'Nature',
    tagline: 'Emerald rice terraces, sacred temples, and serene retreats',
    description:
      'From misty highlands and tiered emerald rice paddies in Ubud to dramatic coastal cliffs and holistic wellness sanctuaries, Bali seamlessly balances rich spiritual heritage with tranquil island charm.',
    rating: 4.84,
    reviews: 1630,
    priceFrom: 820,
    recommendedDays: 7,
    bestTime: 'April – October',
    currency: 'IDR',
    language: 'Indonesian / English',
    image: baliImg,
    featured: true,
    highlights: [
      'Tegallalang sunrise rice terraces',
      'Sacred Tirta Empul water temple',
      'Balinese wellness spa ritual',
      'Uluwatu cliffside coastal sunset',
    ],
    dailyBudget: { budget: 75, moderate: 160, luxury: 380 },
    climate: '27°C Warm',
    flightEstimate: '$790',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    category: 'City',
    tagline: 'Timeless elegance, riverside boulevards, and iconic art',
    description:
      'The City of Light invites travelers to wander limestone Haussmann avenues, admire masterpieces along the Seine, linger in sunlit cafés, and experience unrivaled culinary and architectural artistry.',
    rating: 4.86,
    reviews: 2140,
    priceFrom: 1290,
    recommendedDays: 5,
    bestTime: 'April – June / Sep – Oct',
    currency: 'EUR (€)',
    language: 'French / English',
    image: parisImg,
    featured: true,
    highlights: [
      'Eiffel Tower golden hour & Seine cruise',
      'Louvre & Musée d’Orsay art tour',
      'Montmartre historic walking trail',
      'Le Marais patisserie tasting',
    ],
    dailyBudget: { budget: 155, moderate: 290, luxury: 610 },
    climate: '19°C Mild',
    flightEstimate: '$620',
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Europe',
    category: 'Beach',
    tagline: 'Pastel cliffside villages and sunlit Tyrrhenian waters',
    description:
      'A dramatic ribbon of Mediterranean coastline where lemon groves tumble toward cobalt seas, connecting Positano, Ravello, and Amalfi with timeless Italian elegance and breathtaking sea views.',
    rating: 4.91,
    reviews: 1094,
    priceFrom: 1360,
    recommendedDays: 5,
    bestTime: 'May – September',
    currency: 'EUR (€)',
    language: 'Italian / English',
    image: heroCoastImg,
    featured: true,
    highlights: [
      'Scenic Positano to Ravello cliff drive',
      'Private Capri & Blue Grotto day boat',
      'Coastal lemon grove cooking class',
      'Villa Cimbrone infinity terrace',
    ],
    dailyBudget: { budget: 170, moderate: 310, luxury: 640 },
    climate: '25°C Sunny',
    flightEstimate: '$710',
  },
];

// ---------- Extra destinations ----------
// Sample data: prices, ratings and review counts are placeholders.
const place = (id, name, country, region, category, rating, reviews, priceFrom, days, bestTime, climate, currency, language, [budget, moderate, luxury], flight, tagline, description, highlights) => ({
  id, name, country, region, category, rating, reviews, priceFrom,
  recommendedDays: days, bestTime, climate, currency, language,
  dailyBudget: { budget, moderate, luxury },
  flightEstimate: flight, tagline, description, highlights,
});

const EXTRA_DESTINATIONS = [
  // Beach
  place('phuket', 'Phuket', 'Thailand', 'Asia', 'Beach', 4.7, 1820, 690, 5, 'November – April', 'Tropical', 'THB', 'Thai', [45, 110, 280], '$350',
    'Palm-lined beaches and limestone islands', 'Thailand’s largest island, known for warm water, island hopping and lively night markets.',
    ['Phi Phi island tour', 'Old Phuket Town', 'Big Buddha viewpoint', 'Kata Beach']),
  place('goa', 'Goa', 'India', 'Asia', 'Beach', 4.6, 2410, 320, 4, 'November – February', 'Tropical', 'INR', 'Konkani, English', [30, 75, 200], '$90',
    'Golden sands, seafood and Portuguese heritage', 'A relaxed coastal state with beaches, old churches, spice farms and beach shacks.',
    ['Palolem Beach', 'Old Goa churches', 'Dudhsagar Falls', 'Fontainhas walk']),

  // Mountain
  place('manali', 'Manali', 'India', 'Asia', 'Mountain', 4.7, 1960, 290, 5, 'March – June / Dec – Jan', 'Cool alpine', 'INR', 'Hindi', [25, 60, 160], '$110',
    'Snow peaks, pine valleys and mountain cafés', 'A Himalayan town popular for trekking, snow sports and scenic drives.',
    ['Solang Valley', 'Atal Tunnel', 'Hadimba Temple', 'Old Manali']),
  place('banff', 'Banff', 'Canada', 'North America', 'Mountain', 4.9, 1540, 1350, 6, 'June – September', 'Cool alpine', 'CAD', 'English, French', [90, 190, 450], '$1,100',
    'Turquoise lakes beneath the Rockies', 'Canada’s first national park, with glacier-fed lakes, wildlife and hiking trails.',
    ['Lake Louise', 'Moraine Lake', 'Banff Gondola', 'Icefields Parkway']),

  // City
  place('tokyo', 'Tokyo', 'Japan', 'Asia', 'City', 4.9, 3120, 1100, 6, 'March – May / Oct – Nov', 'Temperate', 'JPY', 'Japanese', [70, 160, 420], '$750',
    'Neon districts, quiet shrines and great food', 'A huge, efficient city where old temples sit beside modern towers.',
    ['Shibuya Crossing', 'Senso-ji Temple', 'Tsukiji Outer Market', 'Meiji Shrine']),
  place('singapore', 'Singapore', 'Singapore', 'Asia', 'City', 4.8, 2680, 780, 4, 'February – April', 'Tropical', 'SGD', 'English, Tamil', [70, 150, 380], '$280',
    'Garden city with skyline views and hawker food', 'A clean, compact city-state that is easy to explore by metro.',
    ['Gardens by the Bay', 'Marina Bay Sands', 'Sentosa Island', 'Little India']),

  // Nature
  place('munnar', 'Munnar', 'India', 'Asia', 'Nature', 4.7, 1730, 260, 3, 'September – March', 'Cool and misty', 'INR', 'Malayalam, Tamil', [25, 55, 140], '$80',
    'Rolling tea gardens and misty hills', 'A Kerala hill station surrounded by tea estates, waterfalls and wildlife.',
    ['Tea Museum', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station']),
  place('queenstown', 'Queenstown', 'New Zealand', 'Oceania', 'Nature', 4.9, 1410, 1580, 6, 'December – February', 'Temperate', 'NZD', 'English', [85, 180, 430], '$1,200',
    'Lakes, fjords and outdoor adventure', 'A lakeside town that is a base for hiking, bungee jumping and Milford Sound.',
    ['Milford Sound', 'Lake Wakatipu', 'Skyline Gondola', 'Glenorchy drive']),

  // Luxury
  place('dubai', 'Dubai', 'UAE', 'Asia', 'Luxury', 4.8, 2890, 950, 5, 'November – March', 'Desert', 'AED', 'Arabic, English', [80, 200, 600], '$350',
    'Skyscrapers, desert safaris and five-star stays', 'A modern city famous for luxury hotels, shopping and desert experiences.',
    ['Burj Khalifa', 'Desert safari', 'Dubai Marina', 'Museum of the Future']),
  place('bora-bora', 'Bora Bora', 'French Polynesia', 'South Pacific', 'Luxury', 5.0, 870, 2650, 6, 'May – October', 'Tropical', 'XPF', 'French, Tahitian', [200, 450, 1100], '$2,000',
    'Overwater bungalows around a blue lagoon', 'A small Pacific island ringed by reef, loved by honeymooners.',
    ['Lagoon cruise', 'Mount Otemanu', 'Matira Beach', 'Coral garden snorkeling']),
];

const CATEGORY_IMAGES = {
  Beach: santoriniImg,
  Luxury: maldivesImg,
  Mountain: swissAlpsImg,
  Nature: baliImg,
  City: parisImg,
};

DESTINATIONS.push(
  ...EXTRA_DESTINATIONS.map((p) => ({ ...p, image: CATEGORY_IMAGES[p.category], featured: false }))
);

export const HOTELS = [
  {
    id: 'hotel-aegean-blue',
    name: 'Azure Cliff Suites & Spa',
    destinationId: 'santorini',
    location: 'Oia, Santorini',
    type: 'Boutique Resort',
    rating: 4.9,
    reviews: 412,
    pricePerNight: 420,
    stars: 5,
    image: santoriniImg,
    featured: true,
    amenities: ['Infinity Pool', 'Ocean View', 'Free Breakfast', 'Spa', 'Airport Transfer'],
    description: 'Sculpted whitewashed caldera suites with heated plunge pools and panoramic Aegean sunset terraces.',
  },
  {
    id: 'hotel-lagoon-haven',
    name: 'Coralia Overwater Retreat',
    destinationId: 'maldives',
    location: 'Baa Atoll, Maldives',
    type: 'Overwater Villa',
    rating: 4.96,
    reviews: 328,
    pricePerNight: 690,
    stars: 5,
    image: maldivesImg,
    featured: true,
    amenities: ['Private Pool', 'Lagoon Access', 'All-Inclusive', 'Spa', 'Snorkeling'],
    description: 'Airy wooden villas floating above a protected turquoise lagoon with direct reef stairs and butler service.',
  },
  {
    id: 'hotel-alpine-crest',
    name: 'Belvedere Alpine Lodge',
    destinationId: 'swiss-alps',
    location: 'Interlaken, Switzerland',
    type: 'Mountain Lodge',
    rating: 4.88,
    reviews: 274,
    pricePerNight: 360,
    stars: 5,
    image: swissAlpsImg,
    featured: true,
    amenities: ['Heated Pool', 'Mountain View', 'Free Breakfast', 'Spa', 'Free Wi-Fi'],
    description: 'Contemporary glass-and-timber retreat offering front-row Jungfrau peak views and a thermal alpine spa.',
  },
  {
    id: 'hotel-emerald-ubud',
    name: 'Terrace Sanctuary Villas',
    destinationId: 'bali',
    location: 'Ubud, Bali',
    type: 'Eco Resort',
    rating: 4.85,
    reviews: 519,
    pricePerNight: 215,
    stars: 4,
    image: baliImg,
    featured: true,
    amenities: ['Infinity Pool', 'Yoga Deck', 'Free Breakfast', 'Spa', 'Free Wi-Fi'],
    description: 'Tranquil private pool villas tucked inside tiered rice fields with daily holistic wellness sessions.',
  },
  {
    id: 'hotel-seine-grand',
    name: 'Hôtel Lumière Rive Gauche',
    destinationId: 'paris',
    location: '7th Arrondissement, Paris',
    type: 'City Luxury',
    rating: 4.87,
    reviews: 390,
    pricePerNight: 395,
    stars: 5,
    image: parisImg,
    featured: false,
    amenities: ['Eiffel View', 'Concierge', 'Fine Dining', 'Free Wi-Fi', 'Fitness'],
    description: 'Refined Parisian townhouse suites steps from the Seine with sunlit balconies overlooking the Eiffel Tower.',
  },
  {
    id: 'hotel-amalfi-vista',
    name: 'Villa Mare Horizon',
    destinationId: 'amalfi',
    location: 'Positano, Amalfi Coast',
    type: 'Coastal Hotel',
    rating: 4.92,
    reviews: 286,
    pricePerNight: 460,
    stars: 5,
    image: heroCoastImg,
    featured: false,
    amenities: ['Cliffside Pool', 'Sea View', 'Free Breakfast', 'Private Boat', 'Terrace Bar'],
    description: 'Sun-drenched Mediterranean sanctuary perched above cobalt waters with private yacht departures.',
  },
];

// Sample hotels for the extra destinations
[
  ['phuket', 'Andaman Palm Resort', 'Beach Resort', 140, 4],
  ['goa', 'Casa Palolem Shores', 'Beach Resort', 95, 4],
  ['manali', 'Pinewood Valley Lodge', 'Mountain Lodge', 70, 4],
  ['banff', 'Rockies Summit Lodge', 'Mountain Lodge', 320, 5],
  ['tokyo', 'Shinjuku Sky Hotel', 'City Hotel', 210, 4],
  ['singapore', 'Marina Garden Suites', 'City Hotel', 240, 5],
  ['munnar', 'Tea Mist Retreat', 'Eco Resort', 65, 4],
  ['queenstown', 'Lakeview Fern Lodge', 'Eco Resort', 260, 4],
  ['dubai', 'Golden Dune Grand', 'City Luxury', 380, 5],
  ['bora-bora', 'Blue Lagoon Villas', 'Overwater Villa', 850, 5],
].forEach(([destinationId, name, type, pricePerNight, stars]) => {
  const d = DESTINATIONS.find((x) => x.id === destinationId);
  HOTELS.push({
    id: `hotel-${destinationId}`,
    name,
    destinationId,
    location: `${d.name}, ${d.country}`,
    type,
    rating: d.rating,
    reviews: 200,
    pricePerNight,
    stars,
    image: d.image,
    featured: false,
    amenities: ['Free Wi-Fi', 'Free Breakfast', 'Pool', 'Airport Transfer'],
    description: `A comfortable ${type.toLowerCase()} for exploring ${d.name}.`,
  });
});

export const ACTIVITIES = [
  {
    id: 'act-catamaran',
    title: 'Sunset Caldera Catamaran Cruise',
    destinationId: 'santorini',
    location: 'Santorini, Greece',
    category: 'Cruises',
    duration: '5 hours',
    rating: 4.95,
    reviews: 612,
    price: 145,
    image: santoriniImg,
    description: 'Sail past volcanic islands, swim in warm mineral springs, and dine onboard as the sky turns amber.',
  },
  {
    id: 'act-reef-dive',
    title: 'Coral Garden Snorkel & Dolphin Safari',
    destinationId: 'maldives',
    location: 'Baa Atoll, Maldives',
    category: 'Adventure',
    duration: '3.5 hours',
    rating: 4.92,
    reviews: 405,
    price: 185,
    image: maldivesImg,
    description: 'Guided marine biologist excursion across crystal reefs followed by a twilight dolphin spotting cruise.',
  },
  {
    id: 'act-alpine-rail',
    title: 'Jungfraujoch Scenic Glacier Rail Pass',
    destinationId: 'swiss-alps',
    location: 'Interlaken, Switzerland',
    category: 'Sightseeing',
    duration: 'Full day',
    rating: 4.9,
    reviews: 528,
    price: 210,
    image: swissAlpsImg,
    description: 'Ascend to Europe’s highest railway station through dramatic alpine tunnels and panoramic ice terraces.',
  },
  {
    id: 'act-rice-wellness',
    title: 'Sunrise Rice Terrace Walk & Spa Ritual',
    destinationId: 'bali',
    location: 'Ubud, Bali',
    category: 'Wellness',
    duration: '4 hours',
    rating: 4.86,
    reviews: 734,
    price: 78,
    image: baliImg,
    description: 'Quiet morning stroll through golden emerald paddies followed by a traditional herbal flower bath.',
  },
  {
    id: 'act-seine-dining',
    title: 'Louvre Guided Tour & Seine Cruise',
    destinationId: 'paris',
    location: 'Paris, France',
    category: 'Culture',
    duration: '4.5 hours',
    rating: 4.89,
    reviews: 890,
    price: 120,
    image: parisImg,
    description: 'Skip-the-line art historian tour capped with an illuminated evening boat cruise past Parisian landmarks.',
  },
  {
    id: 'act-amalfi-lemon',
    title: 'Coastal Lemon Grove Cooking Class',
    destinationId: 'amalfi',
    location: 'Amalfi Coast, Italy',
    category: 'Food & Drink',
    duration: '3 hours',
    rating: 4.93,
    reviews: 318,
    price: 112,
    image: heroCoastImg,
    description: 'Craft handmade pasta and limoncello overlooking the sparkling Mediterranean from a cliffside terrace.',
  },
];

// Sample activities for the extra destinations
[
  ['phuket', 'Phi Phi Island Boat Tour', 'Cruises', 'Full day', 65],
  ['goa', 'Spice Farm & Old Goa Tour', 'Culture', '6 hours', 30],
  ['manali', 'Solang Valley Adventure Day', 'Adventure', 'Full day', 40],
  ['banff', 'Lake Louise & Moraine Lake Tour', 'Sightseeing', '8 hours', 120],
  ['tokyo', 'Tsukiji Street Food Walk', 'Food & Drink', '3 hours', 85],
  ['singapore', 'Gardens by the Bay Evening Tour', 'Sightseeing', '3 hours', 55],
  ['munnar', 'Tea Estate Trail & Tasting', 'Wellness', '4 hours', 20],
  ['queenstown', 'Milford Sound Scenic Cruise', 'Cruises', 'Full day', 170],
  ['dubai', 'Desert Safari & Dinner', 'Adventure', '6 hours', 75],
  ['bora-bora', 'Lagoon Snorkel Cruise', 'Cruises', '4 hours', 130],
].forEach(([destinationId, title, category, duration, price]) => {
  const d = DESTINATIONS.find((x) => x.id === destinationId);
  ACTIVITIES.push({
    id: `act-${destinationId}`,
    title,
    destinationId,
    location: `${d.name}, ${d.country}`,
    category,
    duration,
    rating: d.rating,
    reviews: 150,
    price,
    image: d.image,
    description: `${title}, a guided experience in ${d.name}.`,
  });
});

export const INITIAL_TRIPS = [
  {
    id: 'trip-santorini-01',
    title: 'Santorini Sunsets & Sailing Escape',
    destinationId: 'santorini',
    destinationName: 'Santorini, Greece',
    startDate: '2027-05-14',
    endDate: '2027-05-18',
    days: 5,
    travelers: 2,
    budget: 'Moderate',
    pace: 'Balanced',
    interests: ['Beaches', 'Culture', 'Food & Dining'],
    estimatedTotal: 2840,
    status: 'Confirmed',
    image: santoriniImg,
  },
  {
    id: 'trip-alps-02',
    title: 'Swiss Alps Glacier Retreat',
    destinationId: 'swiss-alps',
    destinationName: 'Interlaken, Switzerland',
    startDate: '2027-07-08',
    endDate: '2027-07-13',
    days: 6,
    travelers: 2,
    budget: 'Luxury',
    pace: 'Relaxed',
    interests: ['Nature', 'Adventure', 'Sightseeing'],
    estimatedTotal: 4120,
    status: 'Planned',
    image: swissAlpsImg,
  },
  {
    id: 'trip-bali-03',
    title: 'Bali Wellness & Highlands',
    destinationId: 'bali',
    destinationName: 'Ubud, Bali',
    startDate: '2026-10-12',
    endDate: '2026-10-18',
    days: 7,
    travelers: 1,
    budget: 'Budget',
    pace: 'Relaxed',
    interests: ['Wellness', 'Nature', 'Culture'],
    estimatedTotal: 1580,
    status: 'Completed',
    image: baliImg,
  },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'BK-2027-4812',
    itemType: 'Hotel',
    title: 'Azure Cliff Suites & Spa',
    location: 'Oia, Santorini',
    dateRange: 'May 14 – May 18, 2027',
    guests: 2,
    total: 1680,
    status: 'Confirmed',
    bookedAt: '2026-12-18',
    image: santoriniImg,
  },
  {
    id: 'BK-2027-4819',
    itemType: 'Activity',
    title: 'Sunset Caldera Catamaran Cruise',
    location: 'Santorini, Greece',
    dateRange: 'May 16, 2027',
    guests: 2,
    total: 290,
    status: 'Confirmed',
    bookedAt: '2026-12-19',
    image: santoriniImg,
  },
  {
    id: 'BK-2027-4903',
    itemType: 'Hotel',
    title: 'Belvedere Alpine Lodge',
    location: 'Interlaken, Switzerland',
    dateRange: 'Jul 08 – Jul 11, 2027',
    guests: 2,
    total: 1080,
    status: 'Pending',
    bookedAt: '2026-12-22',
    image: swissAlpsImg,
  },
];

export const ADMIN_STATS = {
  totalUsers: 14820,
  activeTrips: 3294,
  totalBookings: 6842,
  monthlyRevenue: 428500,
  revenueTrend: [
    { month: 'Jul', value: 280 },
    { month: 'Aug', value: 340 },
    { month: 'Sep', value: 310 },
    { month: 'Oct', value: 365 },
    { month: 'Nov', value: 398 },
    { month: 'Dec', value: 429 },
  ],
  recentUsers: [
    { id: 'U-1042', name: 'Elena Rostova', email: 'elena.r@example.com', trips: 6, spent: '$8,420', status: 'Active', joined: 'Dec 21, 2026' },
    { id: 'U-1041', name: 'Marcus Chen', email: 'marcus.chen@example.com', trips: 4, spent: '$5,190', status: 'Active', joined: 'Dec 19, 2026' },
    { id: 'U-1040', name: 'Priya Nair', email: 'priya.nair@example.com', trips: 8, spent: '$11,640', status: 'VIP', joined: 'Dec 15, 2026' },
    { id: 'U-1039', name: 'Lucas Bennett', email: 'lucas.b@example.com', trips: 2, spent: '$2,340', status: 'Pending', joined: 'Dec 11, 2026' },
    { id: 'U-1038', name: 'Sofia Morales', email: 'sofia.m@example.com', trips: 5, spent: '$6,780', status: 'Active', joined: 'Dec 08, 2026' },
  ],
};

// ---------- Own photo for each item ----------
// Put a file named after the item's id in assets/places, assets/hotels or assets/activities.
// Items without a file keep their old image.
const PHOTOS = import.meta.glob('../assets/{places,hotels,activities}/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const usePhotos = (folder, items) =>
  items.forEach((item) => {
    const match = Object.keys(PHOTOS).find((path) =>
      path.startsWith(`../assets/${folder}/${item.id}.`)
    );
    if (match) item.image = PHOTOS[match];
  });

usePhotos('places', DESTINATIONS);
usePhotos('hotels', HOTELS);
usePhotos('activities', ACTIVITIES);