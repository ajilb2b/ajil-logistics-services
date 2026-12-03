# Technical SEO, structured data, content strategy and harmful tactics (state as of 30 Nov 2026)

Scope: www.ajilb2b.com (Next.js App Router on Vercel, B2B logistics, Qatar + UAE). Every claim is dated. "Evidence" means a primary source or a measured study. "Opinion" means practitioner or vendor commentary. Sources marked [not re-fetched] are well-known Google pages that were cited from background knowledge and were not reopened in this session; check them before quoting.

## 1. Structured data status in 2026: what still yields rich results, and does schema help AI answers?

### Takeaway
Google has removed FAQ rich results for every site (7 May 2026), after HowTo (2023) and a long list of lesser-used types (2025–Jan 2026). Google says AI Overviews and AI Mode need no special schema. The best controlled study (Ahrefs, May 2026) found that adding JSON-LD gave no measurable lift in AI citations. Keep Organization/LocalBusiness/BreadcrumbList/Article/Service JSON-LD for entity clarity and for the rich results that remain. FAQPage markup does no harm and costs little, but it no longer earns a Google rich result. Keep it only if it matches visible on-page Q&A.

### Cited Findings
- **Aug 2023 (evidence, Google):** FAQ rich results were limited to "well-known, authoritative government and health websites", and HowTo rich results were cut back (desktop first, then removed). — [Google Search Central blog, Aug 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes) [not re-fetched]; background confirmed in [Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957)
- **7 May 2026 (evidence, Google):** Google's FAQPage doc changelog says: "This feature will no longer appear in Google Search starting May 7, 2026." A later entry (15 June 2026) says Google removed the FAQ rich result documentation because "The FAQ rich result feature is no longer shown in Google Search results." The page does not say whether Google still reads FAQ markup for other purposes. — [Google FAQPage structured data doc (changelog)](https://developers.google.com/search/docs/appearance/structured-data/faqpage)
- **May 2026 (opinion/trade press):** Trade coverage says the markup stays valid, is still used to understand content, and does not hurt rankings. Reports about Search Console report and Rich Results Test retirement dates conflict and are unverified. — [SE Roundtable](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html); [Search Engine Journal](https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/)
- **12 June 2025 (evidence, Google):** Google announced it would phase out seven structured data features as "not commonly used": Book Actions, Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement, and Vehicle Listing. The change affects appearance only, not ranking. Markup used outside Google is unaffected. — [Google blog, June 2025](https://developers.google.com/search/blog/2025/06/simplifying-search-results); [SEJ](https://www.searchenginejournal.com/google-retires-7-structured-data-features/515781)
- **5 Nov 2025 (evidence, Google; John Mueller):** Google said it would phase out more "lesser-used" features. It removes support for those structured data types in Search Console and its API starting January 2026, and lists specifics in the doc changelog. The post itself names no list. — [Google blog, Nov 2025](https://developers.google.com/search/blog/2025/11/update-on-our-efforts)
- **Nov 2025 (trade press):** Reported removals included practice problems markup, nutrition facts, nearby offers/events and bikeshare status. Google reportedly undeprecated Book Actions. — [Search Engine Land](https://searchengineland.com/google-to-remove-more-search-features-including-practice-problems-nutrition-facts-nearby-offers-and-more-464255); [SE Roundtable](https://www.seroundtable.com/google-drops-support-structured-data-types-40386.html)
- **Undated, current (evidence, Google):** For AI Overviews and AI Mode, "There are no additional requirements… nor other special optimizations necessary"; "There's also no special schema.org structured data that you need to add"; "You don't need to create new machine readable files, AI text files, or markup." Normal SEO basics apply: crawlable, indexable, snippet-eligible, content in text, structured data matching visible text. — [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- **May 2026 (evidence, Ahrefs study):** 1,885 pages added JSON-LD between Aug 2025 and Mar 2026 and were compared with about 4,000 control pages. There was no significant citation lift on AI Overviews, AI Mode, or ChatGPT (AIO about −4.6%, within a period of general volatility). Caveat: every test page already had 100+ AIO citations, so the effect on uncited pages is untested. Cited pages were about 3x more likely to have JSON-LD than uncited ones, which is correlation only. — [Ahrefs](https://ahrefs.com/blog/schema-ai-citations/); [SEJ summary](https://www.searchenginejournal.com/schema-markup-didnt-move-ai-citations-in-ahrefs-test/582823/); [SE Roundtable](https://www.seroundtable.com/study-schema-citations-study-41311.html)
- **2025–2026 (claim, unverified):** An AirOps study is reported to show a 6.5-point ChatGPT citation advantage for JSON-LD pages. Only secondary coverage was found. — [Analyzify roundup](https://analyzify.com/hub/schema-markup-ai-citations-research)
- **llms.txt (evidence):** In June 2025 Mueller said no AI system uses llms.txt and compared it to the keywords meta tag. In July 2025 Gary Illyes said Google does not support it and has no plans to. An Ahrefs study (May 2026, 137K domains) found 97% of about 38K valid llms.txt files got zero requests in a month. — [SEJ on Mueller](https://www.searchenginejournal.com/googles-mueller-llms-txt-comparable-to-keywords-meta-tag/544804/); [Ahrefs llms.txt study](https://ahrefs.com/blog/llmstxt-study/); [Optimizely roundup](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)

### Inferences
- Ajil's FAQPage schema will not produce a Google rich result in 2026. Keep it only if the Q&A is visible on the page. It is cheap, harmless, and may help non-Google parsers. Do not add FAQPage to service pages just to grab SERP space, because that payoff is gone.
- Offer schema with prices only makes sense if prices are real and shown. Mismatched structured data breaks Google's general structured-data guidelines.
- Organization (with `sameAs` and logo), LocalBusiness (one per real office: Doha, UAE), BreadcrumbList and Article remain the useful core. Breadcrumbs still show in results. Organization/LocalBusiness help Knowledge Panel and entity consistency.
- llms.txt: keep it, since it costs nothing, but expect no measurable effect on Google or ChatGPT.

### Gaps
- No primary Google statement was found on whether FAQPage markup is still parsed for AI features after May 2026.
- The complete list of types retired in January 2026 was not verified from the Google changelog (the page is about 200K characters and was not fully read).
- No study was found on schema's effect for small, not-yet-cited B2B sites like Ajil.

## 2. Core Web Vitals and page experience in 2026; JavaScript rendering for AI crawlers

### Takeaway
The CWV set is still LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75, with INP replacing FID since March 2024. No new metric was found for 2026. Page experience acts as a tiebreaker, not a main ranking lever. The bigger 2026 issue is that major AI crawlers (GPTBot, ClaudeBot) do not run JavaScript, so any content or links rendered only on the client are invisible to them. Next.js SSG/SSR/RSC output is the right default.

### Cited Findings
- **12 Mar 2024 (evidence, Google):** INP replaced FID as the responsiveness Core Web Vital. — [web.dev: INP becomes a CWV](https://web.dev/blog/inp-cwv-march-12) [not re-fetched]
- **2026 (secondary, consistent):** Good thresholds are unchanged (LCP 2.5s, INP 200ms, CLS 0.1 at p75 of field data), and no new CWV metric has been added since 2024. A claim that INP sampling became stricter in 2026 could not be confirmed against Google docs. — [metadigital, 2026](https://www.metadigital.co.nz/core-web-vitals-in-2026-what-they-measure-and-whats-actually-worth-fixing/); [MonsterMegs (unverified INP sampling claim)](https://monstermegs.com/blog/core-web-vitals-update/)
- **Ongoing (evidence, Google):** Google's page experience docs say good page experience is rewarded by core ranking systems, but relevance comes first; there is no single "page experience signal". — [Google: Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience) [not re-fetched]
- **Opinion (2026):** Practitioners treat CWV as "a tiebreaker, not a trump card". — [metadigital](https://www.metadigital.co.nz/core-web-vitals-in-2026-what-they-measure-and-whats-actually-worth-fixing/)
- **Dec 2024 (evidence, Vercel + MERJ study):** None of the major AI crawlers tested render JavaScript, ChatGPT and Claude included. GPTBot fetched JS files in 11.5% of requests and ClaudeBot in 23.8%, but neither ran the JS. Over one month GPTBot made about 569M requests across Vercel's network and Claude about 370M. Googlebot (and Gemini through Google's infrastructure) does render. — [Vercel: The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- **2026 (evidence, experiment):** A Search Engine Land test found ClaudeBot and others crawl HTML deeply but stop at JavaScript-only links. — [Search Engine Land](https://searchengineland.com/javascript-links-pages-invisible-ai-search-485228)

### Inferences
- For Ajil, make sure all copy, FAQ answers, pricing/Offer content, internal links and JSON-LD are in the server HTML. Check this with `curl -A GPTBot https://www.ajilb2b.com/... | grep` or with "view source", not with DevTools.
- Avoid client-only tabs, accordions, carousels or "load more" that fetch content after hydration. Rendered-but-hidden accordions are fine for Google.
- Keep using static generation or ISR for marketing pages. Vercel Speed Insights already gives field CWV. Watch INP on pages with heavy client components such as quote forms and maps.
- robots.txt: decide on purpose which AI bots to allow. Search/answer bots (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Google-Extended for training only) are distinct from training crawlers. Blocking search bots removes Ajil from those answers.

### Gaps
- No 2025–2026 Google statement was found that changes CWV weight. No independent 2026 study quantifying CWV ranking impact was found.
- It is unclear whether any AI crawler started rendering JS during 2025–2026. No primary vendor statement was found.

## 3. Content strategy that wins on Google and in AI answers in 2026

### Takeaway
What works is first-hand, specific, people-first content that adds something new: real operational data, pricing ranges, process detail, named experts. It should sit in clear topic clusters with answer-first structure. AI Overviews cut clicks to top results sharply (about 38% causal, up to 58% correlational), so content must win citation and brand recall as well as rank, and BOFU pages that convert matter more than TOFU traffic. Programmatic or location pages are fine only when each page holds unique, useful substance.

### Cited Findings
- **Ongoing (evidence, Google):** Google's "Creating helpful, reliable, people-first content" asks whether content gives original information, research or analysis, shows first-hand expertise (E-E-A-T), and offers substantial value compared with other results. It warns against content made mainly for search engines. — [Google: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) [not re-fetched]
- **Mar 2024 (evidence, Google):** The helpful content system was folded into core ranking; Google said the core update plus spam policies aimed to cut unhelpful, unoriginal content by 40%. — [Google blog, Mar 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)
- **2026 (evidence, Google Search Status Dashboard via aggregators):** Updates in 2026 included the Feb 2026 Discover core update, the Mar 2026 core update (from 27 Mar, about 12 days), the May 2026 core update (21 May to 2 Jun), and spam updates in March (24 Mar, under 1 day), June (24 Jun) and August (18–21 Aug). A September 2026 spam update is reported by SEJ but not seen on dashboard snapshots. — [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history); [SEJ algorithm history](https://www.searchenginejournal.com/google-algorithm-history/)
- **Feb 2026 (evidence, correlational, Ahrefs):** With Dec 2025 data, an AI Overview correlates with 58% lower CTR for the #1 result, up from 34.5% in April 2025. — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)
- **Jan–Feb 2026 (evidence, randomized field experiment, reported by SEJ):** AI Overviews cut outbound organic clicks by 38% on triggered queries. Zero-click searches rose from 54% to 72%. — [SEJ](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/573145/)
- **2025 (evidence, Pew, secondary):** Users clicked a result 8% of the time when an AI Overview appeared, vs 15% without. — reported in [SEJ](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/573145/) (original Pew report not opened)
- **2026 (opinion/agency data, Seer):** The AIO landscape in 2026 is "not what you think". Seer reports organic CTR declines of about 49–65% on AIO queries (figure via Ahrefs citation). — [Seer Interactive](https://www.seerinteractive.com/insights/what-it-takes-to-rank-in-googles-ai-overviews-in-2026-is-not-what-you-think)
- **Generative AI use (evidence, Google):** AI help is allowed, but "using generative AI tools… to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse." — [Google: Using gen AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- **Location/programmatic pages (evidence, Google):** Doorway abuse covers near-duplicate city or region pages that funnel users to one destination. Keyword stuffing explicitly includes lists of cities and regions a page is trying to rank for. — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- **Rater guidelines (Jan 2025, secondary):** The QRG grew from 170 to 181 pages and added a dedicated scaled content abuse section (4.6.5) aligned to spam policies, so raters rate low-effort AI or templated pages Lowest. — [SEJ on QRG update](https://www.searchenginejournal.com/google-updates-search-quality-rater-guidelines-what-to-know/538259/)

### Inferences
- **Hub and spoke for Ajil:** hubs could be (a) Qatar freight and last-mile, (b) UAE freight, (c) warehousing/3PL, (d) customs and documentation, (e) industries (F&B, pharma, retail, construction). Each spoke page answers one concrete question and links up to its hub and across to relevant services.
- **Information gain:** publish what only Ajil knows. Examples: typical Doha to Dubai transit times by mode, real customs clearance step timelines, anonymized lane-cost ranges in QAR/AED, peak-season (Ramadan, Q4) capacity patterns, fleet and warehouse specs, and photos of real operations. These are the citable facts AI answers pick up.
- **Answer-first format:** put a 1–2 sentence direct answer under each H2, then the detail. Use tables for comparisons and transit times. Date each page and show "last reviewed". Update real facts instead of just bumping dates.
- **Authors:** add named author or reviewer bios (an ops manager or customs specialist) with real credentials on blog and guide pages, plus Person schema. This supports E-E-A-T signals. Its ranking effect is not proven, but it costs little.
- **Location pages:** one page per real city or zone that Ajil actually serves (e.g. Doha, Al Wakra, Ras Laffan / Mesaieed industrial areas, Dubai, Abu Dhabi, Jebel Ali). Each needs unique facts: local hub address, real service levels, access or permit rules, local case examples. Do not spin templated "Logistics in {City}" pages.
- **Video:** short YouTube or on-site videos of warehouse tours and process explainers add first-hand proof and can appear in AI Overviews or video results. No 2026 primary data on its impact was gathered here.
- **Arabic pages:** keep them noindex until they are human-reviewed. Machine-translated, unreviewed pages at scale risk counting as scaled low-value content. When indexed, use hreflang `ar-QA` / `ar-AE` / `en` and translations that are reviewed, not just translated.

### Gaps
- No primary 2025–2026 data was found specific to B2B logistics, the GCC, or Arabic-language AI Overviews and their CTR.
- No measured study on author pages or freshness as ranking factors in 2026. Those recommendations are opinion.
- The YouTube/video citation share in AI Overviews for 2026 was not researched.

## 4. What is outdated or harmful in 2026

### Takeaway
Google's spam policies (current page, updated 2026) explicitly cover scaled content abuse (AI or human), expired domain abuse, site reputation abuse (parasite SEO), doorway pages including city pages, link spam (paid or exchanged links, optimized anchors), keyword stuffing, cloaking, hidden text and more. Enforcement in 2026 was frequent: four or more spam updates and manual actions for scaled AI content since June 2025. Fake reviews are also a legal risk: the FTC Consumer Review Rule (US, effective 21 Oct 2024) carries penalties up to $53,088 per violation. Word-count targets, exact-match anchors, and mass AI blogs are outdated or harmful.

### Cited Findings
- **Current policy (evidence, Google):** The definitions for each policy are: doorway abuse (near-duplicate city/region pages funnelling to one destination), expired domain abuse, scaled content abuse ("whether made with AI or other tools"), site reputation abuse, link spam (buying or selling links, excessive exchanges, automated links, "optimized anchor text" in sponsored content or guest posts; paid links are OK only with `rel="sponsored"`/`nofollow`), keyword stuffing (including lists of cities or phone numbers), cloaking, hidden text, sneaky redirects, scraping, thin affiliation, user-generated spam, misleading functionality, and policy circumvention (moving the violation to new subdomains or subfolders). PBNs and exact-match anchors are not named, but fall under link spam. — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- **Mar 2024 (evidence, Google):** Three policies were introduced: expired domain abuse, scaled content abuse (replacing "spammy auto-generated content", covering automation, humans or both), and site reputation abuse. Using an old domain for a genuine new site is fine. — [Google blog, Mar 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)
- **Nov 2024 (evidence, Google):** The site reputation abuse policy was clarified: first-party oversight or involvement does not excuse exploiting the host's ranking signals with third-party content. — [Google blog, Nov 2024](https://developers.google.com/search/blog/2024/11/site-reputation-abuse)
- **Sept 2024 (unconfirmed example):** Forbes Advisor lost visibility on about 1.7M queries, widely linked to site reputation abuse. Google did not confirm a manual action. — [SE Roundtable](https://www.seroundtable.com/google-hit-forbes-advisor-38147.html); [Sistrix](https://www.sistrix.com/?p=169359)
- **Nov 2025 to Aug 2026 (evidence):** The European Commission opened a DMA probe (reported 12 Nov 2025) into demotion of publishers under site reputation abuse. From 30 Aug 2026 Google stopped enforcing site reputation abuse manual actions for EEA searchers and lifted prior EEA actions. The policy still applies elsewhere, including Qatar and the UAE. — [Google blog, Aug 2026](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy); [SE Roundtable](https://www.seroundtable.com/google-site-reputation-abuse-eea-41968.html); [SEJ](https://www.searchenginejournal.com/google-defends-parasite-seo-crackdown-as-eu-opens-investigation/560822/)
- **June 2025 (secondary):** Google began issuing manual actions for scaled content abuse against sites mass-publishing AI content. — reported in [ppc.land](https://ppc.land/scaled-content-abuse/) (not confirmed on a Google page)
- **Opinion (2025–2026):** Some practitioners argue expired-domain abuse is reaching top results more than ever, so enforcement is imperfect. That does not make it safe. — [SEJ](https://www.searchenginejournal.com/why-googles-spam-problem-is-getting-worse/563258/)
- **Fake reviews (evidence, FTC):** The Consumer Review Rule took effect 21 Oct 2024. It bans fake or AI-generated reviews and testimonials, buying reviews, and fake social indicators. Civil penalties reach up to $53,088 per violation when knowledge is shown. On 22 Dec 2025 the FTC sent its first warning letters to 10 companies. — [Crowell](https://www.crowell.com/en/insights/client-alerts/keeping-it-real-ftc-targets-fake-reviews-in-first-consumer-review-rule); [Venable, Dec 2025](https://www.venable.com/insights/publications/2025/12/ftc-signals-heightened-enforcement-of-new); [DLA Piper, Dec 2025](https://www.dlapiper.com/en-be/insights/publications/2025/12/ftc-warning-letters-ai-consumer-reviews)
- **Self-serving review markup (evidence, Google, 2019, still in force):** Google does not show review star rich results for LocalBusiness or Organization reviews that a business places about itself. — [Google review snippet docs](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) [not re-fetched]

### Inferences
- **Do not:** buy expired domains to redirect or rehost; mass-generate "logistics in {city}" or "{industry} logistics Qatar" pages from one template; publish unreviewed AI blog posts in volume; buy guest posts with exact-match anchors ("best logistics company Qatar"); add AggregateRating schema for Ajil's own reviews (no rich result, and spam risk); post or incentivize fake Google Business Profile reviews (Google policy, and FTC-style rules for any US-facing activity); stuff city lists in footers; chase word counts.
- Qatar and UAE consumer-protection and cybercrime laws may also apply to fake reviews. This was not researched here (see Gaps).
- The draft blog articles should be checked by a person for first-hand detail before publishing. Publishing them slowly is safer than publishing them all at once.

### Gaps
- No Qatar- or UAE-specific legal rules on fake reviews or endorsements were researched.
- Google confirmation of June 2025 scaled-content manual actions came only from trade press.
- No 2026 Google statement was found that names PBNs or exact-match anchors explicitly.

## 5. B2B SEO specifics

### Takeaway
B2B wins come from bottom-of-funnel pages (service and pricing pages, "vs" and alternatives comparisons, RFQ and quote pages, case studies with metrics) and from content for each member of the buying committee (operations, finance/procurement, compliance/IT). Evidence is thin and mostly from vendors. The Siege Media comparison-page dataset is the only original-research data point found.

### Cited Findings
- **2026 (agency research, Siege Media):** Across 1,112 transactional pages, B2B sites with 21+ comparison pages got about 900% more median AI-search sessions than sites with 1–5. "VS" pages were the strongest content predictor of AI-search traffic. — [Siege Media](https://www.siegemedia.com/?p=45082) (as summarized in search results; page not opened)
- **Opinion (Directive Consulting):** Different committee members (CEO, CFO, IT) need different questions answered and different proof. — [Directive](https://directiveconsulting.com/blog/b2b-seo-best-practices/)
- **Opinion (2026):** Original research, benchmarks and anonymized case studies with concrete metrics earn more AI citations. — [Nerdbot, Feb 2026](https://nerdbot.com/2026/02/15/how-b2b-companies-can-optimise-for-ai-citations-in-2026/); [eMarketer: B2B SEO and GEO 2026](https://www.emarketer.com/content/b2b-seo-geo-2026)
- **Opinion (2026):** Buyers ask assistants to compare shortlisted vendors, so comparison content ends up feeding the committee's shortlist. — [Madx](https://www.madx.digital/learn/alternatives-comparison-pages-ai-search)
- **Unverified claims to avoid repeating:** "5–15x higher conversion for comparison pages" and "67% of B2B buyers start with AI assistants" come from vendors without primary data. — [Gracker](https://gracker.ai/blog/win-b2b-buyers-ai-search)

### Inferences
- **Ajil BOFU set:** per-service pages with indicative pricing or rate drivers (QAR/AED, what changes the price), a quote/RFQ page, "3PL vs in-house warehousing in Qatar", "Road freight Qatar to UAE vs sea vs air", "Ajil vs freight broker" (honest and factual, no naming and shaming competitors), SLA and insurance pages, and an onboarding process page.
- **Committee pages:** for operations (transit times, tracking, SLAs), finance/procurement (pricing model, payment terms, invoicing, VAT in UAE), compliance (licences, customs broker status, insurance, data handling), and the IT team (integrations, API or tracking portal, if real).
- **Case studies:** 3–5 named or anonymized clients with numbers such as on-time rate, cost saved, or volume handled, plus Article schema. These are the most citable first-hand assets.
- **Conversion:** a clear CTA on every BOFU page (WhatsApp, a short quote form), and track conversions in Vercel Analytics or GA4. Judge SEO by quote requests, not sessions, given AIO click loss.

### Gaps
- No primary data was found on GCC B2B buyer AI-assistant use or logistics-specific comparison-page performance.
- The Siege Media page was not opened, so the numbers rest on the search summary.
