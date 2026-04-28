import { Cloud, CloudRain, Sun, Wind, CloudLightning } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WEATHER_7D } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

const ICONS = {
  sunny: Sun,
  cloudy: Cloud,
  rain: CloudRain,
  storm: CloudLightning,
  wind: Wind,
} as const;

export function WeatherWidget() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base">Upcoming weather</CardTitle>
        <span className="text-xs text-muted-foreground">Nashik · 7 days</span>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2">
          {WEATHER_7D.map((d, i) => {
            const Icon = ICONS[d.condition];
            const wet = d.rainMm > 5;
            return (
              <div
                key={d.date}
                className={cn(
                  "flex flex-col items-center rounded-xl border p-2 text-center transition-colors",
                  i === 0 && "bg-leaf-50/60 border-leaf-200 dark:bg-leaf-900/30 dark:border-leaf-800",
                  wet && i !== 0 && "bg-sky-50/50 border-sky-200 dark:bg-sky-900/20 dark:border-sky-800"
                )}
              >
                <span className="text-[11px] font-medium text-muted-foreground">{d.label}</span>
                <Icon className={cn("my-1.5 h-5 w-5", wet ? "text-sky-600" : "text-amber-500")} />
                <span className="text-sm font-semibold">{d.high}°</span>
                <span className="text-[10px] text-muted-foreground">{d.low}°</span>
                {d.rainMm > 0 && <span className="mt-0.5 text-[10px] text-sky-600">{d.rainMm}mm</span>}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
