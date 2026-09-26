import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { avionicsEngineering, avionicsProtocols } from "@/data/technologies";
import { TechnologyList } from "./technology-list";

export function ProtocolsSection() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <SectionHeading description="Documented avionics protocols and integration concepts." eyebrow="AVIONICS / SYSTEM DESIGN" title="Protocols and interface engineering." />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <TechnologyList items={avionicsProtocols} title="Avionics protocols" />
          <TechnologyList items={avionicsEngineering} title="Integration concepts" />
        </div>
      </Container>
    </section>
  );
}
