import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import { publishedIndustries, visibleIndustries } from "@/lib/content/industries";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/industries",
  title: "Industries We Serve: Logistics by Sector",
  description: "Delivery and logistics for quick commerce, grocery, restaurants, pharmacy, retail and B2B distribution in Qatar and UAE.",
  noindex: publishedIndustries().length === 0,
});

export default function IndustriesIndex() {
  const items = visibleIndustries();
  // Empty hub is thin content; 404 until something is visible (same as /case-studies).
  if (items.length === 0) notFound();
  return (
    <ContentShell crumbs={[{ name: "Industries" }]}>
      <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])} />
      <header className="cs-hero">
        <div className="cs-container">
          <span className="cs-tag">Industries</span>
          <h1 className="cs-h1">Tuned for every category that <em>moves</em>.</h1>
          <p className="cs-lead">How Ajil runs delivery for different kinds of businesses in Qatar and UAE.</p>
        </div>
      </header>
      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-grid">
            {items.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="cs-card">
                {i.status === "draft" && <span className="cs-draft">Draft</span>}
                <h2>{i.name}</h2>
                <p>{i.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ContentShell>
  );
}
