import type {
  HowItWorksStep,
  IllustrativeTestimonial,
  NavItem,
  PlatformFeature,
  PlatformStat,
  SolutionCardData,
} from "@/types";

export const SITE_CONFIG = {
  name: "AgroVision AI",
  tagline: "Smarter Farming. Better Harvests.",
  heroHeadline: "Grow Smarter. Farm Better.",
  contactEmail: "hello@example.com",
  disclaimerNote:
    "Demonstration features use rule-based logic or sample datasets and do not constitute professional agronomic advice.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Disease Detection", href: "/disease-detection" },
  { label: "Crop Advisor", href: "/crop-recommendation" },
  { label: "Weather", href: "/weather" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Assistant", href: "/assistant" },
  { label: "About", href: "/about" },
];

export const PLATFORM_STATS: PlatformStat[] = [
  {
    id: "ai-tools",
    label: "Platform Modules",
    value: 5,
    description: "Disease, crop, weather, dashboard, and assistant tools",
  },
  {
    id: "pages",
    label: "Dedicated Pages",
    value: 7,
    description: "Focused workflows from overview to field diagnostics",
  },
  {
    id: "breakpoints",
    label: "Responsive Breakpoints",
    value: 3,
    description: "Engineered for mobile, tablet, and desktop screens",
  },
];

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    id: "disease-detection",
    title: "AI Plant Disease Detection",
    description:
      "Upload a leaf photo to preview a structured diagnostic workflow with severity indicators and safe next-step checklists.",
    href: "/disease-detection",
    iconName: "scan",
    status: "Demo",
  },
  {
    id: "crop-recommendation",
    title: "Crop Recommendation",
    description:
      "Enter soil NPK, pH, temperature, humidity, and rainfall to rank candidate crops using transparent agronomic scoring.",
    href: "/crop-recommendation",
    iconName: "sprout",
    status: "Rule-based demo",
  },
  {
    id: "weather-intelligence",
    title: "Weather Intelligence",
    description:
      "Inspect 7-day forecasts, 48-hour temperature and rainfall charts, and custom coordinate lookups across agricultural regions.",
    href: "/weather",
    iconName: "cloudSun",
    status: "Demo",
  },
  {
    id: "farmer-dashboard",
    title: "Farmer Dashboard",
    description:
      "Monitor sample field telemetry, soil moisture comparisons, crop health distribution, and recent scouting logs.",
    href: "/dashboard",
    iconName: "layoutDashboard",
    status: "Demo",
  },
  {
    id: "ai-assistant",
    title: "AI Farming Assistant",
    description:
      "Ask common agronomic questions in a structured Q&A workspace backed by a built-in agricultural knowledge base.",
    href: "/assistant",
    iconName: "messageSquare",
    status: "Demo",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Connect field data",
    description:
      "Bring together soil nutrient measurements, leaf images, and regional coordinates in one consistent interface.",
  },
  {
    step: "02",
    title: "Analyse with AI",
    description:
      "Inspect transparent scoring rules, structured diagnostic previews, and weather time-series visualizations.",
  },
  {
    step: "03",
    title: "Act on recommendations",
    description:
      "Review practical checklists and factor breakdowns, then verify critical interventions with a local agronomist.",
  },
];

export const SOLUTION_CARDS: SolutionCardData[] = [
  {
    id: "vision-diagnostics",
    title: "Foliar Diagnostics Pipeline",
    capability:
      "Image upload validation, deterministic diagnostic preview, and structured care checklists.",
    status: "Demo",
    explanation:
      "Demonstrates the front-end inspection flow using a fixed sample set before live vision inference is connected.",
  },
  {
    id: "agronomic-scoring",
    title: "Soil & Climate Crop Matcher",
    capability:
      "Multi-factor suitability scoring across N, P, K, soil pH, temperature, humidity, and rainfall.",
    status: "Rule-based demo",
    explanation:
      "Runs a deterministic pure-TypeScript scoring engine with per-factor influence transparency.",
  },
  {
    id: "satellite-yield-model",
    title: "Remote Sensing & Model Inference",
    capability:
      "Live neural disease classification, satellite NDVI ingestion, and regional yield modeling.",
    status: "Planned",
    explanation:
      "Architecture interfaces are already isolated in service layers for seamless backend model integration.",
  },
];

export const ILLUSTRATIVE_TESTIMONIALS: IllustrativeTestimonial[] = [
  {
    id: "persona-wheat",
    quote:
      "Having soil pH, rainfall forecasts, and scouting notes on one screen makes pre-seeding planning far clearer to organize.",
    persona: "Sample persona: wheat grower",
    regionLabel: "Temperate grain belt (illustrative)",
    label: "Sample content - illustrative",
  },
  {
    id: "persona-orchard",
    quote:
      "Visualizing 48-hour rain probability alongside moisture bars helps structure weekly field checks without switching tools.",
    persona: "Sample persona: vegetable & orchard manager",
    regionLabel: "Irrigated valley (illustrative)",
    label: "Sample content - illustrative",
  },
  {
    id: "persona-coop",
    quote:
      "Clear labels showing what is rule-based versus planned make it straightforward for our technical team to evaluate workflows.",
    persona: "Sample persona: agricultural cooperative advisor",
    regionLabel: "Mixed cropping region (illustrative)",
    label: "Sample content - illustrative",
  },
];
