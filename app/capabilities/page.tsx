import type { Metadata } from "next";
import { CapabilitiesContactCta } from "@/components/sections/capabilities/capabilities-contact-cta";
import { CapabilitiesHeroSection } from "@/components/sections/capabilities/capabilities-hero-section";
import { CapabilitiesIntroSection } from "@/components/sections/capabilities/capabilities-intro-section";
import { CapabilityGrid } from "@/components/sections/capabilities/capability-grid";
import { CapabilityScopeSection } from "@/components/sections/capabilities/capability-scope-section";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "SAT provides engineering capabilities spanning avionics, embedded software, test equipment software, safety and reliability, mechanical engineering, and PCB and cable harnessing.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <CapabilitiesHeroSection />
      <CapabilitiesIntroSection />
      <CapabilityGrid />
      <CapabilityScopeSection />
      <CapabilitiesContactCta />
    </>
  );
}
