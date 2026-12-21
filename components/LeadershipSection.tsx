import Image from "next/image";
import Link from "next/link";
import { TEAM } from "@/lib/team";

// Shared by /about and /team so the leadership roster is defined once (lib/team.ts).
export default function LeadershipSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const [lead, ...rest] = TEAM;

  return (
    <section style={{ padding: "120px 0", borderBottom: "1px solid var(--ink-line)" }}>
      <div className="ajil-container">
        <div className="section-head-grid" style={{ marginBottom: 64 }}>
          <div>
            <div className="ab-section-tag">Leadership</div>
            <Heading className="ab-h2" style={{ marginTop: 18 }}>
              The people<br /><span className="ab-accent">accountable</span>.
            </Heading>
          </div>
          <p className="lede">
            A senior team with operating experience across logistics, retail, technology and capital
            markets in the GCC. Named, accountable, and reachable.
          </p>
        </div>

        {lead.profilePath && (
          <Link href={lead.profilePath} className="ab-ceo-card">
            {lead.photo && (
              <div className="ab-ceo-photo-wrap">
                <Image src={lead.photo} alt={lead.name} fill style={{ objectFit: "cover", objectPosition: "center top" }} />
              </div>
            )}
            <div className="ab-ceo-body">
              <div className="ab-ceo-tag">{lead.role}</div>
              <h3 className="ab-ceo-name">{lead.name}</h3>
              <p className="ab-ceo-bio">{lead.summary}</p>
              <div className="ab-ceo-track">
                {lead.highlights?.map((t) => (
                  <span key={t} className="ab-ceo-chip">{t}</span>
                ))}
              </div>
              <div className="ab-ceo-link">
                View full profile
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </div>
            </div>
          </Link>
        )}

        <div className="leadership-grid" style={{ marginTop: 16 }}>
          {rest.map((l) => (
            <div key={l.name} style={{ display: "flex", alignItems: "center", gap: 16, padding: 24, border: "1px solid var(--ink-line)", borderRadius: 8 }}>
              <div style={{ width: 44, height: 44, borderRadius: 8, background: "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, flexShrink: 0, fontFamily: "var(--font-geist-mono),monospace", letterSpacing: "0.05em" }}>
                {l.initials}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 4 }}>{l.name}</h3>
                <div style={{ fontFamily: "var(--font-instrument), serif", fontStyle: "italic", fontWeight: 400, fontSize: 14, color: "var(--muted)", letterSpacing: ".01em" }}>{l.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .ab-ceo-card { display: flex; gap: 0; border: 1px solid var(--ink-line); border-radius: 10px; overflow: hidden; background: #fff; transition: border-color .2s ease; text-decoration: none; color: inherit; }
        .ab-ceo-card:hover { border-color: rgba(27,26,104,.3); }
        .ab-ceo-photo-wrap { position: relative; width: 220px; flex-shrink: 0; min-height: 280px; background: var(--paper-2); }
        .ab-ceo-body { padding: 36px 40px; display: flex; flex-direction: column; justify-content: center; gap: 0; }
        .ab-ceo-tag { font-family: var(--font-instrument), serif; font-style: italic; font-weight: 400; font-size: 14px; color: rgba(27,26,104,.42); letter-spacing: .01em; margin-bottom: 10px; }
        .ab-ceo-name { font-size: clamp(22px, 2.5vw, 32px); font-weight: 700; letter-spacing: -.03em; color: var(--ink); margin-bottom: 12px; line-height: 1.1; }
        .ab-ceo-bio { font-size: 15px; color: var(--muted); line-height: 1.65; max-width: 48ch; margin-bottom: 20px; }
        .ab-ceo-track { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
        .ab-ceo-chip { font-family: var(--font-geist-mono),monospace; font-size: 10px; padding: 3px 10px; border-radius: 4px; border: 1px solid var(--ink-line); color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
        .ab-ceo-link { display: inline-flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 400; font-family: var(--font-instrument), serif; font-style: italic; color: #2D2BE0; }
        .leadership-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 16px; }
        @media (max-width: 640px) { .ab-ceo-card { flex-direction: column; } .ab-ceo-photo-wrap { width: 100%; min-height: 240px; } .ab-ceo-body { padding: 28px 24px; } }
        @media (max-width: 880px) { .leadership-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
