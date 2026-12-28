import { readFile } from "node:fs/promises";
import { join } from "node:path";
/* eslint-disable @next/next/no-img-element -- Satori draws plain <img> */
import { ImageResponse } from "next/og";
import { CONTACT_COPY } from "@/components/contact/copy";
import { NEWS_COPY } from "@/components/news/copy";
import { CINCH, PITCH } from "@/components/rules/cousins";
import { LOUISIANA } from "@/components/rules/louisiana";
import { RULES_COPY } from "@/components/rules/copy";
import { getNews } from "@/lib/news";
import { toPalettePng } from "@/lib/png8";

// The share picture of every page except the home pages and /new, 1200x630: the
// headline on the cloth, the logo below it and three cards on the right. A post with
// a picture shows its picture on the right instead. /og/rules-en, /og/post-18-sv, ...
// Built when the site is built, a new post's on its first request, then cached.

export const revalidate = 300;

// The headlines of the pages, as on the pages.
const FIXED: Record<string, string> = {
  "rules-en": RULES_COPY.en.title,
  "rules-sv": RULES_COPY.sv.title,
  pitch: PITCH.title,
  cinch: CINCH.title,
  louisiana: LOUISIANA.title,
  "news-en": NEWS_COPY.en.title,
  "news-sv": NEWS_COPY.sv.title,
  "contact-en": CONTACT_COPY.en.title,
  "contact-sv": CONTACT_COPY.sv.title,
  privacy: "Privacy Policy",
  terms: "Terms of Use",
  "delete-account": "Delete your Pidro account",
};

const LANGS = ["en", "sv"] as const;

export async function generateStaticParams() {
  const posts = (await getNews()).flatMap((post) => LANGS.filter((lang) => post[lang]).map((lang) => `post-${post.id}-${lang}`));
  return [...Object.keys(FIXED), ...posts].map((page) => ({ page }));
}

const file = (path: string) => readFile(join(process.cwd(), path));

const dataUri = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString("base64")}`;

// fan.png is the ace and the two fives of public/home/cards, leaning on each other with
// their shadows, drawn once with next/og: 300 px wide, at (90, 130) turned -14°,
// (210, 120) turned 3° and (325, 165) turned 19°, with box-shadow 0 10px 30px
// rgba(2, 18, 38, 0.45). Drawing the shadows takes a second, too long for a crawler.
let assets: ReturnType<typeof loadAssets> | undefined;
async function loadAssets() {
  const [font, cloth, logo, fan] = await Promise.all(
    ["BreeSerif-Regular.ttf", "cloth.jpg", "logo.png", "fan.png"].map((name) => file(`app/og/${name}`)),
  );
  return {
    font,
    cloth: dataUri(cloth, "image/jpeg"),
    logo: dataUri(logo, "image/png"),
    fan: dataUri(fan, "image/png"),
  };
}

// The post's own picture, if it is a JPEG or a PNG; otherwise the cards.
async function photoOf(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  const type = res.headers.get("content-type")?.split(";")[0];
  if (!res.ok || (type !== "image/jpeg" && type !== "image/png")) return undefined;
  return dataUri(Buffer.from(await res.arrayBuffer()), type);
}

// Bree Serif's widths, in em, near enough to pick the size: Satori wraps the words.
const WIDTHS: Array<[RegExp, number]> = [
  [/\s/, 0.2],
  [/[ijlI.,:;!'’"]/, 0.27],
  [/[ftr-]/, 0.42],
  [/[mwMW]/, 0.86],
  [/[A-ZÅÄÖ]/, 0.64],
];
const em = (ch: string) => WIDTHS.find(([re]) => re.test(ch))?.[1] ?? 0.54;

// The largest size at which the headline fits its box above the logo.
function fit(title: string, width: number, height = 360) {
  for (const size of [104, 96, 88, 80, 72, 64, 56, 48]) {
    let lines = 1;
    let line = 0;
    for (const word of title.split(/\s+/)) {
      const w = Array.from(word).reduce((sum, ch) => sum + em(ch), 0) * size * 1.04;
      if (w > width) lines = Infinity;
      else if (line && line + 0.2 * size + w > width) [lines, line] = [lines + 1, w];
      else line += (line ? 0.2 * size : 0) + w;
    }
    if (lines * size * 1.08 <= height) return size;
  }
  return 40;
}

async function draw(title: string, photo?: string) {
  const a = await (assets ??= loadAssets());
  const width = photo ? 520 : 600;
  const res = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#0d5087" }}>
        <img src={a.cloth} width={1200} height={675} style={{ position: "absolute", left: 0, top: -22 }} alt="" />
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 60,
            width,
            display: "flex",
            fontFamily: "Bree",
            fontSize: fit(title, width),
            lineHeight: 1.08,
            color: "#fff",
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        <img src={a.logo} width={230} height={139} style={{ position: "absolute", left: 54, bottom: 44 }} alt="" />
        {photo ? (
          <img src={photo} width={560} height={630} style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }} alt="" />
        ) : (
          <img src={a.fan} width={560} height={630} style={{ position: "absolute", left: 640, top: 0 }} alt="" />
        )}
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Bree", data: a.font, weight: 400, style: "normal" }] },
  );
  return Buffer.from(await res.arrayBuffer());
}

export async function GET(_req: Request, { params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  let title = FIXED[page];
  let photo: string | undefined;
  const post = /^post-(\d+)-(en|sv)$/.exec(page);
  if (post) {
    const found = (await getNews()).find((p) => p.id === Number(post[1]));
    const version = found?.[post[2] as "en" | "sv"];
    if (!found || !version) return new Response("Not found", { status: 404 });
    title = version.title;
    photo = found.image ? await photoOf(found.image.url).catch(() => undefined) : undefined;
  }
  if (!title) return new Response("Not found", { status: 404 });

  // A picture Satori cannot draw falls back to the cards.
  const png = await draw(title, photo).catch((error) => {
    if (!photo) throw error;
    console.warn(`og: ${page} without its picture.`, error);
    return draw(title);
  });
  return new Response(toPalettePng(png), { headers: { "Content-Type": "image/png" } });
}
