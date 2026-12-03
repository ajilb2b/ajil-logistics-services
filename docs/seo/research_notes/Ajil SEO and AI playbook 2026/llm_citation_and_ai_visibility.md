# LLM Citation and AI Visibility (GEO / AEO / "LLM SEO") — evidence as of late Nov 2026

Context: Ajil Logistics Services (Doha, Qatar + UAE, www.ajilb2b.com). Target prompts such as "best logistics company in Qatar" and "who provides delivery riders for restaurants in Doha".
Research date: 2026-11-30. Vendor bias note: almost all quantitative citation studies come from companies that sell AI-visibility tools (Ahrefs, Semrush, Peec, Profound, Seer, Writesonic, BrightEdge, Similarweb). Read them as directional. None of the studies below focus on the GCC, Arabic-language prompts, or B2B logistics.

## 1. Which search index / retrieval backend each assistant uses (2026), and what it implies

### Takeaway
No single index serves all assistants. Google's index feeds Gemini, AI Overviews and AI Mode. Bing feeds Copilot and, with weaker evidence, parts of ChatGPT. ChatGPT also has its own crawler and index, and reportedly some scraped Google results. Perplexity runs its own index. Claude used Brave until about Oct 2026 and may now use its own index (unconfirmed). Ajil needs to be well indexed in Google and in Bing, and needs to let the AI search crawlers in.

