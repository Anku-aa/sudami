import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

export function ContactLocation() {
  return (
    <section className="bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <Container>
        <div className="relative overflow-hidden border border-white/20 px-7 py-12 sm:px-10 lg:px-14">
          <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.1)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.1)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]" />
          <div className="relative max-w-xl">
            <MapPin aria-hidden="true" className="size-6 text-[var(--color-accent-on-dark)]" />
            <p className="mt-8 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">LOCATION</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Lucknow, Uttar Pradesh, India</h2>
            <address className="mt-6 text-base not-italic leading-7 text-white/70">{company.contact.address.map((line) => <span className="block" key={line}>{line}</span>)}</address>
          </div>
        </div>
      </Container>
    </section>
  );
}
