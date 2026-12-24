#!/usr/bin/env node
// SEO regression check. Crawls every URL in the sitemap of a running build and fails on the
// mistakes that cost rankings silently: non-200s, wrong canonicals, bad titles/descriptions,
// missing OG images, H1 problems, noindex pages listed in the sitemap, and sitemap pages that
// cannot be reached by following links from the homepage.
//
// Usage: node scripts/seo-check.mjs [baseUrl]   (default http://localhost:3000)
// The sitemap holds production URLs; they are rewritten onto baseUrl for the crawl.

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://www.ajilb2b.com";

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, attr, name) => {
  const m = html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`));
  return m ? decode(m[1]) : null;
};

async function get(url) {
  const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) });
  return { status: res.status, body: await res.text() };
}

const problems = [];
const fail = (path, msg) => problems.push(`${path}: ${msg}`);

const sitemap = await get(`${BASE}/sitemap.xml`);
if (sitemap.status !== 200) {
  console.error(`sitemap.xml returned ${sitemap.status}`);
  process.exit(1);
}
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) fail("/sitemap.xml", "no URLs");

const titles = new Map();
const linksFrom = new Map();
for (const url of urls) {
  if (!url.startsWith(SITE)) {
    fail(url, `sitemap URL is not on ${SITE}`);
    continue;
  }
  const path = url.slice(SITE.length) || "/";
  const { status, body } = await get(BASE + path);
  if (status !== 200) {
    fail(path, `status ${status}`);
    continue;
  }

  const hrefs = [...body.matchAll(/<a\s[^>]*?href="(\/[^"/][^"]*|\/)"/g)].map((m) => m[1].split(/[?#]/)[0]);
  linksFrom.set(path, new Set(hrefs));

  const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== url) fail(path, `canonical ${canonical ?? "missing"} != ${url}`);

  const title = decode(body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  if (title.length < 15 || title.length > 70) fail(path, `title length ${title.length}: "${title}"`);
  if (titles.has(title)) fail(path, `duplicate title with ${titles.get(title)}`);
  titles.set(title, path);

  const desc = meta(body, "name", "description");
  if (!desc || desc.length < 50 || desc.length > 160) fail(path, `description length ${desc?.length ?? 0}`);

  if (!meta(body, "property", "og:image")) fail(path, "missing og:image");

  const robots = meta(body, "name", "robots");
  if (robots?.includes("noindex")) fail(path, "noindex page is listed in the sitemap");

  const h1s = body.replace(/<script[\s\S]*?<\/script>/g, "").match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) fail(path, `${h1s} <h1> elements`);

  for (const json of body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json[1]);
    } catch {
      fail(path, "invalid JSON-LD");
    }
  }
}

// Follow links from the homepage. Pages that only link to each other still count as orphans.
const reached = new Set(["/"]);
for (const path of reached) for (const href of linksFrom.get(path) ?? []) reached.add(href);
for (const path of linksFrom.keys()) if (!reached.has(path)) fail(path, "not reachable by links from the homepage");

for (const path of ["/robots.txt", "/llms.txt"]) {
  const { status } = await get(BASE + path);
  if (status !== 200) fail(path, `status ${status}`);
}

if (problems.length) {
  console.error(`SEO check failed (${problems.length}):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`SEO check passed: ${urls.length} URLs`);
