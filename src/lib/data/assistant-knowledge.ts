export interface KnowledgeEntry {
  id: string;
  topic: string;
  keywords: string[];
  answer: string;
}

export const SUGGESTED_ASSISTANT_QUESTIONS: string[] = [
  "When should I irrigate tomatoes?",
  "What causes yellow leaves on maize?",
  "How can crop rotation reduce pests?",
  "What does soil pH affect?",
  "How do I read soil NPK numbers?",
];

export const ASSISTANT_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "tomato-irrigation",
    topic: "Tomato Irrigation Timing",
    keywords: ["irrigate", "irrigation", "water", "watering", "tomato", "tomatoes"],
    answer:
      "Water tomatoes consistently at the base rather than over the foliage, ideally in the early morning so surface moisture dries quickly. Aim for steady root-zone moisture—avoiding sharp dry-then-flood cycles that stress fruit development—and check the top 5–8 cm of soil before running drip cycles. Check the Weather Intelligence tool before scheduling irrigation if rain is forecast.",
  },
  {
    id: "maize-yellow-leaves",
    topic: "Maize Leaf Chlorosis",
    keywords: ["yellow", "yellowing", "chlorosis", "maize", "corn", "leaves"],
    answer:
      "Yellowing leaves on maize can stem from several distinct causes: nitrogen deficiency often starts as a V-shaped yellowing along older lower leaves, waterlogged soils limit root oxygen uptake, and cool early-season weather can temporarily slow nutrient movement. Inspect whether older or newer leaves are affected first, verify soil drainage, and confirm any nutrient correction with a soil test or local agronomist.",
  },
  {
    id: "crop-rotation",
    topic: "Crop Rotation & Pest Management",
    keywords: ["rotation", "rotate", "pest", "pests", "break", "cycle"],
    answer:
      "Rotating crops across botanical families—such as alternating cereals like wheat or maize with legumes like chickpea or soybean—helps interrupt pest and soil-borne pathogen lifecycles that depend on a single host. Legumes also support biological nitrogen fixation and let farmers vary root depths and weed-control strategies across seasons.",
  },
  {
    id: "soil-ph",
    topic: "Soil pH & Nutrient Availability",
    keywords: ["ph", "acid", "alkaline", "acidity", "alkalinity", "lime"],
    answer:
      "Soil pH controls how readily plant roots can absorb dissolved nutrients and influences beneficial soil microbes. Most field and vegetable crops absorb phosphorus, nitrogen, and micronutrients most effectively in a slightly acidic to neutral band (roughly pH 6.0 to 7.0). Always base lime or sulfur adjustments on a laboratory soil test rather than visual guesses.",
  },
  {
    id: "soil-npk",
    topic: "Nitrogen, Phosphorus, and Potassium (NPK)",
    keywords: ["npk", "nitrogen", "phosphorus", "potassium", "fertilizer", "nutrients"],
    answer:
      "Nitrogen (N) drives leafy vegetative growth, phosphorus (P) supports early root establishment and energy transfer, and potassium (K) regulates water balance and stalk strength. You can test different NPK combinations in the Crop Recommendation tool to see how nutrient levels shift suitability scores.",
  },
  {
    id: "disease-scouting",
    topic: "Foliar Disease Scouting",
    keywords: ["blight", "rust", "mildew", "fungal", "spot", "disease", "lesion"],
    answer:
      "Routine scouting works best in dry morning light while inspecting both upper and lower leaf surfaces across field edges and low-lying rows. Record weather humidity alongside symptom photos, avoid brushing through wet foliage, and use the AI Plant Disease Detection demo to preview a structured diagnostic report before consulting a local agronomist.",
  },
];

export const ASSISTANT_FALLBACK_REPLY =
  "I don't have a specific entry for that topic in the built-in demo knowledge set. Try exploring the Crop Recommendation tool for soil & climate scoring, the Weather Intelligence page for local forecasts, or the Disease Detection demo for leaf inspection workflows—and always consult a local agronomist for field-specific decisions.";
