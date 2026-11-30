// Single source of truth for the public origin. The apex (ajilb2b.com) redirects to www on
// Vercel, so canonicals, sitemap and schema must all point at www or Google sees canonicals
// that redirect and splits ranking signals between the two hosts.
export const SITE_URL = "https://www.ajilb2b.com";

export const SITE_NAME = "Ajil Logistics Services";

// Square logo for Organization schema: Google requires at least 112x112.
export const LOGO_URL = `${SITE_URL}/ajil-logo-square.png`;

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString().replace(/\/$/, "");
