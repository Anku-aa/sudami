import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { computerVisionTechnologies, embeddedPlatforms, embeddedSoftwareFoundations, gheGseSoftwareTechnologies, hardwareSoftwareInterfaces, programmingLanguages, systemsTechnologies } from "@/data/technologies";
import { TechnologyList } from "./technology-list";

export function SoftwareTechnologiesSection() {
  return (
    <section className="bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <Container>
        <SectionHeading className="max-w-2xl [&_h2]:text-white [&_p]:text-white/65" description="Programming, processing, interface, vision, and system technologies identified in the company profile." eyebrow="EMBEDDED & SOFTWARE" title="Technical building blocks for embedded systems." />
        <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          <TechnologyList items={programmingLanguages} title="Programming languages" tone="dark" />
          <TechnologyList items={embeddedPlatforms} title="Computing / processing platforms" tone="dark" />
          <TechnologyList items={embeddedSoftwareFoundations} title="Embedded foundations" tone="dark" />
          <TechnologyList items={hardwareSoftwareInterfaces} title="Hardware / software interfaces" tone="dark" />
          <TechnologyList items={computerVisionTechnologies} title="Computer vision" tone="dark" />
          <TechnologyList items={systemsTechnologies} title="Systems" tone="dark" />
          <TechnologyList items={gheGseSoftwareTechnologies} title="GHE/GSE software" tone="dark" />
        </div>
      </Container>
    </section>
  );
}
