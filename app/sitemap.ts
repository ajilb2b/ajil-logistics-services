import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { publishedArticles } from "@/lib/content/insights";
import { publishedIndustries } from "@/lib/content/industries";
import { publishedCaseStudies } from "@/lib/content/case-studies";
import { publishedServicePages } from "@/lib/content/service-pages";
import { AR_PAGES, AR_PAGES_INDEXABLE, arPathFor } from "@/lib/i18n/ar";

type Entry = {
  path: string;
  // Date the page CONTENT last changed. Google ignores lastmod once it sees it change on every
  // build, so bump this by hand when a page's copy actually changes.
  updated: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

const PAGES: Entry[] = [
  { path: "/", updated: "2026-12-04", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", updated: "2026-12-04", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/dispatch", updated: "2026-12-04", changeFrequency: "monthly", priority: 0.9 },
  { path: "/dispatch", updated: "2026-12-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/dedicated", updated: "2026-12-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", updated: "2026-11-30", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", updated: "2026-11-08", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.7 },
  { path: "/qatar", updated: "2026-12-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/uae", updated: "2026-11-30", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", updated: "2026-11-30", changeFrequency: "monthly", priority: 0.7 },
  { path: "/team", updated: "2026-11-30", changeFrequency: "monthly", priority: 0.6 },
  { path: "/team/umair-naseem-khan", updated: "2026-05-04", changeFrequency: "yearly", priority: 0.6 },
  { path: "/join", updated: "2026-11-08", changeFrequency: "monthly", priority: 0.7 },
  { path: "/careers", updated: "2026-05-04", changeFrequency: "weekly", priority: 0.6 },
  { path: "/driver-application", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.6 },
  { path: "/partner-programme", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.6 },
  { path: "/trust-security", updated: "2026-05-04", changeFrequency: "yearly", priority: 0.5 },
  { path: "/track", updated: "2026-07-07", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", updated: "2026-05-04", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", updated: "2026-05-04", changeFrequency: "yearly", priority: 0.3 },
];

// Content sections join the sitemap only once something in them is published; drafts never do.
function contentEntries(): Entry[] {
  const articles = publishedArticles();
  const industries = publishedIndustries();
  const caseStudies = publishedCaseStudies();
  const newest = (dates: string[]) => dates.sort().at(-1) ?? "";
  return [
    ...publishedServicePages().map((p) => ({ path: p.path, updated: p.dateModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...(articles.length
      ? [{ path: "/insights", updated: newest(articles.map((a) => a.dateModified)), changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
    ...articles.map((a) => ({ path: `/insights/${a.slug}`, updated: a.dateModified, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...(industries.length ? [{ path: "/industries", updated: "2026-11-30", changeFrequency: "monthly" as const, priority: 0.6 }] : []),
    ...industries.map((i) => ({ path: `/industries/${i.slug}`, updated: "2026-11-30", changeFrequency: "monthly" as const, priority: 0.6 })),
    ...(caseStudies.length
      ? [{ path: "/case-studies", updated: newest(caseStudies.map((c) => c.datePublished)), changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...caseStudies.map((c) => ({ path: `/case-studies/${c.slug}`, updated: c.datePublished, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...(AR_PAGES_INDEXABLE
      ? AR_PAGES.map((p) => ({ path: arPathFor(p.enPath), updated: "2026-11-30", changeFrequency: "monthly" as const, priority: 0.6 }))
      : []),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...contentEntries()].map(({ path, updated, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(`${updated}T00:00:00+03:00`),
    changeFrequency,
    priority,
  }));
}
