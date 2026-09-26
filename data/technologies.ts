export type TechnologyMatrixRow = {
  domain: string;
  items: readonly string[];
};

export type TechnologyGroup = {
  title: string;
  items: readonly string[];
};

export const avionicsProtocols = ["ARINC-429", "ARINC-717", "ARINC-818", "MIL-STD-1553B"] as const;
export const avionicsEngineering = ["Avionics bus integration", "Interface definition", "Interface systems", "Hardware/software integration"] as const;

export const programmingLanguages = ["C", "C++", "Python", "C#", "MATLAB", "LabVIEW"] as const;
export const embeddedPlatforms = ["ARM", "PowerPC", "SBC", "SoCs"] as const;
export const embeddedSoftwareFoundations = ["Device drivers"] as const;
export const hardwareSoftwareInterfaces = ["I2C", "SPI", "GPIO", "UART", "Avionics protocol drivers"] as const;
export const computerVisionTechnologies = ["Image processing", "Computer vision", "Object detection", "Object tracking", "Object classification"] as const;
export const systemsTechnologies = ["Real-time systems"] as const;

export const safetyReliabilityMethods = ["System safety analysis", "LRU-level analysis", "System hazard analysis", "Functional hazard analysis", "FMEA", "FTA", "FMECA", "Reliability analysis", "De-rating", "MTBF", "MTTR"] as const;
export const mechanicalEngineeringMethods = ["Mechanical enclosure design", "3D modelling", "2D drawing generation", "Packaging box design", "Structural analysis", "Dynamic analysis", "Modal analysis", "Vibration analysis", "Thermal analysis", "Weight & CG analysis"] as const;
export const pcbHarnessMethods = ["PCB soldering/de-soldering", "SMD", "Through-hole", "Cable harnessing", "Cable harness testing"] as const;
export const gheGseSoftwareTechnologies = ["C++", "LabVIEW", "Python", "C#"] as const;

// Retained as a derived overview for the existing Home technical-expertise section.
export const technologyGroups: readonly TechnologyGroup[] = [
  { title: "Avionics / Interfaces", items: avionicsProtocols },
  { title: "Embedded", items: [...embeddedPlatforms, ...embeddedSoftwareFoundations, ...hardwareSoftwareInterfaces, ...systemsTechnologies] },
  { title: "Software / Engineering", items: programmingLanguages },
  { title: "AI / Computer Vision", items: computerVisionTechnologies },
  { title: "Safety / Reliability", items: [safetyReliabilityMethods[4], safetyReliabilityMethods[6], safetyReliabilityMethods[5], safetyReliabilityMethods[9], safetyReliabilityMethods[10], safetyReliabilityMethods[8]] },
];

export const technicalCapabilityMatrix: readonly TechnologyMatrixRow[] = [
  { domain: "Avionics Systems", items: [...avionicsProtocols, avionicsEngineering[0]] },
  { domain: "Embedded Software", items: [...programmingLanguages.slice(0, 5), ...embeddedPlatforms] },
  { domain: "Interfaces", items: hardwareSoftwareInterfaces },
  { domain: "Computer Vision", items: computerVisionTechnologies },
  { domain: "Safety & Reliability", items: [...safetyReliabilityMethods.slice(4, 7), safetyReliabilityMethods[9], safetyReliabilityMethods[10], safetyReliabilityMethods[8]] },
  { domain: "Mechanical Engineering", items: [mechanicalEngineeringMethods[1], mechanicalEngineeringMethods[2], mechanicalEngineeringMethods[4], mechanicalEngineeringMethods[6], mechanicalEngineeringMethods[7], mechanicalEngineeringMethods[8]] },
  { domain: "PCB & Harness", items: pcbHarnessMethods },
  { domain: "GHE/GSE Software", items: gheGseSoftwareTechnologies },
];
