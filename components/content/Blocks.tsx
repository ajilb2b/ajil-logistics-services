import Link from "next/link";
import type { ReactNode } from "react";
import type { Block } from "@/lib/content/types";

// Only [label](/internal-path) is recognised; everything else renders as plain text.
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      <Link key={i} href={m[2]} className="ct-link">
        {m[1]}
      </Link>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="ct-body">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}><RichText text={b.text} /></p>;
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "ul":
            return <ul key={i}>{b.items.map((t, j) => <li key={j}><RichText text={t} /></li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t, j) => <li key={j}><RichText text={t} /></li>)}</ol>;
          case "callout":
            return <aside key={i} className="ct-callout"><RichText text={b.text} /></aside>;
          case "table":
            return (
              <div key={i} className="ct-table-wrap">
                <table>
                  {b.caption && <caption>{b.caption}</caption>}
                  <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row"><RichText text={c} /></th> : <td key={k}><RichText text={c} /></td>))}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
      <style>{`
        .ct-body { max-width: 720px; font-size: 17px; line-height: 1.75; color: var(--text-soft, #546078); }
        .ct-body > * + * { margin-top: 20px; }
        .ct-body h2 { font-size: clamp(24px, 2.6vw, 32px); line-height: 1.15; letter-spacing: -.03em; font-weight: 600; color: var(--ink); margin-top: 56px; }
        .ct-body h3 { font-size: 20px; line-height: 1.3; letter-spacing: -.02em; font-weight: 600; color: var(--ink); margin-top: 36px; }
        .ct-body ul, .ct-body ol { padding-inline-start: 22px; }
        .ct-body ul { list-style: disc; }
        .ct-body ol { list-style: decimal; }
        .ct-body li + li { margin-top: 8px; }
        .ct-body li::marker { color: #2D2BE0; }
        .ct-link { color: #2D2BE0; text-decoration: underline; text-underline-offset: 3px; }
        .ct-callout { border-inline-start: 3px solid #2D2BE0; background: var(--violet-soft, #EEF0FF); padding: 18px 22px; border-start-end-radius: 8px; border-end-end-radius: 8px; color: var(--ink); }
        .ct-table-wrap { overflow-x: auto; border: 1px solid var(--line-strong); border-radius: 10px; }
        .ct-body table { width: 100%; border-collapse: collapse; font-size: 14.5px; line-height: 1.55; }
        .ct-body caption { text-align: start; padding: 14px 16px 0; font-weight: 600; color: var(--ink); }
        .ct-body th, .ct-body td { padding: 12px 16px; text-align: start; vertical-align: top; border-bottom: 1px solid var(--line); }
        .ct-body thead th { font-family: var(--font-geist-mono), monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted-2); font-weight: 500; background: var(--paper-2); }
        .ct-body tbody th { color: var(--ink); font-weight: 600; }
        .ct-body tbody tr:last-child th, .ct-body tbody tr:last-child td { border-bottom: none; }
      `}</style>
    </div>
  );
}
