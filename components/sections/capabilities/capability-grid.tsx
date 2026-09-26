import type { LucideIcon } from "lucide-react";
import { Cable, CircuitBoard, Cpu, ShieldCheck, Waypoints, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";
import { CapabilityCard } from "./capability-card";

const serviceIcons: Record<string, LucideIcon> = {
  "avionics-system-design": Waypoints,
  "embedded-software": Cpu,
  "ghe-gse-software": CircuitBoard,
  "safety-reliability": ShieldCheck,
  "mechanical-design": Wrench,
  "pcb-harnessing": Cable,
};

export function CapabilityGrid() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <SectionHeading eyebrow="CAPABILITY CATALOGUE" title="Six documented engineering capabilities." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <CapabilityCard icon={serviceIcons[service.slug]} key={service.slug} service={service} />)}
        </div>
      </Container>
    </section>
  );
}
