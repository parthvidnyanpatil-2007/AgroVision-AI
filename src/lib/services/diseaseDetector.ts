import { SAMPLE_DISEASE_CATALOG } from "@/lib/data/diseases";
import type { DiseaseDetectionInput, DiseaseDetectionResult } from "@/types";

export interface DiseaseDetector {
  readonly mode: "demo" | "http";
  detect(image: DiseaseDetectionInput): Promise<DiseaseDetectionResult>;
}

/**
 * Deterministic demonstration detector.
 * Maps an uploaded image's size and filename to a fixed sample catalog entry
 * rather than generating random numbers or implying live inference.
 */
export class DemoDetector implements DiseaseDetector {
  readonly mode = "demo" as const;

  async detect(image: DiseaseDetectionInput): Promise<DiseaseDetectionResult> {
    await new Promise((resolve) => setTimeout(resolve, 1450));

    const nameHash = Array.from(image.fileName).reduce(
      (acc, char) => acc + char.charCodeAt(0),
      0
    );
    const index =
      (Math.abs(image.fileSize) + nameHash) % SAMPLE_DISEASE_CATALOG.length;

    return SAMPLE_DISEASE_CATALOG[index];
  }
}

/**
 * Future HTTP inference adapter stub.
 * Preserves the exact DiseaseDetector contract for connecting a trained
 * foliar pathology endpoint without modifying UI components.
 */
export class HttpDetector implements DiseaseDetector {
  readonly mode = "http" as const;
  private readonly endpointUrl: string;

  constructor(endpointUrl = "/api/disease-detect") {
    this.endpointUrl = endpointUrl;
  }

  async detect(image: DiseaseDetectionInput): Promise<DiseaseDetectionResult> {
    void image;
    throw new Error(
      `HttpDetector (${this.endpointUrl}) is not connected yet. Switch to DemoDetector until a trained inference service is configured.`
    );
  }
}
