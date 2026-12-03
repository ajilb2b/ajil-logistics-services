// Long-form content (insights, case studies, industries) is typed data rather than MDX: no extra
// build tooling, and the same blocks render the page and feed Article JSON-LD.

/**
 * Inline text may contain internal links written as [label](/path). Nothing else is parsed,
 * so copy can't inject markup.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "callout"; text: string };

/**
 * draft: rendered only on non-production deploys (Vercel previews, local) for review.
 * published: listed, indexed and in the sitemap.
 */
export type ContentStatus = "draft" | "published";

export type Article = {
  slug: string;
  title: string;
  /** Meta description, 160 characters max. */
  description: string;
  /** Primary search query this article targets. */
  keyword: string;
  status: ContentStatus;
  /** Must match a name in lib/team.ts. */
  author: string;
  /** ISO dates (YYYY-MM-DD). Set datePublished when the article is first published. */
  datePublished: string;
  dateModified: string;
  /** 40-60 word direct answer shown at the top; written to be quotable by answer engines. */
  summary: string;
  body: Block[];
  /** Facts the Ajil team must confirm before publishing; shown on draft previews only. */
  reviewNotes?: string[];
};

export type Industry = {
  slug: string;
  /** Label as shown on the homepage industry list. */
  name: string;
  title: string;
  description: string;
  status: ContentStatus;
  summary: string;
  body: Block[];
};

/**
 * A commercial landing page that owns one search query (e.g. "last mile delivery Qatar") and
 * lives at its own top-level URL. Visible FAQ and FAQPage JSON-LD both come from `faq`.
 */
export type ServicePage = {
  /** Top-level path, e.g. "/last-mile-delivery-qatar". Must have a matching app/<slug>/page.tsx. */
  path: string;
  /** Short label for breadcrumbs and links, e.g. "Last-mile delivery". */
  name: string;
  /** Primary search query; must appear in title, h1, path and the first 100 words. */
  keyword: string;
  /** Meta title without the site suffix, 60 characters max including " | Ajil". */
  title: string;
  /** Meta description, 160 characters max. */
  description: string;
  status: ContentStatus;
  h1: string;
  /** 40-60 word direct answer shown under the H1; written to be quotable by answer engines. */
  summary: string;
  serviceType: string;
  body: Block[];
  faq: { q: string; a: string }[];
  /** ISO date the copy last changed (YYYY-MM-DD). */
  dateModified: string;
  /**
   * Facts the Ajil team must confirm or supply before publishing. Shown on draft previews only,
   * so reviewers see exactly what is unverified; must be empty to publish.
   */
  reviewNotes: string[];
};

/** Case studies must use real, client-approved names and numbers; never placeholders. */
export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  market: "Qatar" | "UAE";
  title: string;
  description: string;
  status: ContentStatus;
  datePublished: string;
  /** Headline outcomes, e.g. { label: "Cost per drop", value: "-18%" }. */
  results: { label: string; value: string }[];
  /** Approved quote from a named client contact, if any. */
  quote?: { text: string; name: string; role: string };
  body: Block[];
};
