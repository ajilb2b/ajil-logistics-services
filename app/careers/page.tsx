import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CareersClient from "./CareersClient";

export const metadata: Metadata = pageMetadata({
  path: "/careers",
  title: "Careers in Logistics & Technology",
  description: "Operations, technology and commercial roles at Ajil Logistics Services. Join the team building logistics infrastructure for the GCC.",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Careers", "item": "https://www.ajilb2b.com/careers" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CareersClient />
    </>
  );
}
