import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CapabilitiesIntroSection() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeading eyebrow="ENGINEERING SCOPE" title="Connected capability areas." />
        <div className="border-l-2 border-[var(--color-accent)] pl-6 text-lg leading-8 text-[var(--color-text-muted)]">
          SAT&apos;s documented engineering work includes system architecture, embedded software, AI-ML, test equipment, reliability engineering, mechanical design, PCB assembly, and cable harnessing.
        </div>
      </Container>
    </section>
  );
}
