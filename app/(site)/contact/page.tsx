import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { COMPANY } from "@/lib/company";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import ContactView from "@/components/site/generated/ContactView";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Ajil: Logistics Sales Team in Doha",
  description: "Talk to Ajil's team in Doha about delivery, dispatch software or dedicated logistics. Sales: sonam@ajilb2b.com, +974 7151 0274.",
});

const schemas = [
  localBusinessSchema({
    id: "doha-office",
    name: "Ajil Logistics Services, Doha head office",
    path: "/contact",
    description: `Head office and 24/7 dispatch command centre of ${COMPANY.name}, serving Qatar.`,
  }),
  breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
];

export default function Page() {
  return (
    <>
      <JsonLd data={schemas} />
      <ContactView />
    </>
  );
}
