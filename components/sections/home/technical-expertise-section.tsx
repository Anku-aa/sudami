import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { technologyGroups } from "@/data/technologies";

export function TechnicalExpertiseSection() {
  return (
    <section className="bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <Container>
        <SectionHeading className="max-w-2xl [&_h2]:text-white [&_p]:text-white/65" description="Technical areas represented across SAT&apos;s engineering work." eyebrow="ENGINEERING & TECHNICAL EXPERTISE" title="Built around disciplined engineering." />
        <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <section className="border-t border-white/20 pt-5" key={group.title}>
              <h3 className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--color-accent-on-dark)]">{group.title.toUpperCase()}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => <li className="border border-white/15 px-2.5 py-1.5 text-sm text-white/72" key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
