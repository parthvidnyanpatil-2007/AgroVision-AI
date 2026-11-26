import { recommendCrops } from "@/lib/crop/demoRecommender";
import type { CropInput, CropRecommendationResponse } from "@/types";

export interface CropRecommender {
  readonly mode: "rule-based" | "model";
  recommend(input: CropInput): Promise<CropRecommendationResponse>;
}

/**
 * Active rule-based recommender backed by the pure TypeScript scoring engine.
 */
export class RuleBasedRecommender implements CropRecommender {
  readonly mode = "rule-based" as const;

  async recommend(input: CropInput): Promise<CropRecommendationResponse> {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return recommendCrops(input);
  }
}

/**
 * Placeholder adapter for a future trained ML recommendation model.
 */
export class ModelRecommender implements CropRecommender {
  readonly mode = "model" as const;
  private readonly endpointUrl: string;

  constructor(endpointUrl = "/api/crop-recommend") {
    this.endpointUrl = endpointUrl;
  }

  async recommend(input: CropInput): Promise<CropRecommendationResponse> {
    void input;
    throw new Error(
      `ModelRecommender (${this.endpointUrl}) is planned and not connected yet.`
    );
  }
}
