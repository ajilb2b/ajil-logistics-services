import type { Metadata } from "next";
import ExpandingMarketPage, { expandingMarketMetadata, type ExpandingMarket } from "@/components/ExpandingMarketPage";

const market: ExpandingMarket = {
  country: "Saudi Arabia",
  slug: "saudi-arabia",
  citiesText: "Riyadh, Jeddah and Dammam",
  zones: [
    { city: "Riyadh", name: "Al Olaya & King Fahd Rd" },
    { city: "Riyadh", name: "Al Aqiq & Al Malaz" },
    { city: "Riyadh", name: "Diplomatic Quarter" },
    { city: "Riyadh", name: "Al Sulimaniyah" },
    { city: "Jeddah", name: "Al Hamra & Corniche" },
    { city: "Jeddah", name: "Al Balad & Al Rawdah" },
    { city: "Dammam", name: "Al Khobar & Dhahran" },
    { city: "Dammam", name: "Qatif & Saihat" },
  ],
};

export const metadata: Metadata = expandingMarketMetadata(market);

export default function Page() {
  return <ExpandingMarketPage m={market} />;
}
