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
    <section className="relative overflow-hidden bg-[#0a202c] py-[var(--section-space)] text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255_/_0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.07)_1px,transparent_1px)] [background-size:4rem_4rem]" />
      <Container>
        <div className="relative">
          <SectionHeading className="max-w-2xl [&_h2]:text-white [&_p]:text-white/60" description="Six engineering capability areas supporting SAT&apos;s aerospace and defense work." eyebrow="02 / CAPABILITIES" title="Engineering scope, built for critical systems." />
        </div>
        <div className="relative mt-12 grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.slug];
            return (
              <Reveal delay={index * 0.05} key={service.slug}>
                <Link className="group flex h-full min-h-60 flex-col bg-[#0a202c] p-7 transition-[background-color,transform] duration-300 ease-out hover:-translate-y-1 hover:bg-white/5 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]" href={service.href}>
                  <Icon aria-hidden="true" className="size-5 text-[var(--color-accent)] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3" />
                  <h3 className="mt-12 text-xl font-semibold tracking-tight text-white">{service.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">{service.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-white/90 group-hover:text-[var(--color-accent-on-dark)]">View capability <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
