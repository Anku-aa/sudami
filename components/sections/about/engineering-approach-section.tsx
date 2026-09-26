import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";

export function EngineeringApproachSection() {
  return (
    <section className="bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <Container>
        <SectionHeading className="max-w-2xl [&_h2]:text-white [&_p]:text-white/65" description="SAT&apos;s profile reflects engineering work from architecture through integration, analysis, and supporting activities." eyebrow="END-TO-END ENGINEERING APPROACH" title="Engineering connections, not isolated steps." />
        <ul className="mt-12 grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {company.engineeringApproach.map((item) => <li className="border-b border-r border-white/15 px-5 py-5 text-sm text-white/75" key={item}>{item}</li>)}
        </ul>
      </Container>
    </section>
  );
}
