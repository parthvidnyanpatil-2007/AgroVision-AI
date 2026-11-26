import type {
  CropFactorInfluence,
  CropInput,
  CropMatch,
  CropRecommendationResponse,
} from "@/types";

interface RangeSpec {
  min: number;
  idealMin: number;
  idealMax: number;
  max: number;
}

interface CropProfile {
  crop: string;
  summary: string;
  ranges: {
    nitrogen: RangeSpec;
    phosphorus: RangeSpec;
    potassium: RangeSpec;
    ph: RangeSpec;
    temperature: RangeSpec;
    humidity: RangeSpec;
    rainfall: RangeSpec;
  };
}

export const SAMPLE_CROP_INPUT: CropInput = {
  nitrogen: 90,
  phosphorus: 45,
  potassium: 42,
  ph: 6.4,
  temperature: 23,
  humidity: 72,
  rainfall: 165,
};

const CROP_PROFILES: CropProfile[] = [
  {
    crop: "Maize",
    summary:
      "Thrives in warm conditions with balanced nitrogen, moderate rainfall, and slightly acidic to neutral loam.",
    ranges: {
      nitrogen: { min: 40, idealMin: 75, idealMax: 120, max: 160 },
      phosphorus: { min: 20, idealMin: 35, idealMax: 65, max: 100 },
      potassium: { min: 20, idealMin: 35, idealMax: 60, max: 95 },
      ph: { min: 5.2, idealMin: 5.8, idealMax: 7.0, max: 7.8 },
      temperature: { min: 15, idealMin: 20, idealMax: 29, max: 36 },
      humidity: { min: 35, idealMin: 55, idealMax: 80, max: 95 },
      rainfall: { min: 60, idealMin: 100, idealMax: 210, max: 300 },
    },
  },
  {
    crop: "Rice",
    summary:
      "Prefers high humidity, abundant rainfall or standing moisture, and higher nitrogen availability.",
    ranges: {
      nitrogen: { min: 50, idealMin: 80, idealMax: 130, max: 170 },
      phosphorus: { min: 20, idealMin: 35, idealMax: 60, max: 90 },
      potassium: { min: 20, idealMin: 35, idealMax: 55, max: 85 },
      ph: { min: 5.0, idealMin: 5.5, idealMax: 6.8, max: 7.5 },
      temperature: { min: 18, idealMin: 22, idealMax: 32, max: 38 },
      humidity: { min: 60, idealMin: 75, idealMax: 92, max: 100 },
      rainfall: { min: 140, idealMin: 180, idealMax: 300, max: 400 },
    },
  },
  {
    crop: "Wheat",
    summary:
      "Suited to cooler to mild temperatures, moderate rainfall, and well-drained neutral soils.",
    ranges: {
      nitrogen: { min: 40, idealMin: 70, idealMax: 115, max: 150 },
      phosphorus: { min: 20, idealMin: 35, idealMax: 60, max: 90 },
      potassium: { min: 20, idealMin: 30, idealMax: 55, max: 85 },
      ph: { min: 5.5, idealMin: 6.0, idealMax: 7.5, max: 8.2 },
      temperature: { min: 8, idealMin: 13, idealMax: 22, max: 29 },
      humidity: { min: 30, idealMin: 45, idealMax: 70, max: 85 },
      rainfall: { min: 45, idealMin: 75, idealMax: 145, max: 220 },
    },
  },
  {
    crop: "Chickpea",
    summary:
      "Adapts well to drier, mild climates with lower nitrogen demand and neutral to slightly alkaline soil.",
    ranges: {
      nitrogen: { min: 10, idealMin: 20, idealMax: 55, max: 90 },
      phosphorus: { min: 30, idealMin: 45, idealMax: 80, max: 110 },
      potassium: { min: 20, idealMin: 35, idealMax: 70, max: 100 },
      ph: { min: 5.8, idealMin: 6.2, idealMax: 7.8, max: 8.5 },
      temperature: { min: 12, idealMin: 17, idealMax: 26, max: 33 },
      humidity: { min: 20, idealMin: 30, idealMax: 60, max: 78 },
      rainfall: { min: 30, idealMin: 55, idealMax: 115, max: 175 },
    },
  },
  {
    crop: "Tomato",
    summary:
      "Favors warm temperatures, balanced potassium and phosphorus for fruiting, and pH around 6.0–6.8.",
    ranges: {
      nitrogen: { min: 45, idealMin: 70, idealMax: 115, max: 155 },
      phosphorus: { min: 30, idealMin: 45, idealMax: 75, max: 110 },
      potassium: { min: 35, idealMin: 50, idealMax: 85, max: 120 },
      ph: { min: 5.4, idealMin: 6.0, idealMax: 6.9, max: 7.5 },
      temperature: { min: 15, idealMin: 20, idealMax: 28, max: 35 },
      humidity: { min: 40, idealMin: 55, idealMax: 78, max: 90 },
      rainfall: { min: 50, idealMin: 80, idealMax: 165, max: 240 },
    },
  },
  {
    crop: "Cotton",
    summary:
      "Performs best in warm, sunny climates with moderate humidity, adequate potassium, and deep soils.",
    ranges: {
      nitrogen: { min: 50, idealMin: 85, idealMax: 130, max: 175 },
      phosphorus: { min: 20, idealMin: 35, idealMax: 65, max: 95 },
      potassium: { min: 25, idealMin: 40, idealMax: 75, max: 110 },
      ph: { min: 5.5, idealMin: 6.0, idealMax: 7.8, max: 8.4 },
      temperature: { min: 19, idealMin: 24, idealMax: 34, max: 40 },
      humidity: { min: 35, idealMin: 50, idealMax: 75, max: 88 },
      rainfall: { min: 50, idealMin: 75, idealMax: 150, max: 220 },
    },
  },
  {
    crop: "Potato",
    summary:
      "Prefers cooler temperatures, higher potassium, and slightly acidic soils (pH 5.2–6.4).",
    ranges: {
      nitrogen: { min: 45, idealMin: 70, idealMax: 115, max: 150 },
      phosphorus: { min: 35, idealMin: 50, idealMax: 85, max: 120 },
      potassium: { min: 45, idealMin: 65, idealMax: 110, max: 150 },
      ph: { min: 4.8, idealMin: 5.2, idealMax: 6.4, max: 7.2 },
      temperature: { min: 10, idealMin: 14, idealMax: 22, max: 28 },
      humidity: { min: 45, idealMin: 60, idealMax: 82, max: 92 },
      rainfall: { min: 55, idealMin: 90, idealMax: 175, max: 250 },
    },
  },
  {
    crop: "Soybean",
    summary:
      "Fixes atmospheric nitrogen moderately, preferring warm temperatures, moderate rainfall, and neutral pH.",
    ranges: {
      nitrogen: { min: 15, idealMin: 25, idealMax: 65, max: 105 },
      phosphorus: { min: 25, idealMin: 40, idealMax: 70, max: 100 },
      potassium: { min: 25, idealMin: 40, idealMax: 75, max: 105 },
      ph: { min: 5.6, idealMin: 6.0, idealMax: 7.0, max: 7.7 },
      temperature: { min: 16, idealMin: 21, idealMax: 30, max: 36 },
      humidity: { min: 45, idealMin: 60, idealMax: 80, max: 92 },
      rainfall: { min: 70, idealMin: 100, idealMax: 195, max: 270 },
    },
  },
];

