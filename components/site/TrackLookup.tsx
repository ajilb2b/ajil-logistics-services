"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";

// Live tracking through /api/track (proxies the WMS), shown in the site's card style.

const STEPS = [
  { key: "order_received", label: "Order received", sub: "We have your order details" },
  { key: "received", label: "At our facility", sub: "Your parcel is in our facility" },
  { key: "processing", label: "Processing", sub: "Sorted and prepared for dispatch" },
  { key: "ready_for_delivery", label: "Ready for delivery", sub: "Waiting for a rider to collect it" },
  { key: "picked_up", label: "Picked up", sub: "A rider has collected your parcel" },
  { key: "out_for_delivery", label: "Out for delivery", sub: "Your rider is on the way" },
  { key: "delivered", label: "Delivered", sub: "Photo and signature saved" },
];
const EXCEPTIONS: Record<string, { label: string; desc: string }> = {
  failed: { label: "Delivery failed", desc: "We could not complete this delivery. We will retry, or reach out to arrange redelivery." },
  returned: { label: "Returned to sender", desc: "This parcel is on its way back to the sender." },
  exception: { label: "On hold", desc: "There is an issue with this shipment. Message support for details." },
  cancelled: { label: "Cancelled", desc: "This order was cancelled." },
};

type Delivery = {
  tracking_number: string;
  status: string;
  recipient_area?: string;
  estimated_delivery?: string;
  brand_name?: string;
  events?: { label: string; timestamp: string; note?: string }[];
};
type Result = { found: boolean; delivery?: Delivery };

const TIMEOUT_MS = 10_000;
const fmt = (ts: string) =>
  new Date(ts).toLocaleString("en-GB", { timeZone: "Asia/Qatar", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** /track?id=AJL-123 (links in delivery SMS and emails) opens straight to the result. */
export default function TrackLookup() {
  return (
    <Suspense fallback={<Lookup />}>
      <LookupFromQuery />
    </Suspense>
  );
}

function LookupFromQuery() {
  const id = useSearchParams().get("id") ?? undefined;
  return <Lookup key={id ?? ""} initialId={id} />;
}

function Lookup({ initialId }: { initialId?: string }) {
  const [q, setQ] = useState(initialId?.toUpperCase() ?? "");
  const [loading, setLoading] = useState(!!initialId);
  const [result, setResult] = useState<Result | null>(null);
  const [failed, setFailed] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const inflight = useRef<AbortController | null>(null);

  async function search(raw: string) {
    const id = raw.trim().toUpperCase();
    if (!id) { input.current?.focus(); return; }
    inflight.current?.abort();
    const ctl = new AbortController();
    inflight.current = ctl;
    const timer = window.setTimeout(() => ctl.abort(), TIMEOUT_MS);
    setLoading(true); setFailed(false);
    try {
      const res = await fetch(`/api/track?id=${encodeURIComponent(id)}`, { signal: ctl.signal });
      if (!res.ok && res.status !== 404) throw new Error(String(res.status));
      setResult((await res.json()) as Result);
    } catch {
      if (!ctl.signal.aborted || inflight.current === ctl) { setResult(null); setFailed(true); }
    } finally {
      clearTimeout(timer);
      if (inflight.current === ctl) setLoading(false);
    }
  }

  useEffect(() => {
    // Start after mount; the button already shows "Checking…" from the initial state.
    if (initialId) void Promise.resolve().then(() => search(initialId));
    return () => inflight.current?.abort();
    // Runs once per mounted id; the parent remounts this component when ?id= changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: FormEvent) => { e.preventDefault(); void search(q); };
  const d = result?.delivery;
  const at = d ? STEPS.findIndex((s) => s.key === d.status) : -1;
  const exc = d ? EXCEPTIONS[d.status] : undefined;

  return (
    <>
      <form className="tk-f card rv" onSubmit={onSubmit} role="search">
        <input
          ref={input}
          type="text"
          id="tn"
          aria-label="Tracking number"
          placeholder="AJL-00000"
          autoComplete="off"
          spellCheck={false}
          value={q}
          onChange={(e) => setQ(e.target.value.toUpperCase())}
        />
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Checking…" : "Track delivery"}
        </button>
      </form>

      {/* display:contents: no grid gap while empty; a result card joins the page grid like the others. */}
      <div aria-live="polite" style={{ display: "contents" }}>
        {failed && (
          <div className="card cd">
            <p className="lb">Could not check</p>
            <p>Tracking did not answer in time. Try again in a moment, or message us on WhatsApp with your number.</p>
          </div>
        )}
        {result && !d && !failed && (
          <div className="card cd">
            <p className="lb">Not found</p>
            <h3>We could not find that number</h3>
            <p>Check the number in your confirmation message. New orders can take a few minutes to appear.</p>
          </div>
        )}
        {d && (
          <div className="card cd">
            <p className="lb">{d.brand_name ? `${d.brand_name} · ` : ""}{d.tracking_number}</p>
            <h3>{exc ? exc.label : at >= 0 ? STEPS[at].label : d.status}</h3>
            <p>
              {exc ? exc.desc : at >= 0 ? STEPS[at].sub : ""}
              {d.recipient_area ? ` · ${d.recipient_area}` : ""}
              {d.estimated_delivery && d.status !== "delivered" ? ` · Estimated ${fmt(d.estimated_delivery)}` : ""}
            </p>
            {!exc && (
              <ol className="cl">
                {STEPS.map((s, i) => (
                  <li key={s.key} style={{ opacity: i <= at ? 1 : 0.4 }}>
                    {s.label}
                  </li>
                ))}
              </ol>
            )}
            {d.events && d.events.length > 0 && (
              <dl className="fx">
                {[...d.events].reverse().map((ev, i) => (
                  <div key={`${ev.timestamp}-${i}`}>
                    <dt>{fmt(ev.timestamp)}</dt>
                    <dd>
                      {ev.label}
                      {ev.note && <small>{ev.note}</small>}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>
    </>
  );
}
