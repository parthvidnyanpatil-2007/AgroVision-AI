import { describe, expect, it } from "vitest";
import { recommendCrops, SAMPLE_CROP_INPUT } from "./demoRecommender";
import type { CropInput } from "@/types";

describe("recommendCrops (rule-based demo recommender)", () => {
  it("returns top three recommendations with transparent demo metadata", () => {
    const result = recommendCrops(SAMPLE_CROP_INPUT);

    expect(result.isDemo).toBe(true);
    expect(result.methodologyLabel).toBe("Rule-based demo - not a trained model");
    expect(result.recommendations).toHaveLength(3);
    expect(result.recommendations[0].suitabilityScore).toBeGreaterThanOrEqual(
      result.recommendations[1].suitabilityScore
    );
    expect(result.recommendations[1].suitabilityScore).toBeGreaterThanOrEqual(
      result.recommendations[2].suitabilityScore
    );
    expect(result.recommendations[0].factors).toHaveLength(7);
  });

  it("ranks Wheat or Potato high for cool, moderate-rainfall conditions", () => {
    const coolInput: CropInput = {
      nitrogen: 80,
      phosphorus: 55,
      potassium: 70,
      ph: 5.9,
      temperature: 16,
      humidity: 62,
      rainfall: 110,
    };

    const result = recommendCrops(coolInput);
    const topNames = result.recommendations.map((r) => r.crop);

    expect(topNames.some((name) => name === "Wheat" || name === "Potato")).toBe(
      true
    );
  });

  it("ranks Rice highest for warm, humid, high-rainfall profiles", () => {
    const wetTropicalInput: CropInput = {
      nitrogen: 100,
      phosphorus: 45,
      potassium: 40,
      ph: 6.1,
      temperature: 27,
      humidity: 86,
      rainfall: 245,
    };

    const result = recommendCrops(wetTropicalInput);
    expect(result.recommendations[0].crop).toBe("Rice");
    expect(result.recommendations[0].suitabilityScore).toBeGreaterThan(85);
  });

  it("ranks Chickpea high for low-nitrogen, dry, neutral-alkaline conditions", () => {
    const dryPulseInput: CropInput = {
      nitrogen: 30,
      phosphorus: 60,
      potassium: 50,
      ph: 7.2,
      temperature: 21,
      humidity: 42,
      rainfall: 75,
    };

    const result = recommendCrops(dryPulseInput);
    expect(result.recommendations[0].crop).toBe("Chickpea");
  });

  it("is deterministic for identical inputs", () => {
    const first = recommendCrops(SAMPLE_CROP_INPUT);
    const second = recommendCrops(SAMPLE_CROP_INPUT);

    expect(first).toEqual(second);
  });
});
