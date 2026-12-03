import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DedicatedClient from "./DedicatedClient";
import { DEDICATED_FAQ, faqPageSchema } from "@/lib/faqs";

export const metadata: Metadata = pageMetadata({
  path: "/dedicated",
  title: "Dedicated Delivery Fleet & Dark Stores in Qatar",
  description: "Ringfenced fleet, riders in your brand, dedicated dark stores and a named GM: logistics capacity that runs only for you, on the Ajil platform.",
});

const dedicatedSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.ajilb2b.com/dedicated",
  "name": "Dedicated Logistics",
  "serviceType": "Dedicated Last-Mile Delivery",
  "description":
    "Capacity that operates exclusively for your business — branded riders, ringfenced fleet, dedicated warehouse footprint, dark store hubs and a named General Manager. SLA-bound, custom KPIs.",
  "provider": { "@id": "https://www.ajilb2b.com/#organization" },
  "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Dedicated Logistics Features",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Branded Fleet" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dedicated Warehouse" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dark Store Hubs" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Named General Manager" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Dispatch Platform" } },
    ],
  },
};

const dedicatedFaqSchema = faqPageSchema(DEDICATED_FAQ);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Dedicated Logistics", "item": "https://www.ajilb2b.com/dedicated" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dedicatedSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dedicatedFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <DedicatedClient />
    </>
  );
}
