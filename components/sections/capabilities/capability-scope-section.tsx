import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export function CapabilityScopeSection() {
  return (
    <section className="bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <Container>
        <SectionHeading className="max-w-2xl [&_h2]:text-white [&_p]:text-white/65" description="Selected scope areas drawn from the documented engineering capabilities." eyebrow="ENGINEERING SCOPE" title="A high-level capability matrix." />
        <dl className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {services.map((service) => (
            <div className="grid gap-4 py-6 md:grid-cols-[minmax(13rem,0.75fr)_1.25fr] md:gap-10" key={service.slug}>
              <dt className="font-semibold text-white">{service.name}</dt>
              <dd className="flex flex-wrap gap-2">{service.scope.map((item) => <span className="border border-white/15 px-2.5 py-1.5 text-sm text-white/72" key={item}>{item}</span>)}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
