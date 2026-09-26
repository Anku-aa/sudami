import Image from "next/image";
import Link from "next/link";
import { PrimaryNavigation } from "@/components/navigation/primary-navigation";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

export function SiteHeader() {
  return (
    <header className="relative border-b border-[var(--color-border)] bg-[var(--color-surface-raised)]">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-accent)]/65" />
      <Container className="relative flex h-[84px] items-center justify-between gap-6">
        <Link aria-label={`${company.legalName} home`} className="flex size-[68px] shrink-0 items-center justify-center" href="/">
          <Image alt={company.legalName} className="size-[68px] object-contain" height={500} priority src="/images/logo.png" width={500} />
        </Link>
        <PrimaryNavigation />
      </Container>
    </header>
  );
}
