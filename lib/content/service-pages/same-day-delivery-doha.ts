import type { ServicePage } from "../types";

export const sameDayDeliveryDoha: ServicePage = {
  path: "/same-day-delivery-doha",
  name: "Same-day delivery",
  keyword: "same day delivery Doha",
  title: "Same Day Delivery Doha for Online Stores",
  description:
    "Same day delivery in Doha for online stores: pay per delivery, live tracking links for customers, proof of delivery and API integration with Ajil Dispatch.",
  status: "draft",
  h1: "Same-day delivery in Doha for online stores",
  summary:
    "Ajil Logistics Services offers same day delivery in Doha for online stores through its on-demand rider network. You pay per delivery with no minimum volume, your customers get a live tracking link, every order has proof of delivery, and orders can flow in automatically from your systems through the Ajil Dispatch API.",
  serviceType: "Same-day delivery",
  body: [
    {
      type: "p",
      text: "Customers in Doha expect to know when an order will arrive, and many expect it the same day. For an online store, same day delivery in Doha is less about speed alone and more about a promise you can keep every day. This page explains how Ajil runs same-day delivery, what decides whether an order makes it, and how to connect your store.",
    },
    { type: "h2", text: "How does same-day delivery in Doha work with Ajil?" },
    {
      type: "p",
      text: "Your orders reach Ajil through the Ajil Dispatch API or the dispatch platform. Ajil's 24/7 command centre in Doha stacks them into routes by delivery window, vehicle capacity and location, assigns them to riders on Ajil's payroll, and tracks each order from pickup to proof of delivery while your customer follows it live.",
    },
    {
      type: "ol",
      items: [
        "Order placed on your store and sent to Ajil, automatically or in a batch.",
        "Pickup from your store or warehouse, or picking from stock held in an Ajil hub.",
        "Route planning that bundles nearby deliveries and re-routes live as traffic and new orders change.",
        "Dispatch notification and tracking link sent to the customer.",
        "Delivery with proof of delivery, or an exception logged and handled if the customer is unavailable.",
      ],
    },
    { type: "h2", text: "What is the order cut-off for same-day delivery?" },
    {
      type: "p",
      text: "The cut-off is the latest time an order can be placed and still be delivered that day. It depends on where the stock sits, how far the customer is from it and how many orders arrive late in the day. Ajil agrees your cut-off during onboarding, based on your pickup point and delivery areas.",
    },
    {
      type: "p",
      text: "Show the cut-off clearly at checkout and on product pages, and say what happens to orders placed after it, usually next-day or scheduled delivery. Publish earlier cut-offs ahead of Eid and other busy dates, when many brands are chasing the same capacity. An honest cut-off protects your on-time rate and cuts customer service calls.",
    },
    { type: "h2", text: "Which areas of Doha and Qatar are covered?" },
    {
      type: "p",
      text: "Ajil operates across Qatar's main commercial areas from four logistics hubs in Doha, Lusail and Al Wakra. Areas served include West Bay, The Pearl, Lusail City, Msheireb Downtown, the Industrial Area, Duhail and Ain Khaled, Al Wakra and Al Khor. Same-day availability for each area is confirmed when we review your order map.",
    },
    {
      type: "p",
      text: "Routes are planned around local conditions that affect delivery times in Doha: prayer times, school zones, gated compound access rules and Ramadan schedule shifts. See the [Qatar coverage page](/qatar) for the full list of areas and how the Doha operation runs.",
    },
    { type: "h2", text: "Can customers track their same-day order?" },
    {
      type: "p",
      text: "Yes. Every order on the Ajil network gets real-time status updates, and you can share a tracking link so customers follow their delivery live. Customers can also enter their tracking number on the [Ajil tracking page](/track) to see status from pickup to proof of delivery. Tracking can carry your brand in a dedicated setup.",
    },
    {
      type: "p",
      text: "Tracking matters most for failed deliveries. A customer who knows the rider is ten minutes away is far more likely to be home, answer the phone or open the compound gate. Send the tracking link when the rider leaves, not only when the order is placed.",
    },
    { type: "h2", text: "Does Ajil offer cash on delivery in Doha?" },
    {
      type: "p",
      text: "Payment collection at the door is agreed per client during onboarding, including how collected amounts are reconciled and paid back to you. Ask our team which payment methods are available for your store, how often settlement runs and whether any fee applies, and get the answers in your service terms.",
    },
    {
      type: "p",
      text: "If you offer payment on delivery, plan for it in your process: confirm the order by phone or message before dispatch, make sure the order amount and customer details are correct in the data sent to Ajil, and agree how refused orders are handled and returned to you.",
    },
    { type: "h2", text: "How are returns and failed deliveries handled?" },
    {
      type: "p",
      text: "Failed deliveries, delays, customer call-backs and returns all flow through the exception console in Ajil Dispatch, where SLA-risk scoring shows which ones need attention first. Your team sees the reason for each exception, and the order can be re-attempted, rescheduled or brought back to you, as agreed in your service terms.",
    },
    {
      type: "p",
      text: "Most failed deliveries in Doha come from incomplete addresses, unreachable phone numbers and customers who are not home. Capture precise locations and a working phone number at checkout, confirm the delivery window and keep customers updated in real time. These steps lift first-attempt success more than adding riders does.",
    },
    { type: "h2", text: "Which store platforms and systems can connect to Ajil?" },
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
        ["Low or irregular volume", "Orders can be entered or uploaded through the dispatch platform without a technical integration."],
        ["Customer tracking", "A tracking link for each order, shareable from your own order messages."],
      ],
    },
    {
      type: "p",
      text: "Ajil's solutions engineering team supports integration and go-live. Test the API with real orders early, before launch, rather than leaving integration until the last week. See [Ajil Dispatch](/products/dispatch) for the full feature list.",
    },
    { type: "h2", text: "How much does same-day delivery in Doha cost?" },
    {
      type: "p",
      text: "On Ajil's on-demand network you pay per delivery, with no minimum volume and software included. The rate depends on your order profile: delivery areas, parcel size and weight, how many orders arrive close to the cut-off, and extras such as payment collection or returns. The sales team quotes against your real order data.",
    },
    {
      type: "p",
      text: "Compare providers on cost per successful delivery, not the headline rate. A cheap rate can still produce a high cost per drop if failed deliveries, waiting time or return trips are billed separately or absorbed by your customer service team.",
    },
    { type: "h2", text: "How quickly can an online store start?" },
    {
      type: "p",
      text: "The on-demand network is operational from the day you onboard, so a store can start with batch uploads while its API integration is built. Brands with steady, high volume can later move to a [dedicated operation](/dedicated) with branded riders and stock in hubs near their customers, under the same Ajil agreement.",
    },
    {
      type: "p",
      text: "To get a quote, share a few weeks of order data: orders by hour and day, delivery areas, parcel sizes and your current on-time rate. [Talk to our Doha team](/contact). For the wider picture, see [last-mile delivery in Qatar](/last-mile-delivery-qatar), [choosing a delivery company in Qatar](/delivery-company-qatar) or our [service models](/services).",
    },
  ],
  faq: [
    {
      q: "Is same-day delivery available on Fridays and public holidays in Doha?",
      a: "Ajil's command centre in Doha runs 24/7 and plans routes around public holidays, prayer times and Ramadan schedule shifts. Delivery days and hours for your store are agreed during onboarding, based on your volumes and customer expectations. If weekend or holiday delivery matters to your customers, raise it early so capacity is planned for it.",
    },
    {
      q: "Can Ajil deliver from our own store or warehouse in Doha?",
      a: "Yes. Riders can collect from your store or warehouse and deliver the same day. Brands that want shorter delivery times can also hold stock in an Ajil hub closer to their customers, so orders are picked and dispatched without a separate pickup run. The right setup depends on your volumes and where your customers are.",
    },
    {
      q: "What happens if the customer is not home?",
      a: "The rider logs the failed attempt in the app and it appears as an exception in Ajil Dispatch with the reason. The order can then be re-attempted, rescheduled with the customer or returned to you, following the rules agreed for your account. Live tracking links and a confirmed delivery window reduce how often this happens.",
    },
    {
      q: "Can we offer both same-day and scheduled delivery?",
      a: "Yes. Ajil's on-demand network supports same-day and scheduled delivery, so you can offer customers a choice at checkout. A common setup is same-day for orders placed before your cut-off and a chosen slot for later orders or bulky items. Both run through the same platform, tracking and reporting.",
    },
    {
      q: "Do we need a developer to start sending orders to Ajil?",
      a: "Not to start. Orders can be entered or uploaded through the dispatch platform, which suits low or irregular volume. For steady volume, a developer connects your store to the Ajil Dispatch REST API and webhooks so orders and status updates move automatically. Ajil's solutions engineering team supports the integration through go-live.",
    },
  ],
  dateModified: "2026-12-04",
  reviewNotes: [
    "Supply the same-day order cut-off time(s) per area. The page says the cut-off is agreed during onboarding and gives no time; add the standard cut-off if Ajil wants to publish one.",
    "Confirm which Doha and Qatar areas qualify for same-day delivery. The page lists the zones shown on /qatar (West Bay, The Pearl, Lusail City, Msheireb Downtown, Industrial Area, Duhail and Ain Khaled, Al Wakra, Al Khor) as areas Ajil serves, not as same-day guaranteed. Confirm Al Khor in particular and any out-of-zone surcharge.",
    "Confirm the four Qatar hubs (lib/company.ts: Doha, Lusail, Al Wakra). Note /qatar shows '9 logistics hubs', which is the Qatar plus UAE total; consider relabelling that stat.",
    "Cash on delivery is not stated anywhere on the site. Confirm whether Ajil collects cash or card payments at the door in Qatar, the settlement/remittance cycle, and any fee; the page currently says payment collection is agreed per client.",
    "Returns: the site states returns flow through the Ajil Dispatch exception console, and the draft Fashion & Retail industry page mentions doorstep returns collection. Confirm Ajil offers customer return pickups for e-commerce in Doha and how returned items reach the merchant.",
    "Integrations: the site states a REST API, webhooks and 'pre-built connectors for major ERPs, OMS platforms and POS systems'. Confirm whether any e-commerce platform plugins exist (for example Shopify, WooCommerce, Salla, Zid) before naming them, and name the ERP/OMS/POS connectors if they can be published.",
    "Confirm on-demand clients can hold stock in an Ajil hub in Qatar for same-day picking (stated as an option on the page and in the FAQ), and that riders collect from the merchant's own store or warehouse.",
    "Confirm manual order entry or CSV/batch upload through the dispatch platform is available to on-demand clients without API integration.",
    "Confirm delivery days and hours for same-day service (including Fridays and public holidays). The page only says they are agreed during onboarding.",
    "Confirm tracking-link details: whether the link is sent to the customer by Ajil (SMS, WhatsApp or email) or shared by the merchant, and whether branded tracking is available to on-demand clients or only dedicated/Growth-tier.",
  ],
};
