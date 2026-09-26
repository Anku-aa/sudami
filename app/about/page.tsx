import type { Metadata } from "next";
import { AboutContactCtaSection } from "@/components/sections/about/about-contact-cta-section";
import { AboutHeroSection } from "@/components/sections/about/about-hero-section";
import { AboutValuesSection } from "@/components/sections/about/about-values-section";
import { CompanyOverviewSection } from "@/components/sections/about/company-overview-section";
import { EngineeringApproachSection } from "@/components/sections/about/engineering-approach-section";
import { EngineeringExpertiseSection } from "@/components/sections/about/engineering-expertise-section";

export const metadata: Metadata = {
  title: "About",
  description: "SAT provides end-to-end avionics solutions for aerospace and defense, spanning system architecture, embedded software, AI-ML, test equipment, and reliability engineering.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <CompanyOverviewSection />
      <EngineeringExpertiseSection />
      <EngineeringApproachSection />
      <AboutValuesSection />
      <AboutContactCtaSection />
    </>
  );
}
