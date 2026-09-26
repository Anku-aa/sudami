import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CompanyIntroSection() {
  return (
    <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeading eyebrow="COMPANY" title="Engineering across critical avionics disciplines." />
        <div className="border-l-2 border-[var(--color-accent)] pl-6">
          <p className="text-lg leading-8 text-[var(--color-text-muted)]">SAT&apos;s engineering expertise spans system architecture, embedded software, AI-ML, test equipment, and reliability engineering.</p>
          <Link className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]" href="/about">About SAT <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </Container>
    </section>
  );
}