function scoreRange(value: number, spec: RangeSpec): number {
  if (value >= spec.idealMin && value <= spec.idealMax) {
    return 100;
  }
  if (value < spec.idealMin) {
    if (value <= spec.min) {
      const distance = Math.max(0, spec.min - value);
      const span = Math.max(1, spec.idealMin - spec.min);
      return Math.max(5, Math.round(35 - (distance / span) * 30));
    }
    const ratio = (value - spec.min) / Math.max(0.1, spec.idealMin - spec.min);
    return Math.round(40 + ratio * 55);
  }
  if (value >= spec.max) {
    const distance = Math.max(0, value - spec.max);
    const span = Math.max(1, spec.max - spec.idealMax);
    return Math.max(5, Math.round(35 - (distance / span) * 30));
  }
  const ratio = (spec.max - value) / Math.max(0.1, spec.max - spec.idealMax);
  return Math.round(40 + ratio * 55);
}

function toFactorStatus(score: number): CropFactorInfluence["status"] {
  if (score >= 85) return "Optimal";
  if (score >= 55) return "Acceptable";
  return "Out of range";
}

export function scoreCropProfile(
  input: CropInput,
  profile: CropProfile
): CropMatch {
  const factorPairs: Array<{ label: string; score: number }> = [
    { label: "Nitrogen", score: scoreRange(input.nitrogen, profile.ranges.nitrogen) },
    { label: "Phosphorus", score: scoreRange(input.phosphorus, profile.ranges.phosphorus) },
    { label: "Potassium", score: scoreRange(input.potassium, profile.ranges.potassium) },
    { label: "Soil pH", score: scoreRange(input.ph, profile.ranges.ph) },
    { label: "Temperature", score: scoreRange(input.temperature, profile.ranges.temperature) },
    { label: "Humidity", score: scoreRange(input.humidity, profile.ranges.humidity) },
    { label: "Rainfall", score: scoreRange(input.rainfall, profile.ranges.rainfall) },
  ];

  const factors: CropFactorInfluence[] = factorPairs.map((pair) => ({
    factor: pair.label,
    score: pair.score,
    status: toFactorStatus(pair.score),
  }));

  const weightedTotal =
    factors[0].score * 0.15 +
    factors[1].score * 0.12 +
    factors[2].score * 0.12 +
    factors[3].score * 0.18 +
    factors[4].score * 0.16 +
    factors[5].score * 0.12 +
    factors[6].score * 0.15;

  const suitabilityScore = Math.max(1, Math.min(99, Math.round(weightedTotal)));

  const strongest = [...factors]
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((f) => f.factor.toLowerCase());
  const weakest = [...factors].sort((a, b) => a.score - b.score)[0];

  const reason =
    weakest.score < 60
      ? `${profile.summary} Strongest alignment on ${strongest.join(" and ")}, while ${weakest.factor.toLowerCase()} is outside the preferred band.`
      : `${profile.summary} Strongest alignment on ${strongest.join(" and ")}.`;

  return {
    crop: profile.crop,
    suitabilityScore,
    reason,
    factors,
  };
}

export function recommendCrops(input: CropInput): CropRecommendationResponse {
  const scored = CROP_PROFILES.map((profile) =>
    scoreCropProfile(input, profile)
  ).sort((a, b) => {
    if (b.suitabilityScore !== a.suitabilityScore) {
      return b.suitabilityScore - a.suitabilityScore;
    }
    return a.crop.localeCompare(b.crop);
  });

  return {
    recommendations: scored.slice(0, 3),
    isDemo: true,
    methodologyLabel: "Rule-based demo - not a trained model",
    explanation:
      "Scores are calculated deterministically in TypeScript by comparing your inputs against reference crop suitability bands.",
  };
}
