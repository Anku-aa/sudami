import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";

const contactItems = [
  { label: "Email", value: company.contact.email, href: `mailto:${company.contact.email}`, icon: Mail },
];

export function ContactInformation() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <SectionHeading eyebrow="CONTACT INFORMATION" title="Reach SAT directly." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="border bg-[var(--color-surface-raised)] p-7">
            <Phone aria-hidden="true" className="size-5 text-[var(--color-accent)]" />
            <p className="mt-10 font-mono text-xs font-semibold tracking-[0.14em] text-[var(--color-text-muted)]">PHONE</p>
            <div className="mt-3 space-y-2 text-lg font-semibold">
              {[company.contact.phone, company.contact.additionalPhone].map((phone) => (
                <a className="block break-words text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]" href={`tel:${phone.replaceAll("-", "")}`} key={phone}>
                  {phone}
                </a>
              ))}
            </div>
          </div>
          {contactItems.map(({ label, value, href, icon: Icon }) => (
            <a className="group border bg-[var(--color-surface-raised)] p-7 transition-colors hover:bg-[var(--color-surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]" href={href} key={label}>
              <Icon aria-hidden="true" className="size-5 text-[var(--color-accent)]" />
              <p className="mt-10 font-mono text-xs font-semibold tracking-[0.14em] text-[var(--color-text-muted)]">{label.toUpperCase()}</p>
              <p className="mt-3 break-words text-lg font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">{value}</p>
            </a>
          ))}
          <address className="border bg-[var(--color-surface-raised)] p-7 not-italic" aria-label="Company address">
            <MapPin aria-hidden="true" className="size-5 text-[var(--color-accent)]" />
            <p className="mt-10 font-mono text-xs font-semibold tracking-[0.14em] text-[var(--color-text-muted)]">ADDRESS</p>
            <p className="mt-3 text-lg font-semibold leading-7 text-[var(--color-ink)]">{company.contact.address.map((line) => <span className="block" key={line}>{line}</span>)}</p>
          </address>
        </div>
      </Container>
    </section>
  );
}
