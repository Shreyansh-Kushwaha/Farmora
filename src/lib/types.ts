export type CropType =
  | "Tomato"
  | "Rice"
  | "Wheat"
  | "Banana"
  | "Potato"
  | "Cotton"
  | "Corn";

export type Severity = "Low" | "Moderate" | "High" | "Critical";

export interface Diagnosis {
  id: string;
  crop: CropType;
  disease: string;
  confidence: number;
  severity: Severity;
  cause: string;
  treatment: string[];
  prevention: string[];
  createdAt: string;
  imageUrl?: string;
}

export interface WeatherDay {
  date: string;
  label: string;
  high: number;
  low: number;
  condition: "sunny" | "cloudy" | "rain" | "storm" | "wind";
  rainMm: number;
  humidity: number;
  windKph: number;
}

export interface IrrigationPlan {
  decisionToday: "irrigate" | "skip";
  reason: string;
  bestTime: string;
  litersNeeded: number;
  schedule: { day: string; liters: number; action: "Irrigate" | "Skip" | "Light" }[];
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  acreage: number;
  primaryCrop: CropType;
  soilHealth: number;
  lat: number;
  lng: number;
}

export interface Expense {
  id: string;
  category: "Seeds" | "Fertilizer" | "Labor" | "Fuel" | "Equipment" | "Revenue";
  amount: number;
  date: string;
  note: string;
}

export interface Alert {
  id: string;
  type: "rain" | "disease" | "fertilizer" | "irrigation" | "price" | "pest";
  title: string;
  message: string;
  severity: Severity;
  createdAt: string;
  read: boolean;
}

export interface MarketPrice {
  crop: CropType;
  market: string;
  pricePerQuintal: number;
  changePct: number;
  weekly: { day: string; price: number }[];
  recommendation: "Sell" | "Hold";
}

export interface PestForecast {
  pest: string;
  probability: number;
  impact: Severity;
  windowStart: string;
  windowEnd: string;
  prevention: string[];
}
