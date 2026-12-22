import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

export function ContactCtaSection() {
  return (
    <section className="bg-[var(--color-surface-subtle)] py-[var(--section-space-compact)]">
      <Container>
        <div className="relative grid gap-8 overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-40 [background-image:linear-gradient(135deg,transparent_48%,rgb(181_138_77_/_0.16)_49%,rgb(181_138_77_/_0.16)_51%,transparent_52%)] [background-size:1.5rem_1.5rem]" />
          <div>
            <p className="font-mono text-s font-semibold tracking-[0.16em] text-[var(--color-accent)]">CONTACT</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Connect with SAT.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--color-text-muted)]">{company.contact.phone} · {company.contact.email}</p>
          </div>
          <ButtonLink href="/contact">Contact SAT <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
        </div>
      </Container>
    </section>
  );
}
