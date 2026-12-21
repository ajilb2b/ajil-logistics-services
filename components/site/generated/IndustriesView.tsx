// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import type { ReactNode } from "react";
import HeroSky from "@/components/site/HeroSky";

// A sector card links to its detail page when that page is visible; otherwise it is a plain card.
function SectorCard({ slug, linked, children }: { slug?: string; linked: string[]; children: ReactNode }) {
  if (slug && linked.includes(slug)) {
    return <Link className="card mc hv" href={`/industries/${slug}`}>{children}</Link>;
  }
  return <article className="card mc hv">{children}</article>;
}

export default function IndustriesView({ linked }: { linked: string[] }) {
  return (
    <div className="view on" data-view="industries">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Industries we serve
          </p>
          <h1>
            Tuned for every category{" "}
            <em>
              that moves
            </em>
            .
          </h1>
          <p className="lead">
            How Ajil runs last-mile delivery for different kinds of businesses in Qatar.
          </p>
          <div className="cta">
            <Link className="btn lt" href="/contact">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Eight sectors
            </p>
            <h2>
              One network,{" "}
              <em>
                eight playbooks
              </em>
              .
            </h2>
            <p className="lead">
              Each sector gets its own vehicle mix, rider training and dispatch rules. Scroll through them.
            </p>
          </div>
          <div className="rail" aria-label="Industries">
            <div className="rl-t">
              <SectorCard slug="grocery" linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <path className="i" d="M40 28h40l-5 22H45zM48 28l8-12M72 28l-8-12M52 36v8M60 36v8M68 36v8" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 01
                </p>
                <h3>
                  Grocery and quick commerce
                </h3>
                <p>
                  Dark stores, our own riders and dispatch software.
                </p>
                <ul className="chips">
                  <li>
                    Dark stores
                  </li>
                  <li>
                    Pickers
                  </li>
                  <li>
                    Chilled
                  </li>
                </ul>
              </SectorCard>
              <SectorCard slug="restaurants" linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <path className="i" d="M36 48h48M41 48a19 19 0 0 1 38 0M60 29v-5M56 24h8" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 02
                </p>
                <h3>
                  Restaurants and cloud kitchens
                </h3>
                <p>
                  Branded riders for restaurant chains and cloud kitchens, with dispatch timed to the kitchen.
                </p>
                <ul className="chips">
                  <li>
                    Branded riders
                  </li>
                  <li>
                    Peak-hour cover
                  </li>
                </ul>
              </SectorCard>
              <SectorCard slug="pharmacy" linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <rect className="i" x="44" y="16" width="32" height="32" rx="8" />
                    <path className="i" d="M60 24v16M52 32h16" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 03
                </p>
                <h3>
                  Pharmacy and healthcare
                </h3>
                <p>
                  Trained riders with live tracking and proof of delivery for pharmacies and healthcare brands.
                </p>
                <ul className="chips">
                  <li>
                    Proof of delivery
                  </li>
                  <li>
                    Live tracking
                  </li>
                </ul>
              </SectorCard>
              <SectorCard slug="ecommerce" linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <path className="i" d="M42 24l18-8 18 8v20l-18 8-18-8zM42 24l18 8 18-8M60 32v20" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 04
                </p>
                <h3>
                  E-commerce
                </h3>
                <p>
                  API integration, storage, cash on delivery and proof of delivery.
                </p>
                <ul className="chips">
                  <li>
                    API integration
                  </li>
                  <li>
                    Storage
                  </li>
                  <li>
                    COD
                  </li>
                </ul>
              </SectorCard>
              <SectorCard slug="fashion-retail" linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <path className="i" d="M60 27v-3a4 4 0 1 0-4-4M60 27l24 15a3 3 0 0 1-2 6H38a3 3 0 0 1-2-6z" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 05
                </p>
                <h3>
                  Fashion and retail
                </h3>
                <p>
                  Warehousing, fulfilment and same-day delivery for retail brands and their online stores.
                </p>
                <ul className="chips">
                  <li>
                    Fulfilment
                  </li>
                  <li>
                    Same-day
                  </li>
                  <li>
                    Returns
                  </li>
                </ul>
              </SectorCard>
              <SectorCard slug="b2b-distribution" linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <path className="i" d="M34 22h32v24H34zM66 30h10l8 8v8H66" />
                    <circle className="i" cx="45" cy="48" r="4.5" />
                    <circle className="i" cx="74" cy="48" r="4.5" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 06
                </p>
                <h3>
                  B2B distribution
                </h3>
                <p>
                  Scheduled multi-drop routes to stores and outlets, planned by the same routing engine.
                </p>
                <ul className="chips">
                  <li>
                    Scheduled routes
                  </li>
                  <li>
                    Multi-drop
                  </li>
                </ul>
              </SectorCard>
              <SectorCard linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <path className="i" d="M60 14l22 10-22 10-22-10zM38 33l22 10 22-10M38 42l22 10 22-10" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 07
                </p>
                <h3>
                  3PL and marketplaces
                </h3>
                <p>
                  Batch delivery at volume, and white-label software for 3PLs.
                </p>
                <ul className="chips">
                  <li>
                    Batch delivery
                  </li>
                  <li>
                    White-label
                  </li>
                </ul>
              </SectorCard>
              <SectorCard linked={linked}>
                <div className="tile">
                  <svg className="tl" viewBox="0 0 120 70" aria-hidden="true">
                    <circle className="i" cx="60" cy="32" r="17" />
                    <path className="i" d="M60 22v10l7 5" />
                    <path className="r" strokeDasharray="3 7" d="M12 61H108" />
                    <circle className="a" r="3">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M12 61H108" />
                    </circle>
                  </svg>
                </div>
                <p className="lb">
                  Sector 08
                </p>
                <h3>
                  On-demand services and freight
                </h3>
                <p>
                  Flowers, gifts and premium deliveries timed to the hour. For freight lanes, talk to our team.
                </p>
                <ul className="chips">
                  <li>
                    Timed delivery
                  </li>
                  <li>
                    Premium handling
                  </li>
                </ul>
              </SectorCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
