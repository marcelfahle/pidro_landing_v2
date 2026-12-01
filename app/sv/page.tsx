import type { Metadata } from "next";
import { HomeLanding } from "@/components/home/HomeLanding";
import { COPY } from "@/components/home/copy";

export const dynamic = "force-static";

const c = COPY.sv;
const baseUrl =
  process.env.VERCEL_ENV === "production"
    ? "https://www.pidro.online"
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: c.meta.title,
  description: c.meta.description,
  alternates: {
    canonical: "/sv",
    languages: {
      en: "/",
      sv: "/sv",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Pidro",
    url: "/sv",
    title: c.meta.title,
    description: c.meta.description,
    locale: c.locale,
    images: [{ url: "/home/og-sv.jpg", width: 1200, height: 630, alt: c.meta.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: [{ url: "/home/og-sv.jpg", width: 1200, height: 630, alt: c.meta.title }],
  },
};

export default function SwedishHomePage() {
  return <HomeLanding lang="sv" />;
}
