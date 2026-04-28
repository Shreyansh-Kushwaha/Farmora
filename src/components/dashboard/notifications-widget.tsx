import Link from "next/link";
import { BellRing, CloudRain, Stethoscope, IndianRupee, Bug, Droplets, FlaskConical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ALERTS } from "@/lib/mock/data";
import { formatRelative } from "@/lib/utils";
import { cn } from "@/lib/utils";

const ICON: Record<string, typeof BellRing> = {
  rain: CloudRain,
  disease: Stethoscope,
  fertilizer: FlaskConical,
  irrigation: Droplets,
  price: IndianRupee,
  pest: Bug,
};

export function NotificationsWidget() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <BellRing className="h-4 w-4 text-leaf-600" /> Notifications
        </CardTitle>
        <Button asChild variant="ghost" size="sm" className="text-xs">
          <Link href="/alerts">View all</Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {ALERTS.slice(0, 4).map((a) => {
          const Icon = ICON[a.type] || BellRing;
          return (
            <div key={a.id} className="flex gap-3 rounded-xl border p-3">
              <div className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-lg",
                a.severity === "High" || a.severity === "Critical"
                  ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200"
                  : a.severity === "Moderate"
                  ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
                  : "bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200"
              )}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{a.message}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">{formatRelative(a.createdAt)}</p>
              </div>
              {!a.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
