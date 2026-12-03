// Visible FAQ copy and FAQPage JSON-LD come from the same arrays, so the markup can never
// drift from what users see (Google treats mismatched FAQ schema as spam).

import { COMPANY, LIVE_MARKETS, LIVE_MARKETS_LABEL, MARKETS, TOTAL_HUBS } from "./company";
import { SHOW_DRAFTS } from "./content/visibility";

export type Faq = { q: string; a: string };

export const SERVICES_FAQ: Faq[] = [
  {
    q: "What is the difference between On-Demand and Dedicated Logistics?",
    a: "On-Demand Logistics uses Ajil's shared rider, vehicle and warehouse network on a pay-per-delivery basis, ideal for variable volumes and seasonal peaks. Dedicated Logistics is a ringfenced operation running exclusively for your business, with branded riders, a reserved fleet and a dedicated warehouse footprint.",
  },
  {
    q: "Does Ajil operate its own riders and vehicles?",
    a: "Yes. All Ajil riders are directly employed, not gig workers or sub-contractors. Every vehicle is managed by a dedicated fleet operations team. This is how Ajil Logistics Services can offer guaranteed SLAs across Qatar and UAE.",
  },
  {
    q: "Which GCC markets does Ajil operate in?",
    a: "Ajil Logistics Services operates in Qatar and UAE. Both markets are managed from the Doha operations centre, with local logistics hubs and dedicated teams in each country.",
  },
  {
    q: "Can we start with one service model and switch to another later?",
    a: "Yes. All four service models sit under a single Ajil master agreement. Most clients start with On-Demand to validate the network and migrate to Dedicated or Fully Managed as volumes grow. No new procurement process is required.",
  },
  {
    q: "Is the Ajil platform included in every service model?",
    a: "Yes. All four service models include full platform access: Ajil Dispatch (TMS and route optimization), the rider app, customer tracking, the live operations dashboard and API integrations. You never pay separately for software when using an Ajil service model.",
  },
];

export const DISPATCH_SERVICE_FAQ: Faq[] = [
  {
    q: "What is Ajil's dispatch service?",
    a: "Ajil's dispatch service is a 24/7 command centre that plans, monitors and optimises delivery routes across your fleet using stacking logic, live re-routing and local intelligence. The operation runs from Doha with senior dispatchers managing every active route across Qatar and UAE.",
  },
  {
    q: "How does route optimization reduce cost per drop?",
    a: "Stacking logic bundles multiple deliveries onto a single route based on time windows, vehicle capacity and SLA priority. In live deployments, Ajil's optimization engine has reduced cost per drop by up to 34% and cut route time by up to 28% versus unoptimised dispatch plans.",
  },
  {
    q: "What is order stacking logic in logistics?",
    a: "Order stacking is the process of combining multiple customer deliveries into a single optimised route. The Ajil engine considers time windows, vehicle capacity, geographic clustering and SLA risk to determine the optimal stack, typically reducing empty kilometres by over 30% versus separate single-delivery routes.",
  },
  {
    q: "Does Ajil's dispatch cover Ramadan and public holiday scheduling?",
    a: "Yes. Local intelligence is built into the routing engine for Qatar and UAE: prayer time windows, Ramadan schedule shifts, school zones, public holiday road patterns and gated compound access rules.",
  },
  {
    q: "Can I use Ajil's dispatch service with my own riders?",
    a: "Yes. Ajil dispatch integrates with your existing fleet via API. The dispatch platform can plan and monitor third-party and in-house fleets alongside Ajil riders, with a unified live dashboard showing all active routes and SLA status.",
  },
];

