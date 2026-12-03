import { COMPANY, LIVE_MARKETS } from "./company";
import { LOGO_URL, SITE_NAME, SITE_URL, absoluteUrl } from "./site";

// One Organization node, declared once in the root layout. Other pages point at it by @id
// instead of re-declaring it, so search engines see a single consistent entity.
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const orgRef = { "@id": ORG_ID } as const;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: COMPANY.address.street,
  addressLocality: COMPANY.address.city,
  addressCountry: COMPANY.address.countryCode,
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  legalName: COMPANY.legalName,
  identifier: { "@type": "PropertyValue", propertyID: "Qatar Commercial Registration (CR)", value: COMPANY.crNumber },
  alternateName: COMPANY.shortName,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
  image: `${SITE_URL}/og-image.png`,
  description: `${SITE_NAME} is a ${COMPANY.foundingCity}-based logistics company providing last-mile delivery, dispatch software, dedicated fleets and fully managed logistics for modern commerce in ${LIVE_MARKETS.map((m) => m.name).join(" and ")}.`,
  slogan: COMPANY.slogan,
  foundingDate: String(COMPANY.foundingYear),
  foundingLocation: { "@type": "Place", name: `${COMPANY.foundingCity}, ${COMPANY.address.country}` },
  address: postalAddress,
  telephone: COMPANY.phone.main,
  email: COMPANY.email.general,
  areaServed: LIVE_MARKETS.map((m) => ({ "@type": "Country", name: m.name })),
  sameAs: [...Object.values(COMPANY.social), COMPANY.address.mapUrl],
  knowsAbout: [
    "Last-mile delivery",
    "Route optimization",
    "Delivery management software",
    "Dark store operations",
    "3PL outsourcing",
    "Dispatch management",
    "Fleet management",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: COMPANY.phone.main,
      email: COMPANY.email.general,
      areaServed: LIVE_MARKETS.map((m) => m.code),
      availableLanguage: ["English", "Arabic"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: COMPANY.phone.main,
      email: COMPANY.email.sales,
      areaServed: LIVE_MARKETS.map((m) => m.code),
      availableLanguage: ["English", "Arabic"],
    },
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
  publisher: orgRef,
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** Local office node for the Doha HQ, linked to the Organization rather than replacing it. */
export function localBusinessSchema(opts: { id: string; name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#${opts.id}`,
    name: opts.name,
    url: absoluteUrl(opts.path),
    parentOrganization: orgRef,
    image: LOGO_URL,
    telephone: COMPANY.phone.main,
    email: COMPANY.email.general,
    address: postalAddress,
    hasMap: COMPANY.address.mapUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: COMPANY.openingHours.days,
        opens: COMPANY.openingHours.opens,
        closes: COMPANY.openingHours.closes,
      },
    ],
    description: opts.description,
  };
}
