import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/content/Blocks";
import JsonLd from "@/components/JsonLd";
import { AR_PAGES, AR_PAGES_INDEXABLE, AR_UI, arPathFor, getArPage } from "@/lib/i18n/ar";
import { orgRef } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

const enPathOf = (slug?: string[]) => (slug?.length ? `/${slug.join("/")}` : "/");

export function generateStaticParams() {
  return AR_PAGES.map((p) => ({ slug: p.enPath === "/" ? [] : p.enPath.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getArPage(enPathOf((await params).slug));
  if (!page) return {};
  const base = pageMetadata({
    path: arPathFor(page.enPath),
    title: `${page.title} | أجيل`,
    absoluteTitle: true,
    description: page.description,
    noindex: !AR_PAGES_INDEXABLE,
  });
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "ar_QA" },
    alternates: {
      ...base.alternates,
      ...(AR_PAGES_INDEXABLE ? { languages: { en: page.enPath, ar: arPathFor(page.enPath), "x-default": page.enPath } } : {}),
    },
  };
}

export default async function ArabicPage({ params }: Props) {
  const page = getArPage(enPathOf((await params).slug));
  if (!page) notFound();
  const arPath = arPathFor(page.enPath);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.title,
          description: page.description,
          url: absoluteUrl(arPath),
          inLanguage: "ar",
          about: orgRef,
        }}
      />
      <header className="arn">
        <div className="arn-inner">
          <Link href="/ar" className="arn-logo" aria-label={AR_UI.home}>
            <Image src="/ajil-logo-transparent2.png" alt="أجيل للخدمات اللوجستية" width={92} height={30} style={{ objectFit: "contain" }} priority />
          </Link>
          <nav className="arn-links" aria-label="القائمة الرئيسية">
            {AR_UI.nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={n.href === arPath ? "page" : undefined}>{n.label}</Link>
            ))}
          </nav>
          <div className="arn-cta">
            <Link href={page.enPath} hrefLang="en" lang="en" className="arn-lang">{AR_UI.skipToEnglish}</Link>
            <Link href="/ar/contact" className="arn-btn">{AR_UI.contact}</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="arp-hero">
          <div className="arp-container">
            {!AR_PAGES_INDEXABLE && <span className="arp-review">{AR_UI.reviewBanner}</span>}
            <span className="arp-eyebrow">{page.eyebrow}</span>
            <h1 className="arp-h1">{page.h1}</h1>
            <p className="arp-lede">{page.lede}</p>
          </div>
        </section>
        <section className="arp-body">
          <div className="arp-container">
            <Blocks blocks={page.body} />
            <div className="arp-cta">
              <h2>{page.cta.heading}</h2>
              <p>{page.cta.text}</p>
              <Link href={page.cta.href} className="arn-btn arp-cta-btn">{page.cta.label}</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="arf">
        <div className="arp-container arf-inner">
          <span>{AR_UI.footer}</span>
          <Link href={page.enPath} hrefLang="en" lang="en">{AR_UI.skipToEnglish}</Link>
        </div>
      </footer>

      <style>{`
        .arn { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.96); backdrop-filter: blur(16px); border-bottom: 1px solid var(--line); }
        .arn-inner { max-width: 1280px; margin: 0 auto; padding: 12px clamp(16px, 4vw, 48px); display: flex; align-items: center; gap: 24px; }
        .arn-logo { display: inline-flex; flex-shrink: 0; }
        .arn-links { display: flex; gap: 20px; flex: 1; overflow-x: auto; scrollbar-width: none; }
        .arn-links::-webkit-scrollbar { display: none; }
        .arn-links a { font-size: 14.5px; color: var(--muted); white-space: nowrap; }
        .arn-links a:hover, .arn-links a[aria-current="page"] { color: var(--ink); }
        .arn-cta { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .arn-lang { font-size: 13px; color: var(--muted); font-family: var(--font-geist), system-ui, sans-serif !important; }
        .arn-btn { display: inline-flex; align-items: center; background: #1B1A68; color: #fff; font-weight: 600; padding: 10px 18px; border-radius: 999px; font-size: 14px; }
        .arn-btn:hover { background: #14136B; }
        @media (max-width: 860px) { .arn-inner { flex-wrap: wrap; } .arn-links { order: 3; width: 100%; flex: none; padding-bottom: 4px; } .arn-cta { margin-inline-start: auto; } }
        .arp-container { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 4vw, 48px); }
        .arp-hero { padding: 72px 0 56px; border-bottom: 1px solid var(--line); background: #fff; }
        .arp-review { display: inline-block; margin-bottom: 18px; padding: 4px 12px; border-radius: 4px; background: #FEF3C7; color: #92400E; font-size: 13px; }
        .arp-eyebrow { display: block; font-size: 15px; color: rgba(27,26,104,.5); margin-bottom: 18px; }
        .arp-h1 { font-size: clamp(32px, 4.6vw, 60px); line-height: 1.2; font-weight: 700; color: var(--ink); max-width: 20ch; }
        .arp-lede { font-size: clamp(16px, 1.3vw, 19px); color: var(--muted); max-width: 62ch; line-height: 1.9; margin-top: 22px; }
        .arp-body { padding: 56px 0 96px; }
        .arp-body .ct-body { line-height: 1.95; }
        .arp-cta { margin-top: 64px; padding-top: 40px; border-top: 1px solid var(--line); max-width: 720px; }
        .arp-cta h2 { font-size: 26px; font-weight: 700; color: var(--ink); }
        .arp-cta p { margin-top: 10px; color: var(--muted); line-height: 1.9; }
        .arp-cta-btn { margin-top: 22px; border-radius: 8px; padding: 13px 24px; }
        .arf { border-top: 1px solid var(--line); background: var(--paper-2); padding: 28px 0; font-size: 13px; color: var(--muted); }
        .arf-inner { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
      `}</style>
    </>
  );
}
