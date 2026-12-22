import { ArrowRight, Cable, ClipboardCheck, Cpu, Wrench } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const assemblyAreas = [
  {
    icon: Cpu,
    title: "PCB assembly",
    description: "PCB assembly support for aerospace and defence engineering applications.",
  },
  {
    icon: Wrench,
    title: "Soldering",
    description: "Soldering support across PCB assembly activities.",
  },
  {
    icon: ClipboardCheck,
    title: "SMD & through-hole",
    description: "Assembly support for surface-mount and through-hole PCB components.",
  },
  {
    icon: Cable,
    title: "Cable harnessing & testing",
    description: "Cable harnessing and testing support for connected engineering systems.",
  },
] as const;

const assemblyMethods = ["PCB assembly", "Soldering", "SMD", "Through-hole", "Harnessing & testing"] as const;

export function PcbAssemblyCableHarnessingPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-ink)] text-white">
        <Image
          alt="Precision populated circuit board with aerospace cable harness and multi-pin connectors"
          className="object-cover object-[68%_center]"
          fill
          priority
          sizes="100vw"
          src="/images/capabilities/pcb-assembly-cable-harnessing-hero.png"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_26_37_/_0.97)_0%,rgb(7_26_37_/_0.91)_43%,rgb(7_26_37_/_0.46)_70%,rgb(7_26_37_/_0.2)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.05)_1px,transparent_1px)] [background-size:3rem_3rem]" />
        <Container className="relative flex min-h-[34rem] items-center py-[var(--section-space)]">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">CAPABILITY</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">PCB Assembly &amp; Cable Harnessing</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:text-lg">We provide PCB assembly, soldering, de-soldering and cable harnessing services for aerospace and defence applications.

            Our capabilities include SMD and through-hole PCB assembly, cable harnessing and testing, supported by experienced technical personnel.</p>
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ELECTRONIC ASSEMBLY</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Precision assembly for connected systems.</h2>
          </Reveal>
          <Reveal className="border-l-2 border-[var(--color-accent)] pl-6" delay={0.08}>
            <p className="text-lg leading-8 text-[var(--color-text-muted)]">We provide PCB assembly and cable harnessing services to support electronic hardware development and integration.

            Our work includes PCB soldering, de-soldering, component assembly and cable harnessing with a focus on quality and reliable connections.</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--section-space)]">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ASSEMBLY SCOPE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">PCB and harnessing disciplines.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {assemblyAreas.map(({ description, icon: Icon, title }) => (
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">ASSEMBLY METHODS</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Documented assembly capabilities.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {assemblyMethods.map((method) => (
                <li className="border border-white/15 px-5 py-4 font-mono text-sm font-semibold tracking-[0.08em] text-white" key={method}>{method}</li>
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
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Discuss your PCB assembly and cable harnessing requirements.</h2>
            </div>
            <ButtonLink href="/contact">Contact SAT <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
