import type { Metadata } from "next";
import { MechanicalDesignAnalysisPage } from "@/components/sections/capabilities/mechanical-design-analysis-page";

export const metadata: Metadata = {
  title: "Mechanical Design & Analysis",
  description: "Mechanical design and analysis support spanning enclosures, modelling and drawings, structural analysis, and thermal and vibration analysis.",
};

export default function MechanicalDesignRoute() {
  return <MechanicalDesignAnalysisPage />;
}
