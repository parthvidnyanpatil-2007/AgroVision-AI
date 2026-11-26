import type { Metadata } from "next";
import { DiseaseDetectionView } from "@/components/disease/DiseaseDetectionView";

export const metadata: Metadata = {
  title: "AI Plant Disease Detection",
  description:
    "Upload a leaf image to preview AgroVision AI's deterministic foliar disease detection demonstration workflow.",
};

export default function DiseaseDetectionPage() {
  return <DiseaseDetectionView />;
}
