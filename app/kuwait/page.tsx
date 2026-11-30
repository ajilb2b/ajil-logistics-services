import type { Metadata } from "next";
import ExpandingMarketPage, { expandingMarketMetadata, type ExpandingMarket } from "@/components/ExpandingMarketPage";

const market: ExpandingMarket = {
  country: "Kuwait",
  slug: "kuwait",
  citiesText: "Kuwait City, Salmiya and Hawally",
  zones: [
    { city: "Kuwait City", name: "Sharq & Mirqab" },
    { city: "Hawally", name: "Salmiya" },
    { city: "Hawally", name: "Rumaithiya" },
    { city: "Farwaniya", name: "Farwaniya Centre" },
    { city: "Ahmadi", name: "Fahaheel" },
    { city: "Ahmadi", name: "Fintas & Mahboula" },
    { city: "Al Asimah", name: "Al Qurain" },
    { city: "Al Asimah", name: "Bayan & Jabriya" },
  ],
};

export const metadata: Metadata = expandingMarketMetadata(market);

export default function Page() {
  return <ExpandingMarketPage m={market} />;
}
