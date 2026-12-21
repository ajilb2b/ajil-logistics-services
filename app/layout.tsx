import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./site.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { pageMetadata } from "@/lib/seo";

// One typeface for text and headings, a serif italic for the single emphasised phrase in a heading,
// and a mono for labels and data. See app/site.css.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  preload: false,
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: "400",
});

// Pages override title/description/canonical via pageMetadata(); this is the fallback for
// routes without their own metadata (e.g. 404) and supplies the title template.
const fallback = pageMetadata({
  path: "/",
  title: SITE_NAME,
  absoluteTitle: true,
  description:
    "Ajil runs last-mile delivery across Doha and Qatar: same-day, express and scheduled delivery, dedicated fleets, managed services and logistics software.",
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


// The design falls back from each font straight to system-ui, as in the approved prototype. next/font
// appends a metric-matched Arial face to its family list, which draws glyphs these fonts lack (such as →)
// at a different width, so the variables carry the real family name only.
const familyOnly = (f: { style: { fontFamily: string } }) => f.style.fontFamily.split(",")[0].trim();
const fontVars = {
  "--font-bricolage": familyOnly(bricolage),
  "--font-geist-mono": familyOnly(geistMono),
  "--font-instrument": familyOnly(instrumentSerif),
} as React.CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-base="white"
      data-acc="azure"
      data-font="bricolage"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      style={fontVars}
      // The inline script below adds "js" before paint, as the prototype does; React must not undo it.
      suppressHydrationWarning
    >
      <head>
        {/* Marks script support so CSS can fold details and stage reveals only when JS will run them. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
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
