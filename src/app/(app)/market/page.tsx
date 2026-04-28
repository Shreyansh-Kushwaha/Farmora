import { TrendingUp, TrendingDown, MapPin, IndianRupee } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { MARKET_PRICES } from "@/lib/mock/data";
import { formatINR } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata = { title: "Market Prices · Smart Farming Advisor" };

export default function MarketPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Market Price Intelligence"
        description="Live mandi rates, weekly trends, and sell/hold guidance for your active crops."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {MARKET_PRICES.map((m) => {
          const up = m.changePct >= 0;
          return (
            <Card key={m.crop}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{m.crop}</CardTitle>
                  <Badge variant={m.recommendation === "Sell" ? "success" : "warning"}>{m.recommendation}</Badge>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {m.market}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-3">
                  <p className="font-display text-2xl font-semibold">{formatINR(m.pricePerQuintal)}</p>
                  <span className={cn("flex items-center gap-0.5 text-sm font-medium pb-1", up ? "text-leaf-700 dark:text-leaf-300" : "text-rose-600 dark:text-rose-400")}>
                    {up ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {up && "+"}{m.changePct}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">per quintal · 7-day change</p>
                <div className="mt-3">
                  <AreaChart data={m.weekly as unknown as Record<string, unknown>[]} xKey="day" yKey="price" height={140} color={up ? "#377726" : "#e11d48"} unit="₹" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <MapPin className="h-4 w-4 text-leaf-600" /> Nearby markets
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                  <th className="py-2 font-medium">Market</th>
                  <th className="py-2 font-medium">Distance</th>
                  <th className="py-2 font-medium">Tomato</th>
                  <th className="py-2 font-medium">Cotton</th>
                  <th className="py-2 font-medium">Wheat</th>
                  <th className="py-2 font-medium">Last update</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { m: "Pune APMC", d: "204 km", t: 2840, c: 7100, w: 2280, u: "30 min ago" },
                  { m: "Nashik Mandi", d: "12 km", t: 2710, c: 6960, w: 2310, u: "12 min ago" },
                  { m: "Aurangabad Mandi", d: "186 km", t: 2620, c: 7180, w: 2290, u: "1 h ago" },
                  { m: "Lasalgaon (Onion hub)", d: "26 km", t: 2680, c: 0, w: 2270, u: "20 min ago" },
                  { m: "Vashi (Mumbai)", d: "168 km", t: 3120, c: 0, w: 2330, u: "8 min ago" },
                ].map((row) => (
                  <tr key={row.m} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="py-3 font-medium">{row.m}</td>
                    <td className="py-3 text-muted-foreground">{row.d}</td>
                    <td className="py-3">{row.t ? formatINR(row.t) : "—"}</td>
                    <td className="py-3">{row.c ? formatINR(row.c) : "—"}</td>
                    <td className="py-3">{row.w ? formatINR(row.w) : "—"}</td>
                    <td className="py-3 text-xs text-muted-foreground">{row.u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <IndianRupee className="h-4 w-4 text-leaf-600" /> Sell-or-hold reasoning
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="rounded-xl border bg-leaf-50/40 p-4 dark:bg-leaf-900/20">
            <p className="font-semibold">Tomato — Sell now</p>
            <p className="mt-1 text-muted-foreground">
              Prices up 6.2% over the week and arrival volumes are easing post-rain. Vashi premium is widening.
              Suggested: sell 70% of harvest, hold 30% for storage premium.
            </p>
          </div>
          <div className="rounded-xl border bg-amber-50/40 p-4 dark:bg-amber-900/20">
            <p className="font-semibold">Wheat — Hold</p>
            <p className="mt-1 text-muted-foreground">
              MSP support active. Prices may firm in 10–14 days as procurement begins. Avoid distress sale.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
