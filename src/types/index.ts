export type FeatureStatus = "Real" | "Rule-based demo" | "Demo" | "Planned";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface PlatformStat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface PlatformFeature {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName:
    | "scan"
    | "sprout"
    | "cloudSun"
    | "layoutDashboard"
    | "messageSquare";
  status: FeatureStatus;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface SolutionCardData {
  id: string;
  title: string;
  capability: string;
  status: FeatureStatus;
  explanation: string;
}

export interface IllustrativeTestimonial {
  id: string;
  quote: string;
  persona: string;
  regionLabel: string;
  label: string;
}

/* ---------------- Disease Detection ---------------- */

export type DiseaseSeverity = "Low" | "Moderate" | "High";

export interface DiseaseDetectionInput {
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export interface DiseaseDetectionResult {
  id: string;
  diseaseName: string;
  cropContext: string;
  demoConfidencePercent: number;
  severity: DiseaseSeverity;
  summary: string;
  generalGuidance: string[];
  disclaimer: string;
  isDemo: true;
}

/* ---------------- Crop Recommendation ---------------- */

export interface CropInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  temperature: number;
  humidity: number;
  rainfall: number;
}

export interface CropFactorInfluence {
  factor: string;
  score: number;
  status: "Optimal" | "Acceptable" | "Out of range";
}

export interface CropMatch {
  crop: string;
  suitabilityScore: number;
  reason: string;
  factors: CropFactorInfluence[];
}

export interface CropRecommendationResponse {
  recommendations: CropMatch[];
  isDemo: boolean;
  methodologyLabel: string;
  explanation: string;
}

/* ---------------- Weather Intelligence ---------------- */

export interface WeatherRegion {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  temperatureC: number;
  humidityPercent: number;
  rainfallMm: number;
  windSpeedKmh: number;
  windDirectionDeg: number;
  windDirectionCardinal: string;
  condition: string;
  icon: "sun" | "cloudSun" | "cloud" | "rain" | "wind";
  observedAt: string;
}

export interface DailyForecast {
  date: string;
  dayLabel: string;
  tempMaxC: number;
  tempMinC: number;
  rainProbabilityPercent: number;
  icon: "sun" | "cloudSun" | "cloud" | "rain" | "wind";
  condition: string;
}

export interface HourlyForecastPoint {
  timeLabel: string;
  isoTime: string;
  temperatureC: number;
  rainfallMm: number;
}

export interface WeatherReport {
  locationName: string;
  latitude: number;
  longitude: number;
  providerName: "DemoWeatherProvider" | "OpenMeteoProvider";
  isDemo: boolean;
  dataLabel: string;
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly48h: HourlyForecastPoint[];
}

/* ---------------- Dashboard ---------------- */

export type DashboardTimeRange = "7d" | "30d" | "12m";

export interface DashboardMetricCard {
  id: string;
  label: string;
  value: string;
  unit?: string;
  detail: string;
  icon: "map" | "sprout" | "alert" | "droplets";
}

export interface YieldTrendPoint {
  period: string;
  indexScore: number;
  rainfallMm: number;
}

export interface FieldMoisturePoint {
  field: string;
  moisturePercent: number;
  targetPercent: number;
}

export interface CropHealthSlice {
  name: "Healthy" | "Watch" | "At Risk";
  count: number;
  color: string;
}

export interface FarmActivityItem {
  id: string;
  title: string;
  field: string;
  timestamp: string;
  category: "Irrigation" | "Scouting" | "Soil" | "Weather";
}

export interface DashboardRangeDataset {
  rangeLabel: string;
  metrics: DashboardMetricCard[];
  yieldTrend: YieldTrendPoint[];
  soilMoistureByField: FieldMoisturePoint[];
  cropHealth: CropHealthSlice[];
  activities: FarmActivityItem[];
}

/* ---------------- AI Assistant ---------------- */

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  isDemo?: boolean;
  matchedTopic?: string;
}

export interface AssistantConversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: AssistantMessage[];
}

export interface AssistantReply {
  content: string;
  matchedTopic: string;
  isDemo: boolean;
}
