import type { Industry } from "./types";
import { isPublished, isVisible } from "./visibility";

// Drafts until reviewed by the Ajil team; flip status to "published" per industry.
const ALL: Industry[] = [
  {
    slug: "quick-commerce-grocery",
    name: "Quick Commerce & Grocery",
    title: "Quick Commerce & Grocery Delivery Logistics",
    description: "Dark stores, rider pools and dispatch built for 15 to 30 minute grocery and quick-commerce delivery in Qatar and UAE.",
    status: "draft",
    summary:
      "Ajil runs quick-commerce and grocery delivery in Qatar and UAE with directly employed riders, dark stores placed inside delivery catchments, and dispatch software that stacks orders without breaking the promised delivery window. Brands can use our shared network, a dedicated operation in their own branding, or both.",
    body: [
      { type: "h2", text: "What makes quick-commerce logistics hard?" },
      { type: "p", text: "Short delivery promises leave almost no slack. Every minute lost to picking, rider wait time or a wrong address comes straight out of the SLA, and demand swings sharply by hour, weather and season." },
      { type: "ul", items: [
        "Order peaks around meal times, evenings and weekends, and very different patterns during Ramadan.",
        "Chilled and frozen items that cannot wait for a rider.",
        "Gated compounds and towers where the last 50 metres take longest.",
        "High order counts with low basket values, so cost per drop decides profitability.",
      ] },
      { type: "h2", text: "How Ajil runs it" },
      { type: "ul", items: [
        "Dark stores positioned inside your catchments, with ambient, chilled and frozen zones. See [dedicated logistics](/dedicated).",
        "Riders on Ajil's payroll, trained on your handling standards and available to scale up at peaks.",
        "[Ajil Dispatch](/products/dispatch) stacking logic that batches orders only when the delivery promise still holds.",
        "A 24/7 command centre in Doha watching every route and handling exceptions before customers notice.",
      ] },
      { type: "h2", text: "Which service model fits?" },
      { type: "p", text: "Brands testing a new area usually start on our on-demand network and move to a dedicated operation once volumes are steady. Compare the options on [service models](/services)." },
    ],
  },
  {
    slug: "cloud-kitchens-qsr",
    name: "Cloud Kitchens & QSR",
    title: "Restaurant & Cloud Kitchen Delivery Fleets",
    description: "Branded rider fleets for restaurants, QSR chains and cloud kitchens in Qatar and UAE, with hot-food SLAs and 24/7 dispatch.",
    status: "draft",
    summary:
      "Ajil gives restaurant chains and cloud kitchens in Qatar and UAE their own delivery fleet without hiring riders directly: riders in your uniform, routes planned around kitchen prep times, and a Doha command centre that tracks every hot-food order until it is handed over.",
    body: [
      { type: "h2", text: "Why do restaurants outsource their delivery fleet?" },
      { type: "p", text: "Running riders in-house means recruitment, visas, insurance, vehicles and round-the-clock supervision. Aggregator fleets solve that but put someone else's brand between you and your customer. A dedicated outsourced fleet keeps your brand on the doorstep while Ajil carries the operational load." },
      { type: "h2", text: "What Ajil handles" },
      { type: "ul", items: [
        "Riders in your livery assigned to your branches, with cover for absences and peaks.",
        "Dispatch that releases riders as food is ready, not before, so orders arrive hot.",
        "Live tracking for your customers and an operations dashboard for your team.",
        "Integration with your ordering system through the [Ajil Dispatch](/products/dispatch) API.",
      ] },
      { type: "h2", text: "Getting started" },
      { type: "p", text: "Most restaurant groups start with a few branches in one city and expand once SLAs are proven. Read how [dedicated logistics](/dedicated) works or [talk to us](/contact)." },
    ],
  },
  {
    slug: "pharmacy-healthcare",
    name: "Pharmacy & Healthcare",
    title: "Pharmacy & Healthcare Delivery Logistics",
    description: "Reliable, trackable delivery for pharmacies and healthcare brands in Qatar and UAE, with trained riders and proof of delivery.",
    status: "draft",
    summary:
      "Ajil delivers for pharmacies and healthcare brands in Qatar and UAE with trained, directly employed riders, proof of delivery on every order, and live tracking. Temperature-sensitive items can be handled through chilled zones in our hubs and dedicated operations.",
    body: [
      { type: "h2", text: "What do pharmacies need from a delivery partner?" },
      { type: "p", text: "Accuracy and accountability matter more than raw speed. Every order needs a clear chain of custody, a verified handover and fast resolution when something goes wrong." },
      { type: "ul", items: [
        "Proof of delivery with time, location and recipient confirmation.",
        "Riders trained on handling, privacy and customer communication.",
        "Chilled storage and handling where products require it.",
        "Clear escalation when a customer is unavailable or an address is wrong.",
      ] },
      { type: "h2", text: "How Ajil supports healthcare delivery" },
      { type: "p", text: "Orders flow into [Ajil Dispatch](/products/dispatch), where routes are planned and monitored by our 24/7 Doha command centre. Brands with steady volumes can run a ringfenced [dedicated operation](/dedicated) with riders assigned only to them." },
      { type: "callout", text: "Regulated products have specific rules on storage and handover. Confirm the requirements for your products with the relevant authority, and we will build the operation around them." },
    ],
  },
  {
    slug: "fashion-retail",
    name: "Fashion & Retail",
    title: "Fashion & Retail E-commerce Delivery",
    description: "Scheduled and same-day delivery, returns and branded riders for fashion and retail e-commerce in Qatar and UAE.",
    status: "draft",
    summary:
      "Ajil handles e-commerce delivery for fashion and retail brands in Qatar and UAE: scheduled and same-day slots, returns collection, branded riders for premium customers, and warehouse space in our hubs. One contract covers software, riders and storage.",
    body: [
      { type: "h2", text: "What retail brands need from last-mile delivery" },
      { type: "ul", items: [
        "Delivery slots customers can choose and rely on.",
        "Smooth returns and exchanges collected from the doorstep.",
        "A delivery experience that matches the brand, especially for premium lines.",
        "Capacity for sale periods and seasonal peaks without paying for it all year.",
      ] },
      { type: "h2", text: "How Ajil delivers for retail" },
      { type: "p", text: "Brands can use our shared on-demand network for flexible volume, or a dedicated operation with riders in their own branding. Stock can sit in Ajil hubs close to customers. Compare the options on [service models](/services)." },
      { type: "h2", text: "Where we operate" },
      { type: "p", text: "Ajil covers the main commercial areas of [Qatar](/qatar) and the [UAE](/uae), run from our 24/7 command centre in Doha." },
    ],
  },
  {
    slug: "b2b-distribution",
    name: "B2B Distribution",
    title: "B2B Distribution & Route Optimization",
    description: "Route-optimized B2B distribution in Qatar and UAE: multi-drop van routes, delivery windows, proof of delivery and live tracking.",
    status: "draft",
    summary:
      "Ajil plans and runs B2B distribution routes in Qatar and UAE for suppliers delivering to shops, restaurants and offices. Routes are optimized around delivery windows, road patterns and prayer times, with proof of delivery and live tracking for every drop.",
    body: [
      { type: "h2", text: "Why route optimization matters in B2B" },
      { type: "p", text: "B2B routes have many drops per vehicle, fixed receiving windows and customers who notice every late arrival. Better sequencing means more drops per shift with the same fleet." },
      { type: "h2", text: "What Ajil provides" },
      { type: "ul", items: [
        "[Managed dispatch](/dispatch) from our Doha command centre, or [Ajil Dispatch](/products/dispatch) software for your own team.",
        "Vans and drivers from the Ajil network, or a dedicated fleet in your branding.",
        "Delivery windows, prayer times and local road patterns built into route planning.",
        "Proof of delivery and exception reports for each customer.",
      ] },
      { type: "h2", text: "Start with your own fleet or ours" },
      { type: "p", text: "Many distributors begin by licensing the software for their existing drivers, then add Ajil capacity for peaks. [Talk to us](/contact) about your routes." },
    ],
  },
];

export const visibleIndustries = () => ALL.filter(isVisible);
export const publishedIndustries = () => ALL.filter(isPublished);
export const getIndustry = (slug: string) => ALL.find((i) => i.slug === slug && isVisible(i));
