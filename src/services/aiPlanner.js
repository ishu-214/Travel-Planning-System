import { DESTINATIONS, HOTELS, ACTIVITIES } from './mockData';

const BUDGET_MULTIPLIER = {
  Budget: 0.75,
  Moderate: 1,
  Luxury: 1.65,
};

const ACTIVITY_TEMPLATES = {
  santorini: [
    { slot: 'Morning', time: '09:00 AM', title: 'Cliffside Caldera Walk from Fira to Oia', note: 'Scenic coastal footpath with panoramic Aegean overlooks and photo stops.', cost: 0 },
    { slot: 'Afternoon', time: '01:30 PM', title: 'Volcanic Vineyard Tasting & Mezze Lunch', note: 'Sample crisp Assyrtiko wines overlooking terraced sunlit hills.', cost: 85 },
    { slot: 'Evening', time: '06:00 PM', title: 'Oia Castle Sunset & Waterfront Dinner', note: 'Golden-hour cliffside views followed by fresh grilled Mediterranean seafood.', cost: 110 },
    { slot: 'Morning', time: '10:00 AM', title: 'Private Catamaran Sail & Hot Springs', note: 'Glide past the Red & White beaches with snorkeling stops in azure coves.', cost: 145 },
    { slot: 'Afternoon', time: '02:30 PM', title: 'Akrotiri Archaeological Ruins Tour', note: 'Discover well-preserved Minoan frescoes and ancient coastal streets.', cost: 40 },
    { slot: 'Evening', time: '07:30 PM', title: 'Imerovigli Rooftop Tasting Menu', note: 'Candlelit terrace dining above the shimmering twilight caldera.', cost: 130 },
  ],
  maldives: [
    { slot: 'Morning', time: '08:30 AM', title: 'Lagoon Paddleboarding & Reef Swim', note: 'Start with calm glassy turquoise waters right off your villa deck.', cost: 0 },
    { slot: 'Afternoon', time: '01:00 PM', title: 'Coral Garden Guided Snorkel Safari', note: 'Spot vibrant parrotfish, sea turtles, and untouched coral walls.', cost: 185 },
    { slot: 'Evening', time: '05:45 PM', title: 'Sunset Dhoni Cruise & Dolphin Spotting', note: 'Traditional wooden boat sailing with chilled mocktails and ocean breeze.', cost: 120 },
    { slot: 'Morning', time: '09:30 AM', title: 'Overwater Holistic Spa Ritual', note: 'Relaxing sea-salt exfoliation and oceanfront aromatherapy massage.', cost: 165 },
    { slot: 'Afternoon', time: '02:00 PM', title: 'Private Sandbank Picnic Escape', note: 'Boat transfer to a secluded white sandbar ringed by sapphire water.', cost: 210 },
    { slot: 'Evening', time: '07:30 PM', title: 'Starlit Beachfront Seafood Grill', note: 'Fresh island catch served barefoot beside glowing lanterns.', cost: 145 },
  ],
  'swiss-alps': [
    { slot: 'Morning', time: '08:15 AM', title: 'Jungfraujoch Glacier Express Ascent', note: 'Panoramic alpine railway climbing past snowfields to 3,454m.', cost: 210 },
    { slot: 'Afternoon', time: '02:00 PM', title: 'Ice Palace & Sphinx Observatory', note: 'Sweeping vistas across the Aletsch Glacier and surrounding peaks.', cost: 0 },
    { slot: 'Evening', time: '06:30 PM', title: 'Traditional Swiss Chalet Fondue Dinner', note: 'Warm mountain ambiance in the heart of Interlaken.', cost: 95 },
    { slot: 'Morning', time: '09:00 AM', title: 'Lauterbrunnen Waterfalls Valley Hike', note: 'Gentle walk past Staubbach Falls and sunlit wooden farmsteads.', cost: 0 },
    { slot: 'Afternoon', time: '01:30 PM', title: 'Emerald Boat Cruise on Lake Brienz', note: 'Drift beneath dramatic cliffs with stops at charming lakeside villages.', cost: 68 },
    { slot: 'Evening', time: '07:00 PM', title: 'Harder Kulm Sunset Panorama & Bistro', note: 'Funicular ride to Interlaken’s highest terrace for golden alpine light.', cost: 88 },
  ],
  bali: [
    { slot: 'Morning', time: '07:00 AM', title: 'Tegallalang Sunrise Rice Terrace Walk', note: 'Cool golden morning light across iconic emerald stepped paddies.', cost: 25 },
    { slot: 'Afternoon', time: '12:30 PM', title: 'Tirta Empul Sacred Water Temple', note: 'Explore carved stone courtyards and traditional Balinese heritage.', cost: 35 },
    { slot: 'Evening', time: '06:30 PM', title: 'Ubud Courtyard Farm-to-Table Dinner', note: 'Fresh tropical herbs, spiced satay, and tranquil garden lighting.', cost: 52 },
    { slot: 'Morning', time: '09:30 AM', title: 'Botanical Flower Bath & Wellness Spa', note: 'Restorative massage framed by lush jungle valley views.', cost: 78 },
    { slot: 'Afternoon', time: '02:00 PM', title: 'Artisan Coffee Estate & Handicraft Trail', note: 'Visit local ceramic studios, weavers, and organic roasting houses.', cost: 40 },
    { slot: 'Evening', time: '05:30 PM', title: 'Uluwatu Cliffside Sunset Experience', note: 'Sweeping ocean horizon vistas and cultural amphitheater show.', cost: 65 },
  ],
  paris: [
    { slot: 'Morning', time: '09:00 AM', title: 'Louvre Masterpieces Curated Tour', note: 'Early-entry route covering iconic sculpture wings and classic galleries.', cost: 85 },
    { slot: 'Afternoon', time: '01:30 PM', title: 'Tuileries Garden Stroll & Café Lunch', note: 'Classic Parisian bistro lunch along leafy limestone promenades.', cost: 64 },
    { slot: 'Evening', time: '06:30 PM', title: 'Seine River Cruise & Eiffel Tower Lights', note: 'Glide beneath illuminated stone bridges as the tower sparkles.', cost: 92 },
    { slot: 'Morning', time: '09:30 AM', title: 'Montmartre Artists’ Quarter & Sacré-Cœur', note: 'Cobblestone lanes, hilltop city panoramas, and warm croissants.', cost: 30 },
    { slot: 'Afternoon', time: '02:00 PM', title: 'Le Marais Patisserie & Boutique Walk', note: 'Curated tasting of artisanal pastries, chocolates, and hidden courtyards.', cost: 58 },
    { slot: 'Evening', time: '07:45 PM', title: 'Left Bank Contemporary Brasserie', note: 'Seasonal French tasting menu paired with regional selections.', cost: 118 },
  ],
  amalfi: [
    { slot: 'Morning', time: '09:00 AM', title: 'Positano Cliffside Promenade & Harbor', note: 'Stroll pastel-lined terraces leading down to shimmering cobalt waters.', cost: 0 },
    { slot: 'Afternoon', time: '01:00 PM', title: 'Terraced Lemon Grove Cooking Class', note: 'Prepare handmade pasta and refreshing limoncello with sea views.', cost: 112 },
    { slot: 'Evening', time: '06:45 PM', title: 'Cliffside Aperitivo & Coastal Trattoria', note: 'Fresh seafood pasta as sunset paints the Tyrrhenian Sea.', cost: 105 },
    { slot: 'Morning', time: '09:15 AM', title: 'Private Boat Cruise to Capri & Sea Caves', note: 'Navigate crystal coves and iconic limestone sea arches.', cost: 195 },
    { slot: 'Afternoon', time: '02:30 PM', title: 'Ravello Villa Cimbrone Gardens', note: 'Wander serene cypress terraces overlooking the entire gulf.', cost: 45 },
    { slot: 'Evening', time: '07:30 PM', title: 'Amalfi Piazza Gelato & Sunset Dinner', note: 'Relaxed evening beside historic cathedral steps and sea breeze.', cost: 98 },
  ],
};

