"use client";
import { useState } from "react";
import { toast } from "sonner";
import { FlaskConical, Sparkles, Leaf, AlertTriangle, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CropType, Severity } from "@/lib/types";

const CROPS: CropType[] = ["Tomato", "Rice", "Wheat", "Banana", "Potato", "Cotton", "Corn"];
const STAGES = ["Vegetative", "Tillering", "Flowering", "Fruiting", "Maturation"];

const SEVERITY_VARIANT: Record<Severity, "success" | "warning" | "destructive"> = {
  Low: "success",
  Moderate: "warning",
  High: "destructive",
  Critical: "destructive",
};

interface Result {
  primary: string[];
  organic: string[];
  schedule: { week: number; action: string }[];
  deficiencies: { nutrient: string; severity: Severity; note: string }[];
}

export function FertilizerClient() {
  const [crop, setCrop] = useState<CropType>("Tomato");
  const [stage, setStage] = useState("Fruiting");
  const [soilPh, setSoilPh] = useState(6.8);
  const [n, setN] = useState(180);
  const [p, setP] = useState(22);
  const [k, setK] = useState(140);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function compute() {
    setLoading(true);
    try {
      const res = await fetch("/api/fertilizer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop, stage, soilPh, nitrogen: n, phosphorus: p, potassium: k }),
      });
      if (!res.ok) throw new Error("Server error");
      const data = (await res.json()) as Result;
      setResult(data);
      toast.success("Plan generated");
    } catch (e) {
      toast.error("Plan failed", { description: (e as Error).message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Soil test inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Crop</Label>
            <Select value={crop} onValueChange={(v) => setCrop(v as CropType)}>
              <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
              <SelectContent>{CROPS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>Crop stage</Label>
            <Select value={stage} onValueChange={setStage}>
              <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
              <SelectContent>{STAGES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>Soil pH</Label>
            <Input className="mt-1.5" type="number" step="0.1" value={soilPh} onChange={(e) => setSoilPh(Number(e.target.value))} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label>N (kg/ha)</Label>
              <Input className="mt-1.5" type="number" value={n} onChange={(e) => setN(Number(e.target.value))} />
            </div>
            <div>
              <Label>P (kg/ha)</Label>
              <Input className="mt-1.5" type="number" value={p} onChange={(e) => setP(Number(e.target.value))} />
            </div>
            <div>
              <Label>K (kg/ha)</Label>
              <Input className="mt-1.5" type="number" value={k} onChange={(e) => setK(Number(e.target.value))} />
            </div>
          </div>
          <Button className="w-full" onClick={compute} disabled={loading}>
            <Sparkles className="h-4 w-4" /> {loading ? "Computing…" : "Generate plan"}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4 lg:col-span-2">
        {!result ? (
          <Card>
            <CardContent className="py-16 text-center text-sm text-muted-foreground">
              <FlaskConical className="mx-auto h-10 w-10 opacity-40" />
              <p className="mt-3">Enter soil values, then generate a fertilizer plan.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {result.deficiencies.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600" /> Deficiency warnings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {result.deficiencies.map((d) => (
                    <div key={d.nutrient} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">{d.nutrient}</p>
                        <p className="text-xs text-muted-foreground">{d.note}</p>
                      </div>
                      <Badge variant={SEVERITY_VARIANT[d.severity]}>{d.severity}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-leaf-600" /> Recommended fertilizer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {result.primary.map((line, i) => (
                      <li key={i} className="rounded-lg border bg-muted/30 px-3 py-2">{line}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-leaf-600" /> Organic alternatives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {result.organic.map((line, i) => (
                      <li key={i} className="rounded-lg border bg-leaf-50/40 px-3 py-2 dark:bg-leaf-900/20">{line}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-leaf-600" /> Application schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="relative ml-3 border-l-2 border-leaf-200 dark:border-leaf-900">
                  {result.schedule.map((s) => (
                    <li key={s.week} className="ml-5 pb-5 last:pb-0">
                      <span className="absolute -left-[9px] grid h-4 w-4 place-items-center rounded-full bg-leaf-500 text-white text-[9px] font-bold">
                        {s.week}
                      </span>
                      <p className="text-sm font-semibold">Week {s.week}</p>
                      <p className="text-sm text-muted-foreground">{s.action}</p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
