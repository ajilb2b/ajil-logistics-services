import type { Metadata } from "next";
import ExpandingMarketPage, { expandingMarketMetadata, type ExpandingMarket } from "@/components/ExpandingMarketPage";

const market: ExpandingMarket = {
  country: "Bahrain",
  slug: "bahrain",
  citiesText: "Manama, Juffair and Riffa",
  zones: [
    { city: "Capital", name: "Manama City Centre" },
    { city: "Capital", name: "Juffair" },
    { city: "Capital", name: "Adliya & Gudaibiya" },
    { city: "Capital", name: "Seef District" },
    { city: "Southern", name: "Riffa" },
    { city: "Southern", name: "Isa Town" },
    { city: "Muharraq", name: "Muharraq City" },
    { city: "Northern", name: "Budaiya & Saar" },
  ],
};

export const metadata: Metadata = expandingMarketMetadata(market);

export default function Page() {
  return <ExpandingMarketPage m={market} />;
}
