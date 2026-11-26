import type { Metadata } from "next";
import { CropRecommendationView } from "@/components/crop/CropRecommendationView";

export const metadata: Metadata = {
  title: "Crop Recommendation",
  description:
    "Rule-based crop suitability scoring across soil NPK, pH, temperature, humidity, and rainfall.",
};

export default function CropRecommendationPage() {
  return <CropRecommendationView />;
}
