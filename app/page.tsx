import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import HomeClient from "./HomeClient";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absoluteTitle: true,
  title: "Ajil Logistics Services: GCC Last-Mile Delivery & 3PL",
  description: "Last-mile delivery, dispatch software, dedicated fleets and fully managed logistics for modern commerce in the GCC. Headquartered in Doha, Qatar.",
  ogTitle: "Ajil Logistics Services: Efficiency in Motion",
});

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.ajilb2b.com/#website",
  "name": "Ajil Logistics Services",
  "url": "https://www.ajilb2b.com",
  "description":
    "End-to-end logistics infrastructure for modern commerce across 6 GCC markets.",
  "publisher": { "@id": "https://www.ajilb2b.com/#organization" },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.ajilb2b.com/#webpage",
  "url": "https://www.ajilb2b.com",
  "name": "Ajil Logistics Services: GCC Delivery & Dispatch",
  "description":
    "End-to-end logistics for modern commerce across 6 GCC markets. Delivery management software, on-demand network, dedicated fleet and fully managed operations.",
  "isPartOf": { "@id": "https://www.ajilb2b.com/#website" },
  "about": { "@id": "https://www.ajilb2b.com/#organization" },
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    ],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <HomeClient />
    </>
  );
}
