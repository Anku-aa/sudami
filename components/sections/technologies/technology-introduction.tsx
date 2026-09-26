import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function TechnologyIntroduction() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeading eyebrow="TECHNICAL SCOPE" title="Technologies across connected engineering disciplines." />
        <p className="border-l-2 border-[var(--color-accent)] pl-6 text-lg leading-8 text-[var(--color-text-muted)]">This technology profile brings together the documented protocols, programming languages, interfaces, platforms, technical methods, and engineering disciplines used across SAT&apos;s capabilities.</p>
      </Container>
    </section>
  );
}
