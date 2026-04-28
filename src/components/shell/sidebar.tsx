"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Stethoscope,
  Droplets,
  FlaskConical,
  CloudSun,
  Bug,
  TrendingUp,
  IndianRupee,
  Wallet,
  BellRing,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const NAV = [
  { group: "Overview", items: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ]},
  { group: "Field tools", items: [
    { href: "/diagnose", label: "Crop Diagnosis", icon: Stethoscope },
    { href: "/irrigation", label: "Irrigation", icon: Droplets },
    { href: "/fertilizer", label: "Fertilizer", icon: FlaskConical },
    { href: "/weather", label: "Weather", icon: CloudSun },
    { href: "/pests", label: "Pest Forecast", icon: Bug },
    { href: "/yield", label: "Yield Prediction", icon: TrendingUp },
  ]},
  { group: "Business", items: [
    { href: "/market", label: "Market Prices", icon: IndianRupee },
    { href: "/expenses", label: "Expenses", icon: Wallet },
    { href: "/alerts", label: "Alerts", icon: BellRing },
  ]},
  { group: "Account", items: [
    { href: "/settings", label: "Settings", icon: Settings },
    { href: "/admin", label: "Admin", icon: ShieldCheck },
  ]},
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <aside className={cn("flex h-full flex-col gap-6 border-r bg-card/40 p-4", className)}>
      <div className="px-2 pt-1">
        <Logo />
      </div>
      <nav className="flex flex-1 flex-col gap-5 overflow-y-auto pr-1">
        {NAV.map((group) => (
          <div key={group.group} className="flex flex-col gap-1">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {group.group}
            </p>
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <Icon className={cn("h-4 w-4 shrink-0", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="rounded-2xl border border-dashed bg-gradient-to-br from-leaf-50 to-soil-50 p-4 text-xs text-leaf-800 dark:from-leaf-900/40 dark:to-soil-900/30 dark:text-leaf-100">
        <p className="font-semibold">Pro tip</p>
        <p className="mt-1 text-leaf-700/80 dark:text-leaf-200/80">
          Upload one crop photo per week — disease catches before they spread save the most yield.
        </p>
      </div>
    </aside>
  );
}
