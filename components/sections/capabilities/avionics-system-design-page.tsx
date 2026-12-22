import { ArrowRight, Cable, Network, Radio, Workflow } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const capabilityAreas = [
  {
    icon: Workflow,
    title: "System architecture",
    description: "Functional architecture, hardware and software partitioning, and interface definition for connected avionics systems.",
  },
  {
    icon: Radio,
    title: "Avionics bus integration",
    description: "Integration experience across ARINC-429, ARINC-717, ARINC-818, and MIL-STD-1553B avionics buses.",
  },
  {
    icon: Network,
    title: "Recorder and monitoring systems",
    description: "Design support for digital recorder systems handling data, audio, image, and video, alongside health monitoring and interface systems.",
  },
  {
    icon: Cable,
    title: "Hardware-software integration",
    description: "Integration, qualification, and certification support for hardware and software across the design lifecycle.",
  },
] as const;

const interfaces = ["ARINC-429", "ARINC-717", "ARINC-818", "MIL-STD-1553B"] as const;

export function AvionicsSystemDesignPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-ink)] text-white">
        <Image
          alt="Avionics system architecture, flight display, and interconnected electronic modules"
          className="object-cover object-[68%_center]"
          fill
          priority
          sizes="100vw"
          src="/images/capabilities/avionics-system-design-hero.png"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_26_37_/_0.97)_0%,rgb(7_26_37_/_0.91)_43%,rgb(7_26_37_/_0.46)_70%,rgb(7_26_37_/_0.2)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.05)_1px,transparent_1px)] [background-size:3rem_3rem]" />
        <Container className="relative flex min-h-[34rem] items-center py-[var(--section-space)]">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-s font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">CAPABILITY</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Avionics System Design</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:text-lg">End-to-end avionics system design support for aerospace and defence applications, covering concept development, system architecture, functional design, hardware/software integration, qualification and certification support.
            Our expertise includes avionics interfaces, digital recording systems, health monitoring and integration of industry-standard communication protocols.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Discuss your requirement <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
              <ButtonLink className="border-white/40 text-white hover:border-[var(--color-accent)] hover:text-white" href="/capabilities" variant="outline">All capabilities</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[var(--color-surface-raised)] py-[var(--section-space)]">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">SYSTEM DESIGN</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Architecture through integration.</h2>
          </Reveal>
          <Reveal className="border-l-2 border-[var(--color-accent)] pl-6" delay={0.08}>
            <p className="text-lg leading-8 text-[var(--color-text-muted)]">SAT&apos;s documented avionics system design scope brings together functional architecture, interfaces, hardware-software partitioning, recorder and monitoring systems, and avionics bus integration.</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--section-space)]">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ENGINEERING SCOPE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Key design disciplines.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {capabilityAreas.map(({ description, icon: Icon, title }) => (
              <Reveal className="h-full" key={title}>
                <article className="h-full border bg-[var(--color-surface-raised)] p-7">
                  <Icon aria-hidden="true" className="size-5 text-[var(--color-accent)]" />
                  <h3 className="mt-9 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">{title}</h3>
                  <p className="mt-4 leading-7 text-[var(--color-text-muted)]">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-ink)] py-[var(--section-space)] text-white">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">AVIONICS INTERFACES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Specified bus integration experience.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-7 text-white/70">The company profile identifies experience integrating the following avionics buses.</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {interfaces.map((item) => (
                <li className="border border-white/15 px-5 py-4 font-mono text-sm font-semibold tracking-[0.06em] text-white" key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--section-space-compact)]">
        <Container>
          <Reveal className="grid gap-8 border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">START A CONVERSATION</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Discuss your avionics system design requirements.</h2>
            </div>
            <ButtonLink href="/contact">Contact SAT <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
