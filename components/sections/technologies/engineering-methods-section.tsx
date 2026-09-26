import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { mechanicalEngineeringMethods, pcbHarnessMethods, safetyReliabilityMethods } from "@/data/technologies";
import { TechnologyList } from "./technology-list";

export function EngineeringMethodsSection() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <SectionHeading description="Documented engineering and analysis methods across safety, mechanical, and assembly disciplines." eyebrow="ENGINEERING & ANALYSIS METHODS" title="Analysis, design, and assembly methods." />
        <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          <TechnologyList items={safetyReliabilityMethods} title="Safety & reliability" />
          <TechnologyList items={mechanicalEngineeringMethods} title="Mechanical / structural" />
          <TechnologyList items={pcbHarnessMethods} title="PCB / hardware assembly" />
        </div>
      </Container>
    </section>
  );
}
