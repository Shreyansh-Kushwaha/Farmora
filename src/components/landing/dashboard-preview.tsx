import { Sprout, Droplets, CloudRain, IndianRupee, Stethoscope, ArrowUpRight } from "lucide-react";

export function DashboardPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-x-4 -inset-y-2 -z-10 rounded-[2rem] bg-gradient-to-br from-leaf-200/40 via-soil-100/40 to-leaf-100/30 blur-2xl dark:from-leaf-900/40 dark:via-soil-900/30 dark:to-leaf-800/30" />
      <div className="overflow-hidden rounded-2xl border bg-card shadow-elevated">
        {/* Faux browser chrome */}
        <div className="flex items-center gap-1.5 border-b bg-muted/40 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 truncate text-xs text-muted-foreground">app.smartfarming.in/dashboard</span>
        </div>
        {/* Body */}
        <div className="grid grid-cols-12 gap-3 p-4 md:gap-4 md:p-6">
          {/* Greeting */}
          <div className="col-span-12 mb-1 md:mb-2">
            <p className="text-xs text-muted-foreground">Monday, 27 April</p>
            <h3 className="font-display text-lg font-semibold md:text-xl">Good morning, Shreyansh 🌱</h3>
          </div>
          {/* Stat tiles */}
          {[
            { icon: Sprout, label: "Active crops", value: "4", trend: "+1 vs Mar" },
            { icon: Stethoscope, label: "Disease alerts", value: "2", trend: "Action req." },
            { icon: CloudRain, label: "Rain probability", value: "72%", trend: "Wed–Thu" },
            { icon: IndianRupee, label: "Profit · Apr", value: "₹1.68L", trend: "+13.6%" },
          ].map((s) => (
            <div key={s.label} className="col-span-6 rounded-xl border bg-background p-3 md:col-span-3">
              <div className="flex items-center justify-between">
                <s.icon className="h-4 w-4 text-leaf-600" />
                <span className="text-[10px] text-muted-foreground">{s.trend}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
              <p className="font-display text-lg font-semibold">{s.value}</p>
            </div>
          ))}
          {/* Diagnosis card */}
          <div className="col-span-12 flex items-center gap-4 rounded-xl border bg-background p-4 md:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80"
              alt=""
              className="h-16 w-16 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
                  Moderate
                </span>
                <span className="text-xs font-medium text-foreground">Tomato · Plot A</span>
              </div>
              <p className="mt-1 truncate font-semibold">Early Blight detected · 94% confidence</p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">Recommended: Mancozeb 75% WP, 2.5g/L every 10 days</p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
          {/* Irrigation */}
          <div className="col-span-12 rounded-xl border bg-background p-4 md:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-leaf-600" />
                <span className="text-xs font-medium">Today&apos;s irrigation</span>
              </div>
              <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-[10px] font-medium text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200">Skip</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Heavy rain forecast Wed–Thu. Saves ~18,000 L.</p>
            <div className="mt-3 grid grid-cols-7 gap-1">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <div key={i} className="text-center">
                  <div className="text-[9px] text-muted-foreground">{d}</div>
                  <div
                    className={
                      "mt-1 h-6 rounded " +
                      (i < 4
                        ? "bg-muted"
                        : i === 4
                        ? "bg-leaf-200 dark:bg-leaf-900"
                        : "bg-leaf-500/80")
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
