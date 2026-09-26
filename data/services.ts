export type Service = { slug: string; name: string; href: string; description: string; scope: readonly string[] };

// Capability descriptions are limited to the verified service areas in the company profile.
export const services: readonly Service[] = [
  { slug: "avionics-system-design", name: "Avionics System Design", href: "/capabilities/avionics-system-design", description: "System architecture and avionics engineering.", scope: ["Architecture", "Interfaces", "Avionics bus integration", "HW/SW integration"] },
  { slug: "embedded-software", name: "Embedded Software Development", href: "/capabilities/embedded-software", description: "Embedded software engineering for aerospace and defense.", scope: ["Embedded platforms", "Device drivers", "Real-time systems", "Computer vision"] },
  { slug: "ghe-gse-software", name: "GHE/GSE Software Development", href: "/capabilities/ghe-gse-software", description: "Software development for GHE/GSE applications.", scope: ["Test equipment software", "C++", "Python", "C# / LabVIEW"] },
  { slug: "safety-reliability", name: "System Safety & Reliability Analysis", href: "/capabilities/safety-reliability", description: "Safety and reliability analysis for engineering systems.", scope: ["FMEA", "FMECA", "FTA / FHA", "Reliability analysis"] },
  { slug: "mechanical-design", name: "Mechanical Design & Analysis", href: "/capabilities/mechanical-design", description: "Mechanical design and analysis.", scope: ["Enclosures", "Modelling and drawings", "Structural analysis", "Thermal / vibration analysis"] },
  { slug: "pcb-harnessing", name: "PCB Assembly & Cable Harnessing", href: "/capabilities/pcb-harnessing", description: "PCB assembly and cable harnessing.", scope: ["PCB assembly", "Soldering", "SMD / through-hole", "Harnessing and testing"] },
];
