import { Wallet, TrendingUp, TrendingDown, Download } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DonutChart } from "@/components/charts/donut-chart";
import { EXPENSES } from "@/lib/mock/data";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Expenses · Smart Farming Advisor" };

const CATEGORY_COLORS: Record<string, string> = {
  Seeds: "#94cc7c",
  Fertilizer: "#4a9534",
  Labor: "#a87338",
  Fuel: "#f59e0b",
  Equipment: "#0ea5e9",
  Revenue: "#377726",
};

export default function ExpensesPage() {
  const revenue = EXPENSES.filter((e) => e.category === "Revenue").reduce((a, e) => a + e.amount, 0);
  const expenses = EXPENSES.filter((e) => e.category !== "Revenue").reduce((a, e) => a + e.amount, 0);
  const profit = revenue - expenses;

  const pieData = ["Seeds", "Fertilizer", "Labor", "Fuel", "Equipment"].map((cat) => ({
    name: cat,
    value: EXPENSES.filter((e) => e.category === cat).reduce((a, e) => a + e.amount, 0),
    color: CATEGORY_COLORS[cat],
  })).filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Farm Expense Tracker"
        description="Track every rupee from seeds to harvest. Export anytime for KCC / insurance."
        actions={
          <>
            <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export CSV</Button>
            <Button size="sm">+ Add entry</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <TrendingUp className="h-5 w-5 text-leaf-600" />
            <p className="mt-3 text-sm text-muted-foreground">Revenue · April</p>
            <p className="font-display text-2xl font-semibold">{formatINR(revenue)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <TrendingDown className="h-5 w-5 text-rose-500" />
            <p className="mt-3 text-sm text-muted-foreground">Expenses · April</p>
            <p className="font-display text-2xl font-semibold">{formatINR(expenses)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <Wallet className="h-5 w-5 text-soil-600" />
            <p className="mt-3 text-sm text-muted-foreground">Net profit</p>
            <p className="font-display text-2xl font-semibold">{formatINR(profit)}</p>
            <Badge variant={profit > 0 ? "success" : "destructive"} className="mt-2">{profit > 0 ? "+" : ""}{Math.round((profit / revenue) * 100)}% margin</Badge>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Expense breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart data={pieData} />
            <ul className="mt-4 space-y-2 text-sm">
              {pieData.map((d) => (
                <li key={d.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm" style={{ background: d.color }} />
                    {d.name}
                  </span>
                  <span className="font-medium">{formatINR(d.value)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                    <th className="py-2 font-medium">Date</th>
                    <th className="py-2 font-medium">Category</th>
                    <th className="py-2 font-medium">Note</th>
                    <th className="py-2 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {EXPENSES.map((e) => (
                    <tr key={e.id} className="border-b last:border-0 hover:bg-muted/30">
                      <td className="py-3 text-xs text-muted-foreground">
                        {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </td>
                      <td className="py-3">
                        <Badge variant="outline" style={{ color: CATEGORY_COLORS[e.category] }}>{e.category}</Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">{e.note}</td>
                      <td className={"py-3 text-right font-medium " + (e.category === "Revenue" ? "text-leaf-700 dark:text-leaf-300" : "")}>
                        {e.category === "Revenue" ? "+" : "−"}{formatINR(e.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
