import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for the Sudami Analyctro Technologies website.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-[var(--color-ink)] py-[var(--section-space-compact)] text-white">
        <Container>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--color-accent-on-dark)]">PRIVACY</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Website privacy information.</h1>
        </Container>
      </section>
      <section className="py-[var(--section-space)]">
        <Container className="max-w-4xl space-y-10 text-[var(--color-text-muted)]">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">Information you choose to share</h2>
            <p className="mt-4 leading-7">This website does not provide account registration or a contact form. If you contact SAT by email or telephone, you decide what information to include in that communication.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">Technical information</h2>
            <p className="mt-4 leading-7">Basic technical information may be processed by the website hosting environment to deliver and protect the site. SAT does not use advertising, marketing, or non-essential analytics scripts on this website.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">Cookies</h2>
            <p className="mt-4 leading-7">This website does not use non-essential cookies. Your browser may use essential technical storage required for normal website operation.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">Questions</h2>
            <p className="mt-4 leading-7">For questions about this notice or your communication with SAT, contact <a className="font-semibold text-[var(--color-ink)] underline decoration-[var(--color-accent)] underline-offset-4" href={`mailto:${company.contact.email}`}>{company.contact.email}</a>.</p>
          </section>
        </Container>
      </section>
    </>
  );
}
