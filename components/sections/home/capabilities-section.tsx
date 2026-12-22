import type { LucideIcon } from "lucide-react";
import { ArrowRight, Cable, CircuitBoard, Cpu, ShieldCheck, Waypoints, Wrench } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

const serviceIcons: Record<string, LucideIcon> = {
  "avionics-system-design": Waypoints,
  "embedded-software": Cpu,
  "ghe-gse-software": CircuitBoard,
  "safety-reliability": ShieldCheck,
  "mechanical-design": Wrench,
  "pcb-harnessing": Cable,
};

export function CapabilitiesSection() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <SectionHeading description="Six engineering capability areas supporting SAT&apos;s aerospace and defense work." eyebrow="CAPABILITIES" title="Core capabilities" />
        <div className="mt-12 grid gap-px overflow-hidden border bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.slug];
            return (
              <Reveal delay={index * 0.05} key={service.slug}>
                <Link className="group flex h-full min-h-60 flex-col bg-[var(--color-surface-raised)] p-7 transition-[background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:bg-[var(--color-surface-subtle)] hover:shadow-[var(--shadow-elevated)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]" href={service.href}>
                  <Icon aria-hidden="true" className="size-5 text-[var(--color-accent)] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3" />
                  <h3 className="mt-12 text-xl font-semibold tracking-tight text-[var(--color-ink)]">{service.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">{service.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">View capability <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
