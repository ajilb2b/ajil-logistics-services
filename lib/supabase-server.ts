import { createClient } from "@supabase/supabase-js";

// Server-side writes only (import from route handlers, never from client components). contact_submissions has RLS with no public policy, so inserts need the
// service-role key; it is read only here and never reaches the browser.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabaseAdmin = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
