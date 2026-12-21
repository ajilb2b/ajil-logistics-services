import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import ServicesView from "@/components/site/generated/ServicesView";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Last-Mile Delivery & Logistics Services in Qatar",
  description:
    "Four ways to work with Ajil in Qatar: on-demand delivery, a dedicated fleet, managed services where we build your app or website and run every order, or our logistics software.",
});

// The four models shown in the services deck, in the same order.
const MODELS = [
  { name: "On-demand logistics", description: "Delivery, fulfilment and storage from riders, vehicles and warehouses already running. Pay per delivery." },
  { name: "Dedicated logistics", description: "Branded riders, a ring-fenced fleet and dark-store hubs, only for you." },
  { name: "Managed services", description: "We build your app or website, then run every order behind it." },
  { name: "Software as a service", description: "The dispatch platform our own control room uses, licensed to you." },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Ajil logistics service models",
  itemListElement: MODELS.map((m, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: m.name,
      description: m.description,
      provider: orgRef,
      areaServed: { "@type": "Country", name: "Qatar" },
      url: absoluteUrl("/services"),
    },
  })),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[servicesSchema, breadcrumbSchema([{ name: "Services", path: "/services" }])]} />
      <ServicesView />
    </>
  );
}
