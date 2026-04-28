import { NextResponse } from "next/server";
import { z } from "zod";
import { getAI } from "@/lib/ai";
import type { CropType } from "@/lib/types";

const Body = z.object({
  crop: z.enum(["Tomato", "Rice", "Wheat", "Banana", "Potato", "Cotton", "Corn"]),
  imageDataUrl: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = Body.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request", details: parsed.error.flatten() }, { status: 400 });
    }
    const ai = getAI();
    const result = await ai.diagnoseCrop({
      crop: parsed.data.crop as CropType,
      imageDataUrl: parsed.data.imageDataUrl,
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: "Diagnosis failed", message: (err as Error).message }, { status: 500 });
  }
}