export function generateAIItinerary(preferences) {
  const {
    destinationId = 'santorini',
    startDate = '2027-05-14',
    days = 5,
    travelers = 2,
    budget = 'Moderate',
    pace = 'Balanced',
    interests = ['Culture', 'Food & Dining'],
    notes = '',
  } = preferences;

  const destination =
    DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];
  const hotel =
    HOTELS.find((h) => h.destinationId === destination.id) || HOTELS[0];
  const destinationActivities = ACTIVITIES.filter(
    (a) => a.destinationId === destination.id
  );
  const multiplier = BUDGET_MULTIPLIER[budget] || 1;
  const templates = ACTIVITY_TEMPLATES[destination.id] || ACTIVITY_TEMPLATES.santorini;
  const totalDays = Math.min(Math.max(Number(days) || 4, 2), 10);
  const travelerCount = Math.max(Number(travelers) || 1, 1);

  const dayPlans = Array.from({ length: totalDays }, (_, idx) => {
    const startIdx = (idx * 3) % templates.length;
    const baseItems = [0, 1, 2].map((offset) => {
      const tpl = templates[(startIdx + offset) % templates.length];
      return {
        ...tpl,
        id: `d${idx + 1}-${offset + 1}`,
        estimatedCost: Math.round(tpl.cost * multiplier),
      };
    });

    const themeTitles = [
      'Iconic Arrival & Scenic Horizons',
      'Signature Water & Heritage Experiences',
      'Local Flavors & Hidden Gems',
      'Restorative Leisure & Panoramic Views',
      'Cultural Deep Dive & Farewell Sunset',
    ];

    const dateObj = new Date(`${startDate}T12:00:00`);
    dateObj.setDate(dateObj.getDate() + idx);
    const formattedDate = Number.isNaN(dateObj.getTime())
      ? `Day ${idx + 1}`
      : dateObj.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        });

    return {
      dayNumber: idx + 1,
      dateLabel: formattedDate,
      theme: themeTitles[idx % themeTitles.length],
      items: pace === 'Relaxed' ? baseItems.slice(0, 2).concat([baseItems[2]]) : baseItems,
    };
  });

  const hotelTotal = Math.round(hotel.pricePerNight * (totalDays - 1 || 1) * multiplier);
  const activityDailySum = dayPlans.reduce(
    (acc, day) => acc + day.items.reduce((s, item) => s + item.estimatedCost, 0),
    0
  );
  const activitiesTotal = activityDailySum * travelerCount;
  const flightTotal = (parseInt(destination.flightEstimate.replace(/[^0-9]/g, ''), 10) || 680) * travelerCount;
  const mealsMisc = Math.round(totalDays * 65 * travelerCount * multiplier);
  const estimatedTotal = hotelTotal + activitiesTotal + flightTotal + mealsMisc;

  return {
    id: `itn-${destination.id}-${Date.now().toString().slice(-5)}`,
    title: `${destination.name} ${budget} Escape`,
    destination,
    recommendedHotel: hotel,
    featuredActivity: destinationActivities[0] || ACTIVITIES[0],
    startDate,
    days: totalDays,
    travelers: travelerCount,
    budget,
    pace,
    interests,
    notes,
    dayPlans,
    costBreakdown: {
      flights: flightTotal,
      hotel: hotelTotal,
      activities: activitiesTotal,
      mealsAndLocal: mealsMisc,
      total: estimatedTotal,
    },
    aiTips: [
      `Book ${hotel.name} 6–8 weeks early for ${destination.bestTime} availability.`,
      `Your ${pace.toLowerCase()} pace leaves comfortable transit buffers between highlights.`,
      interests.length
        ? `Prioritized activities aligned with: ${interests.join(', ')}.`
        : 'Balanced mix of signature landmarks, local cuisine, and scenic downtime.',
    ],
    createdAt: new Date().toISOString().slice(0, 10),
  };
}
