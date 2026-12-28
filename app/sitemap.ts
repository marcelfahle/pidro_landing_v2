import type { MetadataRoute } from "next";
import { LANGS, type Lang } from "@/components/home/config";
import { getNews, NEWS_HREF, NEWS_ON, postHref } from "@/lib/news";
import { PAGES } from "@/lib/pages";
import { at } from "@/lib/schema";

// Every page worth finding, each language with its twin, and the day it last changed.
export const revalidate = 300;

type Twins = Partial<Record<Lang, string>>;

function entries(twins: Twins, lastModified: Partial<Record<Lang, string>>): MetadataRoute.Sitemap {
  const languages = { ...twins, "x-default": twins.en };
  return LANGS.flatMap((lang) => {
    const path = twins[lang];
    if (!path) return [];
    return [
      {
        url: at(path),
        ...(lastModified[lang] && { lastModified: lastModified[lang] }),
        alternates: { languages: Object.fromEntries(Object.entries(languages).map(([l, p]) => [l, at(p!)])) },
      },
    ];
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = Object.values(PAGES).flatMap(({ updated, ...twins }) => entries(twins, { en: updated, sv: updated }));
  if (!NEWS_ON) return fixed;
  const posts = await getNews();
  // A list changed when its newest post changed.
  const newest = (lang: Lang) =>
    posts.flatMap((post) => (post[lang] ? [post.updated_at] : [])).sort().pop();
  return [
    ...fixed,
    ...entries(NEWS_HREF, { en: newest("en"), sv: newest("sv") }),
    ...posts.flatMap((post) =>
      entries(
        Object.fromEntries(LANGS.flatMap((lang) => (post[lang] ? [[lang, postHref(lang, post[lang]!.slug)]] : []))),
        { en: post.updated_at, sv: post.updated_at },
      ),
    ),
  ];
}
