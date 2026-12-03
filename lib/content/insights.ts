import { ORG_ID } from "../schema";
import { LOGO_URL, SITE_NAME, absoluteUrl } from "../site";
import { TEAM } from "../team";
import type { Article } from "./types";
import { isPublished, isVisible } from "./visibility";
import { lastMileDeliveryCostQatar } from "./articles/last-mile-delivery-cost-qatar";
import { threePlVsInHouseDeliveryGcc } from "./articles/3pl-vs-in-house-delivery-gcc";
import { darkStoreSetupGuideQatarUae } from "./articles/dark-store-setup-guide-qatar-uae";
import { reduceFailedDeliveries } from "./articles/reduce-failed-deliveries";
import { quickCommerceLogisticsUae } from "./articles/quick-commerce-logistics-uae";
import { choosingDeliveryManagementSoftware } from "./articles/choosing-delivery-management-software";
import { ramadanPeakDeliveryPlanning } from "./articles/ramadan-peak-delivery-planning";
import { logisticsCompaniesQatar } from "./articles/logistics-companies-qatar";
import { onDemandVsDedicatedRidersQatar } from "./articles/on-demand-vs-dedicated-riders-qatar";

// To publish: set status "published" and datePublished in the article file, then deploy.
const ALL: Article[] = [
  lastMileDeliveryCostQatar,
  threePlVsInHouseDeliveryGcc,
  darkStoreSetupGuideQatarUae,
  reduceFailedDeliveries,
  quickCommerceLogisticsUae,
  choosingDeliveryManagementSoftware,
  ramadanPeakDeliveryPlanning,
  logisticsCompaniesQatar,
  onDemandVsDedicatedRidersQatar,
];

// A published article with open review notes would ship unverified claims; fail the build instead.
for (const a of ALL) {
  if (a.status === "published" && a.reviewNotes?.length) throw new Error(`/insights/${a.slug} is published but still has reviewNotes`);
}

const byNewest = (a: Article, b: Article) => b.datePublished.localeCompare(a.datePublished);

export const visibleArticles = () => ALL.filter(isVisible).sort(byNewest);
export const publishedArticles = () => ALL.filter(isPublished).sort(byNewest);
export const getArticle = (slug: string) => ALL.find((a) => a.slug === slug && isVisible(a));

export function articleSchema(a: Article) {
  const author = TEAM.find((m) => m.name === a.author);
  const url = absoluteUrl(`/insights/${a.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    abstract: a.summary,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    keywords: a.keyword,
    image: absoluteUrl("/og-image.png"),
    author: {
      "@type": "Person",
      name: a.author,
      ...(author?.role ? { jobTitle: author.role } : {}),
      ...(author?.profilePath ? { url: absoluteUrl(author.profilePath) } : {}),
      worksFor: { "@id": ORG_ID },
    },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, logo: { "@type": "ImageObject", url: LOGO_URL } },
  };
}

export const readingMinutes = (a: Article) => {
  const words = a.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : [...b.head, ...b.rows.flat()].join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};
