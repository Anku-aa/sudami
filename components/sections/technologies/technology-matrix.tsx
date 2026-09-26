import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { technicalCapabilityMatrix } from "@/data/technologies";

export function TechnologyMatrix() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container>
        <SectionHeading description="A compact relationship between engineering domains and the documented technologies or methods within them." eyebrow="TECHNICAL CAPABILITY MATRIX" title="Domains and documented technologies." />
        <dl className="mt-12 divide-y border-y border-[var(--color-border)]">
          {technicalCapabilityMatrix.map((row) => (
            <div className="grid gap-4 py-6 md:grid-cols-[minmax(12rem,0.65fr)_1.35fr] md:gap-10" key={row.domain}>
              <dt className="font-semibold text-[var(--color-ink)]">{row.domain}</dt>
              <dd className="flex flex-wrap gap-2">{row.items.map((item) => <span className="border border-[var(--color-border)] px-2.5 py-1.5 text-sm text-[var(--color-text-muted)]" key={item}>{item}</span>)}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
