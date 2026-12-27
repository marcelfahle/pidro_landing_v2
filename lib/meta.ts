import type { Metadata } from "next";
import type { Lang } from "@/components/home/config";

export const SITE = "https://www.pidro.online";

// Share links name the deployment itself in previews, so their pictures load there.
export const BASE = new URL(
  process.env.VERCEL_ENV === "production"
    ? SITE
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000",
);

const LOCALE: Record<Lang, string> = { en: "en_US", sv: "sv_FI" };

const HOME_IMAGE: Record<Lang, string> = { en: "/home/og-en.jpg", sv: "/home/og-sv.jpg" };

export interface PageMeta {
  lang: Lang;
  // This page's path, and the same page in the other language, if there is one.
  path: string;
  twin?: string;
  title: string;
  description: string;
  image?: string;
  // Posts: when they were published and last changed.
  article?: { published: string; modified: string };
}

// What every page says about itself: title, description, canonical, its language twin,
// Open Graph and the Twitter card.
export function pageMeta({ lang, path, twin, title, description, image, article }: PageMeta): Metadata {
  const en = lang === "en" ? path : twin;
  const sv = lang === "sv" ? path : twin;
  const images = [{ url: image ?? HOME_IMAGE[lang], width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { ...(en && { en }), ...(sv && { sv }), "x-default": en ?? path },
    },
    openGraph: {
      ...(article
        ? {
            type: "article",
            publishedTime: article.published,
            modifiedTime: article.modified,
            authors: ["Marcel Fahle"],
          }
        : { type: "website" }),
      url: path,
      siteName: "Pidro",
      title,
      description,
      locale: LOCALE[lang],
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
