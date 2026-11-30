import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import LeadershipSection from "@/components/LeadershipSection";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { teamSchema } from "@/lib/team";

export const metadata: Metadata = pageMetadata({
  path: "/team",
  title: "Leadership Team",
  description: "Meet the people who run Ajil Logistics Services: the founder, operations leadership and the Doha team behind our Qatar and UAE operations.",
});

export default function TeamPage() {
  return (
    <>
      <JsonLd data={[teamSchema, breadcrumbSchema([{ name: "Team", path: "/team" }])]} />
      <Nav />

      <div style={{ padding: "24px 0", borderBottom: "1px solid var(--ink-line)", fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
        <div className="ajil-container">
          <Link href="/" style={{ color: "var(--text-muted)" }} className="bc-link">Home</Link>
          <span style={{ margin: "0 10px", color: "var(--text-faint)" }}>/</span>
          <Link href="/about" style={{ color: "var(--text-muted)" }} className="bc-link">About</Link>
          <span style={{ margin: "0 10px", color: "var(--text-faint)" }}>/</span>
          <span style={{ color: "var(--text)" }}>Team</span>
        </div>
      </div>

      <LeadershipSection headingLevel="h1" />

      <Footer />

      <style>{`
        .ajil-container { max-width: 1380px; margin: 0 auto; padding: 0 40px; }
        .section-head-grid { display: grid; grid-template-columns: .45fr .55fr; gap: 80px; align-items: end; }
        .ab-h2 { font-size: clamp(32px,4.5vw,60px); font-weight: 700; line-height: 1; letter-spacing: -.035em; color: var(--ink); margin: 0 0 24px; }
        .ab-accent { color: #2D2BE0; font-family: var(--font-instrument), serif; font-style: italic; font-weight: 400; }
        .ab-section-tag { font-family: var(--font-instrument), serif; font-style: italic; font-weight: 400; font-size: 14px; color: rgba(27,26,104,.42); letter-spacing: .01em; display: flex; align-items: center; gap: 10px; }
        .bc-link:hover { color: var(--text) !important; }
        @media (max-width: 880px) { .section-head-grid { grid-template-columns: 1fr !important; gap: 24px !important; } }
        @media (max-width: 760px) { .ajil-container { padding: 0 22px !important; } }
      `}</style>
    </>
  );
}
