import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact Pidro",
  description: "Write to Pidro support for account help, rules questions, or feedback.",
  alternates: {
    canonical: "/contact",
    languages: { en: "/contact", sv: "/kontakt" },
  },
};

export default function ContactRoute() {
  return <ContactPage lang="en" />;
}
