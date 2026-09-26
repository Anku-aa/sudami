import type { Metadata } from "next";
import { CapabilitiesSection } from "@/components/sections/home/capabilities-section";
import { CompanyIntroSection } from "@/components/sections/home/company-intro-section";
import { ContactCtaSection } from "@/components/sections/home/contact-cta-section";
import { CoreValuesSection } from "@/components/sections/home/core-values-section";
import { HeroSection } from "@/components/sections/home/hero-section";
import { TechnicalExpertiseSection } from "@/components/sections/home/technical-expertise-section";

export const metadata: Metadata = {
  title: { absolute: "Sudami Analyctro Technologies | Aerospace & Defence Engineering" },
  description: "End-to-end avionics solutions for aerospace and defense, spanning system architecture, embedded software, AI-ML, test equipment, and reliability engineering.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <CapabilitiesSection />
      <TechnicalExpertiseSection />
      <CoreValuesSection />
      <ContactCtaSection />
    </>
  );
}
