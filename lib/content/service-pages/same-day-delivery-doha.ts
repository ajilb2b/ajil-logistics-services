import type { ServicePage } from "../types";

export const sameDayDeliveryDoha: ServicePage = {
  path: "/same-day-delivery-doha",
  name: "Same-day delivery",
  keyword: "same day delivery Doha",
  title: "Same Day Delivery Doha for Online Stores",
  description:
    "Same day delivery in Doha for online stores: pay per delivery, live tracking for customers, proof of delivery and API integration with Ajil Dispatch.",
  status: "published",
  h1: "Same-day delivery in Doha for online stores",
  summary:
    "Ajil Logistics Services offers same day delivery in Doha for online stores through its on-demand rider network. You pay per delivery with software included, customers can track their order live, every order closes with proof of delivery, and orders can flow in automatically from your systems through the Ajil Dispatch API.",
  serviceType: "Same-day delivery",
  body: [
    {
      type: "p",
      text: "Customers in Doha expect to know when an order will arrive, and many expect it the same day. For an online store, same day delivery in Doha is less about speed alone and more about a promise you can keep every day. This page explains how Ajil runs same-day delivery, what decides whether an order makes it, and how to connect your store.",
    },
    { type: "h2", text: "How does same-day delivery in Doha work with Ajil?" },
    {
      type: "p",
      text: "Your orders reach Ajil through the Ajil Dispatch API. Ajil's 24/7 command centre in Doha stacks them into routes by delivery window, vehicle capacity and location, assigns them to riders on Ajil's payroll, and tracks each order from pickup to proof of delivery while your customer follows it live.",
    },
    {
      type: "ol",
      items: [
        "Order placed on your store and sent to Ajil.",
        "Pickup from your store or warehouse.",
        "Route planning that bundles nearby deliveries and re-routes live as traffic and new orders change.",
        "Live tracking of the order from pickup onwards.",
        "Delivery with proof of delivery, or an exception logged and handled if the customer is unavailable.",
      ],
    },
    { type: "h2", text: "What is the order cut-off for same-day delivery?" },
    {
      type: "p",
      text: "The cut-off is the latest time an order can be placed and still be delivered that day. It depends on where the stock sits, how far the customer is from it and how many orders arrive late in the day. Ajil agrees delivery windows and cut-offs with each merchant during onboarding, based on pickup point and delivery areas.",
    },
    {
      type: "p",
      text: "Show the cut-off clearly at checkout and on product pages, and say what happens to orders placed after it, usually next-day or scheduled delivery. Publish earlier cut-offs ahead of Eid and other busy dates, when many brands are chasing the same capacity. An honest cut-off protects your on-time rate and cuts customer service calls.",
    },
    { type: "h2", text: "Which areas of Doha and Qatar are covered?" },
    {
      type: "p",
      text: "Ajil runs four logistics hubs in Qatar, in Doha, Lusail, Al Wakra and Al Khor, with every route planned and monitored from the 24/7 command centre in Doha. Which areas qualify for same-day delivery for your store is agreed during onboarding, after Ajil reviews your pickup points and where your customers are.",
    },
    {
      type: "p",
      text: "Routes are planned around local conditions that affect delivery times in Doha: prayer times, school zones, gated compound access rules and Ramadan schedule shifts. See the [Qatar page](/qatar) for how the Qatar operation runs.",
    },
    { type: "h2", text: "Can customers track their same-day order?" },
    {
      type: "p",
      text: "Yes. Every order on the Ajil network gets live status updates from pickup to proof of delivery. Customers can enter their tracking number on the [Ajil tracking page](/track) to follow it. In a dedicated setup, tracking pages, SMS and email can carry your brand instead of Ajil's, so the experience matches your store.",
    },
    {
      type: "p",
      text: "Tracking matters most for failed deliveries. A customer who knows the rider is ten minutes away is far more likely to be home, answer the phone or open the compound gate. Make sure customers can see tracking once the rider leaves, not only when the order is placed.",
    },
    { type: "h2", text: "What happens when a same-day delivery fails?" },
    {
      type: "p",
      text: "The rider logs the failed attempt in the app, and it appears in the exception console in Ajil Dispatch with the reason. SLA-risk scoring shows which exceptions need attention first. What happens next, such as a second attempt or a new slot with the customer, follows the rules agreed for your account during onboarding.",
    },
    {
      type: "p",
      text: "Agree those rules before launch: how many attempts are made, how long a rider waits at the door, who contacts the customer and how your team is told. Clear rules stop failed orders from sitting with a rider while nobody owns the next step.",
    },
    { type: "h2", text: "How do you reduce failed deliveries in Doha?" },
    {
      type: "p",
      text: "Most failed deliveries in Doha come from incomplete addresses, unreachable phone numbers and customers who are not home. Capture precise locations and a working phone number at checkout, confirm the delivery window and keep customers updated in real time. These steps lift first-attempt success more than adding riders does.",
    },
    {
      type: "ul",
      items: [
        "Ask for a map pin as well as the written address, and the building or villa number.",
        "Check the phone number format at checkout so riders can reach the customer.",
        "Ask for gate, tower or compound access notes in a dedicated field.",
        "Confirm the delivery window before dispatch for higher-value orders.",
      ],
    },
    { type: "h2", text: "How does an online store connect to Ajil?" },
    {
      type: "p",
      text: "Ajil Dispatch is API-first. It offers a REST API and webhook subscriptions for every order state change, plus pre-built connectors for major ERPs, order management systems and POS systems. Orders can be sent to Ajil automatically, and status updates and proof of delivery flow back to your systems without manual entry.",
    },
    {
      type: "table",
      caption: "How an online store connects to Ajil",
      head: ["Need", "How it works"],
      rows: [
        ["Send orders automatically", "Your store or order management system posts orders to the Ajil Dispatch REST API."],
        ["Show delivery status in your store", "Webhooks notify your systems at each status change, from pickup to proof of delivery."],
        ["Customer tracking", "Live status from pickup to proof of delivery, on the Ajil tracking page or, in a dedicated setup, on tracking pages in your brand."],
      ],
    },
    {
      type: "p",
      text: "Ajil's solutions engineering team supports integration and go-live. Test the API with real orders early, before launch, rather than leaving integration until the last week. See [Ajil Dispatch](/products/dispatch) for the full feature list.",
    },
    { type: "h2", text: "How much does same-day delivery in Doha cost?" },
    {
      type: "p",
      text: "On Ajil's on-demand network you pay per delivery, and the Ajil platform is included, so there is no separate software fee. The rate depends on your order profile: delivery areas, parcel size and weight, and how many orders arrive close to the cut-off. The sales team quotes against your real order data.",
    },
    {
      type: "p",
      text: "Compare providers on cost per successful delivery, not the headline rate. A cheap rate can still produce a high cost per drop if failed deliveries, waiting time or empty return trips are billed separately or absorbed by your customer service team.",
    },
    { type: "h2", text: "How does an online store start with Ajil?" },
    {
      type: "p",
      text: "Share a few weeks of order data with Ajil's Doha team: orders by hour and day, delivery areas, parcel sizes and your current on-time rate. Ajil reviews it, recommends a setup and agrees the start date, cut-offs and delivery areas with you during onboarding, while your team connects the API.",
    },
    {
      type: "p",
      text: "Brands with steady, high volume can later move to a [dedicated operation](/services?tab=dedicated#s-deck) with branded riders, under the same Ajil master agreement; a dedicated set-up takes 8 to 12 weeks. [Talk to our Doha team](/contact). For the wider picture, see [last-mile delivery in Qatar](/last-mile-delivery-qatar), [choosing a delivery company in Qatar](/delivery-company-qatar) or our [service models](/services).",
    },
  ],
  faq: [
    {
      q: "Is same-day delivery available on Fridays and public holidays in Doha?",
      a: "Ajil's command centre in Doha runs 24/7 and plans routes around public holidays, prayer times and Ramadan schedule shifts. Delivery days and hours for your store are agreed during onboarding, based on your volumes and customer expectations. If weekend or holiday delivery matters to your customers, raise it early so capacity is planned for it.",
    },
    {
      q: "Can Ajil deliver from our own store or warehouse in Doha?",
      a: "Yes. Riders collect from your store or warehouse and deliver to your customers. Ajil's on-demand model runs on its shared rider, vehicle and warehouse network, so if holding stock closer to your customers would help, discuss it with the team during onboarding. The right setup depends on your volumes and where your customers are.",
    },
    {
      q: "What happens if the customer is not home?",
      a: "The rider logs the failed attempt in the app and it appears as an exception in Ajil Dispatch with the reason. The next step, such as a second attempt or a new slot agreed with the customer, follows the rules set for your account. Live tracking and a confirmed delivery window reduce how often this happens.",
    },
    {
      q: "Can we offer both same-day and scheduled delivery?",
      a: "Ajil Dispatch plans routes by delivery window, so orders with different windows can run through the same platform, tracking and reporting. A common setup is same-day for orders placed before your cut-off and a chosen slot for later orders or bulky items. The delivery options for your store are agreed during onboarding.",
    },
    {
      q: "Do we need a developer to start sending orders to Ajil?",
      a: "For orders to flow automatically, a developer connects your store or order management system to the Ajil Dispatch REST API and webhooks, or uses a pre-built connector where one fits your system. Ajil's solutions engineering team supports the integration through go-live, so ask the team early which route suits your setup.",
    },
  ],
  dateModified: "2026-12-24",
  reviewNotes: [],
};
