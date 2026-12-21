import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import JoinView from "@/components/site/generated/JoinView";

export const metadata: Metadata = pageMetadata({
  path: "/join",
  title: "Drive, Build or Partner with Ajil in Qatar",
  description: "Join Ajil in Qatar: daily delivery routes for riders and drivers, careers in operations and engineering, and partner programmes for brands and fleets.",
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
      <JoinView />
    </>
  );
}
