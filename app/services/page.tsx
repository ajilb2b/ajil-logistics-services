import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServicesClient from "./ServicesClient";
import { SERVICES_FAQ, faqPageSchema } from "@/lib/faqs";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Logistics Service Models & 3PL Outsourcing",
  description: "Four ways to work with Ajil: license our TMS/WMS software, use our on-demand network, build dedicated capacity or outsource logistics fully.",
});

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Ajil Logistics Service Models",
  "description": "Four logistics service models for modern commerce across the GCC.",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Service",
        "@id": "https://www.ajilb2b.com/services#software",
        "name": "Logistics Delivery Management Software",
        "serviceType": "Logistics Software",
        "description":
          "License the Ajil platform — TMS, WMS, dispatch, driver and rider apps, customer tracking and a unified control tower. Multi-tenant, white-label and API-first.",
        "provider": { "@id": "https://www.ajilb2b.com/#organization" },
        "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
  ],
      },
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Service",
        "@id": "https://www.ajilb2b.com/services#on-demand",
        "name": "On-Demand Logistics",
        "serviceType": "On-Demand Delivery",
        "description":
          "Tap into Ajil's existing rider, vehicle and warehouse network on a pay-per-delivery basis. Flex up during peaks, scale down on quiet days. Same-day and scheduled delivery across the GCC.",
        "provider": { "@id": "https://www.ajilb2b.com/#organization" },
        "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
  ],
      },
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Service",
        "@id": "https://www.ajilb2b.com/dedicated",
        "name": "Dedicated Logistics",
        "serviceType": "Dedicated Last-Mile Delivery",
        "description":
          "Capacity that operates exclusively for your business — branded riders, ringfenced fleet, dedicated warehouse footprint and dark store hubs in your target catchments.",
        "provider": { "@id": "https://www.ajilb2b.com/#organization" },
        "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
  ],
      },
    },
    {
      "@type": "ListItem",
      "position": 4,
      "item": {
        "@type": "Service",
        "@id": "https://www.ajilb2b.com/services#managed",
        "name": "Fully Managed Operations",
        "serviceType": "Outsourced Logistics Management",
        "description":
          "We take ownership of your entire logistics function. Network design, hiring, warehouse leasing, dark store operations, fleet management — single accountable leadership team.",
        "provider": { "@id": "https://www.ajilb2b.com/#organization" },
        "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
  ],
      },
    },
  ],
};

const servicesFaqSchema = faqPageSchema(SERVICES_FAQ);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Service Models", "item": "https://www.ajilb2b.com/services" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicesClient />
    </>
  );
}
