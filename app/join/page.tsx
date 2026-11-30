import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import JoinClient from "./JoinClient";

export const metadata: Metadata = pageMetadata({
  path: "/join",
  title: "Delivery Rider & Driver Jobs in the GCC",
  description: "Ride or drive with Ajil. Weekly pay in QAR, AED or SAR, bikes, cars and vans, performance bonuses, health insurance and visa support.",
  ogTitle: "Drive With Ajil: Rider & Driver Jobs",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Join Us", "item": "https://www.ajilb2b.com/join" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <JoinClient />
    </>
  );
}
