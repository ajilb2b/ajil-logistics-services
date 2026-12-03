#!/usr/bin/env node
// Tells Bing (and other IndexNow engines: Yandex, Seznam, Naver) that pages changed, so they
// recrawl within hours instead of waiting. Bing powers Copilot and part of ChatGPT search.
// The key is public by design: IndexNow proves site ownership by fetching /<key>.txt from the site.
//
// Usage, after a production deploy:
//   npm run seo:indexnow                 # submit every URL in the live sitemap
//   npm run seo:indexnow -- /qatar /faq  # submit only these paths

const SITE = "https://www.ajilb2b.com";
const KEY = "3c34d33d4c7102689de5fe163e8d16fe";

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => new URL(p, SITE).toString());
} else {
  const res = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
  signal: AbortSignal.timeout(15000),
});
// 200 = accepted, 202 = accepted pending key check; anything else is a real failure.
if (res.status !== 200 && res.status !== 202) {
  console.error(`IndexNow rejected the submission: ${res.status} ${await res.text()}`);
  process.exit(1);
}
console.log(`IndexNow accepted ${urls.length} URL(s) (${res.status})`);
