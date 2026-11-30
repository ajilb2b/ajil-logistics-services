import type { Article } from "../types";

export const choosingDeliveryManagementSoftware: Article = {
  slug: "choosing-delivery-management-software",
  title: "Choosing Delivery Management Software: A Buyer's Checklist",
  description:
    "A buyer's checklist for delivery management software: routing, live re-routing, rider app, tracking, proof of delivery, APIs, data residency and pricing.",
  keyword: "delivery management software",
  status: "draft",
  author: "Umair Naseem Khan",
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  summary:
    "Good delivery management software plans and stacks routes, re-routes live when conditions change, gives riders a reliable app, shows customers accurate tracking, captures proof of delivery and connects to your systems through APIs and webhooks. Before buying, also check multi-hub support, white-labelling, where your data is stored and how pricing scales with volume.",
  body: [
    {
      type: "p",
      text: "Delivery management software sits between your orders and your riders. Choose well and dispatchers spend their time on exceptions; choose badly and they spend it fighting the tool. This checklist covers what to test, why it matters and what to ask each vendor, so you can compare options on the same terms.",
    },
    { type: "h2", text: "What should delivery management software do?" },
    {
      type: "p",
      text: "It should turn incoming orders into efficient routes, assign them to riders, track progress in real time, prove each delivery and feed the results back into your other systems. Everything else is a refinement of those five jobs.",
    },
    {
      type: "p",
      text: "The two capabilities that separate tools most in practice are route planning with order stacking, and live re-routing. Stacking combines several deliveries on one route based on time windows, vehicle capacity, location and SLA priority. Live re-routing adjusts those routes when a rider is delayed, an order is added or a road is closed, without a dispatcher redrawing the plan by hand.",
    },
    { type: "h2", text: "The buyer's checklist" },
    {
      type: "table",
      caption: "Delivery management software requirements",
      head: ["Requirement", "Why it matters", "What to ask the vendor"],
      rows: [
        ["Routing and stacking", "Decides how many drops each rider can make and how much distance is wasted.", "Which constraints does the engine use? Can we run it on a week of our own orders and compare with our current plans?"],
        ["Live re-routing", "Plans break within minutes of going live; the tool must adapt without manual work.", "What triggers a re-route, and how are riders and customers told about the change?"],
        ["Rider app", "Riders use it all shift; a slow or confusing app costs time on every drop.", "Does it work on low-end Android phones and with weak signal? Is it available in the languages our riders use?"],
        ["Customer tracking", "Accurate ETAs reduce calls to your support team and failed deliveries.", "How is the ETA calculated and updated? Can the tracking page and messages carry our brand?"],
        ["Proof of delivery", "Settles disputes and supports cash, ID-checked and high-value deliveries.", "Which proof types are supported: photo, signature, PIN, geotag? How long are records kept?"],
        ["APIs and webhooks", "Orders, statuses and proof must flow to your store, ERP and support tools automatically.", "Is the API documented and versioned? Which events are available as webhooks, and what are the rate limits?"],
        ["Multi-hub", "Growing operations run several warehouses, dark stores or cities.", "Can one account manage multiple hubs with separate rules, riders and reporting?"],
        ["White-label", "Matters if you run a branded fleet or resell the platform to partners.", "What can be branded: tracking page, rider app, notifications? Is resale permitted?"],
        ["Data residency", "Customer addresses and phone numbers are personal data with legal and contractual obligations.", "In which regions is production data stored? Is country-specific residency available? Which security reports can you share?"],
        ["Pricing model", "Per-dispatch, per-rider and flat pricing behave very differently as you grow.", "What happens to cost at double our volume? How are overages billed, and are there setup or integration fees?"],
      ],
    },
    { type: "h2", text: "How do you test routing quality before you buy?" },
    {
      type: "p",
      text: "Run the vendor's engine on your own historical orders and compare the result with what actually happened. Demos built on vendor sample data say little about your streets, your time windows or your peaks.",
    },
    {
      type: "ol",
      items: [
        "Export one or two representative weeks of orders, including a busy day.",
        "Ask the vendor to plan them with your real fleet and shift constraints.",
        "Compare drops per route, total distance and the share of orders planned inside their window.",
        "Then run a live pilot on one hub and measure the same figures against your baseline.",
      ],
    },
    {
      type: "callout",
      text: "Measure cost per drop before and after the pilot. It combines rider time, distance and failed attempts into one number your finance team will recognise.",
    },
    { type: "h2", text: "Which local features matter in Qatar and the UAE?" },
    {
      type: "p",
      text: "Routing that ignores local conditions produces plans that look efficient and run late. In Qatar and the UAE, check that the tool can account for prayer times, Ramadan schedule shifts, public holidays, school zones and gated compound access.",
    },
    {
      type: "p",
      text: "Address quality matters too. Many deliveries rely on building names, landmarks or pinned locations rather than formal addresses, so ask how the tool captures and reuses a verified drop location after the first delivery.",
    },
    { type: "h2", text: "What are common mistakes when choosing software?" },
    {
      type: "p",
      text: "The most common mistake is choosing on the demo and price alone, then discovering integration or rider-app problems after go-live.",
    },
    {
      type: "ul",
      items: [
        "Skipping a pilot with your own data and your own riders.",
        "Leaving integrations to the end instead of testing the API in week one.",
        "Ignoring how pricing changes at peak volumes such as Ramadan and sales events.",
        "Not involving dispatchers and riders in the evaluation.",
        "Not checking how you export your data if you leave.",
      ],
    },
    { type: "h2", text: "Try Ajil Dispatch" },
    {
      type: "p",
      text: "[Ajil Dispatch](/products/dispatch) is the platform Ajil uses to plan and monitor routes across Qatar and UAE. It includes route optimization with order stacking, live re-routing, a rider app, customer tracking, proof of delivery and an open API with webhooks. Production data is stored in regional cloud infrastructure, and white-label options are available.",
    },
    {
      type: "p",
      text: "You can start a 14-day trial on a full Growth-tier sandbox with no credit card required. If you would rather have Ajil run dispatch for you, see our [managed dispatch service](/dispatch) or [contact our team](/contact).",
    },
  ],
};
