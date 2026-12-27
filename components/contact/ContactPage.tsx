import type { Lang } from "@/components/home/config";
import { TextPage } from "@/components/TextPage";
import { ContactForm } from "./ContactForm";
import { CONTACT_COPY } from "./copy";

export function ContactPage({ lang }: { lang: Lang }) {
  const c = CONTACT_COPY[lang];
  return (
    <TextPage lang={lang} twin={lang === "sv" ? "/contact" : "/kontakt"} title={c.title} line={c.lead}>
      <ContactForm lang={lang} />
    </TextPage>
  );
}
