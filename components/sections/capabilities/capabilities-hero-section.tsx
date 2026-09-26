import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function CapabilitiesHeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)] py-[var(--section-space-compact)] text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255_/_0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.09)_1px,transparent_1px)] [background-size:3rem_3rem]" />
      <Container className="relative">
        <Reveal>
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">CAPABILITIES</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Engineering capabilities across avionics and supporting disciplines.</h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">SAT provides end-to-end engineering capabilities spanning avionics, embedded software, test equipment software, safety and reliability, mechanical engineering, and PCB and cable harnessing.</p>
        </Reveal>
      </Container>
    </section>
  );
}
