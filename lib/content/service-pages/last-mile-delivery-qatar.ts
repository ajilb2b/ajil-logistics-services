import type { ServicePage } from "../types";

export const lastMileDeliveryQatar: ServicePage = {
  path: "/last-mile-delivery-qatar",
  name: "Last-mile delivery",
  keyword: "last mile delivery Qatar",
  title: "Last Mile Delivery Qatar: How It Works and Costs",
  description:
    "How last mile delivery works in Qatar: the four steps from hub to doorstep, where Ajil operates, and what drives on-demand and dedicated pricing.",
  status: "published",
  h1: "Last-mile delivery in Qatar",
  summary:
    "Last mile delivery in Qatar is the final leg of an order, from a hub or store to the customer's door. Ajil Logistics Services runs it in Doha, Lusail, Al Wakra and Al Khor with directly employed riders, 4 Qatar hubs and a 24/7 command centre in Doha, on a pay-per-delivery or dedicated basis.",
  serviceType: "Last-mile delivery",
  dateModified: "2026-12-24",
  body: [
    { type: "h2", text: "What is last-mile delivery?" },
    {
      type: "p",
      text: "Last-mile delivery is the final stage of the delivery chain: moving an order from the last hub, warehouse, dark store or restaurant to the customer's address. It is the shortest leg in distance but usually the most expensive per order, because each drop needs its own stop, its own handover and its own proof of delivery.",
    },
    {
      type: "p",
      text: "In Qatar the last mile has its own conditions. Orders go to villas, gated compounds and high-rise towers, demand peaks in the evening and shifts during Ramadan, and routes have to account for prayer times and school zones. A provider that plans for these conditions completes more drops per rider shift and fails fewer deliveries.",
    },
    { type: "h2", text: "How does last-mile delivery work with Ajil?" },
    {
      type: "p",
      text: "Ajil runs last-mile delivery in four steps: your order reaches Ajil, the dispatch team plans and stacks it onto a route, a directly employed rider delivers it, and the delivery is closed with proof of delivery and reporting. The same Ajil Dispatch platform supports every step.",
    },
    {
      type: "ol",
      items: [
        "Order intake. Orders reach Ajil from your systems through the Ajil Dispatch API and webhooks, and are assigned to the right hub based on the customer's location, current load and vehicle availability.",
        "Planning and stacking. The dispatch team bundles several orders onto one route using time windows, vehicle capacity and SLA priority, with local rules such as prayer times, gated compounds, school zones and Ramadan timings built in.",
        "Delivery. A trained Ajil rider on a bike, car or van collects the stacked orders and follows the planned route. Routes are re-planned live as traffic, breakdowns and new orders change the picture, and your customers can follow the delivery through customer tracking.",
        "Proof and reporting. Each drop is closed with proof of delivery. Delays, failed deliveries and other exceptions go to an exception queue ranked by SLA risk, and you see on-time performance and exceptions on a live operations dashboard.",
      ],
    },
    {
      type: "p",
      text: "The [managed dispatch](/dispatch) page explains how the command centre plans and monitors routes, and the [Ajil Dispatch](/products/dispatch) page covers the software behind it.",
    },
    { type: "h2", text: "Which areas of Qatar does Ajil cover?" },
    {
      type: "p",
      text: "Ajil runs live operations in Qatar from 4 logistics hubs and delivers in Doha, Lusail, Al Wakra and Al Khor, with every route planned and monitored from the 24/7 command centre in Doha. If your customers are elsewhere in Qatar, the team checks your addresses and confirms coverage before you launch.",
    },
    {
      type: "table",
      caption: "What to share with Ajil for a coverage check",
      head: ["What to share", "Why it matters"],
      rows: [
        ["Delivery addresses or areas from recent orders", "Shows where your customers are and whether they fall inside Ajil's current operating area"],
        ["Order volume by day and hour", "Shows how much capacity each area needs and when"],
        ["Pickup points", "Your stores, kitchens or warehouses set where each route starts"],
        ["Delivery windows you promise customers", "Decides how orders can be stacked onto routes"],
        ["Order size and weight", "Decides whether a bike, car or van is needed"],
      ],
    },
    {
      type: "p",
      text: "Ajil confirms coverage and delivery windows by area during onboarding, based on this data, so the promise you make to customers matches what the network can deliver. The [Qatar](/qatar) page has more on how the network is set up.",
    },
    { type: "h2", text: "What drives the price of last-mile delivery in Qatar?" },
    {
      type: "p",
      text: "Price is driven by how many successful drops a rider can complete per shift. Order density, how many orders can be stacked on one route, failed delivery rates, peak and Ramadan demand, gated compound access and the vehicle each order needs all move the cost per drop up or down.",
    },
    {
      type: "ul",
      items: [
        "Volume and density: more orders in a tight area means shorter legs between drops.",
        "Delivery windows: wider time slots let dispatch stack more orders per route; instant delivery for every order limits stacking.",
        "Order profile: size, weight and value decide whether a bike, car or van is needed.",
        "Failed attempts: every failed delivery costs nearly the same as a successful one and then has to be repeated.",
        "Peaks: evening, Ramadan, Eid and campaign peaks need extra capacity for a few hours at a time.",
        "Site access: compounds and towers add time on site for security checks and lifts.",
      ],
    },
    {
      type: "p",
      text: "Our guide to [last-mile delivery cost in Qatar](/insights/last-mile-delivery-cost-qatar) explains each driver and how to measure your own cost per successful delivery.",
    },
    { type: "h2", text: "How do on-demand and dedicated pricing differ?" },
    {
      type: "p",
      text: "On-demand delivery is priced per delivery on Ajil's shared rider, vehicle and warehouse network, so you pay for orders delivered rather than idle capacity. Dedicated delivery prices a ringfenced operation built for your business: branded riders, a reserved fleet and a dedicated hub footprint sized to your peak.",
    },
    {
      type: "table",
      caption: "Pricing basis for on-demand and dedicated last-mile delivery",
      head: ["", "On-demand", "Dedicated"],
      rows: [
        ["Pricing basis", "Pay per delivery on the shared network", "A ringfenced operation sized to your demand and SLAs"],
        ["What moves the price", "Order volume, areas, delivery windows and order profile", "Fleet size for your peak, vehicle mix, hub and dark store footprint, branding"],
        ["Best fit", "Variable or seasonal volume, new launches, surge cover", "Steady, high volume where SLA and brand experience matter"],
        ["Branding", "Ajil riders on the shared network", "Riders in your uniform, vehicles in your livery"],
        ["Software", "Included", "Included"],
      ],
    },
    {
      type: "p",
      text: "Many businesses start on-demand to test the network and move to dedicated as volume grows, under the same master agreement. The [services](/services) page compares all four service models, and the [dedicated logistics](/services?tab=dedicated#s-deck) page explains how a ringfenced operation is designed. For help choosing, see [on-demand vs dedicated riders](/insights/on-demand-vs-dedicated-riders-qatar).",
    },
    {
      type: "callout",
      text: "To get a quote that reflects your real cost, share a few weeks of order data: volume by day and hour, delivery addresses by area, order size and the delivery windows you promise customers.",
    },
    { type: "h2", text: "Why do businesses use Ajil for last-mile delivery in Qatar?" },
    {
      type: "p",
      text: "Ajil Logistics Services was founded in Doha in 2023 and has 600+ directly employed riders, not gig workers or sub-contractors. Riders are on Ajil's payroll, trained and managed by a fleet operations team, and every route is planned and monitored from a 24/7 command centre in Doha.",
    },
    {
      type: "ul",
      items: [
        "Directly employed riders, so attendance, training and conduct are managed by Ajil.",
        "Routing built for Qatar: prayer times, gated compounds, school zones and Ramadan timings.",
        "Customer tracking and a live operations dashboard included in every service model.",
        "One partner from on-demand delivery to a dedicated or fully managed operation.",
      ],
    },
    {
      type: "p",
      text: "If you are still choosing between providers, our page on choosing a [delivery company in Qatar](/delivery-company-qatar) sets out what to compare. For faster delivery windows see [same-day delivery in Doha](/same-day-delivery-doha), or [talk to our team](/contact) about your volumes.",
    },
  ],
  faq: [
    {
      q: "How is last-mile delivery different from courier delivery?",
      a: "A courier usually collects parcels from many senders and delivers them on its own schedule. Last-mile delivery for a business is planned around that business's orders, time windows and service levels. Ajil stacks your orders onto planned routes, delivers them with directly employed riders and reports performance against the SLA you agree, rather than treating your orders as general parcels.",
    },
    {
      q: "Can Ajil deliver to gated compounds and residential towers in Qatar?",
      a: "Ajil's routing accounts for gated compounds, prayer times and school zones, and riders deliver to villas, compounds and towers within the areas Ajil serves. Access procedures differ by site, so it helps to agree visitor registration or delivery points with compound and building management before launch. This reduces time on site and the number of failed attempts.",
    },
    {
      q: "What information does Ajil need to quote for last-mile delivery?",
      a: "A useful quote needs a few weeks of order data: daily and hourly volume, delivery addresses by area, typical order size and weight, the delivery windows you offer customers and any peak periods such as Ramadan or campaigns. With this, Ajil can model stacking, vehicle mix and capacity and price against your real demand rather than an average day.",
    },
    {
      q: "Can my customers track their delivery?",
      a: "Yes. Customer tracking is included in every Ajil service model, and anyone with a tracking number can check live delivery status from pickup to proof of delivery at ajilb2b.com/track. Your own team sees live routes, on-time performance and exceptions on the operations dashboard.",
    },
    {
      q: "How does Ajil handle a failed delivery?",
      a: "Failed deliveries, delays and customer call-backs go into an exception console that ranks them by SLA risk, so the dispatch team sees which ones need attention first. How failed deliveries are followed up, and any charges, are agreed with you during onboarding and set out in your service agreement.",
    },
    {
      q: "How quickly can we start last-mile delivery with Ajil?",
      a: "It depends on the model. A dedicated operation, covering network design, hub and dark store procurement, rider hiring and go-live, takes 8 to 12 weeks depending on footprint and vehicle mix. For on-demand delivery, Ajil gives you a start date after reviewing your volumes, areas and integration needs.",
    },
  ],
  reviewNotes: [],
};
