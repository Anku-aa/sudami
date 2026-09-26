import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CompanyOverviewSection() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading eyebrow="COMPANY OVERVIEW" title="Engineering for aerospace and defense." />
        <div className="border-l-2 border-[var(--color-accent)] pl-6 text-lg leading-8 text-[var(--color-text-muted)]">
          <p>SAT provides end-to-end avionics solutions spanning system architecture, embedded software, AI-ML, test equipment, and reliability engineering.</p>
          <p className="mt-6">The company&apos;s work brings these engineering areas together in support of mission readiness and safety.</p>
        </div>
      </Container>
    </section>
  );
}
