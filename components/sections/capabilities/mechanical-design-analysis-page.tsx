import { Activity, ArrowRight, Box, Ruler, Wrench } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const designAreas = [
  {
    icon: Box,
    title: "Enclosure design",
    description: "Mechanical design support for engineering enclosures and associated system hardware.",
  },
  {
    icon: Ruler,
    title: "Modelling & drawings",
    description: "Mechanical modelling and drawing support for engineering design activities.",
  },
  {
    icon: Activity,
    title: "Structural analysis",
    description: "Structural analysis support for mechanical systems and assemblies.",
  },
  {
    icon: Wrench,
    title: "Thermal & vibration analysis",
    description: "Thermal and vibration analysis support for aerospace and defence engineering hardware.",
  },
] as const;

const analysisMethods = ["Enclosures", "Modelling & drawings", "Structural analysis", "Thermal analysis", "Vibration analysis"] as const;

export function MechanicalDesignAnalysisPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-ink)] text-white">
        <Image
          alt="Precision aerospace electronics enclosure with mechanical CAD and structural analysis models"
          className="object-cover object-[68%_center]"
          fill
          priority
          sizes="100vw"
          src="/images/capabilities/mechanical-design-analysis-hero.png"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_26_37_/_0.97)_0%,rgb(7_26_37_/_0.91)_43%,rgb(7_26_37_/_0.46)_70%,rgb(7_26_37_/_0.2)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.05)_1px,transparent_1px)] [background-size:3rem_3rem]" />
        <Container className="relative flex min-h-[34rem] items-center py-[var(--section-space)]">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">CAPABILITY</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Mechanical Design &amp; Analysis</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:text-lg">We provide mechanical design and engineering analysis solutions for aerospace and defence applications, including mechanical enclosure design, 3D modelling, 2D drawing generation and structural analysis.

            Our expertise covers thermal, dynamic, vibration, weight and centre of gravity analysis.</p>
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">MECHANICAL ENGINEERING</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Design support from model to analysis.</h2>
          </Reveal>
          <Reveal className="border-l-2 border-[var(--color-accent)] pl-6" delay={0.08}>
            <p className="text-lg leading-8 text-[var(--color-text-muted)]">We provide mechanical design and analysis services focused on developing practical and reliable engineering solutions.
            Our work includes mechanical enclosure design, 3D modelling, technical drawing generation and engineering analysis to support product design and development.</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--section-space)]">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ENGINEERING SCOPE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Design and analysis disciplines.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {designAreas.map(({ description, icon: Icon, title }) => (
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">ANALYSIS SUPPORT</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Documented mechanical disciplines.</h2>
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
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Discuss your mechanical design and analysis requirements.</h2>
            </div>
            <ButtonLink href="/contact">Contact SAT <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
