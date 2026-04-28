import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  Stethoscope,
  Droplets,
  CloudSun,
  TrendingUp,
  Bug,
  IndianRupee,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Languages,
  LineChart,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/shell/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TESTIMONIALS } from "@/lib/mock/data";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { FloatingLeaves } from "@/components/landing/floating-leaves";

const FEATURES = [
  { icon: Stethoscope, title: "Crop Disease Detection", desc: "Upload a leaf photo, get a confident diagnosis with treatment plan in seconds." },
  { icon: Droplets, title: "Smart Irrigation", desc: "Tells you when to water, when to skip — saves up to 40% on water bills." },
  { icon: CloudSun, title: "Weather Intelligence", desc: "Hyperlocal 7-day forecast with rain, heatwave, and spray-suitability alerts." },
  { icon: Bug, title: "Pest Forecasting", desc: "Predicts outbreak windows by crop, season, and humidity — act before they hit." },
  { icon: TrendingUp, title: "Yield Prediction", desc: "Estimate harvest and revenue. Get suggestions to push numbers higher." },
  { icon: IndianRupee, title: "Market Prices", desc: "Live mandi rates with sell/hold guidance — time the market like a pro." },
  { icon: Wallet, title: "Expense Tracker", desc: "Track every rupee from seeds to harvest. Export reports anytime." },
  { icon: Languages, title: "Multilingual + Voice", desc: "Hindi, Marathi, Tamil, Malayalam, English. Voice-ready for low-literacy users." },
];

const PRICING = [
  {
    name: "Sprout",
    price: "Free",
    desc: "For smallholders trying us out.",
    cta: "Start free",
    features: ["1 farm · up to 2 acres", "10 diagnoses / month", "7-day weather", "Basic alerts"],
    highlight: false,
  },
  {
    name: "Grower",
    price: "₹299",
    period: "/month",
    desc: "Everything an active farm needs.",
    cta: "Start 14-day trial",
    features: ["Up to 25 acres", "Unlimited diagnoses", "Pest + market alerts", "Voice + Hindi/regional", "Expense reports + CSV"],
    highlight: true,
  },
  {
    name: "Co-op",
    price: "Custom",
    desc: "For FPOs, co-ops, and large estates.",
    cta: "Talk to us",
    features: ["Multi-farm dashboards", "Region analytics", "API + integrations", "Dedicated agronomist", "SLA + onboarding"],
    highlight: false,
  },
];

