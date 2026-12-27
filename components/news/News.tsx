import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageTop } from "@/components/PageTop";
import type { Lang } from "@/components/home/config";
import { StoreButtons } from "@/components/home/StoreButtons";
import { COPY as LAUNCH_COPY } from "@/app/(launch)/new/copy";
import { formatDate, getPosts, NEWS_HREF, postHref, teaser, type Post } from "@/lib/news";
import { pageMeta } from "@/lib/meta";
import { at, crumbs, graph, MARCEL, ORG } from "@/lib/schema";
import { NEWS_COPY } from "./copy";
import { PostBody } from "./PostBody";
import { ShareButton } from "./ShareButton";
import site from "../site.module.css";
import styles from "./news.module.css";

const other = (lang: Lang): Lang => (lang === "sv" ? "en" : "sv");

// The new Pidro's launch page is the oldest news.
const LAUNCH = { date: "2026-12-01", href: (lang: Lang) => `/new?lang=${lang}` };

function When({ lang, iso }: { lang: Lang; iso: string }) {
  return <time dateTime={iso.slice(0, 10)}>{formatDate(lang, iso)}</time>;
}

// The store badges and the browser link, under the list and under every post.
function PlayBand({ lang }: { lang: Lang }) {
  return (
    <section className={styles.get}>
      <div className={`${site.wrap} ${styles.getWrap}`}>
        <h2 className={styles.getTitle}>{NEWS_COPY[lang].play}</h2>
        <StoreButtons lang={lang} placement="news" />
      </div>
    </section>
  );
}

export const newsMeta = (lang: Lang) =>
  pageMeta({
    lang,
    path: NEWS_HREF[lang],
    twin: NEWS_HREF[other(lang)],
    image: `/og/news-${lang}`,
    ...NEWS_COPY[lang].meta,
  });

// /news and /nyheter: the newest post first and large, then the rest, then /new.
export async function NewsList({ lang }: { lang: Lang }) {
  const c = NEWS_COPY[lang];
  const posts = await getPosts(lang);
  const [lead, ...rest] = posts;
  const launch = LAUNCH_COPY[lang];
  const url = at(NEWS_HREF[lang]);

  return (
    <div lang={lang} data-page="" className={site.page}>
      <JsonLd
        data={graph(
          {
            "@type": "Blog",
            "@id": `${url}#blog`,
            url,
            name: c.title,
            description: c.meta.description,
            inLanguage: lang,
            author: MARCEL,
            publisher: ORG,
            blogPost: posts.map(({ post, version }) => ({
              "@type": "BlogPosting",
              "@id": `${at(postHref(lang, version.slug))}#post`,
              url: at(postHref(lang, version.slug)),
              headline: version.title,
              datePublished: post.published_at,
            })),
          },
          crumbs(lang, [[c.title, NEWS_HREF[lang]]]),
        )}
      />
      <PageTop lang={lang} twin={NEWS_HREF[other(lang)]} title={c.title} line={c.line} />
      <div className={`${site.wrap} ${styles.list}`}>
        {lead && (
          <article className={styles.lead}>
            {lead.post.image && (
              <Image
                src={lead.post.image.url}
                width={lead.post.image.width}
                height={lead.post.image.height}
                alt=""
                unoptimized
                priority
              />
            )}
            <div>
              <p className={styles.when}>
                <When lang={lang} iso={lead.post.published_at} />
              </p>
              <h2>
                <Link href={postHref(lang, lead.version.slug)}>{lead.version.title}</Link>
              </h2>
              <p>{teaser(lead.version.body)}</p>
            </div>
          </article>
        )}
        {rest.map(({ post, version }) => (
          <article key={post.id} className={styles.row}>
            <p className={styles.when}>
              <When lang={lang} iso={post.published_at} />
            </p>
            <div>
              <h2>
                <Link href={postHref(lang, version.slug)}>{version.title}</Link>
              </h2>
              <p>{teaser(version.body)}</p>
            </div>
          </article>
        ))}
        <article className={styles.row}>
          <p className={styles.when}>
            <When lang={lang} iso={LAUNCH.date} />
          </p>
          <div>
            <h2>
              <Link href={LAUNCH.href(lang)}>{launch.headline.after}</Link>
            </h2>
            <p>{launch.intro.after}</p>
          </div>
        </article>
      </div>
      <PlayBand lang={lang} />
    </div>
  );
}

// A post's page has its own address in each language it is written in.
async function findPost(lang: Lang, slug: string) {
  const posts = await getPosts(lang);
  const found = posts.find(({ version }) => version.slug === slug);
  return found && { ...found, others: posts.filter((p) => p !== found).slice(0, 3) };
}

export async function postParams(lang: Lang) {
  return (await getPosts(lang)).map(({ version }) => ({ slug: version.slug }));
}

// The tab says the post's title and that it is Pidro news, if that fits in 60 characters.
function postTitle(lang: Lang, title: string) {
  return [`${title} | ${NEWS_COPY[lang].suffix}`, `${title} | Pidro`].find((t) => t.length <= 60) ?? title;
}

function twinOf(lang: Lang, post: Post) {
  const version = post[other(lang)];
  return version ? postHref(other(lang), version.slug) : undefined;
}

export async function postMeta(lang: Lang, slug: string) {
  const found = await findPost(lang, slug);
  if (!found) notFound();
  const { post, version } = found;
  return pageMeta({
    lang,
    path: postHref(lang, slug),
    twin: twinOf(lang, post),
    title: postTitle(lang, version.title),
    description: teaser(version.body),
    image: `/og/post-${post.id}-${lang}`,
    article: { published: post.published_at, modified: post.updated_at },
  });
}

export async function PostPage({ lang, slug }: { lang: Lang; slug: string }) {
  const found = await findPost(lang, slug);
  if (!found) notFound();
  const { post, version, others } = found;
  const c = NEWS_COPY[lang];
  const url = at(postHref(lang, slug));

  return (
    <div lang={lang} data-page="" className={site.page}>
      <JsonLd
        data={graph(
          {
            "@type": "BlogPosting",
            "@id": `${url}#post`,
            url,
            mainEntityOfPage: url,
            headline: version.title,
            description: teaser(version.body),
            datePublished: post.published_at,
            dateModified: post.updated_at,
            inLanguage: lang,
            image: [...(post.image ? [post.image.url] : []), at(`/og/post-${post.id}-${lang}`)],
            author: MARCEL,
            publisher: ORG,
            isPartOf: { "@id": `${at(NEWS_HREF[lang])}#blog` },
          },
          crumbs(lang, [
            [c.title, NEWS_HREF[lang]],
            [version.title, postHref(lang, slug)],
          ]),
        )}
      />
      <PageTop
        lang={lang}
        twin={twinOf(lang, post) ?? NEWS_HREF[other(lang)]}
        title={version.title}
        line={
          <>
            Marcel, <When lang={lang} iso={post.published_at} />
          </>
        }
        narrow
      />
      <article className={styles.article}>
        {post.image && (
          <Image
            src={post.image.url}
            width={post.image.width}
            height={post.image.height}
            alt=""
            unoptimized
            priority
            className={styles.pic}
          />
        )}
        <PostBody body={version.body} />
        <ShareButton lang={lang} title={version.title} />
      </article>
      {others.length > 0 && (
        <nav aria-labelledby="more" className={styles.more}>
          <h2 id="more">{c.more}</h2>
          <ul>
            {others.map((p) => (
              <li key={p.post.id}>
                <Link href={postHref(lang, p.version.slug)}>{p.version.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <PlayBand lang={lang} />
    </div>
  );
}
