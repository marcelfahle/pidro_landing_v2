// Walks the sitemap of a running site and checks what every page says about itself:
// a unique title, a unique description of 50 to 170 characters, a canonical that is
// the page itself, the right lang, language twins that point back, one h1, valid
// JSON-LD, and a share picture that answers 200, is 1200x630 and under 300 KB.
// While News is parked (its addresses lead home), it also fails when a page, the 404
// page or llms.txt links to /news or /nyheter, or when a News address does not lead home.
//
//   node scripts/check-pages.mjs https://pidro-landing-v2-git-pid-870-....vercel.app
//
// The sitemap names www.pidro.online; those addresses are fetched from the given origin.
// Exits with 1 when a check fails.

const origin = (process.argv[2] ?? "").replace(/\/$/, "");
if (!/^https?:\/\//.test(origin)) {
  console.error("usage: node scripts/check-pages.mjs <origin>");
  process.exit(2);
}
const PRODUCTION = "https://www.pidro.online";
const local = (url) => url.replace(PRODUCTION, origin);
const pathOf = (url) => {
  const u = new URL(url, origin);
  return u.pathname + u.search;
};

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const attr = (tag, name) => decode(new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag)?.[1] ?? "");
const tags = (html, re) => html.match(re) ?? [];

// The size of a PNG or a JPEG.
function size(buf) {
  if (buf.readUInt32BE(0) === 0x89504e47) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  for (let at = 2; at < buf.length; ) {
    const marker = buf[at + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [buf.readUInt16BE(at + 7), buf.readUInt16BE(at + 5)];
    at += 2 + buf.readUInt16BE(at + 2);
  }
  return [0, 0];
}

// Pages are read as Bing reads them. Next.js puts a dynamic page's metadata (/new) in
// the head only for crawlers that do not run scripts, such as Bing and link previews.
const CRAWLER = { "User-Agent": "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" };

async function fetchPage(url) {
  const res = await fetch(url, { redirect: "manual", headers: CRAWLER });
  return { status: res.status, html: res.status === 200 ? await res.text() : "" };
}

// News is parked when /news leads elsewhere. Then these lead home, for now (307).
const NEWS_ADDRESSES = [
  ["/news", "/"],
  ["/news/feed.xml", "/"],
  ["/news/a-post", "/"],
  ["/nyheter", "/sv"],
  ["/nyheter/feed.xml", "/sv"],
  ["/nyheter/ett-inlagg", "/sv"],
];
// A link or address to News, in HTML, in the page's data or in Markdown.
const NEWS_LINK = /["'(=[](?:https?:\/\/[^/"'\s\\]+)?\/(?:news|nyheter)(?=[/"'?#\\)\]])/;
// /new keeps its own frame: an English root for both languages and no JSON-LD.
const KEPT = /^\/new\?/;

async function answer(path) {
  const res = await fetch(`${origin}${path}`, { redirect: "manual" });
  const location = res.headers.get("location");
  return { path, status: res.status, to: location ? pathOf(location) : "", html: await res.text() };
}

const started = Date.now();
const [sitemap, newsAnswers, llms, missing] = await Promise.all([
  fetch(`${origin}/sitemap.xml`).then((res) => res.text()),
  Promise.all(NEWS_ADDRESSES.map(([path]) => answer(path))),
  answer("/llms.txt"),
  answer("/check-pages-no-such-page"),
]);
const parked = newsAnswers[0].status >= 300 && newsAnswers[0].status < 400;
const entries = tags(sitemap, /<url>[\s\S]*?<\/url>/g).map((block) => {
  const loc = decode(/<loc>([^<]+)<\/loc>/.exec(block)[1]);
  const twins = Object.fromEntries(
    tags(block, /<xhtml:link[^>]*>/g).map((link) => [attr(link, "hreflang"), decode(attr(link, "href"))]),
  );
  // The page's own language is the hreflang that names it; a page without twins is English.
  const lang = Object.entries(twins).find(([l, href]) => l !== "x-default" && href === loc)?.[0] ?? "en";
  return { path: pathOf(loc), url: local(loc), lang };
});

const pictures = new Map();
function picture(url) {
  if (!pictures.has(url)) {
    pictures.set(
      url,
      fetch(local(url)).then(async (res) => {
        const buf = Buffer.from(await res.arrayBuffer());
        return { status: res.status, bytes: buf.length, size: res.status === 200 ? size(buf) : [0, 0] };
      }),
    );
  }
  return pictures.get(url);
}

const pages = await Promise.all(
  entries.map(async (entry) => {
    const { status, html } = await fetchPage(entry.url);
    const head = html.slice(0, html.indexOf("</head>"));
    const alternates = tags(head, /<link rel="alternate" hrefLang="[^"]*"[^>]*>/gi).map((link) => [
      attr(link, "hrefLang"),
      pathOf(attr(link, "href")),
    ]);
    const image = attr(tags(head, /<meta property="og:image"[^>]*>/)[0] ?? "", "content");
    return {
      ...entry,
      status,
      title: decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? ""),
      description: attr(tags(head, /<meta name="description"[^>]*>/)[0] ?? "", "content"),
      canonical: attr(tags(head, /<link rel="canonical"[^>]*>/)[0] ?? "", "href"),
      htmlLang: /<html[^>]*\slang="([^"]*)"/.exec(html)?.[1],
      alternates,
      h1s: tags(html, /<h1[\s>]/g).length,
      jsonLd: tags(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/g).map((s) =>
        s.replace(/^<script[^>]*>|<\/script>$/g, ""),
      ),
      image,
      picture: image ? await picture(image) : null,
      newsLink: NEWS_LINK.exec(html)?.[0],
    };
  }),
);

