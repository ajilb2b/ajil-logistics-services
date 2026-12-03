import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { pageMetadata } from "@/lib/seo";

const fraunces = Fraunces({
  preload: false,
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  preload: false,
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
      // app/favicon.ico is linked automatically by Next; Google needs a raster icon
      // that is a multiple of 48px, so the 192px PNG is listed explicitly.
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    // iOS ignores SVG touch icons.
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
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
        <JsonLd data={organizationSchema} />
        {children}
        {/* Real-user traffic and Core Web Vitals; cookie-less, loads after the page is interactive. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
