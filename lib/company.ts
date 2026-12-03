// Company facts used by page copy, metadata and JSON-LD. AI search engines down-rank sources
// that contradict themselves, so every number or market claim on the site should come from here.
// Change a fact here and it changes everywhere.

export const COMPANY = {
  name: "Ajil Logistics Services",
  /** As registered on the commercial registration (CR). */
  legalName: "Ajil Logistics Services W.L.L.",
  shortName: "Ajil",
  slogan: "Efficiency in Motion",
  foundingYear: 2023,
  foundingCity: "Doha",
  riders: "600+",
  brandsServed: "60+",
  address: {
    street: "Almuntazah Trading Center",
    city: "Doha",
    countryCode: "QA",
    country: "Qatar",
    geo: { latitude: 25.2854, longitude: 51.531 },
  },
  phone: { general: "+97441404004", sales: "+97471510274" },
  phoneDisplay: { general: "+974 4140 4004", sales: "+974 7151 0274" },
  email: { general: "hello@ajilb2b.com", sales: "sonam@ajilb2b.com", security: "security@ajilb2b.com" },
  openingHours: { days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "18:00" },
  social: {
    linkedin: "https://www.linkedin.com/company/ajilb2b",
    twitter: "https://twitter.com/ajilb2b",
    instagram: "https://www.instagram.com/ajilb2b",
  },
} as const;

export type MarketCode = "QA" | "AE" | "SA" | "KW" | "BH" | "OM";

export type Market = {
  code: MarketCode;
  name: string;
  /** Name as it reads mid-sentence, e.g. "the UAE". */
  inSentence: string;
  slug: string;
  /** Live = Ajil runs operations there today. Others are shown as "expanding" and kept out of the index. */
  live: boolean;
  hubs?: number;
  cities: string[];
};

export const MARKETS: Market[] = [
  { code: "QA", name: "Qatar", inSentence: "Qatar", slug: "qatar", live: true, hubs: 4, cities: ["Doha", "Lusail", "Al Wakra"] },
  { code: "AE", name: "United Arab Emirates", inSentence: "the UAE", slug: "uae", live: true, hubs: 5, cities: ["Dubai", "Abu Dhabi", "Sharjah"] },
  { code: "SA", name: "Saudi Arabia", inSentence: "Saudi Arabia", slug: "saudi-arabia", live: false, cities: ["Riyadh", "Jeddah", "Dammam"] },
  { code: "KW", name: "Kuwait", inSentence: "Kuwait", slug: "kuwait", live: false, cities: ["Kuwait City"] },
  { code: "BH", name: "Bahrain", inSentence: "Bahrain", slug: "bahrain", live: false, cities: ["Manama"] },
  { code: "OM", name: "Oman", inSentence: "Oman", slug: "oman", live: false, cities: ["Muscat"] },
];

export const LIVE_MARKETS = MARKETS.filter((m) => m.live);
export const TOTAL_HUBS = LIVE_MARKETS.reduce((n, m) => n + (m.hubs ?? 0), 0);

/** "Qatar and UAE" style label used in copy. */
export const LIVE_MARKETS_LABEL = "Qatar and UAE";
