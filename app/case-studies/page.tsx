import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import { publishedCaseStudies, visibleCaseStudies } from "@/lib/content/case-studies";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/case-studies",
  title: "Case Studies: Logistics Results in Qatar & UAE",
  description: "How brands in Qatar and UAE run delivery and logistics with Ajil: the brief, the operation we built and the results.",
  noindex: publishedCaseStudies().length === 0,
});

export default function CaseStudiesIndex() {
  const items = visibleCaseStudies();
  if (items.length === 0) notFound();

  return (
    <ContentShell crumbs={[{ name: "Case studies" }]}>
      <JsonLd data={breadcrumbSchema([{ name: "Case studies", path: "/case-studies" }])} />
      <header className="cs-hero">
        <div className="cs-container">
          <span className="cs-tag">Case studies</span>
          <h1 className="cs-h1">Operations we <em>run</em>.</h1>
          <p className="cs-lead">Real briefs from brands in Qatar and UAE, what we built and what changed.</p>
        </div>
      </header>
      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-grid">
            {items.map((c) => (
              <Link key={c.slug} href={`/case-studies/${c.slug}`} className="cs-card">
                {c.status === "draft" && <span className="cs-draft">Draft</span>}
                <span className="cs-card-meta">{c.industry} · {c.market}</span>
                <h2>{c.title}</h2>
                <p>{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ContentShell>
  );
}
