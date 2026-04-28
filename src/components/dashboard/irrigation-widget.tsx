import Link from "next/link";
import { Droplets, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IRRIGATION_PLAN } from "@/lib/mock/data";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";

export function IrrigationWidget() {
  const skip = IRRIGATION_PLAN.decisionToday === "skip";
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Droplets className="h-4 w-4 text-leaf-600" /> Irrigation schedule
        </CardTitle>
        <Button asChild variant="ghost" size="sm" className="text-xs">
          <Link href="/irrigation">Open <ArrowUpRight className="h-3 w-3" /></Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between rounded-xl border p-3">
          <div>
            <p className="text-sm font-semibold">Today</p>
            <p className="text-xs text-muted-foreground">{IRRIGATION_PLAN.reason}</p>
          </div>
          <Badge variant={skip ? "success" : "default"}>{skip ? "Skip" : "Irrigate"}</Badge>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {IRRIGATION_PLAN.schedule.map((s) => (
            <div key={s.day} className="text-center">
              <p className="text-[10px] text-muted-foreground">{s.day}</p>
              <div
                className={cn(
                  "mt-1 grid h-12 place-items-center rounded-lg text-[10px] font-medium",
                  s.action === "Irrigate" && "bg-leaf-500/90 text-white",
                  s.action === "Light" && "bg-leaf-200 text-leaf-800 dark:bg-leaf-900/40 dark:text-leaf-200",
                  s.action === "Skip" && "bg-muted text-muted-foreground"
                )}
              >
                {s.liters > 0 ? `${formatNumber(s.liters / 1000, { maximumFractionDigits: 1 })}kL` : "—"}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
