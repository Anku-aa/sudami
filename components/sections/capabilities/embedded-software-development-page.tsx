import { ArrowRight, Braces, Cpu, Eye, PlugZap } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const engineeringAreas = [
  {
    icon: Braces,
    title: "Software architecture",
    description: "Software architecture design and certification solution support for embedded aerospace software.",
  },
  {
    icon: PlugZap,
    title: "Drivers and interfaces",
    description: "Device driver development for I2C, SPI, GPIO, and UART peripherals on bare-metal embedded systems.",
  },
  {
    icon: Cpu,
    title: "Avionics protocols",
    description: "Driver development and integration support for ARINC-429, ARINC-717, and MIL-1553 protocols with ARM controllers.",
  },
  {
    icon: Eye,
    title: "Vision and real-time systems",
    description: "Image processing and computer vision work, including object detection, tracking, and classification on NVIDIA Jetson devices, alongside real-time system development.",
  },
] as const;

const developmentFocus = [
  "C / C++ / Python / C# / MATLAB",
  "ARM-based systems, PowerPC, SBCs, and SoCs",
  "Airborne software development and certification support for Level B / C / D",
  "Real-time systems for performance and reliability",
] as const;

export function EmbeddedSoftwareDevelopmentPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-ink)] text-white">
        <Image
          alt="Embedded aerospace computing modules, electronics, and interface development environment"
          className="object-cover object-[68%_center]"
          fill
          priority
          sizes="100vw"
          src="/images/capabilities/embedded-software-development-hero.png"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_26_37_/_0.97)_0%,rgb(7_26_37_/_0.91)_43%,rgb(7_26_37_/_0.46)_70%,rgb(7_26_37_/_0.2)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.05)_1px,transparent_1px)] [background-size:3rem_3rem]" />
        <Container className="relative flex min-h-[34rem] items-center py-[var(--section-space)]">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">CAPABILITY</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Embedded Software Development</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:text-lg">We develop embedded software solutions for aerospace and defence applications, covering software architecture, device drivers, avionics communication protocols, image processing and real-time systems.
            Our expertise includes ARM-based systems, embedded processors, hardware interfaces and airborne software development.</p>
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">EMBEDDED ENGINEERING</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Software built for connected systems.</h2>
          </Reveal>
          <Reveal className="border-l-2 border-[var(--color-accent)] pl-6" delay={0.08}>
            <p className="text-lg leading-8 text-[var(--color-text-muted)]">We develop reliable embedded software for specialized hardware platforms and real-time applications. Our work covers everything from software architecture and device driver development to avionics protocol integration and airborne software solutions.</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--section-space)]">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">ENGINEERING SCOPE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Implementation disciplines.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {engineeringAreas.map(({ description, icon: Icon, title }) => (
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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">DEVELOPMENT FOCUS</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Software from low-level drivers to certified applications.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="divide-y border-y border-white/15">
              {developmentFocus.map((item, index) => (
                <li className="grid grid-cols-[2rem_1fr] gap-4 py-5 text-base leading-7 text-white/78" key={item}>
                  <span className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--color-accent-on-dark)]">0{index + 1}</span>
                  <span>{item}</span>
                </li>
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
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">Discuss your embedded software requirements.</h2>
            </div>
            <ButtonLink href="/contact">Contact SAT <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
