// Draft-only box listing facts the Ajil team must confirm before a page can be published.
export default function ReviewNotes({ notes }: { notes: string[] }) {
  return (
    <aside className="rn-box" aria-label="Facts to confirm before publishing">
      <strong>To confirm before publishing</strong>
      <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <style>{`
        .rn-box { max-width: 720px; margin-bottom: 40px; padding: 18px 22px; border: 1px solid #F59E0B; border-radius: 10px; background: #FFFBEB; color: #78350F; font-size: 14.5px; line-height: 1.6; }
        .rn-box strong { display: block; font-family: var(--font-geist-mono), monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
        .rn-box ul { list-style: disc; padding-inline-start: 20px; }
        .rn-box li + li { margin-top: 6px; }
      `}</style>
    </aside>
  );
}
