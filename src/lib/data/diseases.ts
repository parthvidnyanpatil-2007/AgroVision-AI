import type { DiseaseDetectionResult } from "@/types";

export const SAMPLE_DISEASE_CATALOG: DiseaseDetectionResult[] = [
  {
    id: "early-blight",
    diseaseName: "Early Blight (Alternaria-like Pattern)",
    cropContext: "Tomato / Potato (Sample class)",
    demoConfidencePercent: 84,
    severity: "Moderate",
    summary:
      "Sample diagnostic profile showing concentric dark lesions typical of foliar fungal stress in older lower leaves.",
    generalGuidance: [
      "Isolate severely spotted lower foliage and avoid overhead watering late in the day.",
      "Improve airflow around plant canopies through prudent spacing or staking.",
      "Rotate solanaceous crops across seasons and sanitize pruning tools between rows.",
      "Confirm diagnosis and any targeted treatment plan with a local agronomist before applying inputs.",
    ],
    disclaimer:
      "Demonstration output only — confirm with a local agronomist before taking field action.",
    isDemo: true,
  },
  {
    id: "leaf-rust",
    diseaseName: "Common Leaf Rust Profile",
    cropContext: "Wheat / Maize (Sample class)",
    demoConfidencePercent: 79,
    severity: "Moderate",
    summary:
      "Sample diagnostic profile representing scattered cinnamon-brown pustules across upper and lower leaf surfaces.",
    generalGuidance: [
      "Scout neighboring field blocks to assess whether symptoms are localized or spreading.",
      "Record humidity and dew persistence trends using the Weather Intelligence module.",
      "Prioritize resistant cultivars in future planting cycles where rust pressure recurs.",
      "Confirm with a local agronomist before selecting any fungicide or intervention.",
    ],
    disclaimer:
      "Demonstration output only — confirm with a local agronomist before taking field action.",
    isDemo: true,
  },
  {
    id: "powdery-mildew",
    diseaseName: "Powdery Mildew Surface Pattern",
    cropContext: "Cucurbits / Pulses (Sample class)",
    demoConfidencePercent: 88,
    severity: "Low",
    summary:
      "Sample diagnostic profile depicting light powdery surface patches often linked to warm days and humid nights.",
    generalGuidance: [
      "Inspect shaded inner canopy leaves early in the morning for spreading patches.",
      "Avoid excessive nitrogen top-dressing that promotes overly dense, humid foliage.",
      "Remove heavily affected leaves from small plots to reduce spore load.",
      "Confirm with a local agronomist for crop-specific thresholds and approved options.",
    ],
    disclaimer:
      "Demonstration output only — confirm with a local agronomist before taking field action.",
    isDemo: true,
  },
  {
    id: "healthy-foliage",
    diseaseName: "Healthy Foliage (No Sample Lesion Match)",
    cropContext: "General Broadleaf / Cereal (Sample class)",
    demoConfidencePercent: 91,
    severity: "Low",
    summary:
      "Sample diagnostic profile representing uniform leaf coloration without prominent necrotic or chlorotic lesions.",
    generalGuidance: [
      "Continue routine weekly scouting across field edges and low-lying zones.",
      "Track soil moisture and regional weather shifts to stay ahead of stress events.",
      "Document baseline leaf photos during vegetative stages for seasonal comparison.",
      "Confirm any subtle nutrient or pest signs with a local agronomist if symptoms appear.",
    ],
    disclaimer:
      "Demonstration output only — confirm with a local agronomist before taking field action.",
    isDemo: true,
  },
  {
    id: "bacterial-leaf-spot",
    diseaseName: "Bacterial Leaf Spot Profile",
    cropContext: "Pepper / Tomato (Sample class)",
    demoConfidencePercent: 76,
    severity: "High",
    summary:
      "Sample diagnostic profile representing water-soaked angular spots that can coalesce under warm, wet conditions.",
    generalGuidance: [
      "Avoid working inside wet canopies to prevent mechanical spread along rows.",
      "Switch from overhead sprinklers to drip or furrow irrigation where feasible.",
      "Use certified clean seed and remove crop residue after harvest.",
      "Confirm pathogen identity with a local agronomist or plant clinic before treatment.",
    ],
    disclaimer:
      "Demonstration output only — confirm with a local agronomist before taking field action.",
    isDemo: true,
  },
];

export const SAMPLE_LEAF_PRESETS = [
  {
    id: "sample-healthy",
    label: "Sample: Healthy Leaf",
    fileName: "sample-healthy-leaf.svg",
    publicPath: "/images/crop-leaf-healthy.svg",
  },
  {
    id: "sample-blight",
    label: "Sample: Spotted Leaf",
    fileName: "sample-blight-leaf.svg",
    publicPath: "/images/crop-leaf-blight.svg",
  },
  {
    id: "sample-rust",
    label: "Sample: Rust Pattern",
    fileName: "sample-rust-leaf.svg",
    publicPath: "/images/crop-leaf-rust.svg",
  },
] as const;

export const PLANNED_DETECTION_PIPELINE = [
  {
    step: "1. Image Upload & Validation",
    detail:
      "Client normalizes resolution, strips unnecessary EXIF metadata, and sends a compressed payload over HTTPS.",
  },
  {
    step: "2. Vision Inference Service",
    detail:
      "An HttpDetector adapter forwards the image to a dedicated vision model API for multi-class foliar classification and confidence calibration.",
  },
  {
    step: "3. Agronomic Verification",
    detail:
      "Structured predictions pair with regional crop context and explicit guidance to verify high-severity findings with a local agronomist.",
  },
] as const;
