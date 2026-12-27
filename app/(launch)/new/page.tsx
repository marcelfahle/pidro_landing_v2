import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/meta";
import { LaunchContent, type Platform } from "./LaunchContent";
import { COPY, LANGS, type Lang, type Phase } from "./copy";
import { isLaunched } from "./config";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

// ?lang= wins, then the browser's languages in order, then English.
function pickLang(param: string | undefined, acceptLanguage: string | null): Lang {
  if (LANGS.includes(param as Lang)) return param as Lang;
  for (const part of (acceptLanguage ?? "").split(",")) {
    const code = part.trim().slice(0, 2).toLowerCase();
    if (LANGS.includes(code as Lang)) return code as Lang;
  }
  return "en";
}

function detectPlatform(userAgent: string | null): Platform {
  const ua = userAgent ?? "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  return "computer";
}

async function resolve(searchParams: SearchParams) {
  const params = await searchParams;
  const h = await headers();
  const p = first(params.preview);
  const forced: Phase | null = p === "after" || p === "before" ? p : null;
  // The real switch is PIDRO_LAUNCHED (see config.ts). ?preview=after|before only
  // lets Marcel look at the other state before he flips it.
  const phase: Phase = forced ?? (isLaunched() ? "after" : "before");
  return {
    lang: pickLang(first(params.lang), h.get("accept-language")),
    phase,
    preview: forced,
    platform: detectPlatform(h.get("user-agent")),
    // Where the link came from (classic-banner, email, facebook). Kept when switching language.
    from: /^[a-z0-9-]{1,40}$/.test(first(params.from) ?? "") ? (first(params.from) as string) : null,
  };
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { lang } = await resolve(searchParams);
  const c = COPY[lang];
  // The new Pidro shipped on December 1, so search results and shares always say so.
  return pageMeta({
    lang,
    path: `/new?lang=${lang}`,
    twin: `/new?lang=${lang === "sv" ? "en" : "sv"}`,
    title: c.headline.after,
    description: c.intro.after,
    image: `/new/og/${lang}-after`,
  });
}

export default async function LaunchPage({ searchParams }: { searchParams: SearchParams }) {
  return <LaunchContent {...await resolve(searchParams)} />;
}
