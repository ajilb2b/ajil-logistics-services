import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/content/Blocks";
import ContentShell from "@/components/content/ContentShell";
import JsonLd from "@/components/JsonLd";
import ReviewNotes from "@/components/content/ReviewNotes";
import { articleSchema, getArticle, readingMinutes, visibleArticles } from "@/lib/content/insights";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { TEAM } from "@/lib/team";

type Props = { params: Promise<{ slug: string }> };

// Only slugs generated at build exist; drafts are generated only where SHOW_DRAFTS is on.
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({
    path: `/insights/${a.slug}`,
    title: a.title,
    description: a.description,
    noindex: a.status !== "published",
  });
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00+03:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Qatar" });

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const author = TEAM.find((m) => m.name === a.author);

  return (
    <ContentShell crumbs={[{ name: "Insights", href: "/insights" }, { name: a.title }]}>
      <JsonLd
        data={[
          articleSchema(a),
          breadcrumbSchema([
            { name: "Insights", path: "/insights" },
            { name: a.title, path: `/insights/${a.slug}` },
          ]),
        ]}
      />
      <article>
        <header className="cs-hero">
          <div className="cs-container">
            {a.status === "draft" && <span className="cs-draft">Draft, not published</span>}
            <span className="cs-tag">Insights</span>
            <h1 className="cs-h1">{a.title}</h1>
            <div className="cs-meta">
              <span>
                By{" "}
                {author?.profilePath ? <Link href={author.profilePath} className="ct-link">{a.author}</Link> : a.author}
                {author?.role ? `, ${author.role}` : ""}
              </span>
              <time dateTime={a.dateModified}>Updated {formatDate(a.dateModified)}</time>
              <span>{readingMinutes(a)} min read</span>
            </div>
          </div>
        </header>
        <section className="cs-section">
          <div className="cs-container">
            {a.status === "draft" && a.reviewNotes && a.reviewNotes.length > 0 && <ReviewNotes notes={a.reviewNotes} />}
            <div className="cs-summary">
              <strong>Short answer</strong>
              <p>{a.summary}</p>
            </div>
            <Blocks blocks={a.body} />
            <div className="cs-cta">
              <h2>Talk to Ajil&apos;s operations team</h2>
              <p>Tell us about your volumes, catchments and SLA targets in Qatar or UAE. We reply within one business day.</p>
              <Link href="/contact" className="cs-btn">Talk to us</Link>
            </div>
          </div>
        </section>
      </article>
    </ContentShell>
  );
}
