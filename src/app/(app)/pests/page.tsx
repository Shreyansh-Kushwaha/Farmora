import { Bug, Calendar, ShieldCheck, Wind } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PEST_FORECASTS, FARM, WEATHER_7D } from "@/lib/mock/data";
import type { Severity } from "@/lib/types";

export const metadata = { title: "Pest Forecast · Smart Farming Advisor" };

const SEVERITY_VARIANT: Record<Severity, "success" | "warning" | "destructive"> = {
  Low: "success",
  Moderate: "warning",
  High: "destructive",
  Critical: "destructive",
};

export default function PestsPage() {
  const avgHumidity = Math.round(WEATHER_7D.reduce((a, d) => a + d.humidity, 0) / WEATHER_7D.length);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pest Risk Forecast"
        description={`Outbreak windows for ${FARM.location} based on crop, season, humidity, and regional pressure.`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <Bug className="h-5 w-5 text-rose-500" />
            <p className="mt-3 text-sm text-muted-foreground">Highest risk</p>
            <p className="font-display text-xl font-semibold">{PEST_FORECASTS[0].pest}</p>
            <p className="text-xs text-muted-foreground">{Math.round(PEST_FORECASTS[0].probability * 100)}% probability</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <Wind className="h-5 w-5 text-sky-500" />
            <p className="mt-3 text-sm text-muted-foreground">Avg humidity (7d)</p>
            <p className="font-display text-xl font-semibold">{avgHumidity}%</p>
            <p className="text-xs text-muted-foreground">{avgHumidity > 65 ? "Pest-favorable" : "Below threshold"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <ShieldCheck className="h-5 w-5 text-leaf-600" />
            <p className="mt-3 text-sm text-muted-foreground">Spray suitability</p>
            <p className="font-display text-xl font-semibold">Tomorrow AM</p>
            <p className="text-xs text-muted-foreground">5:30 – 8:30 best window</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {PEST_FORECASTS.map((f) => (
          <Card key={f.pest}>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Bug className="h-5 w-5 text-rose-500" /> {f.pest}
                  </CardTitle>
                  <CardDescription>
                    Window: {new Date(f.windowStart).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – {new Date(f.windowEnd).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </CardDescription>
                </div>
                <Badge variant={SEVERITY_VARIANT[f.impact]}>{f.impact} impact</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center gap-3">
                <Progress value={f.probability * 100} className="h-2 flex-1" />
                <span className="font-display text-lg font-semibold">{Math.round(f.probability * 100)}%</span>
              </div>
              <p className="mb-3 text-sm font-semibold flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-leaf-600" /> Preventive steps
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {f.prevention.map((p, i) => (
                  <li key={i} className="rounded-lg border bg-muted/30 px-3 py-2 text-sm">{p}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="h-4 w-4 text-leaf-600" /> Suggested scout schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            <li className="rounded-lg border p-3"><span className="font-medium">Mon</span> · Whitefly trap count, plot A</li>
            <li className="rounded-lg border p-3"><span className="font-medium">Wed</span> · Flower scouting for bollworm eggs</li>
            <li className="rounded-lg border p-3"><span className="font-medium">Fri</span> · Underside-leaf check for aphids</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
