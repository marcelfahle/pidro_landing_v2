"use client";

import { useEffect, useState } from "react";
import { STORE_LINKS, STORE_NAMES, type Lang, type Platform, type Store } from "./config";
import styles from "./home.module.css";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

function AppleGlyph() {
  return (
    <svg width="21" height="24" viewBox="0 0 24 28" fill="currentColor" aria-hidden="true">
      <path d="M19.56 14.84c-.03-2.97 2.43-4.4 2.54-4.47-1.39-2.03-3.55-2.3-4.31-2.33-1.82-.19-3.58 1.09-4.51 1.09-.94 0-2.38-1.06-3.91-1.03-2 .03-3.86 1.18-4.89 2.98-2.1 3.65-.54 9.04 1.49 12 .99 1.45 2.18 3.07 3.74 3.01 1.51-.06 2.08-.96 3.9-.96 1.81 0 2.34.96 3.92.93 1.62-.03 2.65-1.46 3.63-2.92 1.15-1.67 1.62-3.3 1.65-3.38-.04-.02-3.22-1.24-3.25-4.92ZM16.58 6.13c.83-1.01 1.39-2.41 1.24-3.82-1.2.05-2.66.8-3.52 1.81-.76.88-1.44 2.31-1.26 3.69 1.34.1 2.71-.68 3.54-1.68Z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg width="21" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 2.32a1.62 1.62 0 0 0-.42 1.12v17.12c0 .44.16.84.42 1.12l.07.06 9.59-9.59v-.23L3.67 2.26l-.07.06Z" />
      <path d="m16.46 15.32-3.2-3.2v-.24l3.2-3.2.07.04 3.79 2.16c1.08.61 1.08 1.62 0 2.24l-3.79 2.15-.07.05Z" opacity="0.82" />
      <path d="M16.53 15.27 13.26 12 3.6 21.68c.36.38.95.42 1.61.05l11.32-6.46Z" opacity="0.92" />
      <path d="M16.53 8.73 5.21 2.27c-.66-.37-1.25-.33-1.61.05L13.26 12l3.27-3.27Z" opacity="0.72" />
    </svg>
  );
}

export function StoreButtons({
  lang,
  placement,
  centered = false,
}: {
  lang: Lang;
  placement: "hero" | "closing" | "rules";
  centered?: boolean;
}) {
  const [platform, setPlatform] = useState<Platform>("computer");

  useEffect(() => {
    const ua = navigator.userAgent || "";
    if (/android/i.test(ua)) setPlatform("android");
    else if (/iphone|ipad|ipod/i.test(ua)) setPlatform("ios");
  }, []);

  const stores: Store[] = platform === "android" ? ["android", "ios"] : ["ios", "android"];

  return (
    <div className={`${styles.stores} ${centered ? styles.storesCentered : ""}`}>
      {stores.map((store, index) => {
        const quiet = platform !== "computer" && index > 0;
        return (
          <a
            key={store}
            href={STORE_LINKS[store]}
            rel="noopener noreferrer"
            className={`${styles.storeBtn} ${quiet ? styles.storeBtnQuiet : ""}`}
            onClick={() => {
              const fromParam =
                typeof window !== "undefined"
                  ? new URLSearchParams(window.location.search).get("from")
                  : null;
              window.plausible?.("Store tap", {
                props: {
                  store: store === "ios" ? "app_store" : "google_play",
                  lang,
                  from: fromParam?.slice(0, 40) ?? "none",
                  placement,
                },
              });
            }}
          >
            <span className={styles.storeBtnFace}>
              {store === "ios" ? <AppleGlyph /> : <PlayGlyph />}
              <span className={styles.storeBtnText}>
                <span className={styles.storeBtnSub}>
                  {store === "ios"
                    ? lang === "sv"
                      ? "Hämta i"
                      : "Download on the"
                    : lang === "sv"
                      ? "Ladda ner på"
                      : "Get it on"}
                </span>
                <span className={styles.storeBtnName}>{STORE_NAMES[store]}</span>
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
