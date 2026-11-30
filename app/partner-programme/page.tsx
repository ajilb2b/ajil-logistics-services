import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PartnerClient from "./PartnerClient";

export const metadata: Metadata = pageMetadata({
  path: "/partner-programme",
  title: "Partner Programme for Resellers & Operators",
  description: "Join the Ajil partner network as a technology partner, reseller or logistics operator. API access, white-label options and revenue share.",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Partner Programme", "item": "https://www.ajilb2b.com/partner-programme" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PartnerClient />
    </>
  );
}
