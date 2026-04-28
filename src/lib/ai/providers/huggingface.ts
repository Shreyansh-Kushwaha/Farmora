import type { AIProvider } from "@/lib/ai";
import type { CropType, Diagnosis } from "@/lib/types";
import { mockProvider } from "./mock";
import { findMeta, labelMatchesCrop } from "@/lib/ai/disease-metadata";

const MODEL_ID = "wambugu71/crop_leaf_diseases_vit";
// HF is migrating off api-inference.huggingface.co to router.huggingface.co.
// The router URL is the new stable path; the legacy host is kept as a fallback
// for older models that haven't been migrated.
const HF_URL = `https://router.huggingface.co/hf-inference/models/${MODEL_ID}`;
const HF_LEGACY_URL = `https://api-inference.huggingface.co/models/${MODEL_ID}`;
const CONFIDENCE_FLOOR = 0.5;
const MAX_RETRIES = 2;

interface HFPrediction {
  score: number;
  label: string;
}

class HFError extends Error {
  constructor(message: string, public lowConfidence = false) {
    super(message);
  }
}

async function postToHF(url: string, token: string, imageBytes: Buffer): Promise<Response> {
  return fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/octet-stream",
      Accept: "application/json",
    },
    body: new Uint8Array(imageBytes),
  });
}

async function callHF(imageBytes: Buffer, retries = MAX_RETRIES): Promise<HFPrediction[]> {
  const token = process.env.HUGGINGFACE_API_TOKEN;
  if (!token) throw new HFError("HUGGINGFACE_API_TOKEN not set");

  let res = await postToHF(HF_URL, token, imageBytes);

  // If the new router URL doesn't have this model, fall back to the legacy host.
  if (res.status === 404) {
    res = await postToHF(HF_LEGACY_URL, token, imageBytes);
  }

  if (res.status === 503 && retries > 0) {
    // Model is loading — wait and retry
    const body = await res.json().catch(() => ({}));
    const wait = Math.min((body.estimated_time ?? 8) * 1000, 20_000);
    await new Promise((r) => setTimeout(r, wait));
    return callHF(imageBytes, retries - 1);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new HFError(`HF API ${res.status}: ${text.slice(0, 200)}`);
  }

  const data = (await res.json()) as HFPrediction[];
  if (!Array.isArray(data) || data.length === 0) {
    throw new HFError("Empty response from HF model");
  }
  return data;
}

function dataUrlToBuffer(dataUrl: string): Buffer {
  const match = dataUrl.match(/^data:.+?;base64,(.+)$/);
  if (!match) throw new HFError("Invalid image data URL");
  return Buffer.from(match[1], "base64");
}

/**
 * Pick the best prediction for the user-selected crop.
 * Strategy:
 *   1. Filter predictions to ones matching the selected crop
 *   2. If none above CONFIDENCE_FLOOR, return null → caller surfaces "low confidence"
 *   3. Otherwise return the top match
 */
function pickPrediction(preds: HFPrediction[], crop: CropType): HFPrediction | null {
  const cropPreds = preds.filter((p) => labelMatchesCrop(p.label, crop));
  const top = cropPreds[0];
  if (!top || top.score < CONFIDENCE_FLOOR) return null;
  return top;
}

export const huggingfaceProvider: AIProvider = {
  async diagnoseCrop({ crop, imageDataUrl }) {
    if (!imageDataUrl) {
      throw new HFError("Image is required for HuggingFace provider");
    }

    const bytes = dataUrlToBuffer(imageDataUrl);
    const preds = await callHF(bytes);
    console.log(
      `[HF] crop=${crop} top5=`,
      preds.slice(0, 5).map((p) => `${p.label}:${p.score.toFixed(3)}`).join(" | "),
    );
    const top = pickPrediction(preds, crop);

    if (!top) {
      // Surface a low-confidence "uncertain" diagnosis the UI can render specially
      return {
        id: `d_${Date.now()}`,
        crop,
        disease: "Uncertain — try a clearer photo",
        confidence: preds[0]?.score ?? 0,
        severity: "Low",
        cause:
          "The model could not confidently identify a disease for this crop. The photo may be blurry, poorly lit, or the affected area not centered.",
        treatment: [
          "Take another photo with a single leaf filling most of the frame",
          "Use natural daylight (avoid direct sun and shadows)",
          "Capture both healthy and affected portions of the leaf",
        ],
        prevention: ["Re-scan to get a higher-confidence diagnosis"],
        createdAt: new Date().toISOString(),
      };
    }

    const meta = findMeta(top.label)!;
    return {
      id: `d_${Date.now()}`,
      crop: meta.crop,
      disease: meta.displayName,
      confidence: Number(top.score.toFixed(2)),
      severity: meta.severity,
      cause: meta.cause,
      treatment: meta.treatment,
      prevention: meta.prevention,
      createdAt: new Date().toISOString(),
    };
  },

  // Reuse mock for non-vision recommendations — these would each need their own
  // adapter (e.g., Gemini text) but are out of scope for this iteration.
  recommendIrrigation: mockProvider.recommendIrrigation,
  recommendFertilizer: mockProvider.recommendFertilizer,
};
