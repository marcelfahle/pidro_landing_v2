import { ContactPage } from "@/components/contact/ContactPage";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({
  lang: "en",
  path: "/contact",
  twin: "/kontakt",
  image: "/og/contact-en",
  title: "Contact Pidro: Help with Your Account or the Game",
  description:
    "Write to Marcel, who builds Pidro, about your account, a bug at the table or the rules. Your message goes straight to Pidro support.",
});

export default function ContactRoute() {
  return <ContactPage lang="en" />;
}
