# SEO runbook

How the SEO setup works and the routine jobs to keep it healthy. Audit and phased plan: `seo-audit-ajilb2b-com-2026-11-30.docx`.

## Where things live

| What | File |
|---|---|
| Site origin (www) | `lib/site.ts` |
| Company facts (founding year, markets, hubs, contacts, socials) | `lib/company.ts` |
| Page metadata helper (title, canonical, OG, hreflang) | `lib/seo.ts` |
| Organization / breadcrumb / LocalBusiness schema | `lib/schema.ts` |
| FAQs (visible + FAQPage schema) | `lib/faqs.ts` |
| Leadership roster | `lib/team.ts` |
| Qatar service pages (one per target search) | `lib/content/service-pages/*.ts`, registered in `lib/content/service-pages.ts`; route files `app/<slug>/page.tsx` |
| Insights articles | `lib/content/articles/*.ts`, registered in `lib/content/insights.ts` |
| Industry pages | `lib/content/industries.ts` |
| Case studies | `lib/content/case-studies.ts` |
| Arabic pages | `lib/i18n/ar.ts`; Arabic service pages in `lib/i18n/ar-service-pages.ts` |
| Sitemap / robots / llms.txt | `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` |

Change a fact in `lib/company.ts` and it updates the pages, schema and `llms.txt` together. Don't hard-code market counts, hub counts or years in page copy.

## Publishing content

1. Review the draft on the Vercel preview deploy. Drafts render there with a "Draft" badge and `noindex`. Production builds never include them.
2. Answer every item in the yellow "To confirm before publishing" box, fix the copy to match, then empty `reviewNotes`. The build fails if a published service page or article still has review notes.
3. In the item, set `status: "published"`. For articles, also set `datePublished` (and `dateModified` on later edits).
4. Merge. The item joins the sitemap, its hub page (`/insights`, `/industries`, `/case-studies`) goes live, and the footer link appears automatically.

Service pages also appear in the footer's Markets column, and the `/qatar` service cards switch their links to them. An Arabic service page in `ar-service-pages.ts` goes live only when its English page is published.

The Qatar questions on `/faq` (`QATAR_FAQ` in `lib/faqs.ts`) use confirmed facts only. Add cash on delivery and chilled goods questions once operations confirms them.

Clients named by the Ajil team (4 Dec 2026) as candidates for case studies and Google or Clutch reviews: Pronto, Fold Bakery, Al Anaam, Apparel Group, Texas Chicken, Jollibee, Burger King. None of these names is published on the site yet: get each client's written OK before naming them or showing a logo.

Case studies need a real client name, real numbers and the client's written approval. Never publish placeholder results.

## Making the Arabic pages live

1. Have a native Arabic speaker review every page in `lib/i18n/ar.ts` on a preview deploy.
2. Set `AR_PAGES_INDEXABLE = true`.
3. This adds hreflang `en`/`ar`/`x-default` on both language versions, adds the `/ar` URLs to the sitemap and shows an "العربية" footer link.

## Updating sitemap dates

`app/sitemap.ts` lists each static page with the date its content last changed. When you change a page's copy, bump its `updated` date. Don't use the build time: Google ignores lastmod values that change on every build.

## Checks

- `npm run seo:check -- http://localhost:3000` against a running build (`npm run build && npx next start`). It crawls the sitemap and fails on non-200 responses, wrong canonicals, bad title or description lengths, missing OG images, duplicate titles, H1 count other than one, noindex pages in the sitemap, and invalid JSON-LD.
- The same check runs in GitHub Actions on every PR (`.github/workflows/seo-check.yml`).
- After a production deploy that adds or changes pages, run `npm run seo:indexnow` (all sitemap URLs) or `npm run seo:indexnow -- /qatar /faq` (specific paths). It tells Bing to recrawl now. The key file is `public/<key>.txt`; don't delete it.

## Off-site jobs (not in code)

- [ ] Vercel → Domains: make the `ajilb2b.com` → `www` redirect permanent (308).
- [ ] Google Search Console and Bing Webmaster Tools: verify `https://www.ajilb2b.com`, submit `/sitemap.xml`.
- [ ] Google Business Profile for the Doha office, using the same name, address and phone as `lib/company.ts`. Check the map pin: on 4 Dec 2026 the profile's coordinates (25.3441, 51.5840) did not match Al Muntazah, so the site's schema carries no coordinates until it's fixed.
- [ ] Update every directory listing to the exact address in `lib/company.ts` ("Al Muntazah Trading Center", not "Muntazah Commercial Complex") and the one phone number, +974 7151 0274.
- [ ] Confirm the LinkedIn, X and Instagram URLs in `lib/company.ts` are the real profiles. Add Crunchbase and app store links to `COMPANY.social` once they exist.
- [ ] Directory listings: Qatar Chamber, Qatar Yellow Pages, Clutch.
- [ ] Replace the anonymous homepage testimonials with named, approved quotes.
- [ ] Give the homepage stats (27%, 31%, 23%) a source line: number of clients and time period.
- [ ] Monthly: check Search Console queries, Vercel Analytics referrers (chatgpt.com, perplexity.ai), Speed Insights Core Web Vitals; spot-check how ChatGPT, Perplexity and Google AI Overviews answer a fixed list of prompts about logistics in Qatar and UAE.
- [ ] Quarterly: re-run the SEO/GEO/AEO audit.
