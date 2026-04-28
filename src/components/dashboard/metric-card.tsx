import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MetricCard({
  icon: Icon,
  label,
  value,
  change,
  trend = "up",
  hint,
  accent = "leaf",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "flat";
  hint?: string;
  accent?: "leaf" | "soil" | "amber" | "rose";
}) {
  const accentBg = {
    leaf: "bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200",
    soil: "bg-soil-100 text-soil-700 dark:bg-soil-900/40 dark:text-soil-200",
    amber: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
    rose: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200",
  }[accent];

  const TrendIcon = trend === "down" ? ArrowDownRight : ArrowUpRight;
  const trendColor =
    trend === "down" ? "text-rose-600 dark:text-rose-400" : "text-leaf-700 dark:text-leaf-300";

  return (
    <Card className="transition-all hover:shadow-elevated">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className={cn("grid h-10 w-10 place-items-center rounded-xl", accentBg)}>
            <Icon className="h-5 w-5" />
          </div>
          {change && (
            <span className={cn("inline-flex items-center gap-0.5 text-xs font-medium", trendColor)}>
              <TrendIcon className="h-3.5 w-3.5" />
              {change}
            </span>
          )}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 font-display text-2xl font-semibold tracking-tight">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}
