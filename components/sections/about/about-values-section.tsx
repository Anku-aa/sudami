import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";

export function AboutValuesSection() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container>
        <SectionHeading eyebrow="CORE VALUES" title="The values named in SAT&apos;s profile." />
        <div className="mt-12 grid gap-px bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-4">
          {company.values.map((value, index) => (
            <div className="bg-[var(--color-surface-raised)] p-7" key={value}>
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-accent)]">0{index + 1}</p>
              <h3 className="mt-10 text-xl font-semibold text-[var(--color-ink)]">{value}</h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
