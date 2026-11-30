import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { FAQ_GROUPS, faqPageSchema } from "@/lib/faqs";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "Logistics FAQ: Delivery, Dispatch & 3PL Questions",
  description: "Answers about Ajil's last-mile delivery, dispatch software, dedicated fleets, pricing, markets and rider jobs in Qatar and UAE.",
});

const allFaqs = FAQ_GROUPS.flatMap((g) => g.items);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[faqPageSchema(allFaqs), breadcrumbSchema([{ name: "FAQ", path: "/faq" }])]} />
      <Nav />

      <header className="fq-hero">
        <div className="fq-container">
          <span className="fq-tag">FAQ</span>
          <h1 className="fq-h1">
            Questions operators <em>ask us</em>.
          </h1>
          <p className="fq-lead">
            Straight answers about how Ajil works: our service models, dispatch software, dedicated
            fleets, where we operate and how to get started.
          </p>
          <nav aria-label="FAQ topics" className="fq-toc">
            {FAQ_GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="fq-toc-link">{g.title}</a>
            ))}
          </nav>
        </div>
      </header>

      {FAQ_GROUPS.map((g, i) => (
        <section key={g.id} id={g.id} className="fq-section" style={{ background: i % 2 ? "var(--paper-2)" : "var(--paper)" }}>
          <div className="fq-container">
            <h2 className="fq-h2">{g.title}</h2>
            <div className="fq-list">
              {g.items.map((item) => (
                <div key={item.q} className="fq-item">
                  <h3 className="fq-q">{item.q}</h3>
                  <p className="fq-a">{item.a}</p>
                </div>
              ))}
            </div>
            <Link href={g.href} className="fq-more">
              More on {g.title.toLowerCase()}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </section>
      ))}

      <Footer />

      <style>{`
        .fq-container { max-width: 1440px; margin: 0 auto; padding: 0 clamp(24px, 6vw, 88px); }
        @media (max-width: 760px) { .fq-container { padding: 0 20px; } }
        .fq-hero { padding: 160px 0 72px; background: #fff; border-bottom: 1px solid var(--line); }
        .fq-tag { font-family: var(--font-instrument), serif; font-style: italic; font-size: 14px; color: rgba(27,26,104,.42); display: block; margin-bottom: 24px; }
        .fq-h1 { font-size: clamp(38px, 5vw, 72px); line-height: 1; letter-spacing: -.04em; font-weight: 600; color: var(--ink); margin: 0 0 28px; }
        .fq-h1 em { font-family: var(--font-instrument), serif; font-style: italic; font-weight: 400; color: #2D2BE0; }
        .fq-lead { font-size: clamp(15px, 1.2vw, 18px); color: var(--muted); max-width: 58ch; line-height: 1.7; }
        .fq-toc { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 36px; }
        .fq-toc-link { font-family: var(--font-jetbrains), monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line-strong); color: var(--ink); transition: background .2s ease; }
        .fq-toc-link:hover { background: var(--paper-3); }
        .fq-section { padding: 88px 0; border-bottom: 1px solid var(--line); scroll-margin-top: 80px; }
        .fq-h2 { font-size: clamp(26px, 3vw, 40px); line-height: 1.05; letter-spacing: -.035em; font-weight: 600; color: var(--ink); }
        .fq-list { display: flex; flex-direction: column; border-top: 1px solid var(--line); max-width: 820px; margin-top: 36px; }
        .fq-item { padding: 28px 0; border-bottom: 1px solid var(--line); }
        .fq-q { font-size: 17px; font-weight: 500; letter-spacing: -.02em; color: var(--ink); margin-bottom: 10px; line-height: 1.35; }
        .fq-a { font-size: 14px; color: var(--muted); line-height: 1.7; max-width: 72ch; }
        .fq-more { display: inline-flex; align-items: center; gap: 6px; margin-top: 28px; font-family: var(--font-instrument), serif; font-style: italic; font-size: 16px; color: #2D2BE0; }
      `}</style>
    </>
  );
}
