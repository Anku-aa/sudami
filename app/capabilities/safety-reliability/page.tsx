import type { Metadata } from "next";
import { SystemSafetyReliabilityAnalysisPage } from "@/components/sections/capabilities/system-safety-reliability-analysis-page";

export const metadata: Metadata = {
  title: "System Safety & Reliability Analysis",
  description: "System safety and reliability analysis support spanning FMEA, FMECA, functional hazard assessment, fault tree analysis, and reliability analysis.",
};

export default function SafetyReliabilityRoute() {
  return <SystemSafetyReliabilityAnalysisPage />;
}
