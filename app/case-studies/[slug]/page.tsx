import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/content/Blocks";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import { getCaseStudy, visibleCaseStudies } from "@/lib/content/case-studies";
import { ORG_ID, breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ path: `/case-studies/${c.slug}`, title: c.title, description: c.description, noindex: c.status !== "published" });
}

export default async function CaseStudyPage({ params }: Props) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const path = `/case-studies/${c.slug}`;

  return (
    <ContentShell crumbs={[{ name: "Case studies", href: "/case-studies" }, { name: c.client }]}>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: c.title,
            description: c.description,
            url: absoluteUrl(path),
            datePublished: c.datePublished,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            about: { "@type": "Organization", name: c.client },
          },
          breadcrumbSchema([{ name: "Case studies", path: "/case-studies" }, { name: c.client, path }]),
        ]}
      />
      <article>
        <header className="cs-hero">
          <div className="cs-container">
            {c.status === "draft" && <span className="cs-draft">Draft, not published</span>}
            <span className="cs-tag">Case study · {c.industry} · {c.market}</span>
            <h1 className="cs-h1">{c.title}</h1>
            <p className="cs-lead">{c.description}</p>
            {c.results.length > 0 && (
              <dl className="cs-meta" style={{ gap: 40 }}>
                {c.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd style={{ fontSize: 28, color: "var(--ink)", fontFamily: "inherit", letterSpacing: "-.02em", marginTop: 6 }}>{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </header>
        <section className="cs-section">
          <div className="cs-container">
            <Blocks blocks={c.body} />
            {c.quote && (
              <figure className="cs-summary" style={{ marginTop: 40 }}>
                <blockquote><p>{c.quote.text}</p></blockquote>
                <figcaption style={{ marginTop: 10, color: "var(--muted)" }}>{c.quote.name}, {c.quote.role}</figcaption>
              </figure>
            )}
            <div className="cs-cta">
              <h2>Want results like these?</h2>
              <p>Tell us about your operation and we will scope the right model.</p>
              <Link href="/contact" className="cs-btn">Talk to us</Link>
            </div>
          </div>
        </section>
      </article>
    </ContentShell>
  );
}
