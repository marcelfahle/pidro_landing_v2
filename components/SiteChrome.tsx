"use client";

import { usePathname } from "next/navigation";
import { HOME_HREF, type Lang } from "@/components/home/config";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./site.module.css";

// The home and rules pages draw the header on their own cloth. /new and /beta have their own frame.
const OWN_HEADER = /^\/(sv|how-to-play-pidro|regler)?$/;
const OWN_FRAME = /^\/(new|beta)(\/|$)/;
const SWEDISH = /^\/(sv|regler|kontakt)(\/|$)/;
const TWINS: Record<string, string> = { "/contact": "/kontakt", "/kontakt": "/contact" };

function useLang(): [string, Lang] {
  const path = usePathname();
  return [path, SWEDISH.test(path) ? "sv" : "en"];
}

export function LayoutHeader() {
  const [path, lang] = useLang();
  if (OWN_HEADER.test(path) || OWN_FRAME.test(path)) return null;
  return (
    <div className={`${styles.cloth} ${styles.headerBand}`}>
      <SiteHeader lang={lang} twin={TWINS[path] ?? HOME_HREF[lang === "sv" ? "en" : "sv"]} />
    </div>
  );
}

export function LayoutFooter() {
  const [path, lang] = useLang();
  return OWN_FRAME.test(path) ? null : <SiteFooter lang={lang} />;
}
