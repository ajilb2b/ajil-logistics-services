import Link from "next/link";
import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

type Crumb = { name: string; href?: string };

// Page chrome shared by insights, industries and case studies.
export default function ContentShell({ crumbs, children }: { crumbs: Crumb[]; children: ReactNode }) {
  return (
    <>
      <Nav />
      <div className="cs-crumbs">
        <div className="cs-container">
          <Link href="/" className="cs-crumb-link">Home</Link>
          {crumbs.map((c) => (
            <span key={c.name}>
              <span className="cs-crumb-sep">/</span>
              {c.href ? <Link href={c.href} className="cs-crumb-link">{c.name}</Link> : <span style={{ color: "var(--text)" }}>{c.name}</span>}
            </span>
          ))}
        </div>
      </div>
      <main>{children}</main>
      <Footer />
      <style>{`
        .cs-container { max-width: 1440px; margin: 0 auto; padding: 0 clamp(24px, 6vw, 88px); }
        @media (max-width: 760px) { .cs-container { padding: 0 20px; } }
        .cs-crumbs { padding: 96px 0 20px; border-bottom: 1px solid var(--ink-line, var(--line)); font-family: var(--font-jetbrains), monospace; font-size: 11px; color: var(--text-muted); text-transform: uppercase; letter-spacing: .12em; }
        .cs-crumb-link { color: var(--text-muted); }
        .cs-crumb-link:hover { color: var(--text); }
        .cs-crumb-sep { margin: 0 10px; color: var(--text-faint); }
        .cs-hero { padding: 64px 0 56px; border-bottom: 1px solid var(--line); }
        .cs-tag { font-family: var(--font-instrument), serif; font-style: italic; font-size: 14px; color: rgba(27,26,104,.42); display: block; margin-bottom: 20px; }
        .cs-h1 { font-size: clamp(34px, 4.6vw, 64px); line-height: 1.02; letter-spacing: -.04em; font-weight: 600; color: var(--ink); max-width: 22ch; }
        .cs-h1 em { font-family: var(--font-instrument), serif; font-style: italic; font-weight: 400; color: #2D2BE0; }
        .cs-lead { font-size: clamp(15px, 1.2vw, 18px); color: var(--muted); max-width: 62ch; line-height: 1.7; margin-top: 24px; }
        .cs-meta { margin-top: 28px; font-family: var(--font-jetbrains), monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted-2); display: flex; flex-wrap: wrap; gap: 18px; }
        .cs-section { padding: 64px 0 96px; }
        .cs-summary { max-width: 720px; border: 1px solid var(--line-strong); border-radius: 10px; padding: 22px 26px; margin-bottom: 40px; background: var(--paper-2); }
        .cs-summary strong { display: block; font-family: var(--font-jetbrains), monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted-2); margin-bottom: 8px; font-weight: 500; }
        .cs-summary p { font-size: 16px; line-height: 1.7; color: var(--ink); }
        .cs-draft { display: inline-block; align-self: flex-start; margin-bottom: 18px; padding: 4px 10px; border-radius: 4px; background: #FEF3C7; color: #92400E; font-family: var(--font-jetbrains), monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; }
        .cs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
        .cs-card { display: flex; flex-direction: column; gap: 12px; padding: 28px; border: 1px solid var(--line-strong); border-radius: 10px; background: var(--paper); transition: border-color .2s ease, background .2s ease; }
        .cs-card:hover { border-color: rgba(27,26,104,.3); background: var(--paper-2); }
        .cs-card h2, .cs-card h3 { font-size: 20px; line-height: 1.25; letter-spacing: -.02em; font-weight: 600; color: var(--ink); }
        .cs-card p { font-size: 14px; line-height: 1.65; color: var(--muted); }
        .cs-card-meta { font-family: var(--font-jetbrains), monospace; font-size: 10.5px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted-2); margin-top: auto; }
        .cs-cta { margin-top: 64px; padding-top: 40px; border-top: 1px solid var(--line); max-width: 720px; }
        .cs-cta h2 { font-size: 26px; letter-spacing: -.03em; font-weight: 600; color: var(--ink); }
        .cs-cta p { margin-top: 10px; color: var(--muted); line-height: 1.7; }
        .cs-btn { display: inline-flex; align-items: center; gap: 8px; margin-top: 22px; background: #1B1A68; color: #fff; font-weight: 600; padding: 13px 22px; border-radius: 8px; font-size: 14.5px; }
        .cs-btn:hover { background: #14136B; }
      `}</style>
    </>
  );
}
