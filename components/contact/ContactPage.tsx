import type { Lang } from "@/components/home/config";
import { COPY } from "@/components/home/copy";
import { PAGES } from "@/lib/pages";
import { TextPage } from "@/components/TextPage";
import { ContactForm } from "./ContactForm";
import { CONTACT_COPY } from "./copy";

export function ContactPage({ lang }: { lang: Lang }) {
  const c = CONTACT_COPY[lang];
  return (
    <TextPage
      lang={lang}
      path={PAGES.contact[lang]}
      twin={PAGES.contact[lang === "sv" ? "en" : "sv"]}
      title={c.title}
      crumb={COPY[lang].footer.contact}
      line={c.lead}
    >
      <ContactForm lang={lang} />
    </TextPage>
  );
}
