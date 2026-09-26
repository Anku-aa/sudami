import type { Metadata } from "next";
import { ContactCapabilitiesCta } from "@/components/sections/contact/contact-capabilities-cta";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactInformation } from "@/components/sections/contact/contact-information";
import { ContactIntroduction } from "@/components/sections/contact/contact-introduction";
import { ContactLocation } from "@/components/sections/contact/contact-location";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sudami Analyctro Technologies Private Limited for information about its avionics, embedded software, GHE/GSE, safety and reliability, mechanical, and PCB and cable harness engineering capabilities.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactIntroduction />
      <ContactInformation />
      <ContactLocation />
      <ContactCapabilitiesCta />
    </>
  );
}
