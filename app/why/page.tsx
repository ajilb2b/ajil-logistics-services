import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WhyClient from "./WhyClient";

export const metadata: Metadata = pageMetadata({
  path: "/why",
  title: "Why Operators Choose Ajil for GCC Logistics",
  description: "Why operators consolidate three logistics vendors into one Ajil contract. Built for GCC roads, prayer times and gated compounds.",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Why Ajil", "item": "https://www.ajilb2b.com/why" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <WhyClient />
    </>
  );
}
