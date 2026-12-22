import Link from "next/link";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { capabilitiesNavigationItem, primaryNavigationItems } from "@/data/navigation";
import { services } from "@/data/services";

export function SiteFooter() {
  const footerNavigation = [...primaryNavigationItems.slice(0, 2), capabilitiesNavigationItem, ...primaryNavigationItems.slice(2)];

  return (
    <footer className="border-t border-white/15 bg-[#050d13] text-white">
      <Container className="grid gap-10 py-[var(--section-space)] sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.1fr]">
        <section aria-labelledby="footer-company">
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--color-accent-on-dark)]">SAT / ENGINEERING</p>
          <h2 className="mt-4 text-sm font-semibold tracking-[0.1em]" id="footer-company">{company.legalName.toUpperCase()}</h2>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/65">
            {company.values.map((value) => <li key={value}>{value}</li>)}
          </ul>
        </section>
        <FooterLinks heading="Navigate" links={footerNavigation} />
        <FooterLinks heading="Capabilities" links={services.map(({ href, name }) => ({ href, label: name }))} />
        <section aria-labelledby="footer-contact">
          <h2 className="text-sm font-semibold text-white" id="footer-contact">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic leading-6 text-white/65">
            <p><a className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]" href={`tel:${company.contact.phone.replaceAll("-", "")}`}>{company.contact.phone}</a></p>
            <p><a className="break-all transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]" href={`mailto:${company.contact.email}`}>{company.contact.email}</a></p>
            <p>{company.contact.address.map((line) => <span className="block" key={line}>{line}</span>)}</p>
          </address>
        </section>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-3 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {company.legalName}</span>
          <Link className="w-fit transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]" href="/privacy">Privacy</Link>
        </Container>
      </div>
    </footer>
  );
}

function FooterLinks({ heading, links }: { heading: string; links: ReadonlyArray<{ href: string; label: string }> }) {
  return (
    <section aria-labelledby={`footer-${heading.toLowerCase()}`}>
      <h2 className="text-sm font-semibold text-white" id={`footer-${heading.toLowerCase()}`}>{heading}</h2>
      <ul className="mt-4 space-y-3 text-sm text-white/65">
        {links.map((link) => <li key={link.href}><Link className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]" href={link.href}>{link.label}</Link></li>)}
      </ul>
    </section>
  );
}
