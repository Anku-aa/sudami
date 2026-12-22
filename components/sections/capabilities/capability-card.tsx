import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/data/services";

type CapabilityCardProps = { service: Service; icon: LucideIcon };

export function CapabilityCard({ service, icon: Icon }: CapabilityCardProps) {
  return (
    <Reveal className="h-full">
      <Link className="group flex min-h-[17rem] h-full flex-col border bg-[var(--color-surface-raised)] p-7 transition-[background-color,border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-subtle)] hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]" href={service.href}>
        <Icon aria-hidden="true" className="size-5 text-[var(--color-accent)] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3" />
        <h2 className="mt-12 text-xl font-semibold tracking-tight text-[var(--color-ink)]">{service.name}</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">{service.description}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">Explore capability <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" /></span>
      </Link>
    </Reveal>
  );
}
