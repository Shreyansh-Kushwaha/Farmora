import { PageHeader } from "@/components/dashboard/page-header";
import { FertilizerClient } from "./fertilizer-client";

export const metadata = { title: "Fertilizer · Smart Farming Advisor" };

export default function FertilizerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Fertilizer Advisor"
        description="Enter your soil test values and crop stage. Get a tailored fertilizer plan with organic alternatives and a calendar."
      />
      <FertilizerClient />
    </div>
  );
}
