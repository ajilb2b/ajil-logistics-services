import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import DispatchView from "@/components/site/generated/DispatchView";

export const metadata: Metadata = pageMetadata({
  path: "/dispatch",
  title: "Managed Dispatch & Route Optimization in Qatar",
  description:
    "24/7 managed dispatch from our Doha control room: VROOM route optimisation, order stacking, live re-routing and OSRM ETAs on Qatar's road network.",
});

const dispatchServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Managed dispatch and route optimization",
  serviceType: "Dispatch and route optimization",
  provider: orgRef,
  areaServed: { "@type": "Country", name: "Qatar" },
  url: absoluteUrl("/dispatch"),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[dispatchServiceSchema, breadcrumbSchema([{ name: "Dispatch", path: "/dispatch" }])]} />
      <DispatchView />
    </>
  );
}
