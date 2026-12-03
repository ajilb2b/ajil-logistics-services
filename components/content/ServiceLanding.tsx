import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/content/Blocks";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import ReviewNotes from "@/components/content/ReviewNotes";
import { getServicePage, visibleServicePages } from "@/lib/content/service-pages";
import { faqPageSchema } from "@/lib/faqs";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

// Each service page has its own top-level route file so the URL is exactly the target search
// (e.g. /last-mile-delivery-qatar). The route files only call these two helpers.

export function serviceMetadata(path: string): Metadata {
  const p = getServicePage(path);
  if (!p) return {};
  return pageMetadata({
    path,
    title: `${p.title} | Ajil`,
    absoluteTitle: true,
    description: p.description,
    noindex: p.status !== "published",
  });
}

export function ServiceLanding({ path }: { path: string }) {
  // Drafts are absent outside preview builds, so production serves a 404 for them.
  const p = getServicePage(path);
  if (!p) notFound();
  const url = absoluteUrl(path);
  const related = visibleServicePages().filter((s) => s.path !== path);

  return (
    <ContentShell crumbs={[{ name: "Services", href: "/services" }, { name: p.name }]}>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: p.h1,
            serviceType: p.serviceType,
            description: p.summary,
            url,
            provider: orgRef,
            areaServed: { "@type": "Country", name: "Qatar" },
          },
          ...(p.faq.length ? [faqPageSchema(p.faq)] : []),
          breadcrumbSchema([{ name: "Services", path: "/services" }, { name: p.name, path }]),
        ]}
      />
      <header className="cs-hero">
        <div className="cs-container">
          {p.status === "draft" && <span className="cs-draft">Draft, not published</span>}
          <span className="cs-tag">Services · Qatar</span>
          <h1 className="cs-h1">{p.h1}</h1>
          <p className="cs-lead">{p.summary}</p>
        </div>
      </header>
      <section className="cs-section">
        <div className="cs-container">
          {p.status === "draft" && p.reviewNotes.length > 0 && <ReviewNotes notes={p.reviewNotes} />}
          <Blocks blocks={p.body} />
          {p.faq.length > 0 && (
            <div className="sl-faq">
              <h2>Frequently asked questions</h2>
              {p.faq.map((f) => (
                <div key={f.q} className="sl-faq-item">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          )}
          {related.length > 0 && (
            <nav className="sl-related" aria-label="Related services">
              <h2>Related services in Qatar</h2>
              <ul>{related.map((r) => <li key={r.path}><Link href={r.path} className="ct-link">{r.h1}</Link></li>)}</ul>
            </nav>
          )}
          <div className="cs-cta">
            <h2>Get a quote for {p.name.toLowerCase()} in Qatar</h2>
            <p>Share your daily volumes, delivery zones and SLA targets. Our Doha team replies within one business day.</p>
            <Link href="/contact" className="cs-btn">Talk to us</Link>
          </div>
        </div>
      </section>
      <style>{`
        .sl-faq, .sl-related { max-width: 720px; margin-top: 56px; }
        .sl-faq h2, .sl-related h2 { font-size: clamp(24px, 2.6vw, 32px); line-height: 1.15; letter-spacing: -.03em; font-weight: 600; color: var(--ink); }
        .sl-faq-item { padding: 22px 0; border-bottom: 1px solid var(--line); }
        .sl-faq-item h3 { font-size: 18px; line-height: 1.35; font-weight: 600; color: var(--ink); }
        .sl-faq-item p { margin-top: 8px; font-size: 16px; line-height: 1.7; color: var(--text-soft, #546078); }
        .sl-related ul { margin-top: 16px; list-style: disc; padding-inline-start: 22px; font-size: 16px; line-height: 1.9; }
      `}</style>
    </ContentShell>
  );
}
