import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/capabilities",
  "/capabilities/avionics-system-design",
  "/capabilities/embedded-software",
  "/capabilities/ghe-gse-software",
  "/capabilities/mechanical-design",
  "/capabilities/pcb-harnessing",
  "/capabilities/safety-reliability",
  "/contact",
  "/products",
  "/technologies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `https://sudami.vercel.app${route}`, changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
}