export const DEDICATED_FAQ: Faq[] = [
  {
    q: "What is Ajil Dedicated Logistics?",
    a: "Ajil Dedicated Logistics is a ringfenced delivery operation that runs exclusively for your business. Ajil designs the network, sources the warehouse and dark store footprint, hires and manages the riders, and operates a branded delivery arm under your name, with a named General Manager accountable to your SLAs.",
  },
  {
    q: "What is a dark store in logistics?",
    a: "A dark store is a fulfilment hub closed to the public and optimised for rapid picking and dispatch. Ajil operates dark stores as micro-fulfilment nodes in high-density catchments, enabling 15-minute delivery SLAs for grocery, pharmacy and quick-commerce operators across Qatar and UAE.",
  },
  {
    q: "How long does it take to set up a dedicated logistics operation?",
    a: "A standard dedicated deployment covers network design, hub and dark store procurement, rider hiring and go-live. It takes 8 to 12 weeks depending on geographic footprint and vehicle mix required.",
  },
  {
    q: "Who is accountable for the dedicated operation?",
    a: "A named Ajil General Manager owns the entire dedicated operation, supported by a dedicated operations and technology team. You have a single escalation path, a single contract and monthly SLA review sessions with Ajil senior leadership.",
  },
  {
    q: "Can Ajil white-label the operation under our brand?",
    a: "Yes. The entire operation is white-labelled to your identity: riders wear your uniform, vehicles carry your livery, customer notifications are sent in your tone of voice, and all customer-facing touchpoints (tracking pages, SMS, email) are branded to your company.",
  },
];

export const DISPATCH_SOFTWARE_FAQ: Faq[] = [
  {
    q: "Can Ajil Dispatch work with my existing rider app?",
    a: "Yes. Ajil Dispatch is API-first. Most operators run it alongside their own rider app via our open API and webhook system. We provide reference integrations for the most common workflows (job assignment, status updates, proof of delivery), and our solutions engineering team supports go-live.",
  },
  {
    q: "Is the data stored locally in the GCC?",
    a: "Yes. Production data is stored in regional cloud infrastructure (UAE and Bahrain regions) with active-passive failover. Enterprise customers can opt for dedicated infrastructure with country-specific data residency. SOC 2 Type II report available under NDA.",
  },
  {
    q: "How does the 14-day trial work?",
    a: "A full Growth-tier sandbox provisioned within 24 hours, with sample data and white-label theming applied to your brand. We provide a 30-minute kickoff session and a dedicated solutions engineer for the trial period. No credit card required.",
  },
  {
    q: "Can I white-label Ajil Dispatch for resale?",
    a: "Yes, that's what the Enterprise tier is built for. 3PLs and aggregators in the region resell Ajil Dispatch under their own brand to their carrier partners. Revenue share or fixed-fee licensing models available.",
  },
  {
    q: "What happens if I exceed my tier's dispatch volume?",
    a: "Overage is billed at QAR 0.30 per additional dispatch on Starter and Growth tiers. We notify you when usage trends exceed 85% of your tier and recommend an upgrade with no service interruption.",
  },
];
// Answers built only from facts in lib/company.ts so they stay in sync with the rest of the site.
export const COMPANY_FAQ: Faq[] = [
  {
    q: "What is Ajil Logistics Services?",
    a: `${COMPANY.name} is a ${COMPANY.foundingCity}-based logistics company founded in ${COMPANY.foundingYear}. It provides last-mile delivery, dispatch and route optimization software, dedicated fleets and fully managed logistics for e-commerce, grocery, quick-commerce and restaurant brands in ${LIVE_MARKETS_LABEL}.`,
  },
  {
    q: "Where does Ajil operate?",
    a: `Ajil runs live operations in ${LIVE_MARKETS_LABEL}, with ${TOTAL_HUBS} logistics hubs: ${LIVE_MARKETS.map((m) => `${m.hubs} in ${m.inSentence} (${m.cities.join(", ")})`).join(" and ")}. All routes are planned and monitored from a 24/7 command centre in Doha.`,
  },
  {
    q: "Are Ajil riders employees or gig workers?",
    a: `Ajil's ${COMPANY.riders} riders are on Ajil's payroll, trained, insured and managed by a dedicated fleet operations team. They are not gig workers or sub-contractors.`,
  },
  {
    q: "How do I get a quote or talk to sales?",
    a: `Contact the sales team at ${COMPANY.email.sales} or ${COMPANY.phoneDisplay.sales}, or use the contact form on ajilb2b.com/contact. The team replies within one business day.`,
  },
  {
    q: "How can I track an Ajil delivery?",
    a: "Enter your tracking number at ajilb2b.com/track to see live delivery status from pickup to proof of delivery.",
  },
  {
    q: "How do I become an Ajil rider or driver?",
    a: "Apply at ajilb2b.com/driver-application. Ajil hires bike, car and van riders with weekly payouts, performance bonuses, health insurance and visa support.",
  },
];

