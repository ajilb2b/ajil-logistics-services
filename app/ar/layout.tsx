import { IBM_Plex_Sans_Arabic } from "next/font/google";
import type { ReactNode } from "react";

// Arabic glyphs: the site's Latin fonts have none, so /ar gets its own family.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

// The root <html lang="en"> is shared with the English site; lang/dir on this wrapper marks the
// Arabic subtree for browsers, screen readers and crawlers without making every page dynamic.
export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className={`${plexArabic.variable} ar-root`}>
      {children}
      <style>{`
        .ar-root, .ar-root h1, .ar-root h2, .ar-root h3, .ar-root p, .ar-root li, .ar-root a, .ar-root td, .ar-root th {
          font-family: var(--font-arabic), system-ui, sans-serif;
          letter-spacing: 0;
        }
        .ar-root em { font-style: normal; }
      `}</style>
    </div>
  );
}
