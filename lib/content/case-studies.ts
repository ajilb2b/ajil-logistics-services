import type { CaseStudy } from "./types";
import { isPublished, isVisible } from "./visibility";

// Add entries only with real client names, numbers and written approval to publish them.
// /case-studies stays a 404 until at least one entry is visible.
const ALL: CaseStudy[] = [];

export const visibleCaseStudies = () =>
  ALL.filter(isVisible).sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const publishedCaseStudies = () => ALL.filter(isPublished);
export const getCaseStudy = (slug: string) => ALL.find((c) => c.slug === slug && isVisible(c));
