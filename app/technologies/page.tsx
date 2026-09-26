import type { Metadata } from "next";
import { ContactCtaSection } from "@/components/sections/home/contact-cta-section";
import { EngineeringMethodsSection } from "@/components/sections/technologies/engineering-methods-section";
import { ProtocolsSection } from "@/components/sections/technologies/protocols-section";
import { SoftwareTechnologiesSection } from "@/components/sections/technologies/software-technologies-section";
import { TechnologiesHero } from "@/components/sections/technologies/technologies-hero";
import { TechnologyIntroduction } from "@/components/sections/technologies/technology-introduction";
import { TechnologyMatrix } from "@/components/sections/technologies/technology-matrix";

export const metadata: Metadata = {
  title: "Technologies & Engineering",
  description: "SAT's documented technology scope includes avionics protocols, embedded software, engineering interfaces, safety and reliability methods, mechanical analysis, and PCB and cable harnessing.",
};

export default function TechnologiesPage() {
  return (
    <>
      <TechnologiesHero />
      <TechnologyIntroduction />
      <ProtocolsSection />
      <SoftwareTechnologiesSection />
      <EngineeringMethodsSection />
      <TechnologyMatrix />
      <ContactCtaSection />
    </>
  );
}
