import type { Industry } from "./types";
import { isPublished, isVisible } from "./visibility";

// Drafts until reviewed by the Ajil team; flip status to "published" per industry.
const ALL: Industry[] = [
  {
    slug: "grocery",
    name: "Grocery & Quick Commerce",
    title: "Grocery Delivery Partner in Qatar",
    description: "Grocery delivery partner in Qatar: dark stores, directly employed riders and dispatch software for grocery and quick-commerce brands, run from Doha.",
    status: "draft",
    summary:
      "Ajil is a grocery delivery partner in Qatar, running grocery and quick-commerce delivery with directly employed riders, dark stores placed inside delivery catchments, and dispatch software that stacks orders without breaking the promised delivery window. Brands can use our shared network, a dedicated operation in their own branding, or both, and the same model runs in the UAE.",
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
        "Dark stores positioned inside your delivery catchments. See [dedicated logistics](/dedicated).",
        "Riders on Ajil's payroll, trained on your handling standards and available to scale up at peaks.",
        "[Ajil Dispatch](/products/dispatch) stacking logic that batches orders only when the delivery promise still holds.",
        "A 24/7 command centre in Doha watching every route and handling exceptions before customers notice.",
      ] },
      { type: "h2", text: "Which service model fits?" },
      { type: "p", text: "Brands testing a new area usually start on our on-demand network and move to a dedicated operation once volumes are steady. Compare the options on [service models](/services)." },
    ],
  },
  {
    slug: "restaurants",
    name: "Restaurants & Cloud Kitchens",
    title: "Delivery Fleets for Restaurants in Qatar",
    description: "Restaurant delivery fleets in Qatar: branded, directly employed riders for restaurant chains and cloud kitchens, with dispatch timed to the kitchen.",
    status: "draft",
    summary:
      "Ajil gives restaurant chains and cloud kitchens in Qatar their own restaurant delivery fleet without hiring riders directly: riders in your uniform, routes planned around kitchen prep times, and a Doha command centre that tracks every hot-food order until it is handed over. The same service runs in the UAE.",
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
    slug: "pharmacy",
    name: "Pharmacy & Healthcare",
    title: "Pharmacy Delivery Partner in Qatar",
    description: "Pharmacy delivery partner in Qatar: trained, directly employed riders, live tracking and proof of delivery for pharmacies and healthcare brands.",
    status: "draft",
    summary:
      "Ajil is a pharmacy delivery partner in Qatar, delivering for pharmacies and healthcare brands with trained, directly employed riders, proof of delivery on every order, and live tracking. Handling rules for sensitive or regulated products are agreed at onboarding, and the same service runs in the UAE.",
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
    slug: "ecommerce",
    name: "E-commerce",
    title: "E-commerce Delivery in Qatar",
    description: "E-commerce delivery in Qatar: directly employed riders, same-day and scheduled delivery, live tracking, returns and storage, all run from Doha.",
    status: "draft",
    summary:
      "Ajil handles e-commerce delivery in Qatar for online brands and marketplaces: directly employed riders, same-day and scheduled delivery, live tracking links, proof of delivery and returns collection. Stock can sit in Ajil hubs close to customers, and orders flow in from your store through an API, so there is no manual re-keying.",
    body: [
      { type: "h2", text: "What makes e-commerce delivery in Qatar hard?" },
      { type: "p", text: "Online shoppers judge the whole brand on the delivery. A late parcel, a rider who cannot find the building or a return that takes weeks to collect turns into a support ticket, a refund or a lost customer. In Qatar, a few local conditions make that harder to get right." },
      { type: "ul", items: [
        "Gated compounds and residential towers, where access and handover take longer than the drive.",
        "Demand that jumps around campaigns, payday, Ramadan, Eid and sale periods, then drops again.",
        "Customers who expect a tracking link and a clear delivery window, not a vague delivery day.",
        "Returns and exchanges that need collecting from the doorstep and routing back to stock.",
        "Many small orders, so cost per delivery decides whether each sale makes money.",
      ] },
      { type: "p", text: "Running your own fleet to cover all of this means recruitment, visas, vehicles, insurance, rostering and dispatch, before a single order is delivered. Using gig riders shifts the load, but leaves you with little control over conduct and reliability." },
      { type: "h2", text: "How does Ajil run e-commerce delivery?" },
      { type: "p", text: "Ajil runs delivery as one operation: storage, dispatch, riders and tracking on a single platform, monitored from a 24/7 command centre in Doha." },
      { type: "ul", items: [
        "Riders on Ajil's payroll, trained and managed by a fleet operations team. They are not gig workers or sub-contractors.",
        "Orders arrive from your online store, order management system or ERP through the API and webhooks, with pre-built connectors for major systems.",
        "[Ajil Dispatch](/products/dispatch) stacks orders into routes by time window, vehicle capacity and SLA priority, and re-plans as new orders come in.",
        "Routes account for prayer times, gated compounds, school zones and Ramadan hours.",
        "Customers get a live tracking link, and every order closes with proof of delivery.",
        "Failed deliveries and returns flow through one exception process, so nothing is left with a rider.",
        "Stock can be stored in Ajil hubs and picked close to the customer. See [3PL and fulfillment in Qatar](/3pl-qatar).",
      ] },
      { type: "p", text: "For brands with a short delivery promise in the capital, see [same-day delivery in Doha](/same-day-delivery-doha). For the wider picture of how Ajil covers the country, see [last-mile delivery in Qatar](/last-mile-delivery-qatar)." },
      { type: "h2", text: "Which service model fits an e-commerce brand?" },
      { type: "p", text: "Ajil offers four service models under one master agreement, and you can move between them without a new procurement process. Software is included in every model." },
      { type: "ul", items: [
        "On-demand: pay per delivery on Ajil's shared rider, vehicle and warehouse network. Suits new stores, variable volume and sale peaks.",
        "Dedicated: a ringfenced operation with riders in your uniform and storage reserved for you. Suits steady volume and brands that want the doorstep experience to carry their name. See [dedicated logistics](/dedicated).",
        "Fully managed: Ajil runs the whole logistics function with a named General Manager accountable to your KPIs.",
        "Software only: license the Ajil platform and run it with your own riders and warehouse.",
      ] },
      { type: "p", text: "Many online brands start on the on-demand network to learn their order pattern, then move base volume to a dedicated operation and keep on-demand capacity for peaks. Compare the options on [service models](/services) or [talk to us](/contact) about your volumes." },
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
