import Link from "next/link";
import type { Lang } from "@/components/home/config";
import { COPY } from "@/components/home/copy";
import styles from "./site.module.css";

export function SiteFooter({ lang }: { lang: Lang }) {
  const c = COPY[lang].footer;
  const links: Array<[string, string]> = [
    [lang === "sv" ? "/kontakt" : "/contact", c.contact],
    ["/blog", c.news],
    ["/privacy-policy", c.privacy],
    ["/terms-of-use", c.terms],
    [`/in-app-purchases-ios-${lang}`, c.purchases],
    ["/delete-account", c.deleteAccount],
  ];
  return (
    <footer lang={lang} className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerWrap}`}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={styles.footLink}>
            {label}
          </Link>
        ))}
        <span className={styles.owner}>Oneapps Ab Oy</span>
      </div>
    </footer>
  );
}
