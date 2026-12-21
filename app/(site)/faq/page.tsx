import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import FaqView from "@/components/site/generated/FaqView";
import { faqPageSchema } from "@/lib/faqs";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SITE_FAQS } from "@/lib/site/faq";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "Logistics FAQ: Delivery, Dispatch & Pricing in Qatar",
  description:
    "Answers about Ajil's last-mile delivery in Qatar, service models, dispatch software, pricing, coverage, tracking and rider jobs.",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[faqPageSchema(SITE_FAQS), breadcrumbSchema([{ name: "FAQ", path: "/faq" }])]} />
      <FaqView />
    </>
  );
}
