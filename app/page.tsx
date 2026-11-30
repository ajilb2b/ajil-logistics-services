import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { WEBSITE_ID, orgRef, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import HomeClient from "./HomeClient";

const DESCRIPTION =
  "Last-mile delivery, dispatch software, dedicated fleets and fully managed logistics for modern commerce in Qatar and UAE. Headquartered in Doha.";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absoluteTitle: true,
  title: "Ajil Logistics: Last-Mile Delivery & 3PL in Qatar & UAE",
  description: DESCRIPTION,
  ogTitle: "Ajil Logistics Services: Efficiency in Motion",
});

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: "Ajil Logistics Services: Last-Mile Delivery & 3PL in Qatar & UAE",
  description: DESCRIPTION,
  isPartOf: { "@id": WEBSITE_ID },
  about: orgRef,
};

export default function Page() {
  return (
    <>
      <JsonLd data={[websiteSchema, homePageSchema]} />
      <HomeClient />
    </>
  );
}
