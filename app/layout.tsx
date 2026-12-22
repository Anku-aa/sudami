import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SiteHeader } from "@/components/layout/site-header";
import { company } from "@/data/company";
import "./globals.css";
import { LocatorSetup } from "@/components/LocatorSetup";

export const metadata: Metadata = {
  title: { default: "Sudami Analyctro Technologies | Aerospace & Defence Engineering", template: "%s | Sudami Analyctro Technologies" },
  description: company.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <SpeedInsights />
        <LocatorSetup />
      </body>
    </html>
  );
}
