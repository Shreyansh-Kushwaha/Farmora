import type { AIProvider } from "@/lib/ai";
import type { CropType, Diagnosis, Severity } from "@/lib/types";

const DISEASE_TABLE: Record<CropType, { name: string; severity: Severity; cause: string; treatment: string[]; prevention: string[] }[]> = {
  Tomato: [
    {
      name: "Early Blight",
      severity: "Moderate",
      cause: "Alternaria solani fungus, accelerated by humid nights.",
      treatment: ["Mancozeb 75% WP at 2.5g/L every 10 days", "Remove infected lower leaves", "Neem oil 5ml/L weekly as organic option"],
      prevention: ["Mulch to prevent soil splash", "Drip irrigation, never overhead", "2-season crop rotation"],
    },
    {
      name: "Late Blight",
      severity: "High",
      cause: "Phytophthora infestans, thrives in cool wet weather.",
      treatment: ["Metalaxyl + Mancozeb at first symptom", "Destroy infected plants — do not compost"],
      prevention: ["Resistant varieties (Arka Rakshak)", "Spacing for airflow", "Avoid evening irrigation"],
    },
  ],
  Rice: [
    {
      name: "Bacterial Leaf Blight",
      severity: "High",
      cause: "Xanthomonas oryzae, spreads via wind-driven rain.",
      treatment: ["Copper oxychloride 0.3% spray", "Streptomycin sulfate at 100ppm if severe"],
      prevention: ["Resistant varieties (IR-64)", "Balanced N — avoid excess", "Drain field briefly mid-tillering"],
    },
  ],
  Wheat: [
    {
      name: "Yellow Rust",
      severity: "High",
      cause: "Puccinia striiformis, favors cool wet mornings.",
      treatment: ["Propiconazole 25% EC at 1ml/L", "Repeat after 15 days"],
      prevention: ["Resistant varieties (HD-3086)", "Avoid late sowing"],
    },
  ],
  Banana: [
    {
      name: "Panama Wilt",
      severity: "Critical",
      cause: "Fusarium oxysporum f.sp. cubense — soil-borne, persists for years.",
      treatment: ["Carbendazim soil drench 0.1%", "Remove + burn affected mats"],
      prevention: ["Tissue-cultured planting material", "Avoid replant in infected fields", "Soil solarization"],
    },
  ],
  Potato: [
    {
      name: "Late Blight",
      severity: "Critical",
      cause: "Phytophthora infestans — same pathogen as tomato late blight.",
      treatment: ["Cymoxanil + Mancozeb at first symptom", "Hill soil over tubers"],
      prevention: ["Certified seed only", "Destroy volunteer plants", "Forecast-based spray schedule"],
    },
  ],
  Cotton: [
    {
      name: "Healthy",
      severity: "Low",
      cause: "No disease detected. Vigorous growth observed.",
      treatment: ["Continue current regimen"],
      prevention: ["Weekly scouting", "Monitor for whitefly during flowering"],
    },
  ],
  Corn: [
    {
      name: "Northern Leaf Blight",
      severity: "Moderate",
      cause: "Exserohilum turcicum — favored by moderate temps + high humidity.",
      treatment: ["Mancozeb 0.25% spray", "Repeat 10–14 days if needed"],
      prevention: ["Resistant hybrids", "Crop rotation", "Tillage to bury residue"],
    },
  ],
};

export const mockProvider: AIProvider = {
  async diagnoseCrop({ crop }) {
    await new Promise((r) => setTimeout(r, 900));
    const pool = DISEASE_TABLE[crop];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const confidence = 0.78 + Math.random() * 0.2;
    const result: Diagnosis = {
      id: `d_${Date.now()}`,
      crop,
      disease: pick.name,
      confidence: Number(confidence.toFixed(2)),
      severity: pick.severity,
      cause: pick.cause,
      treatment: pick.treatment,
      prevention: pick.prevention,
      createdAt: new Date().toISOString(),
    };
    return result;
  },

  async recommendIrrigation({ acreage, soilMoisturePct, tempC, rainForecastMm }) {
    await new Promise((r) => setTimeout(r, 500));
    const baseLitersPerAcre = 1800;
    const tempFactor = tempC > 32 ? 1.15 : tempC < 24 ? 0.85 : 1;
    const moistureDeficit = Math.max(0, (60 - soilMoisturePct) / 60);
    const liters = Math.round(baseLitersPerAcre * acreage * tempFactor * moistureDeficit);
    const rainCoversNeed = rainForecastMm > 12;
    return {
      decision: rainCoversNeed || soilMoisturePct > 55 ? "skip" : "irrigate",
      reason: rainCoversNeed
        ? `${rainForecastMm}mm rain forecast covers crop water need. Skipping saves resources.`
        : soilMoisturePct > 55
        ? "Soil moisture is sufficient — re-check in 24h."
        : `Soil moisture at ${soilMoisturePct}% is below crop comfort. Irrigation recommended.`,
      litersNeeded: liters,
      bestTime: "5:30 AM (low evapotranspiration window)",
    };
  },

  async recommendFertilizer({ crop, soilPh, nitrogen, phosphorus, potassium, stage }) {
    await new Promise((r) => setTimeout(r, 500));
    const deficiencies: { nutrient: string; severity: Severity; note: string }[] = [];
    if (nitrogen < 200) deficiencies.push({ nutrient: "Nitrogen", severity: "High", note: "Below threshold for vegetative vigor — yellowing likely" });
    if (phosphorus < 25) deficiencies.push({ nutrient: "Phosphorus", severity: "Moderate", note: "Root development may slow" });
    if (potassium < 150) deficiencies.push({ nutrient: "Potassium", severity: "Moderate", note: "Reduced fruit weight + disease tolerance" });
    if (soilPh < 6.0) deficiencies.push({ nutrient: "pH", severity: "Moderate", note: "Soil acidic — apply lime at 200kg/acre" });
    if (soilPh > 7.8) deficiencies.push({ nutrient: "pH", severity: "Moderate", note: "Soil alkaline — apply gypsum + organic matter" });

    const primary = [
      `Urea — ${stage === "Vegetative" ? "60kg/acre split in 2 doses" : "30kg/acre top-dress"}`,
      `DAP — 50kg/acre at planting, drill below seed row`,
      `MOP — 35kg/acre during ${crop === "Tomato" || crop === "Banana" ? "fruiting" : "tillering"}`,
    ];
    const organic = [
      "Vermicompost at 2 tonnes/acre, 2 weeks before sowing",
      "Jeevamrit foliar spray every 10 days",
      "Green manure (sun hemp) before next season",
    ];
    const schedule = [
      { week: 1, action: "Basal: DAP + half MOP, broadcast and incorporate" },
      { week: 3, action: "Top-dress urea (first split)" },
      { week: 6, action: `${crop === "Tomato" || crop === "Banana" ? "Fruiting boost" : "Tillering boost"}: urea second split + remaining MOP` },
      { week: 9, action: "Foliar micronutrient mix (Zn + B)" },
    ];
    return { primary, organic, schedule, deficiencies };
  },
};
