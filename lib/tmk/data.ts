export type Destination = {
  id: string;
  name: string;
  region: "North Kashmir" | "South Kashmir" | "Srinagar" | "Valleys" | "Lakes";
  desc: string;
  altitude?: string;
  bestSeason: string;
  hero: string;
  gallery: string[];
  details: {
    bestTime: string;
    thingsToDo: string[];
    nearby: string[];
  };
};

export const destinations: Destination[] = [
  {
    id: "srinagar",
    name: "Srinagar",
    region: "Srinagar",
    desc: "Houseboats, heritage lanes, gardens, and the city’s slow, cinematic rhythm.",
    altitude: "1,585m",
    bestSeason: "Mar–Nov",
    hero: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524492514813-54a1f5f2f08b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1601306171727-ccfbb1e5ea33?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1616420265422-7d7e7bb3a8ad?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Spring blossoms and autumn gold are peak; winters are atmospheric and quiet.",
      thingsToDo: [
        "Shikara ride at sunrise on Dal/Nagin",
        "Stroll Mughal Gardens (Nishat, Shalimar)",
        "Old City craft walk and kahwa breaks",
      ],
      nearby: ["Dal Lake", "Nagin Lake", "Dachigam National Park"],
    },
  },
  {
    id: "gulmarg",
    name: "Gulmarg",
    region: "North Kashmir",
    desc: "Snowy adventures, alpine golf, and Himalayan views that don’t feel real.",
    altitude: "2,650m",
    bestSeason: "Dec–Mar / Jun–Sep",
    hero: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549893074-2d8c0c2f38a8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1605321068110-8a6e4d2b573b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600907052283-e4d2c5f1e5d7?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "For snow: late Dec–Feb. For meadows: Jun–Sep.",
      thingsToDo: ["Gondola ride", "Skiing / snow play", "Meadow walks and viewpoints"],
      nearby: ["Tangmarg", "Drung Waterfall", "Wular Lake"],
    },
  },
  {
    id: "pahalgam",
    name: "Pahalgam",
    region: "South Kashmir",
    desc: "Pine forests, riverfront picnics, and valley air that resets your mind.",
    altitude: "2,200m",
    bestSeason: "Apr–Oct",
    hero: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1628155930542-3c6a79b7db5b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1552641156-93ea2a5f50b6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1605942825243-acc7e9b66d49?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Late spring and summer for lush trails; early autumn for golden light.",
      thingsToDo: ["Aru Valley day trip", "Betaab Valley views", "Lidder river walks"],
      nearby: ["Aru Valley", "Betaab Valley", "Baisaran"],
    },
  },
  {
    id: "sonamarg",
    name: "Sonamarg",
    region: "Valleys",
    desc: "Glaciers, high passes, and the famous ‘Meadow of Gold’.",
    altitude: "2,730m",
    bestSeason: "May–Oct",
    hero: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1628155930927-6f9b8d196327?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1587302912306-cf1ed9c33146?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1591081658714-9af1d2f0ddcb?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Summer months for open routes and emerald meadows.",
      thingsToDo: ["Thajiwas Glacier trek", "Riverside picnic", "Photography viewpoints"],
      nearby: ["Thajiwas Glacier", "Zoji La viewpoints", "Baltal"],
    },
  },
  {
    id: "yusmarg",
    name: "Yusmarg",
    region: "Valleys",
    desc: "Quiet, soft meadows—an under-the-radar escape from crowds.",
    altitude: "2,390m",
    bestSeason: "Apr–Oct",
    hero: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598022123152-46dbb3d3c1e2?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1609075682373-3c2f9f2e5c7a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1519817650390-64a93db511aa?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Late spring and monsoon gaps for soft green landscapes.",
      thingsToDo: ["Meadow walks", "Short hikes", "Picnic by the streams"],
      nearby: ["Dodipathri", "Charar-e-Sharif", "Srinagar"],
    },
  },
  {
    id: "doodhpathri",
    name: "Doodhpathri",
    region: "Valleys",
    desc: "Mint-green pastures and milky streams—pure postcard material.",
    altitude: "2,730m",
    bestSeason: "May–Oct",
    hero: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1623949000889-7f1b7e6b1a05?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Summer for open meadows and clear streams.",
      thingsToDo: ["Meadow picnic", "Horse rides", "Easy hikes and photo stops"],
      nearby: ["Yusmarg", "Srinagar", "Charar-e-Sharif"],
    },
  },
  {
    id: "dal-lake",
    name: "Dal Lake",
    region: "Lakes",
    desc: "The iconic lake—floating gardens, houseboats, and candlelit evenings.",
    bestSeason: "Mar–Nov",
    hero: "https://images.unsplash.com/photo-1616420265422-7d7e7bb3a8ad?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616420265422-7d7e7bb3a8ad?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524492514813-54a1f5f2f08b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1601306171727-ccfbb1e5ea33?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Sunrise and golden hour are unmatched; spring is especially photogenic.",
      thingsToDo: ["Houseboat stay", "Floating market visit", "Sunrise shikara ride"],
      nearby: ["Srinagar", "Mughal Gardens", "Nishat Bagh"],
    },
  },
  {
    id: "wular-lake",
    name: "Wular Lake",
    region: "Lakes",
    desc: "Vast, wild, and serene—one of Asia’s largest freshwater lakes.",
    bestSeason: "Apr–Oct",
    hero: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1458966480358-a0ac42de0a7a?auto=format&fit=crop&w=1600&q=80",
    ],
    details: {
      bestTime: "Calm summer mornings for expansive reflections.",
      thingsToDo: ["Birdwatching", "Boat ride", "Photography by the shore"],
      nearby: ["Gulmarg", "Bandipora", "Sopore"],
    },
  },
] as const;

