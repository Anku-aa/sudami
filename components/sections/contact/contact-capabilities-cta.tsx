import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ContactCapabilitiesCta() {
  return (
    <section className="py-[var(--section-space-compact)]">
      <Container>
        <div className="grid gap-8 border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ENGINEERING CAPABILITIES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Explore SAT&apos;s documented capabilities.</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]">Discover SAT&apos;s engineering capabilities across avionics, embedded software, GHE/GSE, safety and reliability, mechanical design, and PCB and cable harnessing.</p>
          </div>
          <ButtonLink href="/capabilities">Explore capabilities <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
        </div>
      </Container>
    </section>
  );
}
