import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/content/Blocks";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import { getIndustry, visibleIndustries } from "@/lib/content/industries";
import { LIVE_MARKETS } from "@/lib/company";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleIndustries().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return pageMetadata({ path: `/industries/${i.slug}`, title: i.title, description: i.description, noindex: i.status !== "published" });
}

export default async function IndustryPage({ params }: Props) {
  const i = getIndustry((await params).slug);
  if (!i) notFound();
  const path = `/industries/${i.slug}`;

  return (
    <ContentShell crumbs={[{ name: "Industries", href: "/industries" }, { name: i.name }]}>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: i.title,
            serviceType: "Logistics and last-mile delivery",
            description: i.summary,
            url: absoluteUrl(path),
            provider: orgRef,
            audience: { "@type": "BusinessAudience", name: i.name },
            areaServed: LIVE_MARKETS.map((m) => ({ "@type": "Country", name: m.name })),
          },
          breadcrumbSchema([{ name: "Industries", path: "/industries" }, { name: i.name, path }]),
        ]}
      />
      <header className="cs-hero">
        <div className="cs-container">
          {i.status === "draft" && <span className="cs-draft">Draft, not published</span>}
          <span className="cs-tag">Industries · {i.name}</span>
          <h1 className="cs-h1">{i.title}</h1>
          <p className="cs-lead">{i.summary}</p>
        </div>
      </header>
      <section className="cs-section">
        <div className="cs-container">
          <Blocks blocks={i.body} />
          <div className="cs-cta">
            <h2>Plan your {i.name.toLowerCase()} delivery with Ajil</h2>
            <p>Share your volumes, catchments and SLA targets and we will propose the right service model.</p>
            <Link href="/contact" className="cs-btn">Talk to us</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  );
}
