import { PageHeader } from "@/components/dashboard/page-header";
import { IrrigationClient } from "./irrigation-client";

export const metadata = { title: "Irrigation Planner · Smart Farming Advisor" };

export default function IrrigationPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Smart Watering Advisor"
        description="Get a precise water-today/skip recommendation, weekly schedule, and the optimal irrigation window."
      />
      <IrrigationClient />
    </div>
  );
}
