import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Farmer Dashboard",
  description:
    "Overview of sample field telemetry, soil moisture comparisons, crop health distribution, and recent scouting activity.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
