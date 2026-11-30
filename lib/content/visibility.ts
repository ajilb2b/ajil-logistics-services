import type { ContentStatus } from "./types";

// Drafts are visible only where a reviewer needs them: local dev, Vercel preview deploys, or an
// explicit SHOW_DRAFTS=1. Production builds never generate draft pages, so unreviewed copy can't
// leak to the live site even if someone forgets to unlink it.
export const SHOW_DRAFTS =
  process.env.NODE_ENV === "development" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.SHOW_DRAFTS === "1";

export const isVisible = (item: { status: ContentStatus }) => item.status === "published" || SHOW_DRAFTS;
export const isPublished = (item: { status: ContentStatus }) => item.status === "published";
