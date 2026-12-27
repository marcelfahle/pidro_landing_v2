import { ContactPage } from "@/components/contact/ContactPage";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({
  lang: "sv",
  path: "/kontakt",
  twin: "/contact",
  image: "/og/contact-sv",
  title: "Kontakta Pidro: hjälp med kontot eller spelet",
  description:
    "Skriv till Marcel som bygger Pidro om ditt konto, en bugg vid bordet eller reglerna. Ditt meddelande går direkt till Pidro-supporten.",
});

export default function KontaktRoute() {
  return <ContactPage lang="sv" />;
}
