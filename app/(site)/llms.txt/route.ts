import { COMPANY, LIVE_MARKETS, LIVE_MARKETS_LABEL, TOTAL_HUBS } from "@/lib/company";
import { publishedServicePages } from "@/lib/content/service-pages";
import { absoluteUrl } from "@/lib/site";

// llms.txt (llmstxt.org): a plain-markdown map of the site for AI assistants and answer
// engines. Built from lib/company.ts so it never contradicts the pages.
export const dynamic = "force-static";

const link = (title: string, path: string, note: string) => `- [${title}](${absoluteUrl(path)}): ${note}`;

const body = `# ${COMPANY.name}

> ${COMPANY.name} (Ajil) is a ${COMPANY.foundingCity}-based logistics company founded in ${COMPANY.foundingYear}. It provides last-mile delivery, dispatch and route optimization software, dedicated fleets and fully managed logistics for modern commerce in ${LIVE_MARKETS_LABEL}.

Key facts:
- Legal name: ${COMPANY.legalName}, Qatar CR ${COMPANY.crNumber}
- Headquarters: ${COMPANY.address.street}, ${COMPANY.address.city}, ${COMPANY.address.country}
- Live markets: ${LIVE_MARKETS.map((m) => `${m.name} (${m.cities.join(", ")})`).join("; ")}
- Logistics hubs: ${TOTAL_HUBS}
- Riders: ${COMPANY.riders}, directly employed (not gig workers)
- Operations: 24/7 dispatch command centre in Doha
- Contact: ${COMPANY.phoneDisplay.main}, ${COMPANY.email.general}; sales ${COMPANY.email.sales}

## Services
${link("Service models", "/services", "four ways to work with Ajil: software licence, on-demand network, dedicated, fully managed")}
${link("Dedicated logistics", "/services?tab=dedicated#s-deck", "ringfenced fleet, branded riders, dark stores and a named GM")}
${link("Managed dispatch & route optimization", "/dispatch", "24/7 dispatch run by Ajil's Doha command centre")}

## Products
${link("Products overview", "/products", "dispatch console, rider app, customer tracking, WMS and control tower")}
${link("Ajil Dispatch", "/products/dispatch", "delivery management software with pricing tiers and a 14-day trial")}

## Markets
${LIVE_MARKETS.map((m) => link(m.name, `/${m.slug}`, `coverage zones and services in ${m.name}`)).join("\n")}
${publishedServicePages().map((p) => link(p.h1, p.path, p.description)).join("\n")}

## Company
${link("About", "/about", "history, operating model and leadership")}
${link("Leadership team", "/team", "named leaders and roles")}
${link("FAQ", "/faq", "answers about services, software, markets and jobs")}
${link("Trust & security", "/why#s-trust", "encryption, access control and uptime commitments")}
${link("Contact", "/contact", "sales and partnership enquiries")}

## Optional
${link("Rider and driver jobs", "/join", "work with Ajil as a rider or driver")}
${link("Careers", "/join#s-careers", "operations, technology and commercial roles")}
${link("Partner programme", "/join#s-partners", "resellers, technology partners and operators")}
${link("Track a delivery", "/track", "live delivery tracking")}
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
