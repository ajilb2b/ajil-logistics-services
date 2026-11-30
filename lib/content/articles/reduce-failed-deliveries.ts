import type { Article } from "../types";

export const reduceFailedDeliveries: Article = {
  slug: "reduce-failed-deliveries",
  title: "How to Reduce Failed Deliveries: Causes and Fixes",
  description:
    "Why deliveries fail and how to reduce failed deliveries: better addresses, customer messaging, realistic time windows, proof of delivery and exception handling.",
  keyword: "reduce failed deliveries",
  status: "draft",
  author: "Umair Naseem Khan",
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  summary:
    "To reduce failed deliveries, fix the causes before the rider sets out: capture precise locations and contact details at checkout, confirm the delivery window with the customer, keep them updated in real time, give riders clear proof of delivery steps, and handle exceptions live from dispatch instead of returning orders to the hub.",
  body: [
    {
      type: "p",
      text: "A failed delivery costs almost as much as a successful one, then costs again when it is retried, and it often ends with an unhappy customer or a cancelled order. Most failures are predictable and preventable. This guide covers the common causes and the practical fixes operations teams can put in place.",
    },
    { type: "h2", text: "Why do deliveries fail?" },
    {
      type: "p",
      text: "Most failed deliveries come from a small set of causes: the rider cannot find the location, the customer is not available, or access is blocked. Fewer come from problems with the order itself.",
    },
    {
      type: "ul",
      items: [
        "Incomplete or vague addresses, especially for new developments, villas inside compounds and large towers.",
        "Customer not home or not answering when the rider arrives.",
        "Delivery windows that are too wide or not confirmed, so the customer is not expecting the rider.",
        "Access issues at gated compounds, office buildings and residential towers.",
        "Wrong or missing phone numbers, so the rider cannot call ahead.",
        "Order problems such as missing items, damage or payment disputes at the door.",
      ],
    },
    {
      type: "p",
      text: "To find your own mix, record a standard failure reason for every unsuccessful attempt and review them weekly by zone. Free-text notes from riders are hard to analyse, so use a fixed list of reason codes in the rider app.",
    },
    { type: "h2", text: "How do you improve address quality?" },
    {
      type: "p",
      text: "Capture a precise location, not just a text address. In Qatar and the UAE, a map pin combined with building, floor and unit details is far more reliable than street names alone.",
    },
    {
      type: "ul",
      items: [
        "Ask customers to drop a pin or share their location at checkout, and save it for repeat orders.",
        "Collect building name, floor, unit and compound gate details as separate fields.",
        "Validate phone numbers at checkout and flag orders with missing details before dispatch.",
        "Let riders correct a saved location after a successful delivery so the next one is easier.",
      ],
    },
    { type: "h2", text: "How does customer communication reduce failed deliveries?" },
    {
      type: "p",
      text: "Customers who know when the rider is coming are far more likely to be available. Proactive messages turn a surprise knock on the door into an expected handover.",
    },
    {
      type: "ol",
      items: [
        "Confirm the order and delivery window as soon as it is placed.",
        "Send a dispatch notification with a live tracking link when the rider leaves.",
        "Send an arrival alert shortly before the rider reaches the door.",
        "Give the customer an easy way to reschedule, add instructions or nominate someone else to receive the order.",
        "Have the rider call before leaving the location if the customer is not answering.",
      ],
    },
    {
      type: "callout",
      text: "Send messages in the language the customer uses, with Arabic and English as a minimum for Qatar and UAE customers, and from a sender name they will recognise as your brand.",
    },
    { type: "h2", text: "What delivery windows work best?" },
    {
      type: "p",
      text: "Use windows that are short enough for customers to plan around and realistic enough for dispatch to meet. A window you miss creates failures; a window too wide makes customers leave home.",
    },
    {
      type: "p",
      text: "Offer slots based on actual capacity per zone, avoid booking deliveries that clash with prayer times or known access restrictions, and plan for Ramadan schedule changes when customers shift their routines. Measure first-attempt success by window and zone, and narrow or move the windows where failures cluster.",
    },
    { type: "h2", text: "How do proof of delivery and exception handling help?" },
    {
      type: "p",
      text: "Proof of delivery protects both sides when there is a dispute, and live exception handling saves deliveries that would otherwise go back to the hub. Together they turn many potential failures into completed orders.",
    },
    {
      type: "ul",
      items: [
        "Capture proof of delivery in the rider app: photo, signature or one-time code depending on order value, with a timestamp and location.",
        "Define clear rules for safe-place and neighbour deliveries, agreed with the customer in advance.",
        "Route exceptions to a live dispatch team who can contact the customer, re-sequence the route and attempt again on the same shift.",
        "Track first-attempt success rate, failures by reason and retries per order, and review them with riders and dispatchers.",
      ],
    },
    { type: "h2", text: "How Ajil reduces failed deliveries" },
    {
      type: "p",
      text: "Ajil Logistics Services runs last-mile delivery across Qatar and UAE with directly employed, trained riders and a 24/7 command centre in Doha that monitors every active route and handles exceptions in real time. Customer tracking, proof of delivery and route optimization are included in every service model.",
    },
    {
      type: "p",
      text: "See how our [managed dispatch](/dispatch) works, read answers to common questions in our [FAQ](/faq), or [contact us](/contact) to review your failed delivery reasons with our team.",
    },
  ],
};
