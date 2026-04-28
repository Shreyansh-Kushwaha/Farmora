"use client";
import {
  Bar,
  BarChart as RBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

export function BarChart({
  data,
  xKey,
  yKey,
  color = "#4a9534",
  height = 220,
  unit = "",
  colorMap,
}: {
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  color?: string;
  height?: number;
  unit?: string;
  colorMap?: (d: Record<string, unknown>) => string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RBarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey={xKey} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} width={36} />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 12,
            fontSize: 12,
          }}
          formatter={(v: number) => `${v}${unit}`}
          cursor={{ fill: "hsl(var(--muted))", opacity: 0.5 }}
        />
        <Bar dataKey={yKey} radius={[8, 8, 0, 0]}>
          {data.map((d, i) => (
            <Cell key={i} fill={colorMap ? colorMap(d) : color} />
          ))}
        </Bar>
      </RBarChart>
    </ResponsiveContainer>
  );
}
