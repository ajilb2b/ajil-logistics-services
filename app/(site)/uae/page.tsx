import type { Metadata } from "next";
import ExpandingMarketPage, { expandingMarketMetadata, type ExpandingMarket } from "@/components/ExpandingMarketPage";

const market: ExpandingMarket = {
  country: "UAE",
  slug: "uae",
  citiesText: "Dubai, Abu Dhabi and Sharjah",
  zones: [
    { city: "Dubai", name: "Downtown & DIFC" },
    { city: "Dubai", name: "Dubai Marina & JBR" },
    { city: "Dubai", name: "Deira & Bur Dubai" },
    { city: "Dubai", name: "Business Bay" },
    { city: "Abu Dhabi", name: "Corniche & Al Reem" },
    { city: "Abu Dhabi", name: "Al Maryah Island" },
    { city: "Sharjah", name: "Al Majaz & Al Nahda" },
    { city: "Sharjah", name: "Industrial Area" },
  ],
};

export const metadata: Metadata = expandingMarketMetadata(market);

export default function Page() {
  return <ExpandingMarketPage m={market} />;
}
