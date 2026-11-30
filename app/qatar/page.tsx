import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import MarketPage from "@/components/MarketPage";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  path: "/qatar",
  title: "Last-Mile Delivery & Logistics in Qatar",
  description: "Doha-headquartered logistics: 24/7 dispatch command centre, delivery software, on-demand riders, dedicated fleets and managed 3PL across Qatar.",
});

const schemas = [
  localBusinessSchema({
    id: "doha-office",
    name: "Ajil Logistics Services, Doha head office",
    path: "/qatar",
    description: "Ajil Logistics Services is headquartered in Doha, Qatar, the 24/7 operations hub for its Qatar and UAE markets. Delivery management software, on-demand network, dedicated fleet and managed logistics.",
  }),
  breadcrumbSchema([{ name: "Qatar", path: "/qatar" }]),
];

export default function Page() {
  return (
    <>
      <JsonLd data={schemas} />
      <MarketPage
        country="Qatar"
        heroMain="Qatar Logistics."
        heroItalic="Built here. Run here."
        lede="Ajil Logistics Services is headquartered in Doha, the command centre for our Qatar and UAE operations. From Almuntazah Trading Center, our 24/7 dispatch operation plans and monitors every route across Qatar's major catchments, gated compounds and delivery corridors."
        stats={[
          { num: "2023", lbl: "Founded in Doha" },
          { num: "9", lbl: "Logistics hubs" },
          { num: "24/7", lbl: "Dispatch command centre" },
          { num: "15 min", lbl: "SLA in prime Doha zones" },
        ]}
        coverageIntro="Ajil operates across all major Qatar catchments: gated compounds, Lusail's new city grid, Pearl Island routes, Industrial Area B2B distribution, and Al Wakra south-corridor deliveries. Our routing engine is tuned for Qatar's road network, prayer windows, and the Ramadan calendar."
        zones={[
          { city: "Doha", name: "West Bay" },
          { city: "Doha", name: "The Pearl" },
          { city: "Doha", name: "Lusail City" },
          { city: "Doha", name: "Msheireb Downtown" },
          { city: "Doha", name: "Industrial Area" },
          { city: "South Qatar", name: "Al Wakra" },
          { city: "North Qatar", name: "Al Khor" },
          { city: "Doha", name: "Duhail & Ain Khaled" },
        ]}
        services={[
          { num: "01", name: "Logistics Software", desc: "License Ajil Dispatch, TMS, WMS, driver and rider apps, and the live control tower for your own Qatar fleet.", href: "/services" },
          { num: "02", name: "On-Demand Network", desc: "Pay-per-delivery access to Ajil's Qatar rider and vehicle network. Scale up during Ramadan and peak campaigns without fixed costs.", href: "/services" },
          { num: "03", name: "Dedicated Logistics", desc: "A ringfenced Qatar operation in your brand — riders in your uniform, dark stores in your target Doha catchments, SLA-bound.", href: "/dedicated" },
          { num: "04", name: "Fully Managed", desc: "Ajil takes ownership of your entire Qatar logistics function — network design, fleet, warehouses, team and a named General Manager.", href: "/services" },
        ]}
        ctaLine="Ready to move in Qatar?"
        ctaBody="Talk to our Doha team about your operation, your volume, and your SLA targets. We respond within one business day."
        ctaButton="Talk to us in Doha"
      />
    </>
  );
}
