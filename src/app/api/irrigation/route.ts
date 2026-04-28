import { NextResponse } from "next/server";
import { z } from "zod";
import { getAI } from "@/lib/ai";

const Body = z.object({
  crop: z.enum(["Tomato", "Rice", "Wheat", "Banana", "Potato", "Cotton", "Corn"]),
  acreage: z.number().positive().max(10000),
  soilMoisturePct: z.number().min(0).max(100),
  tempC: z.number().min(-10).max(55),
  rainForecastMm: z.number().min(0).max(500),
});

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request", details: parsed.error.flatten() }, { status: 400 });
  }
  const ai = getAI();
  const result = await ai.recommendIrrigation(parsed.data);
  return NextResponse.json(result);
}
