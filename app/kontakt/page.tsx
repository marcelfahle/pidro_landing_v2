import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kontakta Pidro",
  description: "Skriv till Pidro-supporten vid kontofrågor, regelfrågor eller feedback.",
  alternates: {
    canonical: "/kontakt",
    languages: { en: "/contact", sv: "/kontakt" },
  },
};

export default function KontaktRoute() {
  return <ContactPage lang="sv" />;
}
