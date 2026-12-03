import type { ServicePage } from "./types";
import { isPublished, isVisible } from "./visibility";
import { lastMileDeliveryQatar } from "./service-pages/last-mile-delivery-qatar";
import { deliveryCompanyQatar } from "./service-pages/delivery-company-qatar";
import { riderOutsourcingQatar } from "./service-pages/rider-outsourcing-qatar";
import { sameDayDeliveryDoha } from "./service-pages/same-day-delivery-doha";
import { threePlQatar } from "./service-pages/3pl-qatar";

// One page per target search (see docs/seo/README.md). To publish: clear reviewNotes, set status
// "published" and bump dateModified; the page then joins the sitemap and footer automatically.
const ALL: ServicePage[] = [lastMileDeliveryQatar, deliveryCompanyQatar, riderOutsourcingQatar, sameDayDeliveryDoha, threePlQatar];

export const visibleServicePages = () => ALL.filter(isVisible);
export const publishedServicePages = () => ALL.filter(isPublished);
/** Links to a service page once it's published; until then to the fallback, so live pages never link to a 404. */
export const servicePageHref = (path: string, fallback: string) => (ALL.some((p) => p.path === path && isPublished(p)) ? path : fallback);
export const getServicePage = (path: string) => ALL.find((p) => p.path === path && isVisible(p));

// A published page with open review notes would ship unverified claims; fail the build instead.
for (const p of ALL) {
  if (p.status === "published" && p.reviewNotes.length > 0) {
    throw new Error(`${p.path} is published but still has reviewNotes`);
  }
}
