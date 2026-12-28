import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo-v3.png";
import { HOME_HREF, LESSON_HREF, RULES_HREF, type Lang } from "@/components/home/config";
import { COPY } from "@/components/home/copy";
import { NEWS_HREF, NEWS_ON } from "@/lib/news";
import { PlayButton } from "./PlayButton";
import styles from "./site.module.css";

// The header sits on the cloth of the page it opens. `twin` is the same page in the other language.
export function SiteHeader({ lang, twin }: { lang: Lang; twin: string }) {
  const c = COPY[lang].nav;
  const other = lang === "sv" ? "en" : "sv";
  return (
    <header lang={lang} className={`${styles.wrap} ${styles.header}`}>
      <Link href={HOME_HREF[lang]} aria-label={c.home}>
        <Image src={logo} alt="Pidro" sizes="(max-width: 700px) 148px, 184px" loading="eager" fetchPriority="low" className={styles.logo} />
      </Link>
      <nav aria-label={c.label} className={styles.nav}>
        {NEWS_ON && (
          <Link href={NEWS_HREF[lang]} className={styles.navLink}>
            {c.news}
          </Link>
        )}
        {LESSON_HREF && (
          <Link href={LESSON_HREF} className={styles.navLink}>
            {c.learn}
          </Link>
        )}
        <Link href={RULES_HREF[lang]} className={styles.navLink}>
          {c.rules}
        </Link>
        <Link href={twin} hrefLang={other} lang={other} className={styles.navLink}>
          {c.other}
        </Link>
        <PlayButton lang={lang} />
      </nav>
    </header>
  );
}
