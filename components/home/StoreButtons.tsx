"use client";

import Image from "next/image";
import appStoreEn from "@/public/home/badges/app-store-en.svg";
import appStoreSv from "@/public/home/badges/app-store-sv.svg";
import googlePlayEn from "@/public/home/badges/google-play-en.png";
import googlePlaySv from "@/public/home/badges/google-play-sv.png";
import { BROWSER_LINK, STORE_LINKS, type Lang } from "./config";
import { COPY } from "./copy";
import styles from "../site.module.css";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

const BADGES = {
  en: { appStore: appStoreEn, googlePlay: googlePlayEn },
  sv: { appStore: appStoreSv, googlePlay: googlePlaySv },
};

type Store = "app_store" | "google_play" | "browser";
type Placement = "hero" | "closing" | "rules" | "news" | "header";

export function countStoreTap(store: Store, lang: Lang, placement: Placement) {
  const from = new URLSearchParams(window.location.search).get("from");
  window.plausible?.("Store tap", {
    props: { store, lang, from: from?.slice(0, 40) ?? "none", placement },
  });
}

// The store badges, then the browser link. On Android, html.android (set in the root
// layout before the first paint) puts Google Play first. Every tap is a "Store tap".
export function StoreButtons({ lang, placement }: { lang: Lang; placement: Exclude<Placement, "header"> }) {
  const c = COPY[lang].stores;
  const eager = placement === "hero" ? "eager" : "lazy";

  const count = (store: Store) => countStoreTap(store, lang, placement);

  return (
    <>
      <div className={styles.stores}>
        <a href={STORE_LINKS.ios} className={styles.badge} onClick={() => count("app_store")}>
          <Image src={BADGES[lang].appStore} alt={c.appStore} unoptimized loading={eager} />
        </a>
        <a
          href={STORE_LINKS.android}
          className={`${styles.badge} ${styles.googlePlay}`}
          onClick={() => count("google_play")}
        >
          <Image src={BADGES[lang].googlePlay} alt={c.googlePlay} unoptimized loading={eager} />
        </a>
      </div>
      <a href={BROWSER_LINK} className={styles.browser} onClick={() => count("browser")}>
        {c.browser}
      </a>
    </>
  );
}
