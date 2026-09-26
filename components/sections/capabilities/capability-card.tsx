import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/data/services";

type CapabilityCardProps = { service: Service; icon: LucideIcon };

export function CapabilityCard({ service, icon: Icon }: CapabilityCardProps) {
  return (
    <Reveal className="h-full">
      <Link className="group flex min-h-[17rem] h-full flex-col border bg-[var(--color-surface-raised)] p-7 transition-colors hover:bg-[var(--color-surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]" href={service.href}>
        <Icon aria-hidden="true" className="size-5 text-[var(--color-accent)]" />
        <h2 className="mt-12 text-xl font-semibold tracking-tight text-[var(--color-ink)]">{service.name}</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">{service.description}</p>
        <span className="mt-auto pt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">Explore capability <ArrowRight aria-hidden="true" className="size-4" /></span>
      </Link>
    </Reveal>
  );
}
