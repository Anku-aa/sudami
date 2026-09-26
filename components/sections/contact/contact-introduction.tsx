import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactIntroduction() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeading eyebrow="ENGINEERING SCOPE" title="Start with the right engineering context." />
        <div className="border-l-2 border-[var(--color-accent)] pl-6">
          <p className="text-lg leading-8 text-[var(--color-text-muted)]">SAT&apos;s documented scope includes avionics system design, embedded software development, GHE/GSE software development, safety and reliability analysis, mechanical design and analysis, and PCB assembly and cable harnessing.</p>
          <Link className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]" href="/capabilities">
            Explore capabilities <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
