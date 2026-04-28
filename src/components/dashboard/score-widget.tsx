import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function ScoreWidget({
  title,
  score,
  description,
  rows,
}: {
  title: string;
  score: number;
  description: string;
  rows: { label: string; value: string; pct: number }[];
}) {
  const tone =
    score >= 75 ? "text-leaf-700 dark:text-leaf-300" : score >= 50 ? "text-amber-700 dark:text-amber-300" : "text-rose-600 dark:text-rose-400";
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-3">
          <span className={`font-display text-4xl font-semibold ${tone}`}>{score}</span>
          <span className="pb-1 text-sm text-muted-foreground">/ 100</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        <div className="mt-5 space-y-3">
          {rows.map((r) => (
            <div key={r.label}>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{r.label}</span>
                <span className="font-medium">{r.value}</span>
              </div>
              <Progress value={r.pct} className="mt-1.5 h-1.5" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
