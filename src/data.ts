export interface Place {
  id: string;
  name: string;
  isSiliguriArea: boolean;
  tagline: string;
  description: string;
  ratePer30Min: number;
  popularHotels: string[];
}

export const SILIGURI_PRESETS = [
  {
    name: "Regular Hub",
    duration: 30,
    rate: 500,
  },
  {
    name: "Hill Resort Stay",
    duration: 120,
    rate: 1000,
  }
];

export const PLACES_LIST: Place[] = [
  {
    id: "place-siliguri",
    name: "Siliguri Area",
    isSiliguriArea: true,
    tagline: "The Gateway of North Bengal",
    description: "Premium social matching & dispatch coordinates inside the metropolitan Siliguri, Sevoke Road, and PC Mittal areas.",
    ratePer30Min: 500,
    popularHotels: [
      "The Royal Sarovar Portico",
      "Sinclairs Siliguri",
      "Courtyard by Marriott Siliguri",
      "Lemon Tree Hotel Siliguri",
      "Hotel Cindrella Siliguri",
      "The Autograph Inn",
      "Summit Milestone Hotel",
      "Hotel Orbit Siliguri"
    ]
  },
  {
    id: "place-jalpaiguri",
    name: "Jalpaiguri Region",
    isSiliguriArea: false,
    tagline: "Historic Tea & River Plains",
    description: "Discrete personal dispatch and custom meeting arrangements centered on major city clusters in Jalpaiguri.",
    ratePer30Min: 1000,
    popularHotels: [
      "The Saffron Crest",
      "Jalpaiguri Club Resort",
      "Hotel Ratnadeep"
    ]
  },
  {
    id: "place-darjeeling",
    name: "Darjeeling Hilltop",
    isSiliguriArea: false,
    tagline: "The Queen of Hills & Monasteries",
    description: "High-altitude premium sanctuary setups amidst clouds and historic colonial tea estate bungalows.",
    ratePer30Min: 1000,
    popularHotels: [
      "Mayfair Darjeeling",
      "Windamere Hotel",
      "Cedar Inn Darjeeling"
    ]
  },
  {
    id: "place-rongpho",
    name: "Rongpho Valley",
    isSiliguriArea: false,
    tagline: "Sikkim Boundary Confluence",
    description: "Border-side discrete logistics and high-society meetups for travelers crossing into Gangtok.",
    ratePer30Min: 1000,
    popularHotels: [
      "Rongpho Tourist Lodge",
      "Teesta River View Retreat",
      "Hill Forest Inn"
    ]
  },
  {
    id: "place-sukhiapokhri",
    name: "Sukhiapokhri Pine Forest",
    isSiliguriArea: false,
    tagline: "Mystic Wilderness & Pine Woodlands",
    description: "Ultra-private escapes and star-gazing dating structures nested deep inside pristine pine vegetation.",
    ratePer30Min: 1000,
    popularHotels: [
      "The Pine Haven Glamping",
      "Sukhiapokhri Forest Lodge",
      "Himalayan Myst Cabin"
    ]
  }
];
