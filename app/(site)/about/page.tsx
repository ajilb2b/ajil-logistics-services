import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import { teamSchema } from "@/lib/team";
import JsonLd from "@/components/JsonLd";
import CompanyView from "@/components/site/generated/CompanyView";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Ajil: Logistics Company in Doha, Qatar",
  description:
    "We ran logistics before we sold it. Founded in Doha in 2023, Ajil runs last-mile delivery across Qatar with its own riders, hubs, dispatch and software.",
  ogTitle: "About Ajil Logistics Services",
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Ajil Logistics Services",
  url: absoluteUrl("/about"),
  description:
    "Ajil Logistics Services was founded in Doha in 2023 as an in-house delivery operation. It runs last-mile delivery across Qatar with 600+ riders, 4 hubs and a 24/7 dispatch control room.",
  about: orgRef,
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[aboutSchema, teamSchema, breadcrumbSchema([{ name: "About", path: "/about" }])]} />
      <CompanyView />
    </>
  );
}
