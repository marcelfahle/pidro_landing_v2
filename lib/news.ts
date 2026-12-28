import type { Lang } from "@/components/home/config";

// The news posts come from the game's server (GET /api/v1/public/news), newest first.

export interface Post {
  id: number;
  published_at: string;
  updated_at: string;
  image: { url: string; width: number; height: number } | null;
  en: Version;
  sv: Version | null;
}

export interface Version {
  slug: string;
  title: string;
  body: string;
}

// News is parked while this is false: no links, no sitemap, no feed links. The switch is
// `newsOn` in next.config.js, which also sends /news and /nyheter home while it is off.
export const NEWS_ON = process.env.PIDRO_NEWS === "on";

export const NEWS_HREF: Record<Lang, string> = { en: "/news", sv: "/nyheter" };
export const FEED_HREF: Record<Lang, string> = { en: "/news/feed.xml", sv: "/nyheter/feed.xml" };

const ORIGIN = (process.env.PIDRO_BACKEND_ORIGIN || "https://app.pidro.online").replace(/\/$/, "");

// Pages that show posts refresh within five minutes. Only a good answer is cached.
// When the server does not answer, a refresh throws, and Next.js keeps serving the
// last good page. A build never waits for the server: without it, the pages start
// empty and fill in on their first refresh.
export async function getNews(): Promise<Post[]> {
  try {
    const res = await fetch(`${ORIGIN}/api/v1/public/news`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`news: the server answered ${res.status}`);
    const { data } = (await res.json()) as { data: Post[] };
    return [...data].sort((a, b) => b.published_at.localeCompare(a.published_at));
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("news: building without posts.", error);
    return [];
  }
}

// The posts in one language, with the post's version in it.
export async function getPosts(lang: Lang) {
  return (await getNews()).flatMap((post) => {
    const version = post[lang];
    return version ? [{ post, version }] : [];
  });
}

export const postHref = (lang: Lang, slug: string) => `${NEWS_HREF[lang]}/${slug}`;

// "24 December 2026", "24 december 2026", in Finnish time.
export function formatDate(lang: Lang, iso: string) {
  return new Intl.DateTimeFormat(lang === "sv" ? "sv-FI" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Helsinki",
  }).format(new Date(iso));
}

// The body is plain text. Blank lines part paragraphs, lines that start with "- " are
// a list, other lines in a paragraph keep their line breaks.
export type Block = { list: string[] } | { lines: string[] };

const ITEM = /^\s*- /;

export function blocks(body: string): Block[] {
  const out: Block[] = [];
  for (const paragraph of paragraphs(body)) {
    let last: Block | null = null;
    for (const line of paragraph.split("\n")) {
      if (ITEM.test(line)) {
        if (last && "list" in last) last.list.push(line.replace(ITEM, ""));
        else out.push((last = { list: [line.replace(ITEM, "")] }));
      } else if (last && "lines" in last) last.lines.push(line);
      else out.push((last = { lines: [line] }));
    }
  }
  return out;
}

function paragraphs(body: string) {
  return body
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

// The teaser, which is also the description: whole sentences from the opening, up to
// 170 characters. Lists, a paragraph that leads into a list, and a line that is not
// a sentence, such as the "Marcel" under a post, are left out.
export function teaser(body: string, max = 170) {
  const sentences = blocks(body)
    .flatMap((block) => ("lines" in block && !block.lines[block.lines.length - 1].endsWith(":") ? block.lines : []))
    .flatMap((line) => {
      const found = line.replace(/\*\*/g, "").match(/[^.!?…]+[.!?…]+["'”’)]*\s*/g) ?? [];
      return found.map((sentence, i) => (i === found.length - 1 ? `${sentence.trim()} ` : sentence));
    });
  let out = "";
  for (const sentence of sentences) {
    if (out && (out + sentence).trim().length > max) break;
    out += sentence;
  }
  out = out.trim();
  // A first sentence that is too long on its own ends at a word.
  return out.length > max ? `${out.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : out;
}
