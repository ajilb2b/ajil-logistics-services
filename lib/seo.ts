import type { Metadata } from "next";
import { SITE_NAME } from "./site";
import { AR_PAGES_INDEXABLE, arPathFor, getArPage } from "./i18n/ar";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Ajil Logistics Services: end-to-end logistics for modern commerce in the GCC",
};

type PageSeo = {
  /** Route path, e.g. "/qatar". Resolved against metadataBase. */
  path: string;
  /** Page title; the root layout template appends " | Ajil Logistics". */
  title: string;
  /** Use when the title must not get the template suffix (e.g. the homepage). */
  absoluteTitle?: boolean;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
  /** Overrides the default brand OG image, e.g. a portrait on a team page. */
  image?: { url: string; alt: string };
};

// Next merges metadata shallowly, so any page that sets `openGraph` wipes the layout's
// image, site name and locale. Building every page's metadata here keeps those intact.
export function pageMetadata({
  path,
  title,
  absoluteTitle,
  description,
  ogTitle,
  ogDescription,
  noindex,
  image,
}: PageSeo): Metadata {
  const ogImage = image ?? OG_IMAGE;
  const socialTitle = ogTitle ?? (absoluteTitle ? title : `${title} | ${SITE_NAME}`);
  const socialDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      // hreflang only once the Arabic pages are reviewed and indexable; pointing at noindex pages
      // would be ignored at best.
      ...(AR_PAGES_INDEXABLE && getArPage(path)
        ? { languages: { en: path, ar: arPathFor(path), "x-default": path } }
        : {}),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: socialTitle,
      description: socialDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [ogImage.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