### Cited Findings
- Google AI Overviews and AI Mode use Google's index and core ranking systems (AI Mode also uses Knowledge Graph and Shopping Graph). Pages qualify by default unless blocked with noindex/nosnippet. Gemini also uses Google Search grounding, and the model decides whether to search. (Summary dated Oct 27, 2026, citing Google docs.) — [Writesonic, "The Search Index Behind Every AI Engine"](https://writesonic.com/blog/ai-engine-indexes)
- Microsoft Copilot grounds on Bing. Microsoft docs say Copilot sends short keyword queries to Bing, not the full prompt. In June 2026 Microsoft announced "Web IQ" grounding APIs built on the Bing index. — [Writesonic, Oct 2026](https://writesonic.com/blog/ai-engine-indexes)
- ChatGPT: OpenAI's help center says it "sometimes partners with other search providers" without naming them. A RESONEO study of about 1,200 answers found only 1.5% of cited URLs in Bing's top 20 for the same queries, and 75.3% of paid Thinking-mode results matched live Google results. OpenAI has not confirmed the Google scraping. Bing was ChatGPT's default search partner in 2023. — [Writesonic, Oct 2026](https://writesonic.com/blog/ai-engine-indexes). Other vendors still describe Bing as ChatGPT's main source, so sources conflict. — [Attrifast](https://attrifast.com/blog/bing-index-chatgpt-copilot-seo); [SurfacedBy](https://surfacedby.com/blog/ai-assistant-search-indexes)
- ChatGPT has its own search crawler, OAI-SearchBot. Sites must allow it (and its IP ranges at openai.com/searchbot.json) to appear in ChatGPT search answers. — [OpenAI crawler docs](https://developers.openai.com/api/docs/bots)
- Perplexity runs its own index, which it describes as "hundreds of billions" of pages crawled by PerplexityBot (this is Perplexity's own marketing claim). — [Writesonic, Oct 2026](https://writesonic.com/blog/ai-engine-indexes)
- Claude: Brave Search appeared on Anthropic's subprocessor list in March 2025. Writesonic reports Claude's default search moved off Brave around Oct 5, 2026, "likely" to an Anthropic-built index. That claim comes from one vendor and Anthropic has not confirmed it. — [Writesonic, Oct 2026](https://writesonic.com/blog/ai-engine-indexes)
- Anthropic runs Claude-SearchBot to index content for Claude's search results. Blocking it "may reduce visibility and accuracy" in Claude search answers. — [Anthropic support: crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-the-web); [Search Engine Land](https://searchengineland.com/anthropic-claude-bots-470171)
- Brave runs an independent index and stopped its last Bing API calls on Apr 27, 2023. — [Wikipedia: Brave Search](https://en.wikipedia.org/wiki/Brave_Search)
- Local queries in ChatGPT: Local Falcon says ChatGPT has no direct Google Business Profile integration and relies on Bing Places plus other web sources. Search Engine Land's test found ChatGPT did not read Bing Places data directly, but Bing listings shaped which pages it reviewed. — [Local Falcon](https://www.localfalcon.com/blog/chatgpt-local-search-data-sources-where-does-business-info-come-from); [Search Engine Land](https://searchengineland.com/how-does-chatgpt-conduct-local-searches-454894)

### Inferences
- For Ajil, do the basics on every index: Google Search Console plus Google Business Profile (for Gemini and AI Overviews), and Bing Webmaster Tools plus Bing Places (for Copilot, with probable effect on ChatGPT local answers). Allow OAI-SearchBot, PerplexityBot and Claude-SearchBot.
- Because ChatGPT and Copilot send short keyword sub-queries, ranking in classic search for terms like "logistics company Qatar" and "delivery riders Doha" is still the entry ticket to being retrieved.

### Gaps
- Anthropic's current backend is unconfirmed. Its docs only say Claude decides when to search.
- I found no primary 2026 OpenAI statement on how much ChatGPT relies on Bing.
- I found no data on how these indexes cover Qatar or the UAE, or Arabic-language queries.

## 2. Which sources LLMs cite most (Reddit, Wikipedia, YouTube, LinkedIn, listicles, review sites, news)

### Takeaway
Citations are concentrated in a few domains: Wikipedia, Reddit, YouTube, big retailers, review sites, and "best X" listicles. The mix differs a lot by engine and changes month to month. The best-supported finding comes from the Toronto GEO papers: AI engines strongly prefer earned, third-party media over brand-owned or social content.

### Cited Findings
- Ahrefs Brand Radar, US ChatGPT, Nov 2026 snapshot: Wikipedia 10.1%, Reddit 6.2%, Consumer Reports 4.4%, Walmart 4.1%, PubMed 3.7%, YouTube 2.3%. Reddit citations fell 32% month over month while YouTube rose 62%. Trustpilot and BBB are in the top 50. Ahrefs sells the tool and the page is auto-generated each month. — [Ahrefs, Nov 2026](https://ahrefs.com/blog/most-cited-domains-in-chatgpt/)
- Similarweb, about 600k US ChatGPT citations (Jan–Feb 2026): Wikipedia 13.15%, Reddit 11.97%. Seen via a secondary summary only. — [Kairosy summary](https://kairosy.ai/blog/most-cited-ai-sources); [BrandCited](https://www.brandcited.ai/blog/ai-citation-sources-2026)
- Engines differ. Reddit's share is much higher on Perplexity. In Google AI Overviews, Wikipedia ranks only about 7th (4.8% in Ahrefs' July 2026 top-50 pool), behind YouTube, Reddit and Facebook. These are secondary summaries, and reported trend figures conflict (one claims Reddit fell to 0.9–2.3% of ChatGPT citations by Aug–Sep 2026). — [Kairosy](https://kairosy.ai/blog/most-cited-ai-sources); [Obsurfable, Jul 2026](https://obsurfable.com/resources/reports/top-domains-cited-by-llms-july-2026)
- Chen, Wang, Chen & Koudas (Univ. of Toronto), arXiv:2509.08919 (Sep 2025): AI search shows "a systematic and overwhelming bias towards Earned media" over brand-owned and social content. A summary gives the ratio as about 4.5:1. — [arXiv 2509.08919](https://arxiv.org/abs/2509.08919)
- The same authors' follow-up, arXiv:2601.16858 (Jan 2026), used 300 consumer-electronics queries. Claude was the most earned-heavy (65% earned, 1% social), followed by GPT-4o (57% earned, 8% social). — [arXiv 2601.16858](https://arxiv.org/pdf/2601.16858)
- Sprinklr researchers (SIGIR '26, arXiv:2605.25517) studied which of two competing retrieved sources gets cited first, controlling for position bias and brand. — [arXiv 2605.25517](https://arxiv.org/html/2605.25517)
- The original GEO paper (Aggarwal et al., Princeton, 2023/KDD 2024) reported that adding citations, quotations and statistics raised visibility in generative answers by up to about 40%. I did not re-fetch it this session; see Gaps.
- Ahrefs studied 750 top-of-funnel prompts and 26,283 source URLs: "best X" blog lists were 43.8% of the page types ChatGPT cited. — [Ahrefs, best-lists research](https://ahrefs.com/blog/best-lists-research/)
- LinkedIn/Meltwater, 9.5M citations: "Best X" listicles made up 54% of top-cited content and side-by-side comparisons 50%. — [Meltwater](https://www.meltwater.com/en/blog/linkedin-ai-visibility-study?y=0) (secondary summary)
- Seer Interactive reports ChatGPT listicle citations fell about 30% from Dec 2025 to Jan 2026, with Wikipedia and Reddit taking the share. — [Seer Interactive](https://www.seerinteractive.com/insights/the-listicle-window-is-closing-in-ai-search-30-decline-mom)

### Inferences
- For a Qatar B2B logistics firm, the realistic earned-media levers are regional business news (Gulf Times, The Peninsula, Zawya, Arabian Business), third-party "top logistics companies in Qatar/Doha" lists, directories and review sites (Google, Trustpilot, Clutch-type B2B directories), LinkedIn, and YouTube. Wikipedia probably fails notability for a firm of Ajil's size, so don't try to force it.
- Reddit matters less for a niche Doha B2B query than for US consumer queries, but r/qatar threads can still surface.

### Gaps
- None of the studies cover GCC, B2B logistics, or Arabic prompts.
- I did not verify LinkedIn's citation share for B2B queries from a primary source.
- I did not retrieve Profound's or Semrush's 2026 citation studies directly, so their figures are not included.

## 3. Do unlinked brand mentions, third-party listicles and consistent facts drive AI recommendations?

### Takeaway
The best available evidence is correlational. Off-site brand mentions correlate with AI visibility much more strongly than backlinks do. Third-party listicles are heavily cited. Self-promotional "best of" pages work only partly and carry risk with Google. I found no rigorous study on cross-web fact consistency; that remains expert opinion.

### Cited Findings
- Ahrefs, about 75k brands, Google AI Overviews, Spearman correlations: branded web mentions 0.664, branded anchors 0.527, branded search volume 0.392, Domain Rating about 0.326, referring domains about 0.295, backlinks about 0.218, branded ad spend about 0.215. Top-quartile brands by mentions averaged 169 AI Overview mentions, against about 14 for the next quartile. Ahrefs notes correlation ≠ causation. — [Ahrefs, AI Overview brand correlation](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- Seer Interactive, ChatGPT mentions: link metrics correlated weakly (domain rank about 0.25, backlinks about 0.10). Seen via secondary summary. — [Ahrefs study page / search summary](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- Peec AI, 232k citations from 13k listicles (Dec 2025–Feb 2026, software niche): about 11% of citations came from self-promotional listicles where the publisher ranks itself first. The rate was about 4% on ChatGPT and 10–11% on AI Mode and Perplexity. In professional services, third-party listicles were 80.9% of listicle citations versus 19.1% self-promotional. — [Peec AI](https://peec.ai/blog/self-promotional-listicles-analysis-from-232k-citations); [Peec docs](https://docs.peec.ai/research/self-promotional-listicles)
- Lily Ray, B2B software queries: AI Overviews cited self-promotional listicles 323 times across 80 prompts, but about 69% of the time did not recommend the brand that published the list. She also reports that Google began demoting self-serving-listicle sites in Jan 2026, with some SaaS sites losing 29–49% of visibility. This is single-analyst evidence. — [Lily Ray Substack](https://lilyraynyc.substack.com/p/why-calling-yourself-the-best-could); [Search Engine Land](https://searchengineland.com/google-ai-overviews-cite-self-serving-listicles-recommend-competitors-69%25-of-the-time-480573)
- Ahrefs ran an experiment with self-promotion. Its conference appeared in 66.4% of responses to "best SEO conferences 2026" but only 15.8% for "best marketing conferences 2026". Self-promotion helps mainly where the brand already fits the query. — [Ahrefs experiment (via summary)](https://ahrefs.com/blog/?p=200190)

### Inferences
- For Ajil, the best-supported lever is more third-party mentions: press coverage, client case studies on partner sites, inclusion in regional "top logistics / last-mile / rider outsourcing companies in Qatar" lists, and industry directories. These should use consistent wording for what Ajil does, for example "rider outsourcing / delivery riders for restaurants in Doha".
- An honest comparison page on ajilb2b.com is low-risk. A "Top 10 logistics companies in Qatar" page with Ajil at #1 carries demotion risk on Google and converts poorly into actual recommendations.
- Fact consistency (NAP, services, cities, founding year) across Google Business Profile, Bing Places, LinkedIn and directories is plausible good hygiene, but it is not proven to cause recommendations.

### Gaps
- I found no controlled or causal study showing that unlinked mentions cause LLM recommendations.
- I found no empirical study on entity/fact consistency.

## 4. llms.txt, AI crawler access, Bing Webmaster Tools / IndexNow, ChatGPT business listings (2026 status)

### Takeaway
llms.txt is mostly ignored by AI search bots. It is harmless, but expect nothing from it. What matters is crawler access: allow the search and user-fetch bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot). Blocking or allowing training bots (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) is a separate choice. Bing Webmaster Tools now reports AI citations. OpenAI launched "Businesses in ChatGPT" (beta, Nov 10, 2026); claiming a profile does not boost visibility, and local claiming is US-only for now.

### Cited Findings
- llms.txt: Ahrefs analyzed 137,210 domains and found 97% of llms.txt files received zero requests. The readers it did find were mainly coding agents and training crawlers, not AI search bots. — [Ahrefs llms.txt study](https://ahrefs.com/blog/llmstxt-study/); [SEJ coverage](https://www.searchenginejournal.com/97-of-llms-txt-files-got-no-requests-ahrefs-data-shows/579478/)
- One test logged 84 llms.txt requests out of more than 62,100 AI bot visits. Optimizely still recommends it for docs-heavy and developer sites. — [Optimizely](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)
- Google's guidance says llms.txt won't positively or negatively affect Search visibility, and a June 2026 update says it is not required. Seen via secondary summary. — [Search Engine Land](https://searchengineland.com/does-llms-txt-matter-467740)
- OpenAI bots ([docs](https://developers.openai.com/api/docs/bots)):
  - OAI-SearchBot: ChatGPT search. Opting out removes a site from search answers, except as navigational links. robots.txt changes take about 24 hours to apply.
  - GPTBot: model training only, separate from search.
  - ChatGPT-User: user-initiated fetches; robots.txt "may not apply".
  - OAI-AdsBot: ad landing pages.
  - If both GPTBot and OAI-SearchBot are allowed, one crawl may serve both purposes.
- Anthropic bots: ClaudeBot (training), Claude-User (fetches pages when a user asks), Claude-SearchBot (search indexing). Each is controlled separately in robots.txt. Anthropic does not publish IP ranges and warns that IP blocking may stop its bots from reading robots.txt. As of Oct 30, 2026 Anthropic also honors a machine-readable AI-training preference signal, and a specific ClaudeBot rule overrides it. Trade press disagrees on whether Claude-User honors robots.txt. — [Anthropic support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-the-web); [SE Roundtable](https://www.seroundtable.com/anthropic-updates-its-crawler-docs-40978.html); [SEJ](https://www.searchenginejournal.com/anthropics-claude-bots-make-robots-txt-decisions-more-granular/568253/)
- PerplexityBot respects robots.txt, per Perplexity. — [Writesonic, citing Perplexity](https://writesonic.com/blog/ai-engine-indexes)
- Bing Webmaster Tools "AI Performance" report (public preview Feb 10, 2026): shows citations across Microsoft Copilot, Bing AI summaries and some partner integrations, with total citations, cited pages and grounding queries for about 3 months of history. It does not show clicks and does not include ChatGPT. A June 2026 update added intents, topics, citation share and a compare view; partners cannot be identified. — [Bing blog, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [Bing blog, Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare); [Search Engine Land](https://searchengineland.com/bing-webmaster-tools-ai-performance-report-468751)
- Businesses in ChatGPT (beta, Nov 10, 2026):
  - Businesses can claim their profile, edit its information, and see mentions, clicks and topics in Business Hub.
  - Identity is verified through Persona.
  - Eligible US ecommerce and online-service businesses can add a "Business Agent".
  - Local stores and restaurants can currently claim only existing US listings.
  - OpenAI says claiming does not change visibility.
  - Sources are secondary; OpenAI's own page returned only a headline. — [OpenAI page](https://openai.com/business/businesses-in-chatgpt); [VentureBeat](https://venturebeat.com/technology/openai-lets-you-claim-your-business-in-chatgpt-and-set-up-a-custom-agentic-ai-customer-sales-rep); [LocalIQ](https://localiq.com/blog/businesses-in-chatgpt/)
- Yelp licensed its data to OpenAI for local results, but WebFX saw no visible Yelp citations in its tests. SOCi's 2026 index says only 1% of business locations get recommended by ChatGPT, against 36% appearing in Google's local 3-Pack. — [Search Engine Land: OpenAI–Yelp](https://searchengineland.com/openai-yelp-deal-483326); [WebFX](https://www.webfx.com/blog/ai/yelp-chatgpt/); [Bizcommunity](https://www.bizcommunity.com/article/chatgpt-new-business-hub-raises-the-bar-for-location-intelligence-417159a)

### Inferences
- Robots.txt for ajilb2b.com: allow OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Googlebot and Bingbot. Allowing GPTBot, ClaudeBot and Google-Extended is a business choice. Allowing them is reasonable for a marketing site, since it gets the brand into future model knowledge.
- Check that Vercel's firewall or bot protection is not blocking these user agents, because WAFs often block AI bots by default.
- IndexNow (supported by Bing) speeds up Bing discovery of new or changed pages. That likely helps Copilot, and maybe ChatGPT, see fresh content sooner. This is an inference; I found no direct evidence linking IndexNow to AI citations.
- Ajil is not in the US, so it probably cannot claim a "Businesses in ChatGPT" local listing yet. Re-check eligibility periodically.

### Gaps
- Google-Extended and Applebot-Extended were not re-verified this session. Both are known training-use opt-out tokens that do not affect Google Search or Apple search inclusion; check the current Google and Apple crawler docs.
- I found no evidence that IndexNow affects AI citations.
- The Business Agent and claim eligibility outside the US is unclear.

## 5. How to measure AI visibility in 2026 (tools, analytics, methodology, limits)

### Takeaway
Combine three measures. (1) Track a fixed set of prompts repeatedly with a tool, and report appearance frequency rather than rank. (2) Use the first-party dashboards: Bing AI Performance, and ChatGPT Business Hub if Ajil becomes eligible. (3) Track AI referral traffic and conversions in GA4 (native "AI Assistant" channel since May 2026) and server logs. Expect high answer-to-answer variance, and treat the absolute numbers as noisy.

### Cited Findings
- SparkToro and Gumshoe (Jan–Feb 2026): about 2,961 prompts across ChatGPT, Claude and Google AI, in 12 categories. There was less than a 1% chance of getting the same brand list twice; brand set, order and list length all varied. Fishkin concludes rank position is a weak metric, while how often a brand appears is more stable. Search Engine Land criticized the study for not explaining why some brands appear consistently. — [Search Engine Land](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076); [SEJ](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242); [Search Engine Land critique](https://searchengineland.com/ai-recommendations-inconsistent-fix-469250)
- GA4 added a native "AI Assistant" default channel on about May 13, 2026, rolled out by early June. It uses medium "ai-assistant" and names ChatGPT, Gemini and Claude as examples. The referrer list is not fully documented, and Perplexity may need a custom rule. AI Overviews and AI Mode clicks still count as organic, and there is no backfill. — [SEJ](https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/); [SE Roundtable](https://www.seroundtable.com/google-analytics-ai-assistant-traffic-41327.html); [SEJ: undercounting](https://searchengineland.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133)
- Size of AI referral traffic:
  - About 0.28% of total web traffic across 74,752 sites (Mar 2026).
  - About 1.08% for most brands (Conductor).
  - 2–8% of organic for B2B SaaS (Searchless).
  - ChatGPT's share of AI referrals is reported anywhere from about 64% to 92%, with Gemini rising.
  - Vendor benchmarks conflict. — [Searchless / DEV](https://dev.to/searchless_ai/ai-referral-traffic-in-2026-the-full-data-picture-on-who-clicks-who-converts-and-why-it-matters-3gg1); [Search Engine Land: ChatGPT <1% of Google traffic](https://searchengineland.com/chatgpt-sends-less-than-googles-traffic-497705)
- Conversion: AI-referred visitors often convert better. Reported rates range from 3.49% vs 2.86% for organic (Digital Applied) to a single Seer client case with ChatGPT at 16% vs Google organic at 1.8%. — [Seer case study](https://www.seerinteractive.com/insights/case-study-6-learnings-about-how-traffic-from-chatgpt-converts); [Searchless summary](https://dev.to/searchless_ai/ai-referral-traffic-in-2026-the-full-data-picture-on-who-clicks-who-converts-and-why-it-matters-3gg1)
- Bing AI Performance gives first-party citation counts for Copilot and Bing (see section 4). Business Hub gives first-party ChatGPT mentions and clicks for claimed businesses. — [Bing blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [LocalIQ](https://localiq.com/blog/businesses-in-chatgpt/)
- Ahrefs Brand Radar tracks ChatGPT, AI Overviews and others using a large set of search-derived queries, and is the data source for Ahrefs' citation studies. — [Ahrefs](https://ahrefs.com/blog/most-cited-domains-in-chatgpt/)

### Inferences
- Methodology for Ajil:
  - Prompt set: 30–60 prompts in English and Arabic, covering "best logistics company Qatar", "rider outsourcing Doha", "last-mile delivery company UAE", competitor-comparison prompts, and branded prompts such as "what is Ajil Logistics".
  - Run each prompt 5–10 times per engine per week, in a clean or no-memory state, with location set to Qatar where possible.
  - Metrics: mention rate (% of runs), citation rate for ajilb2b.com, share of voice against named competitors, and sentiment and factual accuracy.
  - Pair this with GA4 AI Assistant sessions, form leads, and server-log bot hits from OAI-SearchBot, ChatGPT-User, Claude-User and PerplexityBot.
- Choosing a tool (Profound, Peec AI, Otterly, Semrush AI Toolkit, Ahrefs Brand Radar, Scrunch): first check that it can set Qatar/UAE location and run Arabic prompts. Many default to US prompts. A low-cost tool, or a scripted manual panel, is probably enough at Ajil's scale.
- Limits to report to stakeholders:
  - Non-determinism, so one-off screenshots prove nothing.
  - Personalization and memory.
  - Logged-in vs API outputs can differ.
  - Location effects.
  - GA4 undercounts (copied links, app traffic without referrer, AI Overviews counted as organic).

### Gaps
- I did not retrieve current pricing, geo/language support or methodology docs for Profound, Peec, Otterly, Semrush AI Toolkit, Scrunch or BrightEdge. Verify per tool before buying.
- I found no published data on how API vs consumer-app outputs differ in 2026.
- Vercel's referrer and bot analytics for AI were not researched.
