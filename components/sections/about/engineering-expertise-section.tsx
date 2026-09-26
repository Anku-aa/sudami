import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export function EngineeringExpertiseSection() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <SectionHeading description="A structured view of the engineering areas represented in the company profile." eyebrow="ENGINEERING EXPERTISE" title="Disciplines across the engineering lifecycle." />
        <ol className="mt-12 grid gap-x-10 border-t border-[var(--color-border)] lg:grid-cols-2">
          {services.map((service, index) => (
            <li className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-[var(--color-border)] py-6" key={service.slug}>
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-accent)]">0{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--color-ink)]">{service.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">{service.description}</p>
                <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]" href={service.href}>Explore capability <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
