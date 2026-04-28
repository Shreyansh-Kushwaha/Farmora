import { Info } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { DiagnoseClient } from "./diagnose-client";

export const metadata = { title: "Crop Diagnosis · Smart Farming Advisor" };

export default function DiagnosePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Crop Diagnosis"
        description="Upload a clear photo of an affected leaf or plant. We'll identify the disease, severity, and recommended treatment."
        actions={<Badge variant="success">Powered by ViT · live model</Badge>}
      />
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/40 p-4 text-sm dark:border-amber-900 dark:bg-amber-900/20">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
        <div>
          <p className="font-medium text-amber-900 dark:text-amber-100">v1 scope: Tomato, Potato, Corn</p>
          <p className="mt-0.5 text-amber-800/80 dark:text-amber-200/80">
            Our model has reliable coverage for these 3 crops (PlantVillage dataset). Rice, Wheat, Banana, Cotton are
            on the roadmap and will require additional training data.
          </p>
        </div>
      </div>
      <DiagnoseClient />
    </div>
  );
}
