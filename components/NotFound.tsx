import Link from "next/link";
import { BROWSER_LINK, HOME_HREF, RULES_HREF, type Lang } from "@/components/home/config";
import { PageTop } from "./PageTop";
import styles from "./site.module.css";

const COPY = {
  en: {
    title: "Page not found",
    line: "There is no page at this address. It may be old, or have a typo.",
    home: "Home",
    rules: "Rules",
    play: "Play",
  },
  sv: {
    title: "Sidan finns inte",
    line: "Det finns ingen sida på den här adressen. Den kan vara gammal eller felskriven.",
    home: "Startsidan",
    rules: "Regler",
    play: "Spela",
  },
};

export const NOT_FOUND_TITLE = { en: "Page not found | Pidro", sv: "Sidan finns inte | Pidro" };

// What an unknown address shows: where to go instead.
export function NotFound({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <div lang={lang} data-page="" className={styles.page}>
      <PageTop lang={lang} twin={HOME_HREF[lang === "sv" ? "en" : "sv"]} title={c.title} line={c.line} narrow />
      <ul className={`${styles.wrap} ${styles.narrow} ${styles.ways}`}>
        <li>
          <Link href={HOME_HREF[lang]}>{c.home}</Link>
        </li>
        <li>
          <Link href={RULES_HREF[lang]}>{c.rules}</Link>
        </li>
        <li>
          <a href={BROWSER_LINK}>{c.play}</a>
        </li>
      </ul>
    </div>
  );
}
