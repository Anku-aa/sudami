import type { Metadata } from "next";
import { GheGseSoftwareDevelopmentPage } from "@/components/sections/capabilities/ghe-gse-software-development-page";

export const metadata: Metadata = {
  title: "GHE/GSE Software Development",
  description: "We develop software solutions for Ground Handling Equipment (GHE) and Ground Support Equipment (GSE), supporting equipment operation, monitoring and testing for aerospace and defence applications.Our expertise includes software design, development and certification support using C++, LabVIEW, Python and C#.",
};

export default function GheGseSoftwareRoute() {
  return <GheGseSoftwareDevelopmentPage />;
}
