import { Cloud, CloudRain, Sun, Wind, CloudLightning, Thermometer, Droplets, Eye, AlertTriangle, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { WEATHER_7D, FARM } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

export const metadata = { title: "Weather · Smart Farming Advisor" };

const ICONS = { sunny: Sun, cloudy: Cloud, rain: CloudRain, storm: CloudLightning, wind: Wind } as const;

const ALERTS = [
  { type: "Heavy rain", severity: "High", window: "Wed 03:00 – Thu 22:00", message: "36mm forecast over 48h. Inspect drainage on the wheat plot. Skip foliar sprays." },
  { type: "Heatwave watch", severity: "Moderate", window: "Sat – Sun", message: "Highs of 35–36°C with low humidity. Increase irrigation depth on banana." },
  { type: "Wind advisory", severity: "Low", window: "Thu morning", message: "Gusts up to 22 km/h. Defer pesticide spray until afternoon." },
];

export default function WeatherPage() {
  const today = WEATHER_7D[0];
  const Icon = ICONS[today.condition];
  const sprayOk = today.windKph < 15 && today.rainMm < 5;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Weather Intelligence"
        description={`Hyperlocal forecast for ${FARM.location} · updated 6:00 AM`}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="bg-gradient-to-br from-sky-100 via-sky-50 to-leaf-50 p-6 dark:from-sky-950/40 dark:via-sky-900/20 dark:to-leaf-900/20">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">{FARM.location} · Today</p>
                <div className="mt-2 flex items-center gap-4">
                  <Icon className="h-14 w-14 text-amber-500" />
                  <div>
                    <p className="font-display text-5xl font-semibold">{today.high}°</p>
                    <p className="text-sm text-muted-foreground">Low {today.low}° · feels like {today.high - 1}°</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-sm">
                {[
                  { icon: Droplets, label: "Humidity", value: `${today.humidity}%` },
                  { icon: Wind, label: "Wind", value: `${today.windKph} km/h` },
                  { icon: CloudRain, label: "Rain", value: `${today.rainMm} mm` },
                  { icon: Thermometer, label: "Soil temp", value: "26°C" },
                  { icon: Eye, label: "Visibility", value: "9 km" },
                  { icon: Sun, label: "UV index", value: "8 / High" },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border bg-background/60 p-3 backdrop-blur">
                    <m.icon className="h-4 w-4 text-muted-foreground" />
                    <p className="mt-1 text-[11px] text-muted-foreground">{m.label}</p>
                    <p className="text-sm font-semibold">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Spray suitability</CardTitle>
            <CardDescription>Window for foliar / pesticide application</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={cn(
              "rounded-2xl p-5 text-center",
              sprayOk
                ? "bg-leaf-100/60 text-leaf-800 dark:bg-leaf-900/30 dark:text-leaf-100"
                : "bg-amber-100/60 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100"
            )}>
              {sprayOk ? <CheckCircle2 className="mx-auto h-9 w-9" /> : <AlertTriangle className="mx-auto h-9 w-9" />}
              <p className="mt-3 font-display text-xl font-semibold">{sprayOk ? "Suitable" : "Defer"}</p>
              <p className="mt-1 text-xs">
                {sprayOk
                  ? `Wind ${today.windKph} km/h · low rain risk`
                  : `Wind too high or rain risk above 30%`}
              </p>
            </div>
            <ul className="mt-4 space-y-2 text-xs">
              <li className="flex justify-between"><span className="text-muted-foreground">Wind threshold</span><span>&lt; 15 km/h</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Rain risk threshold</span><span>&lt; 30%</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Best window</span><span>5:00–8:30 AM</span></li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Temperature trend</CardTitle>
            <CardDescription>7-day high (°C)</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart data={WEATHER_7D as unknown as Record<string, unknown>[]} xKey="label" yKey="high" color="#f59e0b" unit="°" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Rainfall outlook</CardTitle>
            <CardDescription>7-day rainfall (mm)</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={WEATHER_7D as unknown as Record<string, unknown>[]} xKey="label" yKey="rainMm" color="#0ea5e9" unit=" mm" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">7-day forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {WEATHER_7D.map((d, i) => {
              const I = ICONS[d.condition];
              return (
                <div key={d.date} className={cn(
                  "rounded-xl border p-3 text-center",
                  i === 0 && "ring-2 ring-leaf-300 dark:ring-leaf-800"
                )}>
                  <p className="text-xs font-medium text-muted-foreground">{d.label}</p>
                  <I className={cn("my-2 h-7 w-7 mx-auto", d.condition === "rain" || d.condition === "storm" ? "text-sky-600" : "text-amber-500")} />
                  <p className="font-display text-lg font-semibold">{d.high}°<span className="text-sm text-muted-foreground"> / {d.low}°</span></p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {d.rainMm > 0 ? `${d.rainMm} mm rain` : "Dry"}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{d.humidity}% RH · {d.windKph} km/h</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Active alerts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {ALERTS.map((a) => (
            <div key={a.type} className="flex gap-3 rounded-xl border p-4">
              <div className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-lg",
                a.severity === "High" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200"
                : a.severity === "Moderate" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
                : "bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200"
              )}>
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{a.type}</p>
                  <Badge variant={a.severity === "High" ? "destructive" : a.severity === "Moderate" ? "warning" : "success"}>{a.severity}</Badge>
                  <span className="text-xs text-muted-foreground">{a.window}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{a.message}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
