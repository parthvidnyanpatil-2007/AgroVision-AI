import type { FeatureStatus } from "@/types";

export interface FeatureMatrixRow {
  feature: string;
  route: string;
  status: FeatureStatus;
  implementationNote: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  summary: string;
  milestones: string[];
}

export const ABOUT_CONTENT = {
  mission:
    "Make agricultural data tools clear, honest, and approachable—giving farmers and technical teams one coherent interface to organize soil metrics, weather trends, and field observations.",
  vision:
    "An open, modular smart-farming platform where deterministic agronomic rules and future machine-learning models work side by side with full transparency about how every output is produced.",
  technologyOverview:
    "AgroVision AI is structured with Next.js App Router, strict TypeScript, Tailwind CSS design tokens, Framer Motion accessibility-aware animations, Recharts visualizations, and Zod-validated inputs. Every diagnostic, recommendation, weather, and assistant capability sits behind a clean TypeScript service interface so demonstration adapters can be swapped for live inference APIs without rewriting UI routes.",
};

export const FEATURE_STATUS_MATRIX: FeatureMatrixRow[] = [
  {
    feature: "Navigation, Responsive Shell & Accessibility",
    route: "/",
    status: "Real",
    implementationNote:
      "Full keyboard navigation, reduced-motion support, semantic landmarks, and validated forms.",
  },
  {
    feature: "AI Plant Disease Detection",
    route: "/disease-detection",
    status: "Demo",
    implementationNote:
      "Client-side image validation & deterministic sample classification behind DiseaseDetector; HttpDetector stub ready for vision API.",
  },
  {
    feature: "Crop Recommendation Engine",
    route: "/crop-recommendation",
    status: "Rule-based demo",
    implementationNote:
      "Pure TypeScript agronomic scoring across 7 soil/climate inputs behind CropRecommender; ModelRecommender stub prepared.",
  },
  {
    feature: "Weather Intelligence",
    route: "/weather",
    status: "Demo",
    implementationNote:
      "Defaults to DemoWeatherProvider; switchable to live Open-Meteo API via WEATHER_PROVIDER=open-meteo.",
  },
  {
    feature: "Farmer Dashboard",
    route: "/dashboard",
    status: "Demo",
    implementationNote:
      "Interactive time-range charts and scouting timeline backed by structured sample farm telemetry.",
  },
  {
    feature: "AI Farming Assistant",
    route: "/assistant",
    status: "Demo",
    implementationNote:
      "Keyword-matched built-in agronomic knowledge base with localStorage conversation persistence.",
  },
  {
    feature: "Satellite NDVI & Live Model Training",
    route: "/about",
    status: "Planned",
    implementationNote:
      "Future integration for remote-sensing imagery, sensor webhooks, and calibrated ML inference endpoints.",
  },
];

export const QUALITATIVE_BENEFITS: { title: string; description: string }[] = [
  {
    title: "Unified Decision Context",
    description:
      "Brings soil chemistry, short-term rainfall windows, and field scouting logs together instead of scattering them across spreadsheets.",
  },
  {
    title: "Transparent Reasoning",
    description:
      "Displays factor-by-factor influence charts and explicit demo labels so growers always know whether a result comes from rules, sample data, or a live feed.",
  },
  {
    title: "Accessible in the Field",
    description:
      "Designed across mobile, tablet, and desktop breakpoints with high-contrast typography and reduced-motion support.",
  },
  {
    title: "Extensible Service Boundaries",
    description:
      "Allows cooperatives and engineering teams to connect regional weather feeds or calibrated ML endpoints without rebuilding the front end.",
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "Phase 1 — Current Release",
    title: "Honest Interactive Foundation",
    summary:
      "Complete UI workflows, deterministic rule-based crop scoring, Open-Meteo adapter support, and accessible visualizations.",
    milestones: [
      "Service interfaces for DiseaseDetector, CropRecommender, WeatherProvider, and AssistantProvider",
      "Unit-tested pure TypeScript crop scoring logic and Zod input validation",
      "WCAG AA contrast and prefers-reduced-motion compliance across all 7 routes",
    ],
  },
  {
    phase: "Phase 2 — Model & Sensor Integration",
    title: "Live Inference & Field Telemetry",
    summary:
      "Connect authenticated backend APIs for trained foliar vision models, soil lab imports, and live IoT moisture gateways.",
    milestones: [
      "Implement HttpDetector endpoint backed by a calibrated crop pathology model",
      "Connect ModelRecommender to regionally validated yield and soil datasets",
      "Enable persistent user accounts and multi-farm settings",
    ],
  },
  {
    phase: "Phase 3 — Regional Intelligence",
    title: "Remote Sensing & Agronomist Collaboration",
    summary:
      "Layer satellite vegetation indices and cooperative review workflows onto the core platform.",
    milestones: [
      "Add satellite NDVI overlays and block-level anomaly alerts",
      "Shared scouting reports for direct review with local agronomists",
      "Offline-ready field capture for low-connectivity plots",
    ],
  },
];
