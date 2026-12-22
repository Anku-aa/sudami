import { ArrowRight, ChartNoAxesCombined, ClipboardCheck, Network, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const analysisAreas = [
  {
    icon: ShieldCheck,
    title: "System safety analysis",
    description: "Safety analysis support across the engineering lifecycle for aerospace and defence systems.",
  },
  {
    icon: ClipboardCheck,
    title: "FMEA & FMECA",
    description: "Failure mode, effects, and criticality analysis to identify and assess potential system failure conditions.",
  },
  {
    icon: Network,
    title: "FHA & fault tree analysis",
    description: "Functional hazard assessment and fault tree analysis to support structured safety assessment activities.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Reliability analysis",
    description: "Reliability analysis support for engineering systems and equipment.",
  },
] as const;

const analysisMethods = ["FMEA", "FMECA", "FHA", "FTA", "Reliability analysis"] as const;

export function SystemSafetyReliabilityAnalysisPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-ink)] text-white">
        <Image
          alt="Safety and reliability engineering display with verification, fault tree, and analysis diagrams"
          className="object-cover object-[68%_center]"
          fill
          priority
          sizes="100vw"
          src="/images/capabilities/system-safety-reliability-analysis-hero.png"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_26_37_/_0.97)_0%,rgb(7_26_37_/_0.91)_43%,rgb(7_26_37_/_0.46)_70%,rgb(7_26_37_/_0.2)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.05)_1px,transparent_1px)] [background-size:3rem_3rem]" />
        <Container className="relative flex min-h-[34rem] items-center py-[var(--section-space)]">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">CAPABILITY</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">System Safety &amp; Reliability Analysis</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:text-lg">We provide system safety and reliability engineering services for aerospace and defence applications, helping identify potential risks, analyse system failures and improve equipment reliability.
            Our expertise includes hazard analysis, FMEA, FMECA, Fault Tree Analysis and reliability assessment.</p>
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">SAFETY ASSURANCE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Analytical support for critical engineering systems.</h2>
          </Reveal>
          <Reveal className="border-l-2 border-[var(--color-accent)] pl-6" delay={0.08}>
            <p className="text-lg leading-8 text-[var(--color-text-muted)]">We perform system safety and reliability analysis to identify potential failures, evaluate risks and support the development of reliable aerospace and defence systems.

            Our engineering approach includes systematic hazard identification, failure analysis and reliability assessment at the Line Replaceable Unit (LRU) level.</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--section-space)]">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ANALYSIS SCOPE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Safety and reliability disciplines.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {analysisAreas.map(({ description, icon: Icon, title }) => (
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">METHODS</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Documented analysis methods.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {analysisMethods.map((method) => (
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
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Discuss your system safety and reliability analysis requirements.</h2>
            </div>
            <ButtonLink href="/contact">Contact SAT <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
