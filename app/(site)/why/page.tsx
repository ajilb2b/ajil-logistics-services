import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WhyView from "@/components/site/generated/WhyView";

export const metadata: Metadata = pageMetadata({
  path: "/why",
  title: "Why Operators Choose Ajil for Logistics in Qatar",
  description: "Why operators move their delivery to Ajil: one operator for riders, dispatch and software, built on Qatar's roads, with security and data handling to match.",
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
      <WhyView />
    </>
  );
}
