import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";

export function CoreValuesSection() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container>
        <SectionHeading eyebrow="04 / CORE VALUES" title="A clear engineering foundation." />
        <div className="mt-12 grid border-l border-t sm:grid-cols-2 lg:grid-cols-4">
          {company.values.map((value, index) => (
            <Reveal className="min-h-36 border-b border-r p-6" key={value}>
              <p className="font-mono text-s tracking-[0.12em] text-[var(--color-accent)]">0{index + 1}</p>
              <h3 className="mt-8 text-xl font-semibold text-[var(--color-ink)]">{value}</h3>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
