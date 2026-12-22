import type { Metadata } from "next";
import { PcbAssemblyCableHarnessingPage } from "@/components/sections/capabilities/pcb-assembly-cable-harnessing-page";

export const metadata: Metadata = {
  title: "PCB Assembly & Cable Harnessing",
  description: "PCB assembly and cable harnessing support spanning soldering, SMD and through-hole assembly, and harnessing and testing.",
};

export default function PcbHarnessingRoute() {
  return <PcbAssemblyCableHarnessingPage />;
}
