import Link from "next/link";
import { Stethoscope, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RECENT_DIAGNOSES } from "@/lib/mock/data";
import { formatRelative } from "@/lib/utils";

const SEVERITY_VARIANT = {
  Low: "success",
  Moderate: "warning",
  High: "destructive",
  Critical: "destructive",
} as const;

export function DiagnosesWidget() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-leaf-600" /> Recent diagnoses
        </CardTitle>
        <Button asChild variant="ghost" size="sm" className="text-xs">
          <Link href="/diagnose">Scan new <ArrowUpRight className="h-3 w-3" /></Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {RECENT_DIAGNOSES.map((d) => (
          <Link
            key={d.id}
            href="/diagnose"
            className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:bg-accent"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-muted text-xs font-medium">
              {d.crop[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant={SEVERITY_VARIANT[d.severity]} className="text-[10px]">
                  {d.severity}
                </Badge>
                <span className="text-xs font-medium text-muted-foreground">{d.crop}</span>
              </div>
              <p className="mt-0.5 truncate text-sm font-semibold">{d.disease}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {Math.round(d.confidence * 100)}% confidence · {formatRelative(d.createdAt)}
              </p>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
