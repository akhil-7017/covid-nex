export interface CovidGlobalStats {
  cases: number;
  deaths: number;
  recovered: number;
  active: number;
  updated: number;
  todayCases: number;
  todayDeaths: number;
  critical: number;
}

export interface CountryStat {
  country: string;
  flag: string;
  cases: number;
  deaths: number;
  recovered: number;
}

export interface StatsResponse {
  global: CovidGlobalStats;
  topCountries: CountryStat[];
  success: boolean;
  fallback?: boolean;
}

export interface QuizQuestion {
  id: number;
  text: string;
  category: "symptom" | "exposure" | "history" | "critical";
  options: { text: string; score: number; isCritical?: boolean }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isError?: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  summary: string;
  date: string;
  category: "WHO" | "Research" | "CDC" | "Vaccine" | "General";
  url: string;
}

export interface MythFact {
  id: string;
  myth: string;
  fact: string;
  explanation: string;
}

export interface EmergencyNumber {
  name: string;
  number: string;
  description: string;
  available: string;
}

export interface NearbyHospital {
  name: string;
  distance: string;
  address: string;
  phone: string;
  type: string;
  bedsAvailable: number;
}

export interface UserProfile {
  userId: string;
  email: string;
  name: string;
  role: "user" | "admin";
  createdAt: any;
  updatedAt: any;
}

