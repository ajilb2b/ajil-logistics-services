import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

type Entry = {
  path: string;
  // Date the page CONTENT last changed. Google ignores lastmod once it sees it change on every
  // build, so bump this by hand when a page's copy actually changes.
  updated: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

const PAGES: Entry[] = [
  { path: "/", updated: "2026-11-08", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", updated: "2026-05-07", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/dispatch", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.9 },
  { path: "/dispatch", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/dedicated", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", updated: "2026-11-08", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.7 },
  { path: "/qatar", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/uae", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.8 },
  { path: "/saudi-arabia", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.6 },
  { path: "/kuwait", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.6 },
  { path: "/bahrain", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.6 },
  { path: "/oman", updated: "2026-05-04", changeFrequency: "monthly", priority: 0.6 },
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

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, updated, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(`${updated}T00:00:00+03:00`),
    changeFrequency,
    priority,
  }));
}
