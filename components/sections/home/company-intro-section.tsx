import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CompanyIntroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-surface-raised)] py-[var(--section-space)]">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="mb-6 font-mono text-s font-semibold tracking-[0.22em] text-[var(--color-accent)]">01 / COMPANY</p>
          <SectionHeading title="Engineering across critical avionics disciplines." />
        </div>
        <div className="border-l border-[var(--color-accent)] pl-7">
          <p className="text-lg leading-8 text-[var(--color-text-muted)]">SAT&apos;s engineering expertise spans system architecture, embedded software, AI-ML, test equipment, and reliability engineering.</p>
          <Link className="group mt-7 inline-flex items-center gap-2 text-m font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]" href="/about">About SAT <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
        </div>
      </Container>
    </section>
  );
}
