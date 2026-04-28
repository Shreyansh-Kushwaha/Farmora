/**
 * Pluggable AI service layer.
 *
 * Set AI_PROVIDER in env. Default is "mock" — works with no API keys.
 * Each adapter implements the same interface so callers stay provider-agnostic.
 */
import type { CropType, Diagnosis, Severity } from "@/lib/types";
import { mockProvider } from "./providers/mock";
import { huggingfaceProvider } from "./providers/huggingface";

export interface AIProvider {
  diagnoseCrop(input: { crop: CropType; imageDataUrl?: string }): Promise<Diagnosis>;
  recommendIrrigation(input: {
    crop: CropType;
    acreage: number;
    soilMoisturePct: number;
    tempC: number;
    rainForecastMm: number;
  }): Promise<{
    decision: "irrigate" | "skip";
    reason: string;
    litersNeeded: number;
    bestTime: string;
  }>;
  recommendFertilizer(input: {
    crop: CropType;
    soilPh: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    stage: string;
  }): Promise<{
    primary: string[];
    organic: string[];
    schedule: { week: number; action: string }[];
    deficiencies: { nutrient: string; severity: Severity; note: string }[];
  }>;
}

const provider = (process.env.AI_PROVIDER ?? "mock").toLowerCase();

export function getAI(): AIProvider {
  switch (provider) {
    case "huggingface":
      return huggingfaceProvider;
    // case "openai": return openaiProvider;
    // case "gemini": return geminiProvider;
    // case "openrouter": return openrouterProvider;
    case "mock":
    default:
      return mockProvider;
  }
}
