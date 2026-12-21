import { NextRequest } from "next/server";
import { contactSchema } from "@/lib/contact";
import { supabaseAdmin } from "@/lib/supabase-server";

const MAX_BODY_BYTES = 16_000;

export async function POST(request: NextRequest) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ error: { code: "PAYLOAD_TOO_LARGE" } }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: { code: "INVALID_JSON" } }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join("."), i.message]));
    return Response.json({ error: { code: "VALIDATION_FAILED", fields } }, { status: 422 });
  }
  const v = parsed.data;
  // A filled honeypot means a bot: answer as if it worked and store nothing.
  if (v.website) return Response.json({ ok: true }, { status: 200 });

  if (!supabaseAdmin) {
    console.error(JSON.stringify({ event: "contact.insert_failed", reason: "SUPABASE_SERVICE_ROLE_KEY not set" }));
    return Response.json({ error: { code: "UNAVAILABLE" } }, { status: 503 });
  }

  const { error } = await supabaseAdmin.from("contact_submissions").insert({
    full_name: v.name,
    company: v.company || null,
    contact: v.contact,
    need: v.need,
    volume: v.volume,
    message: v.notes || null,
    interests: [v.need],
    source: "website",
  });

  if (error) {
    console.error(JSON.stringify({ event: "contact.insert_failed", code: error.code, message: error.message }));
    return Response.json({ error: { code: "SAVE_FAILED" } }, { status: 500 });
  }
  return Response.json({ ok: true }, { status: 200 });
}
