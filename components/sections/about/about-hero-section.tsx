import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";

export function AboutHeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)] py-[var(--section-space-compact)] text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255_/_0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.09)_1px,transparent_1px)] [background-size:3rem_3rem]" />
      <Container className="relative max-w-[var(--container-max)]">
        <Reveal>
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">ABOUT SAT</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Aerospace and defense engineering with an end-to-end avionics orientation.</h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">{company.description}</p>
        </Reveal>
      </Container>
    </section>
  );
}
