import type { CropType, Severity } from "@/lib/types";

export interface DiseaseMeta {
  displayName: string;
  crop: CropType;
  severity: Severity;
  cause: string;
  treatment: string[];
  prevention: string[];
}

/**
 * Maps PlantVillage class labels to human-readable disease metadata.
 *
 * The HuggingFace model `wambugu71/crop_leaf_diseases_vit` returns these exact
 * labels. We narrow to the 3 crops we ship (Tomato/Potato/Corn) — the model
 * also covers Apple/Grape/Orange/etc. but we filter those out at runtime.
 */
export const DISEASE_METADATA: Record<string, DiseaseMeta> = {
  // ── Tomato ──────────────────────────────────────────────────────────────
  "Tomato___Bacterial_spot": {
    displayName: "Bacterial Spot",
    crop: "Tomato",
    severity: "High",
    cause: "Xanthomonas bacteria — spreads via splashing water, infected seed, and warm humid conditions.",
    treatment: [
      "Copper-based bactericide (copper hydroxide 2g/L) every 7 days",
      "Remove and destroy infected leaves — do not compost",
      "Streptocycline + copper combination for severe outbreaks",
    ],
    prevention: [
      "Use certified disease-free seed",
      "Drip irrigation, never overhead — leaves should stay dry",
      "3-year crop rotation away from solanaceous crops",
    ],
  },
  "Tomato___Early_blight": {
    displayName: "Early Blight",
    crop: "Tomato",
    severity: "Moderate",
    cause: "Alternaria solani fungus — favored by warm humid nights and overhead watering.",
    treatment: [
      "Mancozeb 75% WP at 2.5g/L every 10 days",
      "Remove and burn infected lower leaves",
      "Neem oil 5ml/L weekly as organic alternative",
    ],
    prevention: [
      "Mulch heavily to prevent soil splash onto leaves",
      "Stake plants for airflow",
      "2-season crop rotation",
    ],
  },
  "Tomato___Late_blight": {
    displayName: "Late Blight",
    crop: "Tomato",
    severity: "Critical",
    cause: "Phytophthora infestans — devastating water mold, thrives in cool wet weather.",
    treatment: [
      "Metalaxyl + Mancozeb (Ridomil) at first symptom — act within 24h",
      "Destroy infected plants completely; do not compost",
      "Cymoxanil for systemic protection of remaining plants",
    ],
    prevention: [
      "Plant resistant varieties (Arka Rakshak, Arka Samrat)",
      "Wide spacing for airflow",
      "Avoid evening irrigation; drip only",
    ],
  },
  "Tomato___Leaf_Mold": {
    displayName: "Leaf Mold",
    crop: "Tomato",
    severity: "Moderate",
    cause: "Passalora fulva fungus — common in greenhouses with high humidity (>85%).",
    treatment: [
      "Chlorothalonil 75% WP at 2g/L",
      "Improve ventilation immediately if grown under cover",
      "Remove lower infected leaves",
    ],
    prevention: [
      "Reduce humidity below 80% via ventilation",
      "Wider plant spacing",
      "Resistant varieties for protected cultivation",
    ],
  },
  "Tomato___Septoria_leaf_spot": {
    displayName: "Septoria Leaf Spot",
    crop: "Tomato",
    severity: "Moderate",
    cause: "Septoria lycopersici fungus — splash-dispersed during rain.",
    treatment: [
      "Mancozeb or Chlorothalonil 2g/L every 7–10 days",
      "Remove infected leaves promptly",
      "Copper fungicide as organic option",
    ],
    prevention: [
      "Mulch to prevent splash",
      "Stake plants and prune lower leaves",
      "Crop rotation; avoid working among wet plants",
    ],
  },
  "Tomato___Spider_mites Two-spotted_spider_mite": {
    displayName: "Two-Spotted Spider Mite",
    crop: "Tomato",
    severity: "Moderate",
    cause: "Tetranychus urticae — tiny mites, multiply rapidly in hot dry weather.",
    treatment: [
      "Spiromesifen 22.9% SC at 1ml/L",
      "Neem oil 5ml/L + soap as organic option",
      "Strong water spray on undersides to dislodge mites",
    ],
    prevention: [
      "Maintain humidity (mites hate moisture)",
      "Encourage predatory mites (Phytoseiulus)",
      "Avoid broad-spectrum insecticides that kill predators",
    ],
  },
  "Tomato___Target_Spot": {
    displayName: "Target Spot",
    crop: "Tomato",
    severity: "Moderate",
    cause: "Corynespora cassiicola fungus — concentric ring lesions on leaves and fruit.",
    treatment: [
      "Azoxystrobin 23% SC at 1ml/L",
      "Mancozeb as alternative",
      "Remove infected leaves and fruit",
    ],
    prevention: [
      "Avoid overhead irrigation",
      "Stake and prune for airflow",
      "Resistant varieties where available",
    ],
  },
  "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
    displayName: "Yellow Leaf Curl Virus (TYLCV)",
    crop: "Tomato",
    severity: "Critical",
    cause: "Begomovirus transmitted by whiteflies (Bemisia tabaci). No cure once infected.",
    treatment: [
      "Remove and destroy infected plants — virus has no cure",
      "Aggressive whitefly control (Imidacloprid, yellow sticky traps)",
      "Reflective mulch to repel whiteflies",
    ],
    prevention: [
      "Plant resistant varieties (Arka Rakshak, Sankranti)",
      "Insect-proof nursery (40-mesh net)",
      "Whitefly barrier crops (maize) around tomato plot",
    ],
  },
  "Tomato___Tomato_mosaic_virus": {
    displayName: "Tomato Mosaic Virus (ToMV)",
    crop: "Tomato",
    severity: "High",
    cause: "Tobamovirus — extremely stable, spreads via contaminated tools, hands, seed.",
    treatment: [
      "No cure — remove and destroy infected plants immediately",
      "Sterilize tools with 1% bleach solution between plants",
      "Wash hands thoroughly; avoid tobacco use near plants",
    ],
    prevention: [
      "Use ToMV-resistant varieties (Tm-2² gene)",
      "Hot-water seed treatment (50°C, 25 min)",
      "Strict tool/hand hygiene",
    ],
  },
  "Tomato___healthy": {
    displayName: "Healthy",
    crop: "Tomato",
    severity: "Low",
    cause: "No disease detected. Plant shows normal coloration and structure.",
    treatment: ["Continue current management regimen"],
    prevention: [
      "Weekly scouting for early symptoms",
      "Maintain balanced nutrition (avoid nitrogen overdose)",
      "Monitor undersides of leaves for whitefly during flowering",
    ],
  },

  // ── Potato ──────────────────────────────────────────────────────────────
  "Potato___Early_blight": {
    displayName: "Early Blight",
    crop: "Potato",
    severity: "Moderate",
    cause: "Alternaria solani fungus — affects older leaves first; favored by alternating wet/dry conditions.",
    treatment: [
      "Mancozeb 75% WP at 2.5g/L every 10 days",
      "Chlorothalonil as alternative",
      "Remove infected lower leaves",
    ],
    prevention: [
      "Maintain balanced N and K — avoid stressed plants",
      "Crop rotation (3 years away from solanaceae)",
      "Hill soil over tubers to prevent infection",
    ],
  },
  "Potato___Late_blight": {
    displayName: "Late Blight",
    crop: "Potato",
    severity: "Critical",
    cause: "Phytophthora infestans — the cause of the Irish potato famine. Acts fast in cool wet conditions.",
    treatment: [
      "Cymoxanil + Mancozeb at first symptom — speed is critical",
      "Destroy infected plants and tubers; do not store",
      "Metalaxyl-based fungicides for systemic protection",
    ],
    prevention: [
      "Use certified seed only — never plant suspect tubers",
      "Hill soil deeply over tubers",
      "Forecast-based preventive sprays in high-risk windows",
      "Destroy volunteer potato plants",
    ],
  },
  "Potato___healthy": {
    displayName: "Healthy",
    crop: "Potato",
    severity: "Low",
    cause: "No disease detected.",
    treatment: ["Continue current regimen"],
    prevention: [
      "Weekly scouting, especially during cool wet weather",
      "Monitor for late blight forecast alerts",
      "Hill soil regularly",
    ],
  },

  // ── Corn (Maize) ────────────────────────────────────────────────────────
  "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
    displayName: "Gray Leaf Spot",
    crop: "Corn",
    severity: "High",
    cause: "Cercospora zeae-maydis fungus — survives in residue, severe under continuous-corn cultivation.",
    treatment: [
      "Pyraclostrobin or Azoxystrobin spray at tasseling",
      "Mancozeb as economical alternative",
    ],
    prevention: [
      "Plant resistant hybrids",
      "Tillage to bury residue",
      "Rotate with non-host crops (soybean, wheat)",
    ],
  },
  "Corn_(maize)___Common_rust_": {
    displayName: "Common Rust",
    crop: "Corn",
    severity: "Moderate",
    cause: "Puccinia sorghi fungus — windborne spores from southern regions, favored by cool wet weather.",
    treatment: [
      "Propiconazole at first pustule appearance",
      "Mancozeb 0.25% spray",
      "Usually self-limiting if hybrid is moderately resistant",
    ],
    prevention: [
      "Plant resistant hybrids — most modern hybrids tolerate it",
      "Early planting to avoid peak spore flights",
    ],
  },
  "Corn_(maize)___Northern_Leaf_Blight": {
    displayName: "Northern Leaf Blight",
    crop: "Corn",
    severity: "High",
    cause: "Exserohilum turcicum fungus — favored by moderate temperatures (18–27°C) and high humidity.",
    treatment: [
      "Mancozeb 0.25% spray at first symptom",
      "Repeat after 10–14 days if conditions persist",
      "Propiconazole for severe outbreaks",
    ],
    prevention: [
      "Plant resistant hybrids (Ht1, Ht2, Ht3 genes)",
      "Crop rotation away from corn for 1 year",
      "Tillage to bury infected residue",
    ],
  },
  "Corn_(maize)___healthy": {
    displayName: "Healthy",
    crop: "Corn",
    severity: "Low",
    cause: "No disease detected.",
    treatment: ["Continue current regimen"],
    prevention: [
      "Scout weekly during tasseling and silking",
      "Monitor for fall armyworm — major pest threat",
    ],
  },
};

/**
 * Allowed PlantVillage labels for our 3 supported crops.
 * Predictions outside this set are filtered (model also covers Apple/Grape/etc.)
 */
export const ALLOWED_LABELS = Object.keys(DISEASE_METADATA);

// Different forks of the PlantVillage label set capitalize and punctuate labels
// inconsistently — e.g. `Potato___Early_blight` vs `Potato___Early_Blight`,
// `Corn_(maize)___Common_rust_` vs `Corn___Common_Rust`. Normalize both sides
// before lookup so we don't miss confident predictions on a casing nit.
function normalizeLabel(s: string): string {
  return s.toLowerCase().replace(/_\(maize\)/g, "").replace(/_+$/, "");
}

const NORMALIZED_INDEX = new Map<string, string>(
  Object.keys(DISEASE_METADATA).map((k) => [normalizeLabel(k), k]),
);

export function findMeta(label: string): DiseaseMeta | undefined {
  const canonical = NORMALIZED_INDEX.get(normalizeLabel(label));
  return canonical ? DISEASE_METADATA[canonical] : undefined;
}

export function labelMatchesCrop(label: string, crop: CropType): boolean {
  return findMeta(label)?.crop === crop;
}
