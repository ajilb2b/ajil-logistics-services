// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";

export default function ServicesView() {
  return (
    <div className="view on" data-view="services">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Service models
          </p>
          <h1>
            Last-mile delivery and logistics services,{" "}
            <em>
              built in Qatar
            </em>
            .
          </h1>
          <p className="lead">
            Four models under one contract.
          </p>
          <div className="cta">
            <Link className="btn lt" href="/contact">
              Book a working session
            </Link>
          </div>
        </div>
      </section>
      <section className="sec" id="s-deck">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              The four models
            </p>
            <h2>
              Choose a model.{" "}
              <em>
                See what is inside
              </em>
              .
            </h2>
          </div>
          <div id="deck">
            <div className="tabs" role="group" aria-label="Service model">
              <button type="button" data-k="dedicated" aria-pressed="true">
                Dedicated logistics
              </button>
              <button type="button" data-k="ondemand" aria-pressed="false">
                On-demand logistics
              </button>
              <button type="button" data-k="managed" aria-pressed="false">
                Managed services
              </button>
              <button type="button" data-k="saas" aria-pressed="false">
                Software as a service
              </button>
            </div>
            <div className="pn on" data-k="dedicated">
              <div className="pn-m">
                <svg className="bp" viewBox="0 0 520 340" role="img" aria-label="Sample plan with four dark stores in West Bay, The Pearl, Lusail and Al Wakra, each with a delivery catchment">
                  <path d="M392 0C360 50 420 96 396 150 380 196 440 236 420 290 414 316 430 332 432 340H520V0Z" fill="#14164F" />
                  <g fill="none" stroke="var(--sky)">
                    <circle cx="250" cy="62" r="44" opacity=".5">
                      <animate attributeName="r" values="30;50;30" dur="4s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="418" cy="112" r="40" opacity=".5">
                      <animate attributeName="r" values="26;44;26" dur="4s" begin="-1s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="300" cy="176" r="48" opacity=".5">
                      <animate attributeName="r" values="32;54;32" dur="4s" begin="-2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="330" cy="292" r="42" opacity=".5">
                      <animate attributeName="r" values="28;46;28" dur="4s" begin="-3s" repeatCount="indefinite" />
                    </circle>
                  </g>
                  <g fill="var(--on)">
                    <circle r="3.5">
                      <animateMotion dur="5s" repeatCount="indefinite" path="M250 62m-34 0a34 34 0 1 0 68 0a34 34 0 1 0-68 0" />
                    </circle>
                    <circle r="3.5">
                      <animateMotion dur="4.4s" repeatCount="indefinite" path="M418 112m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0" />
                    </circle>
                    <circle r="3.5">
                      <animateMotion dur="5.6s" repeatCount="indefinite" path="M300 176m-38 0a38 38 0 1 0 76 0a38 38 0 1 0-76 0" />
                    </circle>
                    <circle r="3.5">
                      <animateMotion dur="4.8s" repeatCount="indefinite" path="M330 292m-32 0a32 32 0 1 0 64 0a32 32 0 1 0-64 0" />
                    </circle>
                  </g>
                  <g fill="var(--blue)" stroke="var(--on)" strokeWidth="2.5">
                    <rect x="240" y="52" width="20" height="20" rx="5" />
                    <rect x="408" y="102" width="20" height="20" rx="5" />
                    <rect x="290" y="166" width="20" height="20" rx="5" />
                    <rect x="320" y="282" width="20" height="20" rx="5" />
                  </g>
                  <text x="150" y="58">
                    DS-03
                  </text>
                  <text className="sm" x="150" y="72">
                    LUSAIL
                  </text>
                  <text x="448" y="150">
                    DS-02
                  </text>
                  <text className="sm" x="448" y="164">
                    PEARL
                  </text>
                  <text x="190" y="172">
                    DS-01
                  </text>
                  <text className="sm" x="190" y="186">
                    WEST BAY
                  </text>
                  <text x="226" y="290">
                    DS-04
                  </text>
                  <text className="sm" x="226" y="304">
                    WAKRA
                  </text>
                  <text className="sm" x="20" y="324">
                    SAMPLE BLUEPRINT · NOT TO SCALE
                  </text>
                </svg>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide the sample numbers">
                    See the sample numbers
                  </button>
                  <div className="more-c">
                    <div className="nums n3">
                      <div>
                        <b className="num">
                          4
                        </b>
                        <span className="sm">
                          dark stores as closed micro-fulfilment hubs
                        </span>
                      </div>
                      <div>
                        <b className="num">
                          86
                        </b>
                        <span className="sm">
                          e-bikes on the road
                        </span>
                      </div>
                      <div>
                        <b className="num">
                          12
                        </b>
                        <span className="sm">
                          refrigerated vans
                        </span>
                      </div>
                      <div>
                        <b className="num">
                          94
                          <small>
                            %
                          </small>
                        </b>
                        <span className="sm">
                          of customers within 12 minutes
                        </span>
                      </div>
                      <div>
                        <b className="num">
                          15
                          <small>
                            min
                          </small>
                        </b>
                        <span className="sm">
                          promised SLA, 96% peak adherence
                        </span>
                      </div>
                      <div>
                        <b className="num">
                          27
                          <small>
                            %
                          </small>
                        </b>
                        <span className="sm">
                          lower cost per drop than the prior 3PL
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="lb">
                  Sample blueprint · Grocery · Qatar
                </p>
              </div>
              <div className="pn-i">
                <p className="lb">
                  01 · Your own fleet
                </p>
                <p className="h2s">
                  Dedicated logistics
                </p>
                <p>
                  A delivery operation run only for you, under your name and in your colours.
                </p>
                <ul className="cl">
                  <li>
                    Network design: hubs and dark stores placed against your demand
                  </li>
                  <li>
                    Riders in your uniform, vehicles in your livery
                  </li>
                  <li>
                    Pickers, helpers and supervisors
                  </li>
                  <li>
                    Dispatch tuned to your SLAs, priorities and constraints
                  </li>
                  <li>
                    Tracking pages and notifications in your brand
                  </li>
                </ul>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide pricing and timing">
                    Pricing and timing
                  </button>
                  <div className="more-c">
                    <dl className="fx">
                      <div>
                        <dt>
                          Best for
                        </dt>
                        <dd>
                          Steady volume, and a brand you want on the road
                        </dd>
                      </div>
                      <div>
                        <dt>
                          You pay
                        </dt>
                        <dd>
                          Reserved capacity, per rider or vehicle
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Live in
                        </dt>
                        <dd>
                          8 to 12 weeks, depending on geography and vehicle mix
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Accountable
                        </dt>
                        <dd>
                          A named general manager, with monthly SLA reviews
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Build your dedicated operation
                  </Link>
                </div>
              </div>
            </div>
            <div className="pn" data-k="ondemand">
              <div className="pn-m">
                <div className="tile">
                  <svg className="tl" viewBox="0 0 320 132" role="img" aria-label="Orders drop across the city and a rider leaves the shared fleet for each one">
                    <path className="f" d="M160 66Q104 32 58 30" />
                    <path className="f" d="M160 66Q220 26 266 28" />
                    <path className="f" d="M160 66Q226 102 274 98" />
                    <path className="f" d="M160 66Q104 106 64 100" />
                    <circle className="a" cx="58" cy="30" r="4" />
                    <circle cx="58" cy="30" r="4" fill="none" stroke="#F5A300">
                      <animate attributeName="r" values="4;15;15" keyTimes="0;0.16;1" dur="5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values=".9;0;0" keyTimes="0;0.16;1" dur="5s" repeatCount="indefinite" />
                    </circle>
                    <circle className="a" cx="266" cy="28" r="4" />
                    <circle cx="266" cy="28" r="4" fill="none" stroke="#F5A300">
                      <animate attributeName="r" values="4;15;15" keyTimes="0;0.16;1" dur="5s" begin="-3.75s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values=".9;0;0" keyTimes="0;0.16;1" dur="5s" begin="-3.75s" repeatCount="indefinite" />
                    </circle>
                    <circle className="a" cx="274" cy="98" r="4" />
                    <circle cx="274" cy="98" r="4" fill="none" stroke="#F5A300">
                      <animate attributeName="r" values="4;15;15" keyTimes="0;0.16;1" dur="5s" begin="-2.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values=".9;0;0" keyTimes="0;0.16;1" dur="5s" begin="-2.5s" repeatCount="indefinite" />
                    </circle>
                    <circle className="a" cx="64" cy="100" r="4" />
                    <circle cx="64" cy="100" r="4" fill="none" stroke="#F5A300">
                      <animate attributeName="r" values="4;15;15" keyTimes="0;0.16;1" dur="5s" begin="-1.25s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values=".9;0;0" keyTimes="0;0.16;1" dur="5s" begin="-1.25s" repeatCount="indefinite" />
                    </circle>
                    <circle className="n" r="4.5" opacity="0">
                      <animateMotion dur="5s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.14;0.52;1" path="M160 66Q104 32 58 30" />
                      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.13;0.14;0.52;0.6;1" dur="5s" repeatCount="indefinite" />
                    </circle>
                    <circle className="n" r="4.5" opacity="0">
                      <animateMotion dur="5s" begin="-3.75s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.14;0.52;1" path="M160 66Q220 26 266 28" />
                      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.13;0.14;0.52;0.6;1" dur="5s" begin="-3.75s" repeatCount="indefinite" />
                    </circle>
                    <circle className="n" r="4.5" opacity="0">
                      <animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.14;0.52;1" path="M160 66Q226 102 274 98" />
                      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.13;0.14;0.52;0.6;1" dur="5s" begin="-2.5s" repeatCount="indefinite" />
                    </circle>
                    <circle className="n" r="4.5" opacity="0">
                      <animateMotion dur="5s" begin="-1.25s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.14;0.52;1" path="M160 66Q104 106 64 100" />
                      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.13;0.14;0.52;0.6;1" dur="5s" begin="-1.25s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="160" cy="66" r="14" fill="none" stroke="var(--sky)" strokeOpacity=".55">
                      <animate attributeName="r" values="12;21;12" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="160" cy="66" r="8" className="n" />
                    <text x="160" y="100" textAnchor="middle">
                      AJIL FLEET
                    </text>
                    <text x="160" y="120" textAnchor="middle">
                      ORDER IN · RIDER OUT
                    </text>
                  </svg>
                </div>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide pricing and timing">
                    Pricing and timing
                  </button>
                  <div className="more-c">
                    <dl className="fx">
                      <div>
                        <dt>
                          Best for
                        </dt>
                        <dd>
                          Variable or growing order volume
                        </dd>
                      </div>
                      <div>
                        <dt>
                          You pay
                        </dt>
                        <dd>
                          Per delivery, with no minimum
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Live in
                        </dt>
                        <dd>
                          Operational from day one
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Software
                        </dt>
                        <dd>
                          Dispatch, tracking and dashboards at no separate charge
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Also
                        </dt>
                        <dd>
                          Fulfilment and storage, quoted on request
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
              <div className="pn-i">
                <p className="lb">
                  02 · Our shared fleet
                </p>
                <p className="h2s">
                  On-demand logistics
                </p>
                <p>
                  Delivery, fulfilment and storage from Ajil's shared riders, vehicles and warehouses. Flex up for peaks, down on quiet days.
                </p>
                <ul className="cl">
                  <li>
                    Same-day, scheduled and surge capacity
                  </li>
                  <li>
                    Express delivery in 60 to 90 minutes
                  </li>
                  <li>
                    Bulk and batch drops for marketplaces
                  </li>
                  <li>
                    Cash on delivery, reconciled for you
                  </li>
                  <li>
                    Chilled delivery by refrigerated van
                  </li>
                  <li>
                    Fulfilment: we pick, pack and send out your orders
                  </li>
                  <li>
                    Storage: keep your stock with us
                  </li>
                </ul>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Use on-demand
                  </Link>
                </div>
              </div>
            </div>
            <div className="pn" data-k="managed">
              <div className="pn-m">
                <div className="tile">
                  <svg className="tl" viewBox="0 0 320 132" role="img" aria-label="One flow from your app to the customer's door: app, orders, dispatch, doorstep">
                    <path className="f" d="M52 52H268" />
                    <circle className="n" r="4">
                      <animateMotion dur="4.5s" repeatCount="indefinite" path="M52 52H268" />
                    </circle>
                    <rect x="34" y="34" width="36" height="36" rx="7" fill="var(--d2)" stroke="var(--sky)">
                      <animate attributeName="fill" values="#2B2BE0;#14164A;#14164A;#2B2BE0" data-cv="var(--blue);var(--d2);var(--d2);var(--blue)" keyTimes="0;0.16;0.9;1" dur="4.5s" repeatCount="indefinite" />
                    </rect>
                    <rect x="106" y="34" width="36" height="36" rx="7" fill="var(--d2)" stroke="var(--sky)">
                      <animate attributeName="fill" values="#14164A;#14164A;#2B2BE0;#14164A;#14164A" data-cv="var(--d2);var(--d2);var(--blue);var(--d2);var(--d2)" keyTimes="0;0.22;0.33;0.5;1" dur="4.5s" repeatCount="indefinite" />
                    </rect>
                    <rect x="178" y="34" width="36" height="36" rx="7" fill="var(--d2)" stroke="var(--sky)">
                      <animate attributeName="fill" values="#14164A;#14164A;#2B2BE0;#14164A;#14164A" data-cv="var(--d2);var(--d2);var(--blue);var(--d2);var(--d2)" keyTimes="0;0.55;0.66;0.83;1" dur="4.5s" repeatCount="indefinite" />
                    </rect>
                    <rect x="250" y="34" width="36" height="36" rx="7" fill="var(--d2)" stroke="var(--sky)">
                      <animate attributeName="fill" values="#14164A;#14164A;#2B2BE0" data-cv="var(--d2);var(--d2);var(--blue)" keyTimes="0;0.88;1" dur="4.5s" repeatCount="indefinite" />
                    </rect>
                    <rect className="i" x="46" y="42" width="12" height="20" rx="2.5" />
                    <path className="i" d="M50 58h4" />
                    <path className="i" d="M116 46h16M116 52h16M116 58h10" />
                    <path className="i" d="M189 58c0-9 14-3 14-12" />
                    <circle className="n" cx="189" cy="58" r="2.2" />
                    <circle className="n" cx="203" cy="46" r="2.2" />
                    <path className="i" d="M259 53l9-8 9 8M262 51v9h12v-9" />
                    <text x="52" y="88" textAnchor="middle">
                      APP / WEB
                    </text>
                    <text x="124" y="88" textAnchor="middle">
                      ORDERS
                    </text>
                    <text x="196" y="88" textAnchor="middle">
                      DISPATCH
                    </text>
                    <text x="268" y="88" textAnchor="middle">
                      DOORSTEP
                    </text>
                    <text x="160" y="120" textAnchor="middle">
                      BUILT AND RUN BY ONE TEAM
                    </text>
                  </svg>
                </div>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide pricing and timing">
                    Pricing and timing
                  </button>
                  <div className="more-c">
                    <dl className="fx">
                      <div>
                        <dt>
                          Best for
                        </dt>
                        <dd>
                          Brands that want the whole ecosystem run for them
                        </dd>
                      </div>
                      <div>
                        <dt>
                          You pay
                        </dt>
                        <dd>
                          One contract with custom SLAs
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Live in
                        </dt>
                        <dd>
                          A phased plan, reviewed every quarter
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Accountable
                        </dt>
                        <dd>
                          One leadership team and one number to call
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
              <div className="pn-i">
                <p className="lb">
                  03 · End to end
                </p>
                <p className="h2s">
                  Managed services
                </p>
                <p>
                  We build your app or website and run the logistics behind it, against the KPIs you set.
                </p>
                <ul className="cl">
                  <li>
                    Your app and website, designed and built
                  </li>
                  <li>
                    Admin panel, catalogue and order management
                  </li>
                  <li>
                    ERP, POS and payment integrations
                  </li>
                  <li>
                    Network design, hiring, warehouse leasing and fleet
                  </li>
                  <li>
                    Dark-store and warehouse operations
                  </li>
                </ul>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Outsource to Ajil
                  </Link>
                  <Link className="btn alt" href="/#s-managed" data-jump="s-managed">
                    See a store we would build
                  </Link>
                </div>
              </div>
            </div>
            <div className="pn" data-k="saas">
              <div className="pn-m">
                <div className="tile">
                  <svg className="tl" viewBox="0 0 320 132" role="img" aria-label="A dispatch dashboard with live order bars">
                    <rect x="36" y="12" width="248" height="108" rx="5" fill="var(--d2)" stroke="var(--sky)" strokeOpacity=".45" />
                    <circle cx="48" cy="23" r="2.2" fill="#F5A300" />
                    <circle cx="56" cy="23" r="2.2" fill="var(--sky)" />
                    <circle cx="64" cy="23" r="2.2" fill="#3DD598" />
                    <path className="f" d="M36 33H284" />
                    <rect x="48" y="44" width="34" height="4" rx="2" fill="var(--od2)" />
                    <rect x="48" y="53" width="92" height="4" rx="2" fill="var(--on)" fillOpacity=".12" />
                    <rect x="48" y="53" width="30" height="4" rx="2" fill="#F5A300">
                      <animate attributeName="width" values="12;92;92;12" keyTimes="0;0.7;0.92;1" dur="5s" repeatCount="indefinite" />
                    </rect>
                    <rect x="48" y="66" width="46" height="4" rx="2" fill="var(--od2)" />
                    <rect x="48" y="75" width="92" height="4" rx="2" fill="var(--on)" fillOpacity=".12" />
                    <rect x="48" y="75" width="60" height="4" rx="2" fill="var(--sky)">
                      <animate attributeName="width" values="40;92;92;40" keyTimes="0;0.6;0.9;1" dur="6s" repeatCount="indefinite" />
                    </rect>
                    <rect x="48" y="88" width="28" height="4" rx="2" fill="var(--od2)" />
                    <rect x="48" y="97" width="92" height="4" rx="2" fill="var(--on)" fillOpacity=".12" />
                    <rect x="48" y="97" width="92" height="4" rx="2" fill="#3DD598" />
                    <rect x="166" y="80" width="11" height="28" rx="1.5" fill="var(--sky)">
                      <animate attributeName="height" values="28;48;32;28" dur="4s" repeatCount="indefinite" />
                      <animate attributeName="y" values="80;60;76;80" dur="4s" repeatCount="indefinite" />
                    </rect>
                    <rect x="184" y="64" width="11" height="44" rx="1.5" fill="var(--sky)">
                      <animate attributeName="height" values="44;30;56;44" dur="4.6s" repeatCount="indefinite" />
                      <animate attributeName="y" values="64;78;52;64" dur="4.6s" repeatCount="indefinite" />
                    </rect>
                    <rect x="202" y="72" width="11" height="36" rx="1.5" fill="var(--sky)">
                      <animate attributeName="height" values="36;58;40;36" dur="3.6s" repeatCount="indefinite" />
                      <animate attributeName="y" values="72;50;68;72" dur="3.6s" repeatCount="indefinite" />
                    </rect>
                    <rect x="220" y="56" width="11" height="52" rx="1.5" fill="var(--on)">
                      <animate attributeName="height" values="52;62;44;52" dur="5s" repeatCount="indefinite" />
                      <animate attributeName="y" values="56;46;64;56" dur="5s" repeatCount="indefinite" />
                    </rect>
                    <rect x="238" y="76" width="11" height="32" rx="1.5" fill="var(--sky)">
                      <animate attributeName="height" values="32;44;26;32" dur="4.2s" repeatCount="indefinite" />
                      <animate attributeName="y" values="76;64;82;76" dur="4.2s" repeatCount="indefinite" />
                    </rect>
                    <rect x="256" y="66" width="11" height="42" rx="1.5" fill="var(--sky)">
                      <animate attributeName="height" values="42;54;36;42" dur="3.9s" repeatCount="indefinite" />
                      <animate attributeName="y" values="66;54;72;66" dur="3.9s" repeatCount="indefinite" />
                    </rect>
                  </svg>
                </div>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide pricing and timing">
                    Pricing and timing
                  </button>
                  <div className="more-c">
                    <dl className="fx">
                      <div>
                        <dt>
                          Best for
                        </dt>
                        <dd>
                          Operators with their own fleet and people
                        </dd>
                      </div>
                      <div>
                        <dt>
                          You pay
                        </dt>
                        <dd>
                          A monthly licence.{" "}
                          <Link href="/products#s-pricing" data-jump="s-pricing">
                            See the plans
                          </Link>
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Live in
                        </dt>
                        <dd>
                          Trial sandbox within 24 hours
                        </dd>
                      </div>
                      <div>
                        <dt>
                          Fits
                        </dt>
                        <dd>
                          Your stack, through the API and webhooks
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
              <div className="pn-i">
                <p className="lb">
                  04 · Software only
                </p>
                <p className="h2s">
                  Software as a service
                </p>
                <p>
                  License the Ajil platform to run your own fleet. White-label and API-first.
                </p>
                <ul className="cl">
                  <li>
                    Dispatch console with auto-assignment
                  </li>
                  <li>
                    Driver and rider apps with proof of delivery
                  </li>
                  <li>
                    Customer tracking pages
                  </li>
                  <li>
                    TMS and WMS modules
                  </li>
                  <li>
                    A unified control tower across every order
                  </li>
                </ul>
                <div className="cta">
                  <Link className="btn" href="/products">
                    See the products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec tint" id="s-process">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              Process
            </p>
            <h2>
              How we get your{" "}
              <em>
                operation running
              </em>
              .
            </h2>
          </div>
          <div className="st-w rv" data-live="">
            <i className="st-v">
              <svg className="vh" viewBox="0 0 44 26" aria-hidden="true">
                <g transform="translate(22 24)">
                  <g className="bd">
                    <rect x="-15" y="-14" width="21.5" height="11.4" rx="2.4" fill="var(--vb,var(--acc))" />
                    <path d="M6.5-11.6h4.1q4 .6 4.8 5.2v3.8H6.5z" fill="var(--vb,var(--acc))" />
                    <path d="M8.4-10.2h2.2q2 .4 2.6 3.4H8.4z" fill="var(--vd,var(--deep))" />
                    <path d="M-12-11.2h9v1.5h-9zM-12-8.4h5.5v1.5H-12z" fill="var(--vs,var(--on))" />
                  </g>
                  <g className="wh">
                    <circle cx="-8.2" cy="-2.7" r="2.7" fill="var(--vs,var(--on))" />
                    <circle cx="-8.2" cy="-2.7" r="1" fill="var(--vd,var(--deep))" />
                    <circle cx="-6.6" cy="-2.7" r=".5" fill="var(--vd,var(--deep))" />
                  </g>
                  <g className="wh">
                    <circle cx="9.6" cy="-2.7" r="2.7" fill="var(--vs,var(--on))" />
                    <circle cx="9.6" cy="-2.7" r="1" fill="var(--vd,var(--deep))" />
                    <circle cx="11.2" cy="-2.7" r=".5" fill="var(--vd,var(--deep))" />
                  </g>
                </g>
              </svg>
            </i>
            <ol className="steps">
              <li>
                <h3>
                  Consult
                </h3>
                <p>
                  We assess your volumes, zones and SLAs.
                </p>
              </li>
              <li>
                <h3>
                  Design
                </h3>
                <p>
                  We model the network, fleet mix and unit economics.
                </p>
              </li>
              <li>
                <h3>
                  Deploy
                </h3>
                <p>
                  We hire, train, configure and launch.
                </p>
              </li>
              <li>
                <h3>
                  Operate
                </h3>
                <p>
                  24/7 control room, live re-routing, monthly reviews.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
