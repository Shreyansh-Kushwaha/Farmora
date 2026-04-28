import type {
  Alert,
  CropType,
  Diagnosis,
  Expense,
  Farm,
  IrrigationPlan,
  MarketPrice,
  PestForecast,
  WeatherDay,
} from "@/lib/types";

export const FARM: Farm = {
  id: "farm_1",
  name: "Greenfields Estate",
  location: "Nashik, Maharashtra",
  acreage: 12.4,
  primaryCrop: "Tomato",
  soilHealth: 78,
  lat: 19.9975,
  lng: 73.7898,
};

export const ACTIVE_CROPS: { crop: CropType; acres: number; stage: string; healthPct: number }[] = [
  { crop: "Tomato", acres: 4.5, stage: "Fruiting", healthPct: 86 },
  { crop: "Wheat", acres: 5.0, stage: "Tillering", healthPct: 72 },
  { crop: "Cotton", acres: 2.4, stage: "Flowering", healthPct: 64 },
  { crop: "Banana", acres: 0.5, stage: "Vegetative", healthPct: 91 },
];

export const RECENT_DIAGNOSES: Diagnosis[] = [
  {
    id: "d_1",
    crop: "Tomato",
    disease: "Early Blight",
    confidence: 0.94,
    severity: "Moderate",
    cause: "Alternaria solani fungus, accelerated by humid conditions and overhead watering.",
    treatment: [
      "Spray Mancozeb 75% WP at 2.5g/L every 10 days",
      "Remove and burn infected lower leaves",
      "Apply neem oil weekly as organic alternative",
    ],
    prevention: [
      "Mulch around plants to prevent soil splash",
      "Water at the base, never on leaves",
      "Rotate crops every 2 seasons",
    ],
    createdAt: "2026-04-25T08:14:00Z",
    imageUrl:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&q=80",
  },
  {
    id: "d_2",
    crop: "Wheat",
    disease: "Yellow Rust",
    confidence: 0.88,
    severity: "High",
    cause: "Puccinia striiformis fungus, favored by cool wet mornings.",
    treatment: [
      "Apply Propiconazole 25% EC at 1ml/L immediately",
      "Repeat after 15 days if pustules persist",
    ],
    prevention: [
      "Use resistant varieties next season (HD-3086)",
      "Avoid late sowing in rust-prone regions",
    ],
    createdAt: "2026-04-22T14:30:00Z",
  },
  {
    id: "d_3",
    crop: "Cotton",
    disease: "Healthy",
    confidence: 0.97,
    severity: "Low",
    cause: "No disease detected. Plant shows vigorous growth.",
    treatment: ["Continue current regimen"],
    prevention: ["Maintain weekly scouting", "Monitor for whitefly during flowering"],
    createdAt: "2026-04-20T09:45:00Z",
  },
];

export const WEATHER_7D: WeatherDay[] = [
  { date: "2026-04-27", label: "Today", high: 34, low: 22, condition: "sunny", rainMm: 0, humidity: 48, windKph: 12 },
  { date: "2026-04-28", label: "Tue", high: 33, low: 21, condition: "cloudy", rainMm: 0, humidity: 56, windKph: 10 },
  { date: "2026-04-29", label: "Wed", high: 31, low: 22, condition: "rain", rainMm: 14, humidity: 78, windKph: 18 },
  { date: "2026-04-30", label: "Thu", high: 30, low: 23, condition: "rain", rainMm: 22, humidity: 84, windKph: 22 },
  { date: "2026-05-01", label: "Fri", high: 32, low: 22, condition: "cloudy", rainMm: 4, humidity: 70, windKph: 14 },
  { date: "2026-05-02", label: "Sat", high: 35, low: 24, condition: "sunny", rainMm: 0, humidity: 44, windKph: 10 },
  { date: "2026-05-03", label: "Sun", high: 36, low: 25, condition: "sunny", rainMm: 0, humidity: 40, windKph: 9 },
];

export const IRRIGATION_PLAN: IrrigationPlan = {
  decisionToday: "skip",
  reason: "Heavy rainfall (36mm) expected over the next 48 hours. Skipping today saves ~18,000L and prevents waterlogging.",
  bestTime: "Friday 5:30 AM",
  litersNeeded: 22000,
  schedule: [
    { day: "Mon", liters: 0, action: "Skip" },
    { day: "Tue", liters: 0, action: "Skip" },
    { day: "Wed", liters: 0, action: "Skip" },
    { day: "Thu", liters: 0, action: "Skip" },
    { day: "Fri", liters: 8000, action: "Light" },
    { day: "Sat", liters: 14000, action: "Irrigate" },
    { day: "Sun", liters: 0, action: "Skip" },
  ],
};

export const PEST_FORECASTS: PestForecast[] = [
  {
    pest: "Whitefly",
    probability: 0.71,
    impact: "High",
    windowStart: "2026-05-01",
    windowEnd: "2026-05-08",
    prevention: ["Install yellow sticky traps", "Spray neem oil at dusk", "Avoid nitrogen overdose"],
  },
  {
    pest: "Bollworm",
    probability: 0.42,
    impact: "Moderate",
    windowStart: "2026-05-04",
    windowEnd: "2026-05-12",
    prevention: ["Pheromone traps at 5/acre", "Scout flowers weekly", "Spray Bt only at threshold"],
  },
  {
    pest: "Aphids",
    probability: 0.28,
    impact: "Low",
    windowStart: "2026-05-06",
    windowEnd: "2026-05-14",
    prevention: ["Encourage ladybird populations", "Reflective mulch around beds"],
  },
];

