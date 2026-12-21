import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import IndustriesView from "@/components/site/generated/IndustriesView";
import { visibleIndustries } from "@/lib/content/industries";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/industries",
  title: "Industries We Serve: Delivery by Sector in Qatar",
  description:
    "Last-mile delivery tuned for grocery and quick commerce, restaurants, pharmacy, e-commerce, retail, B2B distribution, 3PL and on-demand services in Qatar.",
});

export default function IndustriesIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])} />
      <IndustriesView linked={visibleIndustries().map((i) => i.slug)} />
    </>
  );
}
