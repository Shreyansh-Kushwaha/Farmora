import { Users, Sprout, Stethoscope, Globe2, Activity, IndianRupee } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AreaChart } from "@/components/charts/area-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { Badge } from "@/components/ui/badge";
import { formatINR, formatNumber } from "@/lib/utils";

export const metadata = { title: "Admin · Smart Farming Advisor" };

const SIGNUPS = [
  { week: "W1", signups: 412 },
  { week: "W2", signups: 528 },
  { week: "W3", signups: 614 },
  { week: "W4", signups: 702 },
  { week: "W5", signups: 786 },
  { week: "W6", signups: 894 },
  { week: "W7", signups: 1042 },
  { week: "W8", signups: 1186 },
];

const TOP_DISEASES = [
  { name: "Early Blight", value: 318, color: "#4a9534" },
  { name: "Yellow Rust", value: 246, color: "#a87338" },
  { name: "Late Blight", value: 184, color: "#0ea5e9" },
  { name: "Bacterial Leaf Blight", value: 132, color: "#f59e0b" },
  { name: "Powdery Mildew", value: 96, color: "#e11d48" },
];

const REGIONS = [
  { region: "Maharashtra", farmers: 4280 },
  { region: "Karnataka", farmers: 2960 },
  { region: "Tamil Nadu", farmers: 1820 },
  { region: "Punjab", farmers: 1490 },
  { region: "UP", farmers: 980 },
  { region: "Kerala", farmers: 870 },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Admin Analytics" description="Platform-level health, growth, and disease trends." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Users} label="Total users" value={formatNumber(12423)} change="+9.6%" hint="vs last month" />
        <MetricCard icon={Sprout} label="Active farms" value={formatNumber(9714)} change="+7.1%" accent="leaf" />
        <MetricCard icon={Stethoscope} label="Diagnoses this month" value={formatNumber(48280)} change="+18%" accent="amber" />
        <MetricCard icon={IndianRupee} label="MRR" value={formatINR(2840000)} change="+12%" accent="soil" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Weekly signups</CardTitle>
            <CardDescription>Last 8 weeks</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart data={SIGNUPS} xKey="week" yKey="signups" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4 text-leaf-600" /> API usage
            </CardTitle>
            <CardDescription>Calls / day · 7d</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Diagnose", calls: 18420, pct: 92 },
              { name: "Irrigation", calls: 9430, pct: 47 },
              { name: "Fertilizer", calls: 6280, pct: 32 },
              { name: "Weather", calls: 14600, pct: 73 },
              { name: "Market", calls: 3290, pct: 16 },
            ].map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{r.name}</span>
                  <span className="font-medium">{formatNumber(r.calls)}</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-leaf-500" style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Most-reported diseases</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart data={TOP_DISEASES} />
            <ul className="mt-4 space-y-2 text-sm">
              {TOP_DISEASES.map((d) => (
                <li key={d.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm" style={{ background: d.color }} />
                    {d.name}
                  </span>
                  <span className="font-medium">{formatNumber(d.value)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-leaf-600" /> Regional distribution
            </CardTitle>
            <CardDescription>Active farmers by state</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={REGIONS} xKey="region" yKey="farmers" color="#377726" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Recent admin events</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {[
              { time: "10:42", text: "Disease model v2.4 deployed — accuracy +1.8%", tag: "deploy" },
              { time: "09:15", text: "Maharashtra heatwave alert pushed to 4,280 users", tag: "broadcast" },
              { time: "08:30", text: "MongoDB backup completed (2.4 GB, 12s)", tag: "infra" },
              { time: "07:55", text: "API rate limit raised to 200 req/min for Pro plans", tag: "config" },
            ].map((e, i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg border p-3">
                <span className="text-xs font-mono text-muted-foreground">{e.time}</span>
                <span className="flex-1">{e.text}</span>
                <Badge variant="outline" className="text-[10px] capitalize">{e.tag}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
