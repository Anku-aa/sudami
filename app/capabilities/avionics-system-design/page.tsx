import type { Metadata } from "next";
import { AvionicsSystemDesignPage } from "@/components/sections/capabilities/avionics-system-design-page";

export const metadata: Metadata = {
  title: "Avionics System Design",
  description:
    "End-to-end avionics system design support for aerospace and defence applications, covering concept development, system architecture, functional design, hardware/software integration, qualification and certification support. Our expertise includes avionics interfaces, digital recording systems, health monitoring and integration of industry-standard communication protocols.",
};

export default function AvionicsSystemDesignRoute() {
  return <AvionicsSystemDesignPage />;
}
