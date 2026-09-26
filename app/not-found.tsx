import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255_/_0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.09)_1px,transparent_1px)] [background-size:3rem_3rem]" />
      <Container className="relative max-w-3xl">
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">404</p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">The requested page was not found.</h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/70">Return to the main site or explore SAT&apos;s documented engineering capabilities.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Return home</ButtonLink>
          <Link className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-button)] border border-white/40 px-4 text-sm font-semibold text-white transition-colors hover:border-[var(--color-accent)] focus-visible:outline-[var(--color-accent-on-dark)]" href="/capabilities">Explore capabilities</Link>
        </div>
      </Container>
    </section>
  );
}
