export type Product = {
  name: string;
  partNumber: string;
  image: string;
  imageAlt: string;
  description: string;
  specifications: readonly { label: string; value: string }[];
};

export const products: readonly Product[] = [
  {
    name: "Discrete Signal Generator",
    partNumber: "SAT-DISC-012-00",
    image: "/images/products/discrete-signal-generator.jpg",
    imageAlt: "SAT Sudami discrete signal generator module",
    description: "Compact anodized metallic enclosure engineered for controlled discrete signal generation in avionics integration, ground support test benches, and laboratory verification setups.",
    specifications: [
      { label: "Part Number", value: "SAT-DISC-012-00" },
      { label: "Category", value: "Signal Generator Module" },
      { label: "Connector Interface", value: "Multi-pin D-Sub w/ Mounting Flanges" },
      { label: "Documentation", value: "Datasheet on Request" },
    ],
  },
  {
    name: "Analog Signal Generator",
    partNumber: "SAT-ANA-006-00",
    image: "/images/products/analog-signal-generator.jpg",
    imageAlt: "SAT Sudami analog signal generator module",
    description: "Precision analog signal generator module housed in a rugged brushed-metal enclosure with blue anodized end caps, suited for subsystem simulation and GHE/GSE test applications.",
    specifications: [
      { label: "Part Number", value: "SAT-ANA-006-00" },
      { label: "Category", value: "Signal Generator Module" },
      { label: "Connector Interface", value: "Multi-pin D-Sub w/ Mounting Flanges" },
      { label: "Documentation", value: "Datasheet on Request" },
    ],
  },
  {
    name: "Frequency Generator",
    partNumber: "SAT-FREQ-006-00",
    image: "/images/products/frequency-generator.jpg",
    imageAlt: "SAT Sudami frequency generator module",
    description: "Dedicated frequency generation unit in a compact, flange-mounted aerospace-style enclosure built for avionics bench testing, timing validation, and automated test rigs.",
    specifications: [
      { label: "Part Number", value: "SAT-FREQ-006-00" },
      { label: "Category", value: "Signal Generator Module" },
      { label: "Connector Interface", value: "Multi-pin D-Sub w/ Mounting Flanges" },
      { label: "Documentation", value: "Datasheet on Request" },
    ],
  },
];
