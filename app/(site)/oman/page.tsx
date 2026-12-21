import type { Metadata } from "next";
import ExpandingMarketPage, { expandingMarketMetadata, type ExpandingMarket } from "@/components/ExpandingMarketPage";

const market: ExpandingMarket = {
  country: "Oman",
  slug: "oman",
  citiesText: "Muscat and the Muscat Governorate",
  zones: [
    { city: "Muscat", name: "Qurum" },
    { city: "Muscat", name: "Al Khuwair" },
    { city: "Muscat", name: "Al Ghubra" },
    { city: "Muscat", name: "Madinat Sultan Qaboos" },
    { city: "Muscat", name: "Ruwi Business District" },
    { city: "Muscat", name: "Al Azaiba & Seeb" },
    { city: "Muscat", name: "Muttrah" },
    { city: "South", name: "Salalah" },
  ],
};

export const metadata: Metadata = expandingMarketMetadata(market);

export default function Page() {
  return <ExpandingMarketPage m={market} />;
}
