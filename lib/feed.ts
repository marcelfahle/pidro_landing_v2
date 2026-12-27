import type { Lang } from "@/components/home/config";
import { NEWS_COPY } from "@/components/news/copy";
import { FEED_HREF, getPosts, NEWS_HREF, postHref, teaser } from "./news";
import { at } from "./schema";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Without posts, the news begins with the new Pidro's launch.
const LAUNCH = "2026-12-01T00:00:00Z";

// The news as an Atom feed, newest first, with each post's teaser.
export async function atomFeed(lang: Lang) {
  const c = NEWS_COPY[lang];
  const posts = await getPosts(lang);
  const updated = posts.map(({ post }) => post.updated_at).sort().pop();
  const entries = posts.map(({ post, version }) => {
    const url = at(postHref(lang, version.slug));
    return `  <entry>
    <id>${url}</id>
    <title>${escape(version.title)}</title>
    <link rel="alternate" type="text/html" href="${url}"/>
    <published>${post.published_at}</published>
    <updated>${post.updated_at}</updated>
    <summary>${escape(teaser(version.body))}</summary>
  </entry>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}">
  <id>${at(NEWS_HREF[lang])}</id>
  <title>${escape(c.title)}</title>
  <subtitle>${escape(c.line)}</subtitle>
  <link rel="self" type="application/atom+xml" href="${at(FEED_HREF[lang])}"/>
  <link rel="alternate" type="text/html" href="${at(NEWS_HREF[lang])}"/>
  <updated>${updated ?? LAUNCH}</updated>
  <author><name>Marcel Fahle</name></author>
  <icon>${at("/android-chrome-192x192.png")}</icon>
${entries.join("\n")}
</feed>
`;
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
