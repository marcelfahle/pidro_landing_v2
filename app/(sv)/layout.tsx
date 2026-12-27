import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/SiteDocument";
import { BASE } from "@/lib/meta";

export const metadata: Metadata = { metadataBase: BASE, manifest: "/site.webmanifest" };

// Tints the mobile browser chrome (status bar / toolbar) to the page's felt.
export const viewport: Viewport = { themeColor: "#0d304b" };

export default function SwedishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="sv">{children}</SiteDocument>;
}
