import Link from "next/link";
import { ArrowRight, Stethoscope, Droplets, FlaskConical, CloudSun, Bug, TrendingUp, IndianRupee, Wallet, BellRing, Languages } from "lucide-react";
import { Logo } from "@/components/shell/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata = { title: "Features · Smart Farming Advisor" };

const FEATURES = [
  {
    icon: Stethoscope,
    title: "Crop Disease Detection",
    desc: "Photo-diagnose 40+ diseases across 7 crops. Confidence-scored, treatment-mapped, severity-graded.",
    points: ["Tomato, Rice, Wheat, Banana, Potato, Cotton, Corn", "91% top-1 validation accuracy", "Annotated history per plot"],
  },
  {
    icon: Droplets,
    title: "Smart Irrigation",
    desc: "Skip/irrigate decisions and weekly L-per-acre schedules. Saves up to 40% water vs flood method.",
    points: ["Soil moisture + ET-aware", "Rain-coverage detection", "Best-time-of-day suggestion"],
  },
  {
    icon: FlaskConical,
    title: "Fertilizer Engine",
    desc: "Soil test → tailored urea/DAP/MOP plan. Organic alternatives included. Calendar-based dosing.",
    points: ["Deficiency warnings", "pH correction prompts", "Stage-specific schedule"],
  },
  {
    icon: CloudSun,
    title: "Weather Intelligence",
    desc: "Hyperlocal 7-day forecast. Alerts for heavy rain, heat, wind. Spray-suitability calculator.",
    points: ["Heatwave / wind warnings", "Spray window detection", "Soil-temp + UV index"],
  },
  {
    icon: Bug,
    title: "Pest Forecasting",
    desc: "Outbreak windows by crop, season, humidity, regional pressure. Scout schedule built-in.",
    points: ["Probability + impact rating", "Pheromone trap suggestions", "Integrated with weather"],
  },
  {
    icon: TrendingUp,
    title: "Yield Prediction",
    desc: "Estimate harvest in quintals and revenue in rupees. Compare to last season. Get improvement levers.",
    points: ["Confidence-scored", "Refines through season", "Revenue at live mandi rates"],
  },
  {
    icon: IndianRupee,
    title: "Market Prices",
    desc: "Live mandi rates, weekly trends, sell/hold guidance. Multi-market comparison view.",
    points: ["Pune, Nashik, Aurangabad, Vashi…", "7-day price chart", "Sell/Hold reasoning"],
  },
  {
    icon: Wallet,
    title: "Expense Tracker",
    desc: "Every rupee from seed to harvest. CSV + PDF export for KCC and crop insurance.",
    points: ["Category breakdown", "Profit / loss by month", "CSV export"],
  },
  {
    icon: BellRing,
    title: "Alerts Center",
    desc: "Push, SMS, and in-app. Rain, disease, irrigation, fertilizer, price, pest — all in one feed.",
    points: ["Severity-graded", "Region-aware disease alerts", "Customizable triggers"],
  },
  {
    icon: Languages,
    title: "Multilingual + Voice",
    desc: "English, Hindi, Marathi, Tamil, Malayalam. Voice-ready architecture for low-literacy contexts.",
    points: ["Full UI translation", "Voice input on key flows", "Regional locale formatting"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild size="sm">
              <Link href="/dashboard">Open dashboard <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="container py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3">Features</Badge>
          <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Ten tools, one screen, every season.
          </h1>
          <p className="mt-4 text-muted-foreground">
            Each feature works on its own — but they really shine together. Disease + market + weather signals all
            inform the same daily decisions.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, desc, points }) => (
            <Card key={title} className="transition-all hover:shadow-elevated">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {points.map((p) => (
                        <li key={p} className="flex gap-2 text-muted-foreground">
                          <span className="text-leaf-600">•</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
