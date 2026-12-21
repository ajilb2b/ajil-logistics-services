import { z } from "zod";

// Shared by the contact form (client) and /api/contact (server) so both validate the same way.
export const CONTACT_NEEDS = [
  "Last-mile delivery",
  "Dedicated logistics",
  "On-demand logistics",
  "Managed services",
  "Software as a service",
  "Product demo",
  "Partnership",
  "Press",
] as const;

export const CONTACT_VOLUMES = ["Under 500", "500 to 5,000", "5,000 to 20,000", "Over 20,000", "Not sure"] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export const contactSchema = z.object({
  need: z.enum(CONTACT_NEEDS),
  name: z.string().trim().min(2, "Tell us your name").max(120),
  company: z.string().trim().max(160).optional().default(""),
  contact: z
    .string()
    .trim()
    .max(160)
    .refine((v) => EMAIL.test(v) || PHONE.test(v), "Enter an email address or a phone number"),
  volume: z.enum(CONTACT_VOLUMES),
  notes: z.string().trim().max(4000).optional().default(""),
  // Honeypot: real people never see or fill this field. Accepted here so the route can drop bots quietly.
  website: z.string().max(500).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** The plain-text message used for WhatsApp, email and "copy" so every channel says the same thing. */
export function contactMessage(v: Partial<ContactInput>) {
  const lines =
    v.need === "Press"
      ? ["Hello Ajil, I have a press enquiry."]
      : ["Hello Ajil, I would like to talk to a logistics delivery expert.", `Interested in: ${v.need || "Not sure yet"}`, `Orders per month: ${v.volume ?? ""}`];
  const extra: [string, string | undefined][] = [["Name", v.name], ["Company", v.company], ["Contact", v.contact], ["Operation", v.notes]];
  for (const [k, val] of extra) if (val?.trim()) lines.push(`${k}: ${val.trim()}`);
  return lines.join("\n");
}
