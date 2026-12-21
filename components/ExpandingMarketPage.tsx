import type { Metadata } from "next";
import MarketPage from "@/components/MarketPage";
import JsonLd from "@/components/JsonLd";
import { LIVE_MARKETS, LIVE_MARKETS_LABEL, TOTAL_HUBS } from "@/lib/company";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type Zone = { city: string; name: string };

export type ExpandingMarket = {
  /** Name used in copy, e.g. "Saudi Arabia". */
  country: string;
  slug: string;
  /** Plain list for sentences, e.g. "Riyadh, Jeddah and Dammam". */
  citiesText: string;
  zones: Zone[];
};

// Markets Ajil does not operate in yet. The pages stay reachable for sales conversations but are
// noindex: claiming operations we don't run would contradict the rest of the site and mislead buyers.
export function expandingMarketMetadata(m: ExpandingMarket): Metadata {
  return pageMetadata({
    path: `/${m.slug}`,
    title: `Logistics in ${m.country}: Expanding Soon`,
    description: `Ajil is preparing to expand to ${m.country}. Talk to us about launch timelines for delivery, dispatch software and dedicated logistics in ${m.citiesText}.`,
    noindex: true,
  });
}

export default function ExpandingMarketPage({ m }: { m: ExpandingMarket }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: m.country, path: `/${m.slug}` }])} />
      <MarketPage
        status="expanding"
        country={m.country}
        heroMain={`${m.country} Logistics.`}
        heroItalic="Coming next."
        lede={`Ajil runs live operations in ${LIVE_MARKETS_LABEL} today, from our 24/7 command centre in Doha. ${m.country} is on our expansion roadmap. If you need delivery capacity in ${m.citiesText}, talk to us about launch timelines and early-partner terms.`}
        stats={[
          { num: String(LIVE_MARKETS.length), lbl: LIVE_MARKETS.length === 1 ? "Live market today" : "Live markets today" },
          { num: String(TOTAL_HUBS), lbl: `Hubs in ${LIVE_MARKETS_LABEL}` },
          { num: "24/7", lbl: "Doha dispatch command centre" },
          { num: "Next", lbl: `${m.country} launch` },
        ]}
        coverageIntro={`These are the ${m.country} catchments we are planning for. Coverage, SLAs and launch dates are confirmed per client brief.`}
        zones={m.zones}
        services={[
          { num: "01", name: "Logistics Software", desc: `Ajil Dispatch, TMS and WMS are available now for operators running their own fleet in ${m.country}.`, href: "/products" },
          { num: "02", name: "On-Demand Network", desc: `Planned for launch: pay-per-delivery access to an Ajil rider network in ${m.citiesText}.`, href: "/services" },
          { num: "03", name: "Dedicated Logistics", desc: `A ringfenced operation in your brand, scoped as part of our ${m.country} launch plan.`, href: "/dedicated" },
          { num: "04", name: "Fully Managed", desc: `Ajil runs your ${m.country} logistics end to end once we launch there, on a single contract.`, href: "/services" },
        ]}
        ctaLine={`Planning for ${m.country}?`}
        ctaBody={`Tell us about your ${m.country} volumes and timelines. We respond within one business day.`}
        ctaButton="Talk to our team"
      />
    </>
  );
}
