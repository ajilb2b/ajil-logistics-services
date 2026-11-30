import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Pages override title/description/canonical via pageMetadata(); this is the fallback for
// routes without their own metadata (e.g. 404) and supplies the title template.
const fallback = pageMetadata({
  path: "/",
  title: SITE_NAME,
  absoluteTitle: true,
  description:
    "Last-mile delivery, dispatch software, dedicated fleets and fully managed logistics for modern commerce in the GCC. Headquartered in Doha, Qatar.",
  ogTitle: `${SITE_NAME}: Efficiency in Motion`,
});

export const metadata: Metadata = {
  ...fallback,
  title: {
    default: SITE_NAME,
    template: "%s | Ajil Logistics",
  },
  // Canonical is per page; inheriting "/" would make every page without one canonicalise to home.
  alternates: undefined,
  openGraph: { ...fallback.openGraph, url: undefined },
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: { url: "/icon.svg", type: "image/svg+xml" },
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.ajilb2b.com/#organization",
  "name": "Ajil Logistics Services",
  "alternateName": "Ajil",
  "url": "https://www.ajilb2b.com",
  "logo": {
    "@type": "ImageObject",
    "url": LOGO_URL,
    "width": 512,
    "height": 512,
  },
  "description": "End-to-end logistics infrastructure for modern commerce across 6 GCC markets. Four service models: software, on-demand network, dedicated, and fully managed operations. Headquartered in Doha, Qatar.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Almuntazah Trading Center",
    "addressLocality": "Doha",
    "addressCountry": "QA",
  },
  "telephone": "+97441404004",
  "email": "hello@ajilb2b.com",
  "foundingDate": "2019",
  "numberOfEmployees": { "@type": "QuantitativeValue", "value": 600 },
  "areaServed": [
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "United Arab Emirates" },
    { "@type": "Country", "name": "Saudi Arabia" },
    { "@type": "Country", "name": "Kuwait" },
    { "@type": "Country", "name": "Bahrain" },
    { "@type": "Country", "name": "Oman" },
  ],
  "sameAs": [
    "https://www.linkedin.com/company/ajilb2b",
    "https://twitter.com/ajilb2b",
    "https://www.instagram.com/ajilb2b",
  ],
  "slogan": "Efficiency in Motion",
  "knowsAbout": [
    "Last-mile logistics",
    "Route optimization",
    "Delivery management software",
    "Dark store operations",
    "3PL outsourcing",
    "Dispatch management",
    "Fleet management",
    "GCC logistics",
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "telephone": "+97441404004",
    "email": "hello@ajilb2b.com",
    "areaServed": ["QA", "AE", "SA", "KW", "BH", "OM"],
    "availableLanguage": ["English", "Arabic"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
