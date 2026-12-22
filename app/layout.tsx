import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { company } from "@/data/company";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sudami.vercel.app"),
  title: { default: "Sudami Analyctro | Aerospace & Defence", template: "%s | SAT" },
  description: company.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Sudami Analyctro Technologies",
    title: "Sudami Analyctro | Aerospace & Defence",
    description: company.description,
    url: "/",
    images: [{ url: "/images/capabilities/avionics-system-design-hero.png", width: 1752, height: 897, alt: "Avionics system architecture and aerospace engineering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudami Analyctro | Aerospace & Defence",
    description: company.description,
    images: ["/images/capabilities/avionics-system-design-hero.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
