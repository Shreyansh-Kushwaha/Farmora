import { TrendingUp, Sprout, IndianRupee, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart } from "@/components/charts/bar-chart";
import { ACTIVE_CROPS, YIELD_ESTIMATE } from "@/lib/mock/data";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Yield Prediction · Smart Farming Advisor" };

export default function YieldPage() {
  const compareData = [
    { period: "Last season", q: YIELD_ESTIMATE.lastSeasonQuintals },
    { period: "This season (est.)", q: YIELD_ESTIMATE.estimatedQuintals },
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="Yield Prediction"
        description="Model your harvest from current crop health, irrigation, fertilizer, and weather. Improvement levers below."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <Sprout className="h-5 w-5 text-leaf-600" />
            <p className="mt-3 text-sm text-muted-foreground">Estimated harvest</p>
            <p className="font-display text-2xl font-semibold">{YIELD_ESTIMATE.estimatedQuintals} q</p>
            <Badge variant="success" className="mt-2">+{YIELD_ESTIMATE.improvementPct}% vs last</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <IndianRupee className="h-5 w-5 text-soil-600" />
            <p className="mt-3 text-sm text-muted-foreground">Revenue estimate</p>
            <p className="font-display text-2xl font-semibold">{formatINR(YIELD_ESTIMATE.revenueEstimate)}</p>
            <p className="mt-1 text-xs text-muted-foreground">@ Pune APMC current price</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <TrendingUp className="h-5 w-5 text-amber-500" />
            <p className="mt-3 text-sm text-muted-foreground">Confidence</p>
            <p className="font-display text-2xl font-semibold">82%</p>
            <p className="mt-1 text-xs text-muted-foreground">Refines as season progresses</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Season comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart data={compareData} xKey="period" yKey="q" color="#377726" unit=" q" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Active crops contribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ACTIVE_CROPS.map((c) => (
              <div key={c.crop} className="rounded-xl border p-3">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{c.crop}</p>
                  <Badge variant="outline">{c.stage}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{c.acres} acres · health {c.healthPct}%</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-leaf-500" style={{ width: `${c.healthPct}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-leaf-600" /> Improvement suggestions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {YIELD_ESTIMATE.suggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border p-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf-100 text-xs font-bold text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200">
                {i + 1}
              </span>
              <p className="text-sm">{s}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
