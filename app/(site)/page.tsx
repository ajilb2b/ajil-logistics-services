import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { WEBSITE_ID, orgRef, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import HomeView from "@/components/site/generated/HomeView";

const DESCRIPTION =
  "Ajil runs last-mile delivery across Doha and Qatar: same-day, express and scheduled delivery, dedicated fleets, managed services and logistics software.";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absoluteTitle: true,
  title: "Last-Mile Delivery in Qatar | Ajil Logistics",
  description: DESCRIPTION,
  ogTitle: "Last-Mile Delivery in Qatar | Ajil Logistics",
});

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: "Last-Mile Delivery in Qatar | Ajil Logistics",
  description: DESCRIPTION,
  isPartOf: { "@id": WEBSITE_ID },
  about: orgRef,
};

export default function Page() {
  return (
    <>
      <JsonLd data={[websiteSchema, homePageSchema]} />
      <HomeView />
    </>
  );
}