const QA = MARKETS.find((m) => m.code === "QA");

// Draft: shown only on preview deploys until the Ajil team fills every [Confirm: ...] marker.
// Set QATAR_FAQ_READY to true once the answers are final; the group then goes live with schema.
const QATAR_FAQ_READY = false;

export const QATAR_FAQ: Faq[] = [
  {
    q: "How much does delivery cost per order in Qatar?",
    a: "The price per delivery depends on the service model, daily volume, delivery zones and the delivery window you need. On-demand deliveries are priced per drop; a dedicated fleet is priced per rider or vehicle per month. Ajil quotes after reviewing your volumes and zones. [Confirm: publish a starting price or a typical range per drop and per rider-month.]",
  },
  {
    q: "Which areas of Qatar does Ajil deliver to?",
    a: `Ajil runs ${QA?.hubs ?? 0} logistics hubs in Qatar, covering ${QA?.cities.join(", ")} and the surrounding catchments. Every route is planned and monitored from the 24/7 command centre in Doha. [Confirm: full service area, e.g. Al Rayyan, Al Khor, Umm Salal, Mesaieed, and any areas not covered.]`,
  },
  {
    q: "Is there a minimum order volume to work with Ajil?",
    a: "On-demand delivery suits variable and smaller volumes because you pay per delivery. A dedicated fleet makes sense once your volume is steady enough to keep riders busy for full shifts. [Confirm: minimum daily orders or minimum contract for each model.]",
  },
  {
    q: "Does Ajil handle cash on delivery in Qatar?",
    a: "[Confirm: whether Ajil collects cash on delivery, card-on-delivery options, how often collected cash is remitted to the merchant, and any fee.]",
  },
  {
    q: "How quickly can Ajil start delivering for my business?",
    a: "A dedicated operation with its own hubs and branded riders takes 8 to 12 weeks to set up. On-demand delivery on Ajil's shared network starts sooner. [Confirm: typical go-live time for on-demand and for rider outsourcing without new hubs.]",
  },
  {
    q: "Can Ajil deliver chilled or frozen goods?",
    a: "[Confirm: whether Ajil offers chilled and frozen delivery in Qatar, with which equipment (insulated bags, refrigerated vans, temperature logging) and for which models.]",
  },
];

export const FAQ_GROUPS: { id: string; title: string; href: string; items: Faq[] }[] = [
  { id: "company", title: "About Ajil", href: "/about", items: COMPANY_FAQ },
  ...(QATAR_FAQ_READY || SHOW_DRAFTS ? [{ id: "qatar", title: "Delivery in Qatar", href: "/qatar", items: QATAR_FAQ }] : []),
  { id: "service-models", title: "Service models", href: "/services", items: SERVICES_FAQ },
  { id: "managed-dispatch", title: "Managed dispatch & routing", href: "/dispatch", items: DISPATCH_SERVICE_FAQ },
  { id: "dedicated-logistics", title: "Dedicated logistics", href: "/dedicated", items: DEDICATED_FAQ },
  { id: "dispatch-software", title: "Ajil Dispatch software", href: "/products/dispatch", items: DISPATCH_SOFTWARE_FAQ },
];

export function faqPageSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
