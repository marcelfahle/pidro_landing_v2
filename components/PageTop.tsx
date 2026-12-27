import type { Lang } from "@/components/home/config";
import { SiteHeader } from "./SiteHeader";
import styles from "./site.module.css";

// The header and the page's headline on the cloth, with a line under it. `narrow` lines
// the headline up with a single column of text. `twin` is the same page in the other language.
export function PageTop({
  lang,
  twin,
  title,
  line,
  narrow,
}: {
  lang: Lang;
  twin: string;
  title: string;
  line?: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <div className={styles.cloth}>
      <SiteHeader lang={lang} twin={twin} />
      <div className={`${styles.wrap} ${styles.top} ${narrow ? styles.narrow : ""}`}>
        <h1 className={styles.h1}>{title}</h1>
        {line && <p className={styles.line}>{line}</p>}
      </div>
    </div>
  );
}
