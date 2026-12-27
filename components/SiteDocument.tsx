import type { Lang } from "@/components/home/config";
import { bree, nunito } from "@/components/home/fonts";
import { SiteFooter } from "./SiteFooter";
import { SiteHead } from "./SiteHead";
import styles from "./site.module.css";
import "@/styles/globals.css";

// The whole HTML document of an English or a Swedish page. Each language has its own
// root layout, so the server sends the right lang and the pages stay static.
export function SiteDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${bree.variable} ${nunito.variable} antialiased`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's document, not a page */}
      <head>
        <SiteHead />
      </head>
      <body className={styles.body}>
        <main className={styles.main}>{children}</main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
