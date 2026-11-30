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