const FAQS = [
  { q: "Does it work without internet?", a: "Diagnoses queue offline and sync when you're back online. Weather and market data require connectivity, but core photo-diagnosis works anywhere." },
  { q: "Which crops are supported?", a: "We currently cover Tomato, Rice, Wheat, Banana, Potato, Cotton, and Corn — with more added each quarter based on user demand." },
  { q: "How accurate is disease detection?", a: "Our model averages 91% top-1 accuracy on validation sets. Each prediction shows a confidence score; below 70% we flag it for human review." },
  { q: "Do you sell my data?", a: "No. Aggregated, anonymized regional trends help all users (e.g. disease heatmaps), but individual farm data is yours alone." },
  { q: "Can I export my records?", a: "Yes — expenses, diagnoses, and yield logs all export to CSV and PDF. Built for record-keeping required by KCC and crop insurance." },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#how" className="text-muted-foreground hover:text-foreground transition-colors">How it works</Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
              <Link href="/dashboard">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/dashboard">
                Open dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 grid-pattern opacity-50" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[700px] bg-gradient-to-b from-leaf-50/80 via-background to-background dark:from-leaf-900/30 dark:via-background dark:to-background" />
        <FloatingLeaves />
        <div className="relative container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="success" className="mb-6 inline-flex items-center gap-1.5">
              <Sprout className="h-3.5 w-3.5" /> Trusted by 12,400 farmers across 7 states
            </Badge>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              <span className="gradient-text">AI for Farmers</span>
              <br /> who can&apos;t afford bad seasons.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Diagnose crop disease from a photo. Save water with smart irrigation. Time the market.
              Built for Indian farms — works in 5 languages, on any phone.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Start free — no card <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/diagnose">Try the disease scanner</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">14-day Pro trial · cancel anytime · no setup fees</p>
          </div>

          <div className="mt-14 mx-auto max-w-5xl">
            <DashboardPreview />
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider">Featured in</span>
            <span>Economic Times</span>
            <span>The Hindu</span>
            <span>YourStory</span>
            <span>Krishi Jagran</span>
            <span>Inc42</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t bg-muted/30 py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">Features</Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Every decision your farm makes — supported by AI.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Eight tightly-integrated tools, one dashboard. Trained on Indian crops, calibrated for Indian conditions.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="transition-all hover:shadow-elevated hover:-translate-y-0.5">
                <CardHeader>
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base">{title}</CardTitle>
                  <CardDescription className="mt-1">{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">How it works</Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Set up in 3 minutes. See results from day one.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", icon: MapPin, title: "Add your farm", desc: "Enter location, acreage, and active crops. We pull soil and weather data automatically." },
              { n: "02", icon: LineChart, title: "Get daily intelligence", desc: "Open the dashboard each morning — irrigation calls, alerts, market signals, all in one screen." },
              { n: "03", icon: ShieldCheck, title: "Catch problems early", desc: "Photo-diagnose disease the moment you spot a leaf spot. Stop outbreaks before they spread." },
            ].map(({ n, icon: Icon, title, desc }) => (
              <Card key={n} className="relative overflow-hidden">
                <CardContent className="p-7">
                  <div className="text-5xl font-display font-semibold text-leaf-200 dark:text-leaf-900">{n}</div>
                  <Icon className="mt-3 h-6 w-6 text-leaf-600 dark:text-leaf-300" />
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t bg-muted/30 py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">Testimonials</Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Farmers don&apos;t lie. Numbers don&apos;t either.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="bg-card">
                <CardContent className="p-6">
                  <p className="text-sm leading-relaxed text-foreground/90">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-5 flex items-center gap-3 border-t pt-4">
                    <img src={t.avatar} alt="" className="h-10 w-10 rounded-full" />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">Pricing</Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Pay less than a single bag of fertilizer.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Annual plans save 25%. Co-op pricing available for FPOs and farmer collectives.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PRICING.map((p) => (
              <Card
                key={p.name}
                className={p.highlight ? "ring-2 ring-primary shadow-elevated relative" : ""}
              >
                {p.highlight && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most popular</Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{p.name}</CardTitle>
                  <CardDescription>{p.desc}</CardDescription>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-semibold">{p.price}</span>
                    {p.period && <span className="text-muted-foreground">{p.period}</span>}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full" variant={p.highlight ? "default" : "outline"}>
                    <Link href="/dashboard">{p.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-muted/30 py-20">
        <div className="container max-w-3xl">
          <div className="text-center">
            <Badge variant="outline" className="mb-3">FAQ</Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Questions farmers actually ask us.
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-leaf-700 via-leaf-600 to-soil-600 p-10 text-white md:p-16">
            <div className="absolute inset-0 grid-pattern opacity-10" />
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Don&apos;t guess. Don&apos;t pray. Decide.
              </h2>
              <p className="mt-4 text-leaf-100">
                Join 12,400 farmers using Smart Farming Advisor to lift yield, cut waste, and time the market.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/dashboard">Open the dashboard <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
                  <Link href="/diagnose">Try diagnosis demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <Logo />
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                AI for the field. Built in Pune, made for every farm in India.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold">Product</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-foreground">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-foreground">Pricing</Link></li>
                <li><Link href="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">Company</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">About</Link></li>
                <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
            <p>© 2026 Smart Farming Advisor Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-5">
              <Link href="#" className="hover:text-foreground">Privacy</Link>
              <Link href="#" className="hover:text-foreground">Terms</Link>
              <Link href="#" className="hover:text-foreground">Status</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
