import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/SiteDocument";
import { BASE } from "@/lib/meta";

export const metadata: Metadata = { metadataBase: BASE };

// Tints the mobile browser chrome (status bar / toolbar) to the page's felt.
export const viewport: Viewport = { themeColor: "#0d304b" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
