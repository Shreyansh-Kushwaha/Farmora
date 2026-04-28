import { Sprout, Stethoscope, CloudRain, TrendingUp, IndianRupee, Bug, Leaf } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { WeatherWidget } from "@/components/dashboard/weather-widget";
import { IrrigationWidget } from "@/components/dashboard/irrigation-widget";
import { DiagnosesWidget } from "@/components/dashboard/diagnoses-widget";
import { ScoreWidget } from "@/components/dashboard/score-widget";
import { NotificationsWidget } from "@/components/dashboard/notifications-widget";
import { DASHBOARD_METRICS, FARM, PEST_FORECASTS, SOIL_HEALTH } from "@/lib/mock/data";
import { formatINR, formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "Dashboard · Smart Farming Advisor" };

export default function DashboardPage() {
  const topPest = PEST_FORECASTS[0];
  return (
    <div className="space-y-8">
      <PageHeader
        title={`Good morning, Shreyansh`}
        description={`${FARM.name} · ${FARM.location} · ${FARM.acreage} acres`}
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/expenses">View finances</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/diagnose">Scan a leaf</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <MetricCard icon={Sprout} label="Active crops" value={String(DASHBOARD_METRICS.activeCrops)} change="+1" hint="vs last month" />
        <MetricCard icon={Stethoscope} label="Disease alerts" value={String(DASHBOARD_METRICS.diseaseAlerts)} change="2 new" trend="down" accent="rose" hint="action required" />
        <MetricCard icon={CloudRain} label="Rain probability" value={`${DASHBOARD_METRICS.rainProbabilityPct}%`} hint="Wed–Thu, 36mm" accent="amber" />
        <MetricCard icon={TrendingUp} label="Estimated yield" value={`${DASHBOARD_METRICS.estimatedYieldQuintals} q`} change="+13.6%" hint="vs last season" />
        <MetricCard icon={IndianRupee} label="Profit · April" value={formatINR(DASHBOARD_METRICS.monthlyProfit)} change="+22%" accent="soil" hint="net of expenses" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <WeatherWidget />
          <IrrigationWidget />
          <DiagnosesWidget />
        </div>
        <div className="space-y-4">
          <ScoreWidget
            title="Soil health"
            score={SOIL_HEALTH.score}
            description="Latest test from 12 Apr"
            rows={[
              { label: "pH", value: `${SOIL_HEALTH.ph}`, pct: 78 },
              { label: "Nitrogen (kg/ha)", value: formatNumber(SOIL_HEALTH.nitrogen), pct: 70 },
              { label: "Phosphorus (kg/ha)", value: formatNumber(SOIL_HEALTH.phosphorus), pct: 55 },
              { label: "Potassium (kg/ha)", value: formatNumber(SOIL_HEALTH.potassium), pct: 82 },
              { label: "Organic carbon (%)", value: `${SOIL_HEALTH.organicCarbon}`, pct: 60 },
            ]}
          />
          <ScoreWidget
            title="Pest risk"
            score={Math.round(topPest.probability * 100)}
            description={`Top risk: ${topPest.pest}`}
            rows={PEST_FORECASTS.map((p) => ({
              label: p.pest,
              value: `${Math.round(p.probability * 100)}%`,
              pct: Math.round(p.probability * 100),
            }))}
          />
          <NotificationsWidget />
          <div className="rounded-2xl border border-dashed bg-leaf-50/40 p-5 dark:bg-leaf-900/20">
            <div className="flex items-center gap-2 font-medium text-leaf-800 dark:text-leaf-200">
              <Leaf className="h-4 w-4" /> Sustainability insight
            </div>
            <p className="mt-2 text-xs text-leaf-700/80 dark:text-leaf-200/80">
              By skipping irrigation today, you&apos;ll save 18,000 L of water and ~₹240 in pump electricity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
