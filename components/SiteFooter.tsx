import Link from "next/link";
import { LOUISIANA_HREF, type Lang } from "@/components/home/config";
import { COPY } from "@/components/home/copy";
import styles from "./site.module.css";

export function SiteFooter({ lang }: { lang: Lang }) {
  const c = COPY[lang].footer;
  const links: Array<[string, string]> = [
    // The Louisiana page is in English only.
    ...(lang === "en" ? [[LOUISIANA_HREF, COPY.en.footer.louisiana] as [string, string]] : []),
    [lang === "sv" ? "/kontakt" : "/contact", c.contact],
    ["/privacy-policy", c.privacy],
    ["/terms-of-use", c.terms],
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
