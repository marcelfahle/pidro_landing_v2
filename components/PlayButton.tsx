"use client";

import { BROWSER_LINK, type Lang } from "@/components/home/config";
import { COPY } from "@/components/home/copy";
import { countStoreTap } from "@/components/home/StoreButtons";
import styles from "./site.module.css";

// The header's way into the game, in the browser.
export function PlayButton({ lang }: { lang: Lang }) {
  return (
    <a href={BROWSER_LINK} className={styles.play} onClick={() => countStoreTap("browser", lang, "header")}>
      {COPY[lang].nav.play}
    </a>
  );
}
