import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import { publishedArticles, readingMinutes, visibleArticles } from "@/lib/content/insights";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/insights",
  title: "Logistics Insights for Qatar & UAE Operators",
  description: "Practical guides on last-mile delivery, dispatch, dark stores and 3PL outsourcing in Qatar and UAE, from the team that runs Ajil's operations.",
  // An index with no published articles is thin content; keep it out until the first goes live.
  noindex: publishedArticles().length === 0,
});

export default function InsightsIndex() {
  const articles = visibleArticles();
  // Empty hub is thin content; 404 until something is visible (same as /case-studies).
  if (articles.length === 0) notFound();
  return (
    <ContentShell crumbs={[{ name: "Insights" }]}>
      <JsonLd data={breadcrumbSchema([{ name: "Insights", path: "/insights" }])} />
      <header className="cs-hero">
        <div className="cs-container">
          <span className="cs-tag">Insights</span>
          <h1 className="cs-h1">Field notes from <em>running logistics</em>.</h1>
          <p className="cs-lead">
            Guides for operations leaders in Qatar and UAE: delivery cost, dispatch, dark stores,
            outsourcing and peak planning. Written by the team that runs Ajil&apos;s own operations.
          </p>
        </div>
      </header>
      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-grid">
            {articles.map((a) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className="cs-card">
                {a.status === "draft" && <span className="cs-draft">Draft</span>}
                <h2>{a.title}</h2>
                <p>{a.description}</p>
                <span className="cs-card-meta">{readingMinutes(a)} min read</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ContentShell>
  );
}
