import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DispatchClient from "./DispatchClient";
import { DISPATCH_SERVICE_FAQ, faqPageSchema } from "@/lib/faqs";

export const metadata: Metadata = pageMetadata({
  path: "/dispatch",
  title: "Managed Dispatch & Route Optimization in Qatar",
  description: "24/7 managed dispatch and route optimization from our Doha command centre: stacking logic, live re-routing, prayer-time awareness, demand planning.",
});

const dispatchServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.ajilb2b.com/dispatch",
  "name": "Dispatch & Route Optimization",
  "serviceType": "Dispatch Management",
  "description":
    "24/7 dispatch management with stacking logic, live re-routing, local GCC intelligence and demand planning. Doha-based control room serving Qatar and UAE.",
  "provider": { "@id": "https://www.ajilb2b.com/#organization" },
  "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
  ],
};

const dispatchFaqSchema = faqPageSchema(DISPATCH_SERVICE_FAQ);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Dispatch", "item": "https://www.ajilb2b.com/dispatch" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dispatchServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dispatchFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <DispatchClient />
    </>
  );
}
