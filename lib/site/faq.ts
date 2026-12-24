// Questions shown on /faq. The FAQPage schema is built from this same list so it always matches the page.
export type SiteFaq = { group: string; q: string; a: string };

export const SITE_FAQS: SiteFaq[] = [
  { group: "ajil", q: "What is Ajil Logistics Services?", a: "Ajil runs last-mile delivery, dispatch software, dedicated fleets and managed logistics in Qatar. Founded in Doha in 2023." },
  { group: "ajil", q: "Where does Ajil operate?", a: "Our operations are in Qatar: four hubs, with routes planned from a 24/7 command centre in Doha." },
  { group: "ajil", q: "Are Ajil riders employees or gig workers?", a: "Riders are on Ajil's payroll and are trained, insured and managed by our own operations team, not contracted as gig workers." },
  { group: "ajil", q: "How do I get a quote or talk to sales?", a: "Contact the sales team by email, phone or the contact form. We reply within one business day." },
  { group: "ajil", q: "How can I track an Ajil delivery?", a: "Enter your tracking number on the tracking page to see live status through to proof of delivery." },
  { group: "ajil", q: "How do I become an Ajil rider or driver?", a: "Apply by WhatsApp or through the driver application form. Benefits include weekly pay, performance bonuses, health insurance and visa support." },
  { group: "qatar", q: "What is last-mile delivery?", a: "Last-mile delivery is the final leg of an order, from your store, kitchen or warehouse to the customer's door. Ajil runs that leg for brands in Qatar with its own riders, drivers and dispatch software." },
  { group: "qatar", q: "Do you offer same-day and express delivery in Doha?", a: "Yes. Same-day delivery covers Doha, Lusail, Al Wakra and Al Khor, and express orders reach the customer in 60 to 90 minutes. Scheduled slots and chilled delivery are available too." },
  { group: "qatar", q: "How much does delivery cost per order in Qatar?", a: "Pricing depends on service model, volume, zones and delivery window. On-demand is priced per drop and dedicated fleets per reserved capacity. Quotes usually come within one business day." },
  { group: "qatar", q: "Which areas of Qatar does Ajil deliver to?", a: "Doha, Lusail, Al Wakra, Al Khor and nearby areas. Coverage is confirmed per zone once you share addresses." },
  { group: "qatar", q: "Is there a minimum order volume to work with Ajil?", a: "There is no strict minimum. On-demand suits smaller or variable volumes, while dedicated fleets suit steady volume. We recommend the cheaper option for your pattern." },
  { group: "models", q: "Does Ajil offer fulfilment and storage?", a: "Yes. With on-demand logistics you can store your stock with us, and we pick, pack and deliver your orders from it." },
  { group: "qatar", q: "How quickly can Ajil start delivering for my business?", a: "Dedicated setups take 8 to 12 weeks. On-demand starts much sooner because it uses the existing shared network." },
  { group: "models", q: "We have no app or website. Can Ajil build one?", a: "Yes. Under managed services Ajil designs and builds your customer app and website in your own brand, connects them to your POS, ERP and payments, and delivers the orders with its own fleet." },
  { group: "models", q: "Can we start with one service model and switch to another later?", a: "Yes. All four models fall under one master agreement, so you can move between them without new procurement." },
  { group: "models", q: "Is the Ajil platform included in every service model?", a: "Yes. Dispatch, the rider app, tracking, dashboards and API integrations come with every model at no separate charge." },
  { group: "models", q: "How does route optimization reduce cost per drop?", a: "It groups deliveries into shared routes. We report cost-per-drop reductions of up to 34% and route-time cuts of up to 28%." },
  { group: "models", q: "Does dispatch cover Ramadan and public holiday scheduling?", a: "Yes. The routing engine includes prayer times, Ramadan schedules, school zones, holiday traffic and gated-compound access." },
  { group: "models", q: "Can I use Ajil's dispatch service with my own riders?", a: "Yes. It integrates by API and can plan both third-party and in-house fleets on one dashboard." },
  { group: "soft", q: "Who is accountable for a dedicated operation?", a: "A named Ajil general manager, with one contract, one escalation path and monthly SLA reviews with senior leadership." },
  { group: "soft", q: "Can Ajil white-label the operation under our brand?", a: "Yes. Riders, vehicles, notifications and tracking pages can all carry your branding." },
  { group: "soft", q: "Can Ajil Dispatch work with my existing rider app?", a: "Yes. It is API-first and supports webhooks, with reference integrations and solutions engineering support for go-live." },
  { group: "soft", q: "Is the data stored locally in the GCC?", a: "Yes, in regional cloud infrastructure with failover. Dedicated data residency is available for enterprise clients." },
  { group: "soft", q: "What happens if I exceed my plan's dispatch volume?", a: "Extra dispatches are billed per dispatch on the Starter and Growth plans. You are alerted before you reach the limit and can upgrade without interruption." },
];