export const MARKET_PRICES: MarketPrice[] = [
  {
    crop: "Tomato",
    market: "Pune APMC",
    pricePerQuintal: 2840,
    changePct: 6.2,
    weekly: [
      { day: "Mon", price: 2680 },
      { day: "Tue", price: 2700 },
      { day: "Wed", price: 2730 },
      { day: "Thu", price: 2790 },
      { day: "Fri", price: 2810 },
      { day: "Sat", price: 2830 },
      { day: "Sun", price: 2840 },
    ],
    recommendation: "Sell",
  },
  {
    crop: "Wheat",
    market: "Nashik Mandi",
    pricePerQuintal: 2310,
    changePct: -1.4,
    weekly: [
      { day: "Mon", price: 2360 },
      { day: "Tue", price: 2350 },
      { day: "Wed", price: 2340 },
      { day: "Thu", price: 2330 },
      { day: "Fri", price: 2320 },
      { day: "Sat", price: 2315 },
      { day: "Sun", price: 2310 },
    ],
    recommendation: "Hold",
  },
  {
    crop: "Cotton",
    market: "Aurangabad Mandi",
    pricePerQuintal: 7180,
    changePct: 3.1,
    weekly: [
      { day: "Mon", price: 6950 },
      { day: "Tue", price: 6980 },
      { day: "Wed", price: 7020 },
      { day: "Thu", price: 7080 },
      { day: "Fri", price: 7110 },
      { day: "Sat", price: 7150 },
      { day: "Sun", price: 7180 },
    ],
    recommendation: "Sell",
  },
];

export const EXPENSES: Expense[] = [
  { id: "e1", category: "Seeds", amount: 18500, date: "2026-04-02", note: "Tomato hybrid seeds" },
  { id: "e2", category: "Fertilizer", amount: 24200, date: "2026-04-05", note: "Urea + DAP — wheat plot" },
  { id: "e3", category: "Labor", amount: 32000, date: "2026-04-12", note: "Transplanting crew" },
  { id: "e4", category: "Fuel", amount: 8400, date: "2026-04-15", note: "Tractor diesel" },
  { id: "e5", category: "Equipment", amount: 14600, date: "2026-04-18", note: "Drip line repair" },
  { id: "e6", category: "Revenue", amount: 72000, date: "2026-04-08", note: "Cotton lot sale — partial" },
  { id: "e7", category: "Revenue", amount: 96400, date: "2026-04-20", note: "Tomato wholesale to Pune APMC" },
  { id: "e8", category: "Labor", amount: 11200, date: "2026-04-22", note: "Spraying crew" },
];

export const ALERTS: Alert[] = [
  {
    id: "a1",
    type: "rain",
    title: "Heavy rainfall expected",
    message: "36mm forecast over Wed–Thu. Drainage check recommended on the wheat plot.",
    severity: "High",
    createdAt: "2026-04-27T06:30:00Z",
    read: false,
  },
  {
    id: "a2",
    type: "disease",
    title: "Early Blight detected nearby",
    message: "3 farms within 8 km reported Early Blight on tomato in the past 48h.",
    severity: "Moderate",
    createdAt: "2026-04-26T18:10:00Z",
    read: false,
  },
  {
    id: "a3",
    type: "price",
    title: "Tomato price surge",
    message: "Pune APMC up 6.2% this week — favorable selling window.",
    severity: "Low",
    createdAt: "2026-04-26T11:00:00Z",
    read: true,
  },
  {
    id: "a4",
    type: "irrigation",
    title: "Irrigation skipped today",
    message: "Rain forecast covers your needs. Saved ~18,000 L.",
    severity: "Low",
    createdAt: "2026-04-27T05:00:00Z",
    read: true,
  },
  {
    id: "a5",
    type: "pest",
    title: "Whitefly risk rising",
    message: "Humidity + temperature trend places risk at 71% next week.",
    severity: "High",
    createdAt: "2026-04-25T20:45:00Z",
    read: false,
  },
];

export const YIELD_ESTIMATE = {
  estimatedQuintals: 184,
  lastSeasonQuintals: 162,
  revenueEstimate: 522560,
  improvementPct: 13.6,
  suggestions: [
    "Increase potash by 10% during fruiting to boost weight",
    "Adopt drip-with-mulch on Plot B — last season's water stress cut yield 8%",
    "Spray micronutrient mix at flowering for uniform sizing",
  ],
};

export const DASHBOARD_METRICS = {
  activeCrops: 4,
  diseaseAlerts: 2,
  rainProbabilityPct: 72,
  estimatedYieldQuintals: 184,
  monthlyProfit: 168400,
};

export const SOIL_HEALTH = {
  score: 78,
  ph: 6.8,
  nitrogen: 240,
  phosphorus: 38,
  potassium: 195,
  organicCarbon: 0.62,
};

export const TESTIMONIALS = [
  {
    name: "Shreyansh Patil",
    role: "Tomato farmer · Nashik",
    quote: "The disease alerts caught Early Blight on my crop a full week before I would have noticed. Saved at least 40,000 rupees.",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=SP&backgroundColor=4a9534",
  },
  {
    name: "Anjali Devi",
    role: "Cotton co-op · Aurangabad",
    quote: "We replaced our weekly meeting with the dashboard. Irrigation savings alone paid for the subscription in two months.",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=AD&backgroundColor=a87338",
  },
  {
    name: "Karthik Reddy",
    role: "Rice grower · Nellore",
    quote: "Market timing recommendations got me ₹230 more per quintal in last harvest. The voice feature in Telugu is what convinced my father.",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=KR&backgroundColor=2c5d20",
  },
];
