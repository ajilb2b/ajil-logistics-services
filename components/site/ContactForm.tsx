"use client";

import { Suspense, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CONTACT_NEEDS, CONTACT_VOLUMES, contactMessage, contactSchema, type ContactInput } from "@/lib/contact";

type Fields = Omit<ContactInput, "website"> & { website: string };
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; text: string };

const SALES_EMAIL = "sonam@ajilb2b.com";
const WHATSAPP = "97471510274";
const TIMEOUT_MS = 12_000;

const isNeed = (v: string | null): v is Fields["need"] => !!v && (CONTACT_NEEDS as readonly string[]).includes(v);

/** Links such as /contact?need=Press pre-select the topic. The static HTML carries the plain form. */
export default function ContactForm() {
  return (
    <Suspense fallback={<Form />}>
      <FormFromQuery />
    </Suspense>
  );
}

function FormFromQuery() {
  const need = useSearchParams().get("need");
  return <Form key={need ?? ""} initialNeed={isNeed(need) ? need : undefined} />;
}

/** The contact form from the prototype. Send message saves the enquiry; WhatsApp and copy stay as fallbacks. */
function Form({ initialNeed }: { initialNeed?: Fields["need"] }) {
  const [f, setF] = useState<Fields>({ need: initialNeed ?? "Last-mile delivery", name: "", company: "", contact: "", volume: "Under 500", notes: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [say, setSay] = useState("Send message goes straight to our sales desk, with everything filled in. We reply within a day.");

  const text = useMemo(() => contactMessage(f), [f]);
  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => { setF((p) => ({ ...p, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: "" })); };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const parsed = contactSchema.safeParse(f);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      setState({ kind: "idle" });
      return;
    }
    setState({ kind: "sending" });
    const ctl = new AbortController();
    const timer = window.setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data), signal: ctl.signal });
      if (res.ok) { setState({ kind: "sent" }); return; }
      const body = (await res.json().catch(() => null)) as { error?: { fields?: Record<string, string> } } | null;
      if (body?.error?.fields) setErrors(body.error.fields);
      setState({ kind: "error", text: "We could not send that. Try again, or use WhatsApp below." });
    } catch {
      setState({ kind: "error", text: "The connection dropped. Try again, or use WhatsApp below." });
    } finally {
      clearTimeout(timer);
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(text); setSay(`Copied. Paste it into an email to ${SALES_EMAIL}.`); }
    catch { setSay("Copying is blocked here. Use Send message or WhatsApp instead."); }
  }

  if (state.kind === "sent") {
    return (
      <div className="q card rv" role="status">
        <p className="lb">Message sent</p>
        <h3>Thanks, {f.name.split(" ")[0]}. We have your message.</h3>
        <p>Our sales desk replies within one business day. For anything urgent, WhatsApp is fastest.</p>
        <div className="send">
          <a className="btn alt" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`}>Talk to us on WhatsApp</a>
        </div>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <span className="sm" role="alert" style={{ color: "#C2410C" }}>{errors[k]}</span> : null);

  return (
    <form className="q card rv" id="qf" noValidate onSubmit={submit} aria-busy={state.kind === "sending"}>
      <fieldset>
        <legend className="lb">I&apos;m interested in</legend>
        <div className="seg">
          {CONTACT_NEEDS.map((n) => (
            <label key={n}>
              <input type="radio" name="need" value={n} checked={f.need === n} onChange={() => set("need", n)} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <label htmlFor="nm">
          <span className="lb">Your name</span>
          <input type="text" id="nm" name="nm" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} required />
          {err("name")}
        </label>
        <label htmlFor="co">
          <span className="lb">Company</span>
          <input type="text" id="co" name="co" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} />
        </label>
      </div>
      <div className="two">
        <label htmlFor="ce">
          <span className="lb">Email or phone</span>
          <input type="text" id="ce" name="ce" autoComplete="email" value={f.contact} onChange={(e) => set("contact", e.target.value)} aria-invalid={!!errors.contact} required />
          {err("contact")}
        </label>
        <label htmlFor="vol">
          <span className="lb">Orders per month</span>
          <select id="vol" name="vol" value={f.volume} onChange={(e) => set("volume", e.target.value as Fields["volume"])}>
            {CONTACT_VOLUMES.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
      </div>
      <label htmlFor="nt">
        <span className="lb">Your operation, in brief</span>
        <textarea id="nt" name="nt" placeholder="Areas, vehicle types, delivery windows" value={f.notes} onChange={(e) => set("notes", e.target.value)} />
      </label>
      <div className="send">
        <button className="btn" type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <a className="btn alt" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`}>Talk to us on WhatsApp</a>
        <button className="lk" type="button" onClick={copy}>Copy the message instead</button>
        <p className="sm" role="status">{state.kind === "error" ? state.text : say}</p>
      </div>
      <input type="text" name="website" value={f.website} onChange={(e) => set("website", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
    </form>
  );
}