export type Tour = {
  id: string;
  name: string;
  duration: "2N/3D" | "4N/5D" | "7N/8D";
  type: "Family" | "Honeymoon" | "Adventure" | "Group" | "Solo";
  budget: "Economy" | "Standard" | "Premium";
  priceFrom: number;
  cover: string;
  highlights: string[];
  inclusions: ("Hotel" | "Cab" | "Guide" | "Meals" | "Sightseeing" | "Insurance")[];
  featured?: boolean;
  accent?: "gold";
};

export const tours: Tour[] = [
  {
    id: "honeymoon-5n6d",
    name: "Kashmir Honeymoon Special",
    duration: "4N/5D",
    type: "Honeymoon",
    budget: "Premium",
    priceFrom: 38999,
    cover: "https://images.unsplash.com/photo-1519817650390-64a93db511aa?auto=format&fit=crop&w=2200&q=80",
    highlights: ["Candlelit houseboat evening", "Gulmarg gondola day", "Private photo stops"],
    inclusions: ["Hotel", "Cab", "Guide", "Meals", "Sightseeing"],
    featured: true,
    accent: "gold",
  },
  {
    id: "family-7n8d",
    name: "Kashmir Family Holiday",
    duration: "7N/8D",
    type: "Family",
    budget: "Standard",
    priceFrom: 32999,
    cover: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2200&q=80",
    highlights: ["Srinagar + Pahalgam + Gulmarg", "Easy paced itinerary", "Kid-friendly stops"],
    inclusions: ["Hotel", "Cab", "Guide", "Meals", "Sightseeing"],
    featured: true,
  },
  {
    id: "snow-trek-4n5d",
    name: "Snow Adventure Trek",
    duration: "4N/5D",
    type: "Adventure",
    budget: "Premium",
    priceFrom: 45999,
    cover: "https://images.unsplash.com/photo-1549893074-2d8c0c2f38a8?auto=format&fit=crop&w=2200&q=80",
    highlights: ["Dramatic winter landscapes", "Guided snow trails", "Cozy stays"],
    inclusions: ["Hotel", "Cab", "Guide", "Meals", "Insurance"],
    featured: true,
  },
  {
    id: "quick-2n3d",
    name: "Srinagar City Escape",
    duration: "2N/3D",
    type: "Solo",
    budget: "Economy",
    priceFrom: 12999,
    cover: "https://images.unsplash.com/photo-1524492514813-54a1f5f2f08b?auto=format&fit=crop&w=2200&q=80",
    highlights: ["Old City walk", "Mughal Gardens", "Dal sunrise shikara"],
    inclusions: ["Hotel", "Cab", "Sightseeing"],
  },
  {
    id: "adventure-7n8d",
    name: "Valleys & Glaciers Explorer",
    duration: "7N/8D",
    type: "Adventure",
    budget: "Standard",
    priceFrom: 37999,
    cover: "https://images.unsplash.com/photo-1628155930927-6f9b8d196327?auto=format&fit=crop&w=2200&q=80",
    highlights: ["Sonamarg glacier day", "Meadow hikes", "High viewpoint drives"],
    inclusions: ["Hotel", "Cab", "Guide", "Sightseeing", "Insurance"],
  },
  {
    id: "group-4n5d",
    name: "Friends Getaway",
    duration: "4N/5D",
    type: "Group",
    budget: "Economy",
    priceFrom: 19999,
    cover: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=80",
    highlights: ["Flexible timing", "Viewpoints + cafés", "Shared cab convenience"],
    inclusions: ["Hotel", "Cab", "Sightseeing"],
  },
] as const;

export type Cab = {
  id: string;
  name: string;
  kind: "Sedan" | "SUV" | "Traveller" | "Luxury" | "Coach";
  capacity: string;
  ac: "AC" | "Non-AC";
  price: string;
  image: string;
};

export const cabs: Cab[] = [
  {
    id: "dzire",
    name: "Maruti Swift Dzire",
    kind: "Sedan",
    capacity: "Up to 4 passengers",
    ac: "AC",
    price: "₹18/km or ₹2,800/day",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=2200&q=80",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    kind: "SUV",
    capacity: "Up to 7 passengers",
    ac: "AC",
    price: "₹24/km or ₹3,900/day",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=2200&q=80",
  },
  {
    id: "tempo",
    name: "Tempo Traveller",
    kind: "Traveller",
    capacity: "Up to 12 passengers",
    ac: "AC",
    price: "₹34/km or ₹6,900/day",
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=2200&q=80",
  },
  {
    id: "fortuner",
    name: "Toyota Fortuner",
    kind: "Luxury",
    capacity: "Up to 7 passengers",
    ac: "AC",
    price: "₹45/km or ₹8,900/day",
    image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6bf?auto=format&fit=crop&w=2200&q=80",
  },
  {
    id: "coach",
    name: "Bus / Coach",
    kind: "Coach",
    capacity: "Group travel",
    ac: "AC",
    price: "On request",
    image: "https://images.unsplash.com/photo-1511407397940-d57f68e81203?auto=format&fit=crop&w=2200&q=80",
  },
] as const;

export const routes = [
  { from: "Srinagar Airport", to: "Gulmarg", distance: "55 km", time: "2 hrs", price: "₹2,200" },
  { from: "Srinagar", to: "Pahalgam", distance: "90 km", time: "3 hrs", price: "₹3,200" },
  { from: "Srinagar", to: "Sonamarg", distance: "80 km", time: "2.5 hrs", price: "₹2,900" },
  { from: "Srinagar", to: "Yusmarg", distance: "50 km", time: "1.5 hrs", price: "₹1,900" },
  { from: "Full Day", to: "Srinagar Sightseeing", distance: "—", time: "8 hrs", price: "₹2,800" },
] as const;

