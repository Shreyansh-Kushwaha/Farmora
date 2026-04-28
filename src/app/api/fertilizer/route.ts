import { NextResponse } from "next/server";
import { z } from "zod";
import { getAI } from "@/lib/ai";

const Body = z.object({
  crop: z.enum(["Tomato", "Rice", "Wheat", "Banana", "Potato", "Cotton", "Corn"]),
  soilPh: z.number().min(0).max(14),
  nitrogen: z.number().min(0).max(2000),
  phosphorus: z.number().min(0).max(2000),
  potassium: z.number().min(0).max(2000),
  stage: z.string(),
});

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const ai = getAI();
  const result = await ai.recommendFertilizer(parsed.data);
  return NextResponse.json(result);
}
