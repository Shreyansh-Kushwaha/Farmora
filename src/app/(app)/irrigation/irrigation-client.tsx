"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Droplets, Clock, Gauge, Sparkles, CheckCircle2, X } from "lucide-react";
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
import { BarChart } from "@/components/charts/bar-chart";
import { IRRIGATION_PLAN, WEATHER_7D } from "@/lib/mock/data";
import type { CropType } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

const CROPS: CropType[] = ["Tomato", "Rice", "Wheat", "Banana", "Potato", "Cotton", "Corn"];

export function IrrigationClient() {
  const [crop, setCrop] = useState<CropType>("Tomato");
  const [acreage, setAcreage] = useState(4.5);
  const [soilMoisture, setSoilMoisture] = useState(38);
  const [tempC, setTempC] = useState(34);
  const [rainMm, setRainMm] = useState(36);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    decision: "irrigate" | "skip";
    reason: string;
    litersNeeded: number;
    bestTime: string;
  } | null>(null);

  async function compute() {
    setLoading(true);
    try {
      const res = await fetch("/api/irrigation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop,
          acreage,
          soilMoisturePct: soilMoisture,
          tempC,
          rainForecastMm: rainMm,
        }),
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
      toast.success(data.decision === "skip" ? "Today: skip irrigation" : "Today: irrigate");
    } catch (e) {
      toast.error("Could not compute plan", { description: (e as Error).message });
    } finally {
      setLoading(false);
    }
  }

  const scheduleData = IRRIGATION_PLAN.schedule.map((s) => ({ day: s.day, liters: s.liters, action: s.action }));
  const rainData = WEATHER_7D.map((d) => ({ day: d.label, rainMm: d.rainMm }));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-base">Field inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Crop</Label>
            <Select value={crop} onValueChange={(v) => setCrop(v as CropType)}>
              <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
              <SelectContent>
                {CROPS.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Acreage</Label>
            <Input className="mt-1.5" type="number" value={acreage} onChange={(e) => setAcreage(Number(e.target.value))} step="0.1" />
          </div>
          <div>
            <Label>Soil moisture: {soilMoisture}%</Label>
            <input
              type="range"
              min={0}
              max={100}
              value={soilMoisture}
              onChange={(e) => setSoilMoisture(Number(e.target.value))}
              className="mt-2 w-full accent-leaf-600"
            />
          </div>
          <div>
            <Label>Temperature today: {tempC}°C</Label>
            <input
              type="range"
              min={10}
              max={50}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="mt-2 w-full accent-leaf-600"
            />
          </div>
          <div>
            <Label>Rain forecast (next 48h, mm)</Label>
            <Input className="mt-1.5" type="number" value={rainMm} onChange={(e) => setRainMm(Number(e.target.value))} step="1" />
          </div>
          <Button className="w-full" onClick={compute} disabled={loading}>
            <Sparkles className="h-4 w-4" /> {loading ? "Computing…" : "Get recommendation"}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-base">Today&apos;s decision</CardTitle>
            {result && (
              <Badge variant={result.decision === "skip" ? "success" : "default"}>
                {result.decision === "skip" ? "Skip" : "Irrigate"}
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="rounded-xl border bg-muted/30 p-6 text-center text-sm text-muted-foreground">
                Set your field inputs and tap <span className="font-medium text-foreground">Get recommendation</span>.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border p-4">
                  <Droplets className="h-5 w-5 text-leaf-600" />
                  <p className="mt-3 text-xs text-muted-foreground">Today</p>
                  <p className="font-display text-xl font-semibold capitalize">{result.decision}</p>
                </div>
                <div className="rounded-xl border p-4">
                  <Gauge className="h-5 w-5 text-soil-600" />
                  <p className="mt-3 text-xs text-muted-foreground">Estimated water</p>
                  <p className="font-display text-xl font-semibold">{formatNumber(result.litersNeeded)} L</p>
                </div>
                <div className="rounded-xl border p-4">
                  <Clock className="h-5 w-5 text-amber-600" />
                  <p className="mt-3 text-xs text-muted-foreground">Best window</p>
                  <p className="font-display text-xl font-semibold">{result.bestTime}</p>
                </div>
                <div className="md:col-span-3 rounded-xl bg-leaf-50/60 p-4 text-sm leading-relaxed dark:bg-leaf-900/20">
                  <p className="text-leaf-800 dark:text-leaf-100">{result.reason}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Weekly water plan</CardTitle>
            </CardHeader>
            <CardContent>
              <BarChart
                data={scheduleData}
                xKey="day"
                yKey="liters"
                unit=" L"
                colorMap={(d) =>
                  d.action === "Irrigate" ? "#377726" : d.action === "Light" ? "#94cc7c" : "#e5e7eb"
                }
              />
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-leaf-700" /> Irrigate</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-leaf-300" /> Light</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-muted-foreground/40" /> Skip</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Rain forecast (mm)</CardTitle>
            </CardHeader>
            <CardContent>
              <BarChart data={rainData} xKey="day" yKey="rainMm" color="#0ea5e9" unit=" mm" />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Best practices</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm md:grid-cols-2">
            {[
              { ok: true, text: "Drip system installed — 35–40% water savings vs flood" },
              { ok: true, text: "Mulch in place — reduces evaporation by ~25%" },
              { ok: false, text: "Soil moisture sensor: not detected on Plot B" },
              { ok: true, text: "Weather-aware scheduling enabled" },
            ].map((p, i) => (
              <div key={i} className="flex items-start gap-2 rounded-lg border p-3">
                {p.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                ) : (
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                )}
                <span className="text-sm">{p.text}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
