import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import MarketPage from "@/components/MarketPage";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/uae",
  title: "Last-Mile Delivery & Logistics in UAE",
  description: "Last-mile delivery, route optimization, dedicated fleet and fully managed logistics for commerce operators in Dubai, Abu Dhabi and Sharjah.",
});

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Logistics services in the UAE",
    serviceType: "Last-mile delivery and logistics",
    url: absoluteUrl("/uae"),
    provider: orgRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Abu Dhabi" },
      { "@type": "City", name: "Sharjah" },
    ],
    description: "Ajil Logistics Services operates across Dubai, Abu Dhabi and Sharjah with last-mile delivery, route optimization, dedicated fleet and fully managed logistics.",
  },
  breadcrumbSchema([{ name: "UAE", path: "/uae" }]),
];

export default function Page() {
  return (
    <>
      <JsonLd data={schemas} />
      <MarketPage
        country="UAE"
        heroMain="UAE Logistics."
        heroItalic="Dubai, Abu Dhabi, Sharjah."
        lede="Ajil Logistics Services operates across the UAE's major commerce corridors: Dubai, Abu Dhabi and Sharjah. Same-day delivery, route optimization, dedicated dark stores and fully managed logistics for UAE's e-commerce and quick-commerce operators."
        stats={[
          { num: "5", lbl: "Hubs in the UAE" },
          { num: "3", lbl: "Emirates covered" },
          { num: "24/7", lbl: "Dispatch operations" },
          { num: "Same-day", lbl: "Delivery capability" },
        ]}
        coverageIntro="Ajil's UAE operation covers Dubai's major business and residential districts, Abu Dhabi's commercial centres and Sharjah's industrial and retail zones. Routes are optimised for UAE's road network, Salik toll gates, and compound delivery protocols."
        zones={[
          { city: "Dubai", name: "Downtown & DIFC" },
          { city: "Dubai", name: "Dubai Marina & JBR" },
          { city: "Dubai", name: "Deira & Bur Dubai" },
          { city: "Dubai", name: "Business Bay" },
          { city: "Abu Dhabi", name: "Corniche & Al Reem" },
          { city: "Abu Dhabi", name: "Al Maryah Island" },
          { city: "Sharjah", name: "Al Majaz & Al Nahda" },
          { city: "Sharjah", name: "Industrial Area" },
        ]}
        services={[
          { num: "01", name: "Logistics Software", desc: "License Ajil Dispatch, TMS, WMS and the live control tower to manage your own UAE fleet and warehouse network.", href: "/services" },
          { num: "02", name: "On-Demand Network", desc: "Pay-per-delivery access to Ajil's UAE rider and vehicle network across Dubai, Abu Dhabi and Sharjah.", href: "/services" },
          { num: "03", name: "Dedicated Logistics", desc: "A ringfenced UAE operation in your brand — branded riders, dedicated dark stores in your target UAE catchments.", href: "/dedicated" },
          { num: "04", name: "Fully Managed", desc: "Ajil takes ownership of your UAE logistics function — network design, local fleet management, warehouses and team.", href: "/services" },
        ]}
        ctaLine="Ready to move in UAE?"
        ctaBody="Talk to our team about your UAE operation, your delivery volumes and SLA requirements. We respond within one business day."
        ctaButton="Talk to us about UAE"
      />
    </>
  );
}
