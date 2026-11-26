import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mission, vision, technology overview, feature transparency matrix, and AI integration roadmap for AgroVision AI.",
};

export default function AboutPage() {
  return <AboutView />;
}