const byPath = new Map(pages.map((p) => [p.path, p]));
const count = (key) => pages.reduce((m, p) => m.set(p[key], (m.get(p[key]) ?? 0) + 1), new Map());
const titles = count("title");
const descriptions = count("description");

function problems(p) {
  const out = [];
  if (p.status !== 200) return [`answers ${p.status}`];
  if (!p.title) out.push("no title");
  else if (titles.get(p.title) > 1) out.push(`title not unique: "${p.title}"`);
  const d = p.description.length;
  if (!d) out.push("no description");
  else if (d < 50 || d > 170) out.push(`description is ${d} characters`);
  else if (descriptions.get(p.description) > 1) out.push("description not unique");
  if (!/^https?:\/\//.test(p.canonical) || pathOf(p.canonical) !== p.path) out.push(`canonical is ${p.canonical || "missing"}`);
  if (p.htmlLang !== p.lang && !KEPT.test(p.path)) out.push(`lang is ${p.htmlLang}, not ${p.lang}`);
  for (const [lang, path] of p.alternates) {
    if (lang === "x-default" || path === p.path) continue;
    const twin = byPath.get(path);
    if (!twin) out.push(`twin ${path} is not in the sitemap`);
    else if (!twin.alternates.some(([l, back]) => l === p.lang && back === p.path)) out.push(`twin ${path} does not point back`);
  }
  if (!p.alternates.some(([lang, path]) => lang === p.lang && path === p.path)) out.push("no hreflang for itself");
  if (p.h1s !== 1) out.push(`${p.h1s} h1`);
  if (!p.jsonLd.length && !KEPT.test(p.path)) out.push("no JSON-LD");
  for (const json of p.jsonLd) {
    try {
      const data = JSON.parse(json);
      const nodes = data["@graph"] ?? [data];
      if (data["@context"] !== "https://schema.org") out.push("JSON-LD without the schema.org context");
      if (nodes.some((n) => !n["@type"])) out.push("JSON-LD node without @type");
    } catch {
      out.push("JSON-LD does not parse");
    }
  }
  if (!p.picture) out.push("no share picture");
  else {
    const { status, bytes, size: [w, h] } = p.picture;
    if (status !== 200) out.push(`share picture answers ${status}`);
    else {
      if (w !== 1200 || h !== 630) out.push(`share picture is ${w}x${h}`);
      if (bytes >= 300 * 1024) out.push(`share picture is ${Math.round(bytes / 1024)} KB`);
    }
  }
  if (parked && p.newsLink) out.push(`links to News, which is parked: ${p.newsLink}`);
  return out;
}

let failed = 0;
for (const p of pages) {
  const found = problems(p);
  if (found.length) failed++;
  const kb = p.picture ? `${Math.round(p.picture.bytes / 1024)} KB` : "";
  console.log(`${found.length ? "FAIL" : "ok  "} ${p.lang} ${p.path.padEnd(52)} ${String(p.description.length).padStart(3)} ch  ${kb.padStart(6)}  ${p.title}`);
  for (const problem of found) console.log(`       ${problem}`);
  if (KEPT.test(p.path)) console.log("       kept as it is: lang and JSON-LD not checked");
}

console.log(`\nNews is ${parked ? "parked" : "on"}.`);
if (parked) {
  const news = [
    ...newsAnswers.map(({ path, status, to }) => {
      const home = NEWS_ADDRESSES.find(([from]) => from === path)[1];
      return [status === 307 && to === home, `${path.padEnd(22)} ${status} ${to}`];
    }),
    [!NEWS_LINK.test(llms.html), `/llms.txt ${NEWS_LINK.test(llms.html) ? "names" : "does not name"} News`],
    [missing.status === 404 && !NEWS_LINK.test(missing.html), `the 404 page answers ${missing.status}${NEWS_LINK.test(missing.html) ? " and links to News" : ""}`],
  ];
  for (const [good, line] of news) {
    if (!good) failed++;
    console.log(`${good ? "ok  " : "FAIL"} ${line}`);
  }
}
console.log(
  `\n${pages.length} pages, ${pictures.size} share pictures, ${failed} failing, ${((Date.now() - started) / 1000).toFixed(1)} s`,
);
process.exit(failed ? 1 : 0);
