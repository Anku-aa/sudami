import type { Metadata } from "next";
import { EmbeddedSoftwareDevelopmentPage } from "@/components/sections/capabilities/embedded-software-development-page";

export const metadata: Metadata = {
  title: "Embedded Software Development",
  description: "We develop embedded software solutions for aerospace and defence applications, covering software architecture, device drivers, avionics communication protocols, image processing and real-time systems.Our expertise includes ARM-based systems, embedded processors, hardware interfaces and airborne software development.",
};

export default function EmbeddedSoftwareRoute() {
  return <EmbeddedSoftwareDevelopmentPage />;
}
