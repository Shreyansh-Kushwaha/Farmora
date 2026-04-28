import { BellRing, CloudRain, Stethoscope, IndianRupee, Bug, Droplets, FlaskConical } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ALERTS } from "@/lib/mock/data";
import { formatRelative } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata = { title: "Alerts · Smart Farming Advisor" };

const ICON: Record<string, typeof BellRing> = {
  rain: CloudRain,
  disease: Stethoscope,
  fertilizer: FlaskConical,
  irrigation: Droplets,
  price: IndianRupee,
  pest: Bug,
};

export default function AlertsPage() {
  const unread = ALERTS.filter((a) => !a.read);
  const read = ALERTS.filter((a) => a.read);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Alerts Center"
        description="All notifications about your farm — rain, disease, irrigation, price, pest, fertilizer."
        actions={<Button variant="outline" size="sm">Mark all as read</Button>}
      />

      <div className="space-y-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Unread ({unread.length})</h2>
        {unread.map((a) => (
          <AlertRow key={a.id} alert={a} />
        ))}
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Earlier</h2>
        {read.map((a) => (
          <AlertRow key={a.id} alert={a} muted />
        ))}
      </div>
    </div>
  );
}

function AlertRow({ alert: a, muted }: { alert: typeof ALERTS[number]; muted?: boolean }) {
  const Icon = ICON[a.type] || BellRing;
  const sev = a.severity;
  return (
    <Card className={muted ? "opacity-70" : ""}>
      <CardContent className="flex gap-3 p-4">
        <div className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-lg",
          sev === "High" || sev === "Critical" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200"
          : sev === "Moderate" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
          : "bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200"
        )}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold">{a.title}</p>
            <Badge variant={sev === "High" || sev === "Critical" ? "destructive" : sev === "Moderate" ? "warning" : "success"}>{sev}</Badge>
            <span className="text-xs text-muted-foreground">{formatRelative(a.createdAt)}</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{a.message}</p>
        </div>
        {!a.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
      </CardContent>
    </Card>
  );
}
