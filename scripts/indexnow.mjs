// Tells the IndexNow search engines (Bing, which ChatGPT and Copilot read, Yandex,
// Seznam, Naver) about every address in the live sitemap. Run it by hand after a
// deploy that adds or changes pages: node scripts/indexnow.mjs
// The key is public by design: https://www.pidro.online/5cf9d86a762a9934cafec4a43dcc0341.txt says it is ours.

const SITE = "https://www.pidro.online";
const KEY = "5cf9d86a762a9934cafec4a43dcc0341";

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace(/&amp;/g, "&"));
if (urlList.length === 0) throw new Error("indexnow: the sitemap lists no addresses");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
// 200 and 202 mean received; 422 means an address or the key does not match the host.
console.log(`indexnow: ${urlList.length} addresses, ${res.status} ${res.statusText}`);
if (!res.ok) process.exitCode = 1;
