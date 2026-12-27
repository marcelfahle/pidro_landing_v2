"use client";

import { useState } from "react";
import type { Lang } from "@/components/home/config";
import { NEWS_COPY } from "./copy";
import styles from "./news.module.css";

// The phone's own share sheet where there is one, otherwise the link is copied.
// Every tap counts as "Share".
export function ShareButton({ lang, title }: { lang: Lang; title: string }) {
  const c = NEWS_COPY[lang];
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = location.origin + location.pathname;
    const sheet = "share" in navigator;
    window.plausible?.("Share", { props: { lang, via: sheet ? "sheet" : "copy" } });
    if (sheet) {
      // Closing the sheet without sharing rejects; there is nothing to say then.
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    // Without the clipboard there is nothing to copy to, and nothing to say.
    await navigator.clipboard.writeText(url).then(() => setCopied(true), () => {});
  }

  return (
    <div className={styles.share}>
      <button type="button" onClick={share}>
        {c.share}
      </button>
      <p role="status">{copied ? c.copied : ""}</p>
    </div>
  );
}
