// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";
import type { CSSProperties } from "react";

export default function HomeView() {
  return (
    <div className="view on" data-view="home">
      <section className="hero" data-m="1">
        <HeroSky />
        <div className="w">
          <p className="lb hl">
            <i className="live" />
            On the road 24/7 across Qatar
          </p>
          <h1>
            <span className="ln">
              <span>
                Last-mile delivery & logistics
              </span>
            </span>
            <span className="ln">
              <em>
                from Qatar to the world.
              </em>
            </span>
          </h1>
          <p className="lead">
            We deliver orders for brands across Qatar with our own fleet, dispatch and software. Proven here, built to travel.
          </p>
          <div className="cta">
            <Link className="btn lt" href="/contact">
              Talk to a logistics delivery expert
            </Link>
            <Link className="btn gl" href="/dispatch">
              See how dispatch works
            </Link>
          </div>
        </div>
      </section>
      <section className="brands">
        <p className="lb">
          60+ brands trust Ajil to run their last-mile operations
        </p>
        <div className="mq">
          <ul>
            <li>
              KeeTa
            </li>
            <li>
              Careem
            </li>
            <li>
              noon
            </li>
            <li>
              W Pharmacy
            </li>
            <li>
              Amazon
            </li>
            <li>
              Papa Johns
            </li>
            <li>
              Temu
            </li>
            <li>
              iMile
            </li>
            <li>
              Diet Delights
            </li>
            <li>
              Rare Group
            </li>
            <li>
              LuLu Hypermarket
            </li>
            <li>
              Carrefour
            </li>
            <li>
              Pizza Hut
            </li>
            <li>
              McDonald's
            </li>
            <li>
              Ninja
            </li>
          </ul>
          <ul aria-hidden="true">
            <li>
              KeeTa
            </li>
            <li>
              Careem
            </li>
            <li>
              noon
            </li>
            <li>
              W Pharmacy
            </li>
            <li>
              Amazon
            </li>
            <li>
              Papa Johns
            </li>
            <li>
              Temu
            </li>
            <li>
              iMile
            </li>
            <li>
              Diet Delights
            </li>
            <li>
              Rare Group
            </li>
            <li>
              LuLu Hypermarket
            </li>
            <li>
              Carrefour
            </li>
            <li>
              Pizza Hut
            </li>
            <li>
              McDonald's
            </li>
            <li>
              Ninja
            </li>
          </ul>
        </div>
      </section>
      <section className="sec tint" id="s-models">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              What we do
            </p>
            <h2>
              Four ways to{" "}
              <em>
                partner with us
              </em>
              .
            </h2>
            <p className="lead">
              We get your orders to your customers. Start with one model and move to another. One contract covers all four.
            </p>
          </div>
          <ol className="ix rv" id="ix" aria-label="The four service models">
            <li>
              <button type="button" aria-current="true">
                <span className="lb">
                  01
                </span>
                <b>
                  Dedicated logistics
                </b>
                <span>
                  Your own riders and vehicles, in your colours.
                </span>
              </button>
            </li>
            <li>
              <button type="button" aria-current="false">
                <span className="lb">
                  02
                </span>
                <b>
                  On-demand logistics
                </b>
                <span>
                  Delivery, fulfilment and storage, as you need them.
                </span>
              </button>
            </li>
            <li>
              <button type="button" aria-current="false">
                <span className="lb">
                  03
                </span>
                <b>
                  Managed services
                </b>
                <span>
                  We build your app and website, and deliver.
                </span>
              </button>
            </li>
            <li>
              <button type="button" aria-current="false">
                <span className="lb">
                  04
                </span>
                <b>
                  Software as a service
                </b>
                <span>
                  Our platform, run with your own fleet.
                </span>
              </button>
            </li>
          </ol>
          <div className="cfw">
            <div className="ring" id="ring" data-auto="5200" role="group" aria-roledescription="carousel" aria-label="Service models" tabIndex={0}>
              <div className="ring-s">
                <article className="card mc cfc" data-k="dedicated">
                  <div className="tile">
                    <span className="lb">
                      01 / 04
                    </span>
                    <svg className="tl" viewBox="0 0 320 132" role="img" aria-label="Three riders circling one dedicated route from your store">
                      <path className="f" d="M92 30H236a32 32 0 0 1 0 64H92a32 32 0 0 1 0-64Z" />
                      <path className="r" strokeDasharray="5 11" d="M92 30H236a32 32 0 0 1 0 64H92a32 32 0 0 1 0-64Z">
                        <animate attributeName="stroke-dashoffset" from="0" to="-64" dur="2.4s" repeatCount="indefinite" />
                      </path>
                      <circle className="a" cx="150" cy="30" r="3.5" />
                      <circle className="a" cx="268" cy="62" r="3.5" />
                      <circle className="a" cx="196" cy="94" r="3.5" />
                      <circle className="a" cx="118" cy="94" r="3.5" />
                      <g>
                        <circle r="10" fill="var(--on)" fillOpacity=".18" />
                        <circle r="5.5" className="n" />
                        <animateMotion dur="9s" repeatCount="indefinite" path="M92 30H236a32 32 0 0 1 0 64H92a32 32 0 0 1 0-64Z" />
                      </g>
                      <g>
                        <circle r="10" fill="var(--on)" fillOpacity=".18" />
                        <circle r="5.5" className="n" />
                        <animateMotion dur="9s" begin="-3s" repeatCount="indefinite" path="M92 30H236a32 32 0 0 1 0 64H92a32 32 0 0 1 0-64Z" />
                      </g>
                      <g>
                        <circle r="10" fill="var(--on)" fillOpacity=".18" />
                        <circle r="5.5" className="n" />
                        <animateMotion dur="9s" begin="-6s" repeatCount="indefinite" path="M92 30H236a32 32 0 0 1 0 64H92a32 32 0 0 1 0-64Z" />
                      </g>
                      <g transform="translate(60 62)">
                        <rect x="-14" y="-7" width="28" height="21" rx="2" fill="var(--on)" />
                        <path d="M-18-7 0-20 18-7Z" fill="var(--sky)" />
                        <rect x="-4" y="3" width="8" height="11" fill="var(--deep)" />
                      </g>
                      <text x="30" y="120">
                        YOUR STORE
                      </text>
                      <text x="198" y="120">
                        3 RIDERS · 1 BRAND
                      </text>
                    </svg>
                  </div>
                  <p className="lb">
                    Your own fleet
                  </p>
                  <h3>
                    Dedicated logistics
                  </h3>
                  <p>
                    A fleet and team that work only for your brand, in your colours.
                  </p>
                </article>
                <article className="card mc cfc" data-k="ondemand">
                  <div className="tile">
                    <span className="lb">
                      02 / 04
                    </span>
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
                  <p className="lb">
                    Our shared fleet
                  </p>
                  <h3>
                    On-demand logistics
                  </h3>
                  <p>
                    Delivery, fulfilment and storage from our shared network. Scale up and down with the day.
                  </p>
                </article>
                <article className="card mc cfc" data-k="managed">
                  <div className="tile">
                    <span className="lb">
                      03 / 04
                    </span>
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
                  <p className="lb">
                    End to end
                  </p>
                  <h3>
                    Managed services
                  </h3>
                  <p>
                    We build your app or website and run the logistics behind it.
                  </p>
                </article>
                <article className="card mc cfc" data-k="saas">
                  <div className="tile">
                    <span className="lb">
                      04 / 04
                    </span>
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
                  <p className="lb">
                    Software only
                  </p>
                  <h3>
                    Software as a service
                  </h3>
                  <p>
                    License the Ajil platform and run it with your own fleet.
                  </p>
                </article>
              </div>
            </div>
            <aside className="cf-d card rv" aria-live="polite">
              <p className="lb" id="cf-n" hidden>
                01 / 04
              </p>
              <p className="h2s" id="cf-t">
                Dedicated logistics
              </p>
              <div className="more" data-wide="">
                <button type="button" className="more-b" data-less="Hide details">
                  What is included
                </button>
                <div className="more-c">
                  <p id="cf-p">
                    Branded riders, a ring-fenced fleet and dark-store hubs, only for you.
                  </p>
                  <ul className="chips" id="cf-c">
                    <li>
                      Branded fleet
                    </li>
                    <li>
                      Dedicated warehouse
                    </li>
                    <li>
                      Dark stores
                    </li>
                    <li>
                      SLA-bound
                    </li>
                    <li>
                      Custom KPIs
                    </li>
                  </ul>
                  <dl className="mini" id="cf-m">
                    <div>
                      <dt className="lb">
                        You pay
                      </dt>
                      <dd>
                        Reserved capacity
                      </dd>
                    </div>
                    <div>
                      <dt className="lb">
                        Live in
                      </dt>
                      <dd>
                        8 to 12 weeks
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
              <div className="cta">
                <Link className="btn" id="cf-a" href="/services?tab=dedicated#s-deck" data-tab="dedicated">
                  Explore this model
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="hg" id="s-qatar">
        <div className="w hg-g">
          <figure className="hg-m rv">
            <i />
            <i />
            <i />
            <div className="qm" role="img" aria-label="Relief map of Qatar" />
          </figure>
          <div className="hg-c">
            <div className="hd rv">
              <p className="lb">
                Home ground
              </p>
              <h2>
                Built in Qatar.{" "}
                <em>
                  Proven on its roads
                </em>
                .
              </h2>
              <p className="lead">
                Shaped by daily deliveries across this country.
              </p>
            </div>
            <div className="cvl rv" data-live="" role="group" aria-label="Where we deliver">
              <p className="lb">
                Where we deliver
              </p>
              <div>
                <i aria-hidden="true" />
                <ol>
                  <li>
                    Al Khor
                  </li>
                  <li>
                    Lusail
                  </li>
                  <li>
                    Doha
                  </li>
                  <li>
                    Al Wakra
                  </li>
                  <li className="nx">
                    The world
                  </li>
                </ol>
              </div>
              <p className="sm">
                In Doha: The Pearl, West Bay, Msheireb and every district between.
              </p>
            </div>
            <div className="stats rv" role="group" aria-label="Ajil in numbers">
              <div>
                <b className="num">
                  <span data-to="600">
                    600
                  </span>
                  <small>
                    +
                  </small>
                </b>
                <span className="lb">
                  Riders in Qatar
                </span>
              </div>
              <div>
                <b className="num">
                  <span data-to="98.4" data-dec="1">
                    98.4
                  </span>
                  <small>
                    %
                  </small>
                </b>
                <span className="lb">
                  SLA adherence
                </span>
              </div>
              <div>
                <b className="num">
                  <span data-to="4">
                    4
                  </span>
                  <small>
                    hubs
                  </small>
                </b>
                <span className="lb">
                  Across Qatar
                </span>
              </div>
              <div>
                <b className="num">
                  <span data-to="60">
                    60
                  </span>
                  <small>
                    +
                  </small>
                </b>
                <span className="lb">
                  Brands served
                </span>
              </div>
            </div>
            <div className="cta rv">
              <Link className="btn alt" href="/about#s-network" data-jump="s-network">
                See the network
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec lm" id="s-lastmile">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Last-mile delivery
            </p>
            <h2>
              Last-mile delivery across Qatar,{" "}
              <em>
                run by our own fleet
              </em>
              .
            </h2>
            <p className="lead">
              From your store, kitchen or warehouse to your customer's door.
            </p>
          </div>
          <div className="bt" data-live="">
            <article className="bt-t bt-a rv">
              <svg className="bt-map" viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <g fill="none" stroke="var(--on)" strokeOpacity=".06">
                  <path d="M60 0V520" />
                  <path d="M120 0V520" />
                  <path d="M180 0V520" />
                  <path d="M240 0V520" />
                  <path d="M300 0V520" />
                  <path d="M360 0V520" />
                  <path d="M420 0V520" />
                  <path d="M480 0V520" />
                  <path d="M540 0V520" />
                  <path d="M0 40H560" />
                  <path d="M0 100H560" />
                  <path d="M0 160H560" />
                  <path d="M0 220H560" />
                  <path d="M0 280H560" />
                  <path d="M0 340H560" />
                  <path d="M0 400H560" />
                  <path d="M0 460H560" />
                </g>
                <g fill="none" stroke="var(--on)" strokeOpacity=".1" strokeWidth="2">
                  <circle cx="470" cy="250" r="150" />
                  <circle cx="470" cy="250" r="250" />
                  <circle cx="470" cy="250" r="360" />
                  <path d="M0 300H640M300 0V520" />
                </g>
                <path d="M560 0C520 70 590 130 556 200c-22 46 30 86 54 120 26 36 10 96 30 130V0z" fill="var(--d3)" />
                <ellipse cx="604" cy="150" rx="24" ry="18" fill="var(--d2)" stroke="var(--on)" strokeOpacity=".18" />
                <path d="M300 300H400V180H480" fill="none" stroke="var(--on)" strokeOpacity=".22" strokeWidth="2" strokeDasharray="3 6" />
                <path id="bt-r1" d="M300 300H400V180H480" pathLength="1" fill="none" stroke="var(--acc)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1">
                  <animate attributeName="stroke-dashoffset" dur="7s" begin="0s" repeatCount="indefinite" values="1;0;0;1" keyTimes="0;.7;.94;1" />
                </path>
                <circle cx="480" cy="180" r="15" fill="none" stroke="var(--acc)" strokeWidth="2" opacity="0">
                  <animate attributeName="r" dur="7s" begin="0s" repeatCount="indefinite" values="7;7;24;24" keyTimes="0;.7;.9;1" />
                  <animate attributeName="opacity" dur="7s" begin="0s" repeatCount="indefinite" values="0;0;.9;0;0" keyTimes="0;.69;.72;.9;1" />
                </circle>
                <circle cx="480" cy="180" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.4">
                  <animate attributeName="fill" dur="7s" begin="0s" repeatCount="indefinite" values="#0A0A3C;#0A0A3C;#33D6A8;#33D6A8;#0A0A3C" data-cv="var(--deep);var(--deep);var(--acc);var(--acc);var(--deep)" keyTimes="0;.69;.72;.96;1" />
                </circle>
                <text x="480" y="207" textAnchor="middle">
                  WEST BAY
                </text>
                <g transform="translate(396 156)">
                  <rect x="0" y="-12" width="70" height="24" rx="12" fill="var(--deep)" stroke="var(--on)" strokeOpacity=".28" />
                  <text className="c" x="35" y="4.5" textAnchor="middle">
                    12 MIN
                  </text>
                </g>
                <circle r="6.5" fill="var(--on)" stroke="var(--deep)" strokeWidth="2">
                  <animateMotion dur="7s" begin="0s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.7;1">
                    <mpath href="#bt-r1" />
                  </animateMotion>
                  <animate attributeName="opacity" dur="7s" begin="0s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;.7;.74;1" />
                </circle>
                <path d="M300 300V150H380V62H450" fill="none" stroke="var(--on)" strokeOpacity=".22" strokeWidth="2" strokeDasharray="3 6" />
                <path id="bt-r2" d="M300 300V150H380V62H450" pathLength="1" fill="none" stroke="var(--on)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1">
                  <animate attributeName="stroke-dashoffset" dur="7s" begin="-2.6s" repeatCount="indefinite" values="1;0;0;1" keyTimes="0;.7;.94;1" />
                </path>
                <circle cx="450" cy="62" r="15" fill="none" stroke="var(--acc)" strokeWidth="2" opacity="0">
                  <animate attributeName="r" dur="7s" begin="-2.6s" repeatCount="indefinite" values="7;7;24;24" keyTimes="0;.7;.9;1" />
                  <animate attributeName="opacity" dur="7s" begin="-2.6s" repeatCount="indefinite" values="0;0;.9;0;0" keyTimes="0;.69;.72;.9;1" />
                </circle>
                <circle cx="450" cy="62" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.4">
                  <animate attributeName="fill" dur="7s" begin="-2.6s" repeatCount="indefinite" values="#0A0A3C;#0A0A3C;#33D6A8;#33D6A8;#0A0A3C" data-cv="var(--deep);var(--deep);var(--acc);var(--acc);var(--deep)" keyTimes="0;.69;.72;.96;1" />
                </circle>
                <text x="450" y="89" textAnchor="middle">
                  LUSAIL
                </text>
                <g transform="translate(366 38)">
                  <rect x="0" y="-12" width="70" height="24" rx="12" fill="var(--deep)" stroke="var(--on)" strokeOpacity=".28" />
                  <text className="c" x="35" y="4.5" textAnchor="middle">
                    18 MIN
                  </text>
                </g>
                <circle r="6.5" fill="var(--on)" stroke="var(--deep)" strokeWidth="2">
                  <animateMotion dur="7s" begin="-2.6s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.7;1">
                    <mpath href="#bt-r2" />
                  </animateMotion>
                  <animate attributeName="opacity" dur="7s" begin="-2.6s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;.7;.74;1" />
                </circle>
                <path d="M300 300V380H420V440H470" fill="none" stroke="var(--on)" strokeOpacity=".22" strokeWidth="2" strokeDasharray="3 6" />
                <path id="bt-r3" d="M300 300V380H420V440H470" pathLength="1" fill="none" stroke="var(--sky)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1">
                  <animate attributeName="stroke-dashoffset" dur="7s" begin="-4.9s" repeatCount="indefinite" values="1;0;0;1" keyTimes="0;.7;.94;1" />
                </path>
                <circle cx="470" cy="440" r="15" fill="none" stroke="var(--acc)" strokeWidth="2" opacity="0">
                  <animate attributeName="r" dur="7s" begin="-4.9s" repeatCount="indefinite" values="7;7;24;24" keyTimes="0;.7;.9;1" />
                  <animate attributeName="opacity" dur="7s" begin="-4.9s" repeatCount="indefinite" values="0;0;.9;0;0" keyTimes="0;.69;.72;.9;1" />
                </circle>
                <circle cx="470" cy="440" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.4">
                  <animate attributeName="fill" dur="7s" begin="-4.9s" repeatCount="indefinite" values="#0A0A3C;#0A0A3C;#33D6A8;#33D6A8;#0A0A3C" data-cv="var(--deep);var(--deep);var(--acc);var(--acc);var(--deep)" keyTimes="0;.69;.72;.96;1" />
                </circle>
                <text x="470" y="467" textAnchor="middle">
                  AL WAKRA
                </text>
                <g transform="translate(440 404)">
                  <rect x="0" y="-12" width="70" height="24" rx="12" fill="var(--deep)" stroke="var(--on)" strokeOpacity=".28" />
                  <text className="c" x="35" y="4.5" textAnchor="middle">
                    24 MIN
                  </text>
                </g>
                <circle r="6.5" fill="var(--on)" stroke="var(--deep)" strokeWidth="2">
                  <animateMotion dur="7s" begin="-4.9s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.7;1">
                    <mpath href="#bt-r3" />
                  </animateMotion>
                  <animate attributeName="opacity" dur="7s" begin="-4.9s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;.7;.74;1" />
                </circle>
                <path d="M300 300H210V205H150" fill="none" stroke="var(--on)" strokeOpacity=".22" strokeWidth="2" strokeDasharray="3 6" />
                <path id="bt-r4" d="M300 300H210V205H150" pathLength="1" fill="none" stroke="var(--on)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1">
                  <animate attributeName="stroke-dashoffset" dur="7s" begin="-1.3s" repeatCount="indefinite" values="1;0;0;1" keyTimes="0;.7;.94;1" />
                </path>
                <circle cx="150" cy="205" r="15" fill="none" stroke="var(--acc)" strokeWidth="2" opacity="0">
                  <animate attributeName="r" dur="7s" begin="-1.3s" repeatCount="indefinite" values="7;7;24;24" keyTimes="0;.7;.9;1" />
                  <animate attributeName="opacity" dur="7s" begin="-1.3s" repeatCount="indefinite" values="0;0;.9;0;0" keyTimes="0;.69;.72;.9;1" />
                </circle>
                <circle cx="150" cy="205" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.4">
                  <animate attributeName="fill" dur="7s" begin="-1.3s" repeatCount="indefinite" values="#0A0A3C;#0A0A3C;#33D6A8;#33D6A8;#0A0A3C" data-cv="var(--deep);var(--deep);var(--acc);var(--acc);var(--deep)" keyTimes="0;.69;.72;.96;1" />
                </circle>
                <text x="150" y="232" textAnchor="middle">
                  AL SADD
                </text>
                <circle r="6.5" fill="var(--on)" stroke="var(--deep)" strokeWidth="2">
                  <animateMotion dur="7s" begin="-1.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.7;1">
                    <mpath href="#bt-r4" />
                  </animateMotion>
                  <animate attributeName="opacity" dur="7s" begin="-1.3s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;.7;.74;1" />
                </circle>
                <circle cx="300" cy="300" r="14" fill="none" stroke="var(--acc)" strokeWidth="2">
                  <animate attributeName="r" dur="2.4s" repeatCount="indefinite" values="14;30" />
                  <animate attributeName="opacity" dur="2.4s" repeatCount="indefinite" values=".8;0" />
                </circle>
                <rect x="286" y="286" width="28" height="28" rx="8" fill="var(--acc)" />
                <path d="M293 302l7-7 7 7M295.500 300.500v6h9v-6" fill="none" stroke="var(--deep)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <text x="300" y="336" textAnchor="middle">
                  HUB
                </text>
              </svg>
              <span className="ill">
                Illustrative
              </span>
              <div className="bt-x">
                <h3>
                  Same-day delivery
                </h3>
                <p>
                  Ordered today, delivered today.
                </p>
              </div>
              <div className="bt-o" aria-hidden="true">
                <div>
                  <b>
                    AJL-31208
                  </b>
                  <span className="bt-st">
                    <i>
                      Assigned
                    </i>
                    <i>
                      Picked up
                    </i>
                    <i>
                      On the way
                    </i>
                    <i>
                      Delivered
                    </i>
                  </span>
                </div>
                <p>
                  <i />
                </p>
                <div>
                  <span>
                    West Bay
                  </span>
                  <span>
                    12 min
                  </span>
                </div>
              </div>
            </article>
            <article className="bt-t bt-b rv">
              <div className="bt-v" aria-hidden="true">
                <p className="bx-n">
                  <b>
                    60–90
                  </b>
                  <small>
                    min
                  </small>
                </p>
                <p className="bx-b">
                  <i />
                </p>
                <p className="bx-l">
                  <span>
                    Ordered
                  </span>
                  <span>
                    Delivered
                  </span>
                </p>
              </div>
              <div className="bt-x">
                <h3>
                  Express delivery
                </h3>
                <p>
                  Urgent orders go to the nearest rider.
                </p>
              </div>
            </article>
            <article className="bt-t bt-c rv">
              <div className="bt-v v-sl" aria-hidden="true">
                <span>
                  10:00–12:00
                </span>
                <span>
                  14:00–16:00
                  <i>
                    ✓
                  </i>
                </span>
                <span>
                  18:00–20:00
                </span>
              </div>
              <div className="bt-x">
                <h3>
                  Scheduled delivery
                </h3>
                <p>
                  Your customer picks the slot.
                </p>
              </div>
            </article>
            <article className="bt-t bt-d rv">
              <div className="bt-v v-ch" aria-hidden="true">
                <span className="ch-k">
                  <i />
                  In range
                </span>
                <svg viewBox="0 0 240 96" preserveAspectRatio="none">
                  <rect x="0" y="20" width="240" height="56" fill="var(--acc)" fillOpacity=".14" />
                  <path d="M0 20H240M0 76H240" stroke="var(--acc)" strokeOpacity=".5" strokeDasharray="4 5" fill="none" />
                  <path className="ch-l" pathLength="1" d="M0 50C18 36 34 62 54 47S92 36 112 50s40 14 62-4 44 16 66 2" vectorEffect="non-scaling-stroke" fill="none" stroke="var(--on)" strokeWidth="2.600" strokeLinecap="round" />
                </svg>
              </div>
              <div className="bt-x">
                <h3>
                  Chilled delivery
                </h3>
                <p>
                  Cold from store to door.
                </p>
              </div>
            </article>
            <article className="bt-t bt-e rv">
              <div className="bt-v v-cod" aria-hidden="true">
                <p>
                  <i />
                  <span>
                    <b>
                      Collected
                    </b>
                    <b>
                      Settled
                    </b>
                  </span>
                </p>
                <p>
                  <i />
                  <span>
                    <b>
                      Collected
                    </b>
                    <b>
                      Settled
                    </b>
                  </span>
                </p>
                <p>
                  <i />
                  <span>
                    <b>
                      Collected
                    </b>
                    <b>
                      Settled
                    </b>
                  </span>
                </p>
              </div>
              <div className="bt-x">
                <h3>
                  Cash on delivery
                </h3>
                <p>
                  Collected at the door, settled to you.
                </p>
              </div>
            </article>
            <article className="bt-t bt-f rv">
              <div className="bt-v v-ms" aria-hidden="true">
                <div className="ms-r">
                  <i />
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                  <span>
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
                  </span>
                </div>
                <p className="bx-l">
                  <span>
                    One van
                  </span>
                  <span>
                    Six drops
                  </span>
                </p>
              </div>
              <div className="bt-x">
                <h3>
                  Bulk and business drops
                </h3>
                <p>
                  Cars and vans for big orders.
                </p>
              </div>
            </article>
            <article className="bt-t bt-h rv">
              <div className="bt-v v-pod" aria-hidden="true">
                <div className="pd-ph">
                  <svg viewBox="0 0 120 84">
                    <path d="M74 78V16h34v62M80 78V24h22v54M98 52h.1" fill="none" stroke="var(--on)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="30" y="50" width="34" height="28" rx="3.500" fill="color-mix(in srgb,var(--on) 12%,transparent)" stroke="var(--on)" strokeWidth="2.2" />
                    <path d="M47 51v26" stroke="var(--acc)" strokeWidth="5" />
                    <path d="M8 78h108" stroke="var(--on)" strokeOpacity=".4" strokeWidth="2" />
                    <path d="M6 18V8h10M114 18V8h-10M6 66v10h10" fill="none" stroke="var(--acc)" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <i />
                  <b>
                    Photo
                  </b>
                </div>
                <div className="pd-sg">
                  <svg viewBox="0 0 120 44">
                    <path d="M6 36h108" stroke="var(--on)" strokeOpacity=".35" strokeWidth="1.500" strokeDasharray="3 4" />
                    <path className="pd-l" pathLength="1" d="M10 28c6-16 12-18 14-8s-6 14-2 6 10-18 14-10-2 12 4 6 8-12 12-6 2 10 8 4 10-10 16-4 8 6 20-6" fill="none" stroke="var(--on)" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <b>
                    Signature
                  </b>
                </div>
              </div>
              <div className="bt-x">
                <h3>
                  Proof of delivery
                </h3>
                <p>
                  A photo and a signature at every door.
                </p>
              </div>
            </article>
            <article className="bt-t bt-g rv">
              <div className="bt-x">
                <p className="lb">
                  The fleet
                </p>
                <h3>
                  The right vehicle for every order.
                </h3>
              </div>
              <div className="lm-rd" data-live="" aria-hidden="true">
                <svg className="vh" viewBox="0 0 44 26" aria-hidden="true">
                  <g transform="translate(22 24)">
                    <g className="bd">
                      <rect x="-12" y="-15.4" width="7.6" height="7.2" rx="1.5" fill="var(--vb,var(--acc))" />
                      <rect x="-9.6" y="-8.2" width="13" height="3.6" rx="1.6" fill="var(--vs,var(--on))" />
                      <path d="M2.2-4.6l3-7.8h2.2l1.8 8.2-2.6.6-1-3.8-1 2.8z" fill="var(--vs,var(--on))" />
                      <path d="M4.6-12.6l3.4-.6" stroke="var(--vs,var(--on))" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M-2.6-9.4l2-6.2" stroke="var(--vb,var(--acc))" strokeWidth="3.4" strokeLinecap="round" />
                      <path d="M-.4-14.6l5.8 2" stroke="var(--vb,var(--acc))" strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M-2.4-8.6l4.6 1.2.2 3" fill="none" stroke="var(--vs,var(--on))" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="-.2" cy="-18.6" r="2.7" fill="var(--vs,var(--on))" />
                    </g>
                    <g className="wh">
                      <circle cx="-6.6" cy="-2.7" r="2.7" fill="var(--vd,var(--deep))" stroke="var(--vs,var(--on))" strokeWidth="1" />
                      <circle cx="-6.6" cy="-2.7" r="1" fill="var(--vs,var(--on))" />
                      <circle cx="-5.0" cy="-2.7" r=".5" fill="var(--vs,var(--on))" />
                    </g>
                    <g className="wh">
                      <circle cx="7.4" cy="-2.7" r="2.7" fill="var(--vd,var(--deep))" stroke="var(--vs,var(--on))" strokeWidth="1" />
                      <circle cx="7.4" cy="-2.7" r="1" fill="var(--vs,var(--on))" />
                      <circle cx="9.0" cy="-2.7" r=".5" fill="var(--vs,var(--on))" />
                    </g>
                  </g>
                </svg>
                <svg className="vh" viewBox="0 0 44 26" aria-hidden="true">
                  <g transform="translate(22 24)">
                    <g className="bd">
                      <path d="M-16-3.4v-3q0-1.6 2.4-1.8l4-.3 3.6-3.8q.6-.6 1.6-.6h7.8q1.2 0 2 .8l4 3.6 4.2.6q2.8.6 2.8 2.9v1.6q0 .8-.8.8h-30.8q-.8 0-.8-.8z" fill="var(--vs,var(--on))" />
                      <path d="M-8-8.7l2.5-2.9h4.2v2.9zM0-8.7v-2.9h3.3l4 2.9z" fill="var(--vd,var(--deep))" />
                      <path d="M-14.6-6.2h29.4v1.7h-29.4z" fill="var(--vb,var(--acc))" />
                    </g>
                    <g className="wh">
                      <circle cx="-9.6" cy="-2.7" r="2.7" fill="var(--vd,var(--deep))" stroke="var(--vs,var(--on))" strokeWidth="1" />
                      <circle cx="-9.6" cy="-2.7" r="1" fill="var(--vs,var(--on))" />
                      <circle cx="-8.0" cy="-2.7" r=".5" fill="var(--vs,var(--on))" />
                    </g>
                    <g className="wh">
                      <circle cx="9.8" cy="-2.7" r="2.7" fill="var(--vd,var(--deep))" stroke="var(--vs,var(--on))" strokeWidth="1" />
                      <circle cx="9.8" cy="-2.7" r="1" fill="var(--vs,var(--on))" />
                      <circle cx="11.4" cy="-2.7" r=".5" fill="var(--vs,var(--on))" />
                    </g>
                  </g>
                </svg>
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
                <i />
              </div>
              <ul className="lm-vl">
                <li>
                  <b>
                    Motorbikes
                  </b>
                  <span>
                    Food and small parcels
                  </span>
                </li>
                <li>
                  <b>
                    Cars
                  </b>
                  <span>
                    Bigger baskets
                  </span>
                </li>
                <li>
                  <b>
                    Vans
                  </b>
                  <span>
                    Bulk and chilled
                  </span>
                </li>
              </ul>
            </article>
          </div>
          <ul className="lm-k rv" data-live="">
            <li>
              Live tracking link for every customer
            </li>
            <li>
              Dispatch support around the clock
            </li>
            <li>
              API link to your store
            </li>
          </ul>
          <div className="cta rv">
            <Link className="btn lt" href="/contact">
              Get a delivery quote
            </Link>
            <Link className="btn gl" href="/services">
              Compare the four service models
            </Link>
          </div>
          <p className="nr rv">
            <Link className="lnk" href="/last-mile-delivery-qatar">
              How last-mile delivery in Qatar works and what drives the price
            </Link>
          </p>
        </div>
      </section>
      <section className="sec" id="s-journey">
        <div className="w jr-g">
          <div className="jr-copy rv">
            <p className="lb">
              Live tracking
            </p>
            <h2>
              Know exactly where{" "}
              <em>
                your order is
              </em>
              .
            </h2>
            <p className="lead">
              Every order gets a live tracking link your customers can follow.
            </p>
            <ol className="jr-steps" id="jr-steps">
              <li>
                <button type="button" data-s="0">
                  <b>
                    Received
                  </b>
                  <span>
                    The order lands in Ajil Dispatch straight from your checkout.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-s="1">
                  <b>
                    Picked up
                  </b>
                  <span>
                    The nearest rider is assigned and collects it from your store.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-s="2">
                  <b>
                    In transit
                  </b>
                  <span>
                    The route is stacked with nearby drops and re-planned live.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-s="3">
                  <b>
                    Out for delivery
                  </b>
                  <span>
                    Your customer gets a tracking link and a live ETA.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-s="4">
                  <b>
                    Delivered
                  </b>
                  <span>
                    Photo and signature proof of delivery closes the order.
                  </span>
                </button>
              </li>
            </ol>
            <div className="cta">
              <Link className="btn" href="/track">
                Track a delivery
              </Link>
            </div>
          </div>
          <div className="jr-stage card rv" id="jr">
            <svg className="jm" viewBox="0 0 640 430" role="img" aria-label="A rider leaves the hub, picks up an order at a store and delivers it to the customer">
              <rect width="640" height="430" fill="var(--tint)" />
              <path d="M486 0C452 58 512 118 482 178 462 230 532 282 512 342 502 392 530 416 532 430H640V0Z" fill="#DADDFB" />
              <ellipse cx="560" cy="110" rx="46" ry="34" fill="var(--tint)" />
              <path d="M470 132L518 118" stroke="var(--tint)" strokeWidth="9" strokeLinecap="round" />
              <g className="st">
                <path d="M0 60H470M0 120H452M0 180H470M0 240H480M0 300H500M0 360H506M60 0V430M150 0V430M240 0V430M330 0V430M420 0V430" />
              </g>
              <path className="rd" d="M0 300H500M210 0V430" />
              <g className="bk">
                <rect x="72" y="72" width="66" height="36" rx="6" />
                <rect x="162" y="132" width="36" height="36" rx="6" />
                <rect x="252" y="192" width="66" height="36" rx="6" />
                <rect x="342" y="72" width="66" height="36" rx="6" />
                <rect x="72" y="252" width="66" height="36" rx="6" />
                <rect x="342" y="312" width="66" height="36" rx="6" />
                <rect x="252" y="12" width="66" height="36" rx="6" />
              </g>
              <text x="350" y="40">
                LUSAIL
              </text>
              <text x="528" y="66">
                THE PEARL
              </text>
              <text x="346" y="168">
                WEST BAY
              </text>
              <text x="232" y="330">
                MSHEIREB
              </text>
              <text x="76" y="232">
                AL SADD
              </text>
              <path className="rt-b" d="M90 360H210V300H300V210H390V150H450V118H548" />
              <path className="rt-f" id="jr-path" d="M90 360H210V300H300V210H390V150H450V118H548" />
              <g className="pin">
                <rect x="72" y="344" width="36" height="32" rx="8" fill="var(--ink)" />
                <text x="78" y="364" style={{ fill: "var(--on)", letterSpacing: ".06em" }}>
                  HUB
                </text>
              </g>
              <g className="pin" id="jr-store">
                <circle cx="300" cy="300" r="22" fill="#F5A300" opacity=".22">
                  <animate attributeName="r" values="12;26;12" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="300" cy="300" r="10" fill="#F5A300" stroke="var(--on)" strokeWidth="3" />
                <text x="318" y="290">
                  STORE
                </text>
              </g>
              <g className="pin" id="jr-home">
                <circle cx="548" cy="118" r="11" fill="var(--on)" stroke="var(--ink)" strokeWidth="3" />
                <path d="M543 118l4 4 7-8" fill="none" stroke="var(--on)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <text x="520" y="148">
                  CUSTOMER
                </text>
              </g>
              <g id="jr-rider">
                <circle r="17" fill="var(--blue)" opacity=".2">
                  <animate attributeName="r" values="13;21;13" dur="1.6s" repeatCount="indefinite" />
                </circle>
                <circle r="9.5" fill="var(--blue)" stroke="var(--on)" strokeWidth="3.5" />
              </g>
            </svg>
            {" "}
            <span className="ill">
              Illustrative route
            </span>
            <div className="trk" aria-live="polite">
              <div className="trk-h">
                <b>
                  AJL-20481
                  <small>
                    via Ajil Logistics
                  </small>
                </b>
                <span className="stt nw" id="jr-stt">
                  Received
                </span>
              </div>
              <div className="dots" id="jr-dots">
                <i />
                <span className="cur">
                  Received
                </span>
                <span>
                  Picked up
                </span>
                <span>
                  In transit
                </span>
                <span>
                  Out for delivery
                </span>
                <span>
                  Delivered
                </span>
              </div>
              <p className="trk-e" id="jr-eta">
                Estimated delivery today by 3:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="mg" id="s-managed" data-step="0">
        <div className="w">
          <div className="mg-g">
            <div className="mg-c rv">
              <p className="lb">
                Managed services
              </p>
              <h2>
                No app or website yet?{" "}
                <em>
                  We build it and deliver for you
                </em>
                .
              </h2>
              <p className="lead">
                We build your app and website, then deliver every order with our own fleet.
              </p>
              <p className="lb">
                See it as your kind of store
              </p>
              <div className="tabs" role="group" aria-label="Kind of store">
                <button type="button" data-k="grocery" aria-pressed="true">
                  Grocery
                </button>
                <button type="button" data-k="pharmacy" aria-pressed="false">
                  Pharmacy
                </button>
                <button type="button" data-k="flowers" aria-pressed="false">
                  Flowers and gifts
                </button>
                <button type="button" data-k="beauty" aria-pressed="false">
                  Beauty
                </button>
                <button type="button" data-k="bakery" aria-pressed="false">
                  Bakery and cafe
                </button>
                <button type="button" data-k="fresh" aria-pressed="false">
                  Butchery and seafood
                </button>
              </div>
              <div className="cta">
                <Link className="btn lt" href="/contact">
                  Plan your launch
                </Link>
                <Link className="btn gl" href="/services?tab=managed#s-deck" data-tab="managed">
                  See the full scope
                </Link>
              </div>
            </div>
            <div className="mg-s rv" aria-hidden="true">
              <div className="mg-v on" data-k="grocery" style={{ "--ac": "#0E9D6F", "--at": "#E3F5EE" } as CSSProperties}>
                <div className="sb">
                  <div className="sb-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      yourbrand.qa
                    </span>
                  </div>
                  <div className="sb-nav">
                    <b>
                      <i />
                      Your grocery
                    </b>
                    <span>
                      Shop
                    </span>
                    <span>
                      Offers
                    </span>
                    <span>
                      Track order
                    </span>
                    <em>
                      Cart · 3
                    </em>
                  </div>
                  <div className="sb-hero">
                    <div>
                      <small>
                        Same-day delivery across Doha
                      </small>
                      <b>
                        Fresh groceries, delivered today
                      </b>
                      <span>
                        Order by app or web and track every basket.
                      </span>
                      <em>
                        Shop now
                      </em>
                    </div>
                    <div className="sb-art">
                      <svg className="pi a" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-crate" />
                      </svg>
                      <svg className="pi b" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-bottle" />
                      </svg>
                      <svg className="pi c" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-sack" />
                      </svg>
                    </div>
                  </div>
                  <div className="sb-cats">
                    <span className="y">
                      All
                    </span>
                    <span>
                      Fresh
                    </span>
                    <span>
                      Dairy
                    </span>
                    <span>
                      Pantry
                    </span>
                  </div>
                  <div className="sb-grid">
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-crate" />
                        </svg>
                      </span>
                      <b>
                        Fresh produce box
                      </b>
                      <span className="pr">
                        QAR 45
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-bottle" />
                        </svg>
                      </span>
                      <b>
                        Laban, 2 litres
                      </b>
                      <span className="pr">
                        QAR 11
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-sack" />
                        </svg>
                      </span>
                      <b>
                        Basmati rice, 5 kg
                      </b>
                      <span className="pr">
                        QAR 38
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ph sa" style={{ "--pa": "#0E9D6F" } as CSSProperties}>
                  <div className="sa-top">
                    <span>
                      9:41
                    </span>
                    <i />
                  </div>
                  <div className="ph-h">
                    <span className="sa-to">
                      <small>
                        Deliver to
                      </small>
                      <b>
                        West Bay
                      </b>
                    </span>
                    <span className="bag">
                      3
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="sr">
                      Search milk, rice, fruit
                    </div>
                    <div className="pm">
                      <b>
                        Same-day delivery across Doha
                      </b>
                      <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-crate" />
                      </svg>
                    </div>
                    <div className="sa-t">
                      Popular
                    </div>
                    <div className="sa-grid">
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-crate" />
                          </svg>
                        </span>
                        <b>
                          Fresh produce box
                        </b>
                        <span className="pr">
                          QAR 45
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-bottle" />
                          </svg>
                        </span>
                        <b>
                          Laban, 2 litres
                        </b>
                        <span className="pr">
                          QAR 11
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <div className="sw">
                      <span className="pbtn" data-s="0">
                        View cart · QAR 94
                      </span>
                      <span className="pbtn" data-s="1">
                        Order placed
                      </span>
                      <span className="pbtn" data-s="2">
                        Rider on the way
                      </span>
                      <span className="pbtn" data-s="3">
                        Delivered
                      </span>
                    </div>
                    <div className="sa-tabs">
                      <i className="y" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mg-v" data-k="pharmacy" style={{ "--ac": "#0A8CA3", "--at": "#E1F4F7" } as CSSProperties}>
                <div className="sb">
                  <div className="sb-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      yourbrand.qa
                    </span>
                  </div>
                  <div className="sb-nav">
                    <b>
                      <i />
                      Your pharmacy
                    </b>
                    <span>
                      Shop
                    </span>
                    <span>
                      Offers
                    </span>
                    <span>
                      Track order
                    </span>
                    <em>
                      Cart · 3
                    </em>
                  </div>
                  <div className="sb-hero">
                    <div>
                      <small>
                        Refills delivered to your door
                      </small>
                      <b>
                        Your pharmacy, open on your phone
                      </b>
                      <span>
                        Health and wellness essentials, brought to you.
                      </span>
                      <em>
                        Shop now
                      </em>
                    </div>
                    <div className="sb-art">
                      <svg className="pi a" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-vitamin" />
                      </svg>
                      <svg className="pi b" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-wipes" />
                      </svg>
                      <svg className="pi c" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-tube" />
                      </svg>
                    </div>
                  </div>
                  <div className="sb-cats">
                    <span className="y">
                      All
                    </span>
                    <span>
                      Vitamins
                    </span>
                    <span>
                      Baby care
                    </span>
                    <span>
                      Skincare
                    </span>
                  </div>
                  <div className="sb-grid">
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-vitamin" />
                        </svg>
                      </span>
                      <b>
                        Vitamin C, 30 tablets
                      </b>
                      <span className="pr">
                        QAR 32
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-wipes" />
                        </svg>
                      </span>
                      <b>
                        Baby wipes, pack of 3
                      </b>
                      <span className="pr">
                        QAR 24
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-tube" />
                        </svg>
                      </span>
                      <b>
                        Sunscreen SPF 50
                      </b>
                      <span className="pr">
                        QAR 58
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ph sa" style={{ "--pa": "#0A8CA3" } as CSSProperties}>
                  <div className="sa-top">
                    <span>
                      9:41
                    </span>
                    <i />
                  </div>
                  <div className="ph-h">
                    <span className="sa-to">
                      <small>
                        Deliver to
                      </small>
                      <b>
                        West Bay
                      </b>
                    </span>
                    <span className="bag">
                      3
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="sr">
                      Search vitamins, baby care
                    </div>
                    <div className="pm">
                      <b>
                        Refills delivered to your door
                      </b>
                      <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-vitamin" />
                      </svg>
                    </div>
                    <div className="sa-t">
                      Popular
                    </div>
                    <div className="sa-grid">
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-vitamin" />
                          </svg>
                        </span>
                        <b>
                          Vitamin C, 30 tablets
                        </b>
                        <span className="pr">
                          QAR 32
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-wipes" />
                          </svg>
                        </span>
                        <b>
                          Baby wipes, pack of 3
                        </b>
                        <span className="pr">
                          QAR 24
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <div className="sw">
                      <span className="pbtn" data-s="0">
                        View cart · QAR 114
                      </span>
                      <span className="pbtn" data-s="1">
                        Order placed
                      </span>
                      <span className="pbtn" data-s="2">
                        Rider on the way
                      </span>
                      <span className="pbtn" data-s="3">
                        Delivered
                      </span>
                    </div>
                    <div className="sa-tabs">
                      <i className="y" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mg-v" data-k="flowers" style={{ "--ac": "#D6457A", "--at": "#FCE8EF" } as CSSProperties}>
                <div className="sb">
                  <div className="sb-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      yourbrand.qa
                    </span>
                  </div>
                  <div className="sb-nav">
                    <b>
                      <i />
                      Your flower shop
                    </b>
                    <span>
                      Shop
                    </span>
                    <span>
                      Offers
                    </span>
                    <span>
                      Track order
                    </span>
                    <em>
                      Cart · 3
                    </em>
                  </div>
                  <div className="sb-hero">
                    <div>
                      <small>
                        Same-day gifting, order by noon
                      </small>
                      <b>
                        Flowers and gifts, sent today
                      </b>
                      <span>
                        Hand-tied bouquets and gifts for every occasion.
                      </span>
                      <em>
                        Shop now
                      </em>
                    </div>
                    <div className="sb-art">
                      <svg className="pi a" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-bouquet" />
                      </svg>
                      <svg className="pi b" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-orchid" />
                      </svg>
                      <svg className="pi c" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-gift" />
                      </svg>
                    </div>
                  </div>
                  <div className="sb-cats">
                    <span className="y">
                      All
                    </span>
                    <span>
                      Bouquets
                    </span>
                    <span>
                      Gifts
                    </span>
                    <span>
                      Occasions
                    </span>
                  </div>
                  <div className="sb-grid">
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-bouquet" />
                        </svg>
                      </span>
                      <b>
                        Rose bouquet, 24 stems
                      </b>
                      <span className="pr">
                        QAR 220
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-orchid" />
                        </svg>
                      </span>
                      <b>
                        Orchid in a vase
                      </b>
                      <span className="pr">
                        QAR 180
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-gift" />
                        </svg>
                      </span>
                      <b>
                        Chocolate gift box
                      </b>
                      <span className="pr">
                        QAR 95
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ph sa" style={{ "--pa": "#D6457A" } as CSSProperties}>
                  <div className="sa-top">
                    <span>
                      9:41
                    </span>
                    <i />
                  </div>
                  <div className="ph-h">
                    <span className="sa-to">
                      <small>
                        Deliver to
                      </small>
                      <b>
                        West Bay
                      </b>
                    </span>
                    <span className="bag">
                      3
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="sr">
                      Search bouquets, gifts
                    </div>
                    <div className="pm">
                      <b>
                        Same-day gifting, order by noon
                      </b>
                      <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-bouquet" />
                      </svg>
                    </div>
                    <div className="sa-t">
                      Popular
                    </div>
                    <div className="sa-grid">
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-bouquet" />
                          </svg>
                        </span>
                        <b>
                          Rose bouquet, 24 stems
                        </b>
                        <span className="pr">
                          QAR 220
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-orchid" />
                          </svg>
                        </span>
                        <b>
                          Orchid in a vase
                        </b>
                        <span className="pr">
                          QAR 180
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <div className="sw">
                      <span className="pbtn" data-s="0">
                        View cart · QAR 495
                      </span>
                      <span className="pbtn" data-s="1">
                        Order placed
                      </span>
                      <span className="pbtn" data-s="2">
                        Rider on the way
                      </span>
                      <span className="pbtn" data-s="3">
                        Delivered
                      </span>
                    </div>
                    <div className="sa-tabs">
                      <i className="y" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mg-v" data-k="beauty" style={{ "--ac": "#8E44CC", "--at": "#F2E8FB" } as CSSProperties}>
                <div className="sb">
                  <div className="sb-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      yourbrand.qa
                    </span>
                  </div>
                  <div className="sb-nav">
                    <b>
                      <i />
                      Your beauty store
                    </b>
                    <span>
                      Shop
                    </span>
                    <span>
                      Offers
                    </span>
                    <span>
                      Track order
                    </span>
                    <em>
                      Cart · 3
                    </em>
                  </div>
                  <div className="sb-hero">
                    <div>
                      <small>
                        New arrivals every week
                      </small>
                      <b>
                        Beauty favourites, at your door
                      </b>
                      <span>
                        Skincare, make-up and fragrance in one basket.
                      </span>
                      <em>
                        Shop now
                      </em>
                    </div>
                    <div className="sb-art">
                      <svg className="pi a" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-serum" />
                      </svg>
                      <svg className="pi b" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-lipstick" />
                      </svg>
                      <svg className="pi c" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-perfume" />
                      </svg>
                    </div>
                  </div>
                  <div className="sb-cats">
                    <span className="y">
                      All
                    </span>
                    <span>
                      Skincare
                    </span>
                    <span>
                      Make-up
                    </span>
                    <span>
                      Fragrance
                    </span>
                  </div>
                  <div className="sb-grid">
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-serum" />
                        </svg>
                      </span>
                      <b>
                        Hydrating serum
                      </b>
                      <span className="pr">
                        QAR 140
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-lipstick" />
                        </svg>
                      </span>
                      <b>
                        Matte lipstick
                      </b>
                      <span className="pr">
                        QAR 75
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-perfume" />
                        </svg>
                      </span>
                      <b>
                        Eau de parfum, 50 ml
                      </b>
                      <span className="pr">
                        QAR 310
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ph sa" style={{ "--pa": "#8E44CC" } as CSSProperties}>
                  <div className="sa-top">
                    <span>
                      9:41
                    </span>
                    <i />
                  </div>
                  <div className="ph-h">
                    <span className="sa-to">
                      <small>
                        Deliver to
                      </small>
                      <b>
                        West Bay
                      </b>
                    </span>
                    <span className="bag">
                      3
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="sr">
                      Search skincare, fragrance
                    </div>
                    <div className="pm">
                      <b>
                        New arrivals every week
                      </b>
                      <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-serum" />
                      </svg>
                    </div>
                    <div className="sa-t">
                      Popular
                    </div>
                    <div className="sa-grid">
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-serum" />
                          </svg>
                        </span>
                        <b>
                          Hydrating serum
                        </b>
                        <span className="pr">
                          QAR 140
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-lipstick" />
                          </svg>
                        </span>
                        <b>
                          Matte lipstick
                        </b>
                        <span className="pr">
                          QAR 75
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <div className="sw">
                      <span className="pbtn" data-s="0">
                        View cart · QAR 525
                      </span>
                      <span className="pbtn" data-s="1">
                        Order placed
                      </span>
                      <span className="pbtn" data-s="2">
                        Rider on the way
                      </span>
                      <span className="pbtn" data-s="3">
                        Delivered
                      </span>
                    </div>
                    <div className="sa-tabs">
                      <i className="y" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mg-v" data-k="bakery" style={{ "--ac": "#C06A12", "--at": "#FAEEDD" } as CSSProperties}>
                <div className="sb">
                  <div className="sb-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      yourbrand.qa
                    </span>
                  </div>
                  <div className="sb-nav">
                    <b>
                      <i />
                      Your bakery
                    </b>
                    <span>
                      Shop
                    </span>
                    <span>
                      Offers
                    </span>
                    <span>
                      Track order
                    </span>
                    <em>
                      Cart · 3
                    </em>
                  </div>
                  <div className="sb-hero">
                    <div>
                      <small>
                        Baked this morning
                      </small>
                      <b>
                        Fresh from the oven to your door
                      </b>
                      <span>
                        Cakes, bread and coffee, ordered in a few taps.
                      </span>
                      <em>
                        Shop now
                      </em>
                    </div>
                    <div className="sb-art">
                      <svg className="pi a" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-cake" />
                      </svg>
                      <svg className="pi b" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-loaf" />
                      </svg>
                      <svg className="pi c" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-croissant" />
                      </svg>
                    </div>
                  </div>
                  <div className="sb-cats">
                    <span className="y">
                      All
                    </span>
                    <span>
                      Cakes
                    </span>
                    <span>
                      Bread
                    </span>
                    <span>
                      Coffee
                    </span>
                  </div>
                  <div className="sb-grid">
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-cake" />
                        </svg>
                      </span>
                      <b>
                        Date cake, whole
                      </b>
                      <span className="pr">
                        QAR 120
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-loaf" />
                        </svg>
                      </span>
                      <b>
                        Sourdough loaf
                      </b>
                      <span className="pr">
                        QAR 22
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-croissant" />
                        </svg>
                      </span>
                      <b>
                        Box of 6 croissants
                      </b>
                      <span className="pr">
                        QAR 48
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ph sa" style={{ "--pa": "#C06A12" } as CSSProperties}>
                  <div className="sa-top">
                    <span>
                      9:41
                    </span>
                    <i />
                  </div>
                  <div className="ph-h">
                    <span className="sa-to">
                      <small>
                        Deliver to
                      </small>
                      <b>
                        West Bay
                      </b>
                    </span>
                    <span className="bag">
                      3
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="sr">
                      Search cakes, bread, coffee
                    </div>
                    <div className="pm">
                      <b>
                        Baked this morning
                      </b>
                      <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-cake" />
                      </svg>
                    </div>
                    <div className="sa-t">
                      Popular
                    </div>
                    <div className="sa-grid">
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-cake" />
                          </svg>
                        </span>
                        <b>
                          Date cake, whole
                        </b>
                        <span className="pr">
                          QAR 120
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-loaf" />
                          </svg>
                        </span>
                        <b>
                          Sourdough loaf
                        </b>
                        <span className="pr">
                          QAR 22
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <div className="sw">
                      <span className="pbtn" data-s="0">
                        View cart · QAR 190
                      </span>
                      <span className="pbtn" data-s="1">
                        Order placed
                      </span>
                      <span className="pbtn" data-s="2">
                        Rider on the way
                      </span>
                      <span className="pbtn" data-s="3">
                        Delivered
                      </span>
                    </div>
                    <div className="sa-tabs">
                      <i className="y" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mg-v" data-k="fresh" style={{ "--ac": "#CF4034", "--at": "#FCE8E5" } as CSSProperties}>
                <div className="sb">
                  <div className="sb-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      yourbrand.qa
                    </span>
                  </div>
                  <div className="sb-nav">
                    <b>
                      <i />
                      Your fresh market
                    </b>
                    <span>
                      Shop
                    </span>
                    <span>
                      Offers
                    </span>
                    <span>
                      Track order
                    </span>
                    <em>
                      Cart · 3
                    </em>
                  </div>
                  <div className="sb-hero">
                    <div>
                      <small>
                        Packed on ice, delivered cold
                      </small>
                      <b>
                        Fresh catch and cuts, at your door
                      </b>
                      <span>
                        Cleaned, cut and packed the way you ask.
                      </span>
                      <em>
                        Shop now
                      </em>
                    </div>
                    <div className="sb-art">
                      <svg className="pi a" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-fish" />
                      </svg>
                      <svg className="pi b" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-chop" />
                      </svg>
                      <svg className="pi c" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-chicken" />
                      </svg>
                    </div>
                  </div>
                  <div className="sb-cats">
                    <span className="y">
                      All
                    </span>
                    <span>
                      Seafood
                    </span>
                    <span>
                      Meat
                    </span>
                    <span>
                      Poultry
                    </span>
                  </div>
                  <div className="sb-grid">
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-fish" />
                        </svg>
                      </span>
                      <b>
                        Hammour fillet, 1 kg
                      </b>
                      <span className="pr">
                        QAR 95
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-chop" />
                        </svg>
                      </span>
                      <b>
                        Lamb chops, 1 kg
                      </b>
                      <span className="pr">
                        QAR 78
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                    <div>
                      <span className="im">
                        <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                          <use href="#pi-chicken" />
                        </svg>
                      </span>
                      <b>
                        Whole chicken
                      </b>
                      <span className="pr">
                        QAR 24
                        <em>
                          +
                        </em>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ph sa" style={{ "--pa": "#CF4034" } as CSSProperties}>
                  <div className="sa-top">
                    <span>
                      9:41
                    </span>
                    <i />
                  </div>
                  <div className="ph-h">
                    <span className="sa-to">
                      <small>
                        Deliver to
                      </small>
                      <b>
                        West Bay
                      </b>
                    </span>
                    <span className="bag">
                      3
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="sr">
                      Search fish, meat, poultry
                    </div>
                    <div className="pm">
                      <b>
                        Packed on ice, delivered cold
                      </b>
                      <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                        <use href="#pi-fish" />
                      </svg>
                    </div>
                    <div className="sa-t">
                      Popular
                    </div>
                    <div className="sa-grid">
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-fish" />
                          </svg>
                        </span>
                        <b>
                          Hammour fillet, 1 kg
                        </b>
                        <span className="pr">
                          QAR 95
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                      <div>
                        <span className="im">
                          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
                            <use href="#pi-chop" />
                          </svg>
                        </span>
                        <b>
                          Lamb chops, 1 kg
                        </b>
                        <span className="pr">
                          QAR 78
                          <em>
                            +
                          </em>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <div className="sw">
                      <span className="pbtn" data-s="0">
                        View cart · QAR 197
                      </span>
                      <span className="pbtn" data-s="1">
                        Order placed
                      </span>
                      <span className="pbtn" data-s="2">
                        Rider on the way
                      </span>
                      <span className="pbtn" data-s="3">
                        Delivered
                      </span>
                    </div>
                    <div className="sa-tabs">
                      <i className="y" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="tk">
                <span>
                  Ajil Dispatch
                </span>
                <b>
                  AJL-20764
                </b>
                <div className="sw">
                  <span className="pp b" data-s="0">
                    Store live
                  </span>
                  <span className="pp b" data-s="1">
                    New order
                  </span>
                  <span className="pp a" data-s="2">
                    Rider assigned
                  </span>
                  <span className="pp g" data-s="3">
                    Delivered
                  </span>
                </div>
              </div>
              <span className="ill">
                Illustrative screens
              </span>
            </div>
          </div>
          <ol className="mg-p" id="mg-p">
            <li>
              <button type="button" data-s="0">
                <b>
                  We build your store
                </b>
                <span>
                  Your app and website, in your brand.
                </span>
                <i />
              </button>
            </li>
            <li>
              <button type="button" data-s="1">
                <b>
                  Your customers order
                </b>
                <span>
                  On your app or site, under your name.
                </span>
                <i />
              </button>
            </li>
            <li>
              <button type="button" data-s="2">
                <b>
                  Dispatch assigns a rider
                </b>
                <span>
                  Every order goes to the nearest rider.
                </span>
                <i />
              </button>
            </li>
            <li>
              <button type="button" data-s="3">
                <b>
                  Delivered by Ajil
                </b>
                <span>
                  To the door, tracked and proven.
                </span>
                <i />
              </button>
            </li>
          </ol>
        </div>
      </section>
      <section className="sec tint" id="s-news">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              Announcements
            </p>
            <h2>
              On the board{" "}
              <em>
                this season
              </em>
              .
            </h2>
          </div>
          <div className="bns">
            <Link className="bn bn-a rv" href="/services?tab=ondemand#s-deck" data-tab="ondemand">
              <span className="stk">
                Peak-ready
              </span>
              <span className="lb">
                On-demand · Surge capacity
              </span>
              <span className="h2s">
                Peak coming?{" "}
                <em>
                  Flex up.
                </em>
              </span>
              <span className="bn-p">
                Extra riders and cars for Ramadan, sale days and launches.
              </span>
              <span className="bn-go">
                How surge capacity works
              </span>
              <span className="bn-art">
                <svg viewBox="0 0 260 110" aria-hidden="true">
                  <path d="M0 96H260" stroke="var(--d2)" strokeWidth="3" />
                  <g fill="var(--on)" stroke="var(--d2)" strokeWidth="2.5">
                    <g>
                      <rect y="52" width="42" height="42" rx="6" />
                      <path d="M21 52v16M12 68h18" fill="none" />
                      <animateTransform attributeName="transform" type="translate" from="270 0" to="-60 0" dur="6s" repeatCount="indefinite" />
                    </g>
                    <g>
                      <rect y="62" width="32" height="32" rx="5" />
                      <path d="M16 62v12" fill="none" />
                      <animateTransform attributeName="transform" type="translate" from="270 0" to="-60 0" dur="6s" begin="-2s" repeatCount="indefinite" />
                    </g>
                    <g>
                      <rect y="44" width="50" height="50" rx="7" />
                      <path d="M25 44v18M14 62h22" fill="none" />
                      <animateTransform attributeName="transform" type="translate" from="270 0" to="-60 0" dur="6s" begin="-4s" repeatCount="indefinite" />
                    </g>
                  </g>
                </svg>
              </span>
            </Link>
            {" "}
            <Link className="bn bn-i rv" href="/join#s-drivers" data-jump="s-drivers">
              <span className="stk">
                Now hiring
              </span>
              <span className="lb">
                Riders & drivers · Doha
              </span>
              <span className="h2s">
                Drive with Ajil.{" "}
                <em>
                  Earn every day.
                </em>
              </span>
              <span className="bn-p">
                Daily routes, weekly payouts and monthly bonuses.
              </span>
              <span className="bn-go">
                See the benefits
              </span>
              <span className="bn-art">
                <svg viewBox="0 0 260 110" aria-hidden="true">
                  <g stroke="#FFB21E" strokeWidth="3" strokeLinecap="round" strokeDasharray="26 30">
                    <path d="M0 34H120">
                      <animate attributeName="stroke-dashoffset" from="0" to="56" dur=".7s" repeatCount="indefinite" />
                    </path>
                    <path d="M10 58H100">
                      <animate attributeName="stroke-dashoffset" from="0" to="56" dur=".5s" repeatCount="indefinite" />
                    </path>
                    <path d="M0 82H110">
                      <animate attributeName="stroke-dashoffset" from="0" to="56" dur=".9s" repeatCount="indefinite" />
                    </path>
                  </g>
                  <g fill="none" stroke="var(--on)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="150" cy="86" r="15" strokeDasharray="8 6">
                      <animateTransform attributeName="transform" type="rotate" from="0 150 86" to="360 150 86" dur="1s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="222" cy="86" r="15" strokeDasharray="8 6">
                      <animateTransform attributeName="transform" type="rotate" from="0 222 86" to="360 222 86" dur="1s" repeatCount="indefinite" />
                    </circle>
                    <path d="M150 86l22-34h26l24 34M172 52l14 34M198 52l10-12h12" />
                  </g>
                  <rect x="128" y="34" width="34" height="28" rx="5" fill="#FFB21E" />
                  <circle cx="188" cy="30" r="9" fill="var(--on)" />
                </svg>
              </span>
            </Link>
            {" "}
            <Link className="bn bn-b rv" href="/join#s-partners" data-jump="s-partners">
              <span className="stk">
                48-hour reply
              </span>
              <span className="lb">
                Partner programme
              </span>
              <span className="h2s">
                Grow together.{" "}
                <em>
                  Powered by Ajil.
                </em>
              </span>
              <span className="bn-p">
                Integrate our API, resell our logistics or connect your fleet.
              </span>
              <span className="bn-go">
                Become a partner
              </span>
              <span className="bn-art">
                <svg viewBox="0 0 260 110" aria-hidden="true">
                  <g fill="none" stroke="var(--on)" strokeWidth="2.5" strokeDasharray="5 7">
                    <path d="M60 80L130 30L200 80Z">
                      <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="1.2s" repeatCount="indefinite" />
                    </path>
                  </g>
                  <g fill="var(--on)">
                    <circle cx="130" cy="30" r="13" />
                    <circle cx="60" cy="80" r="13" />
                    <circle cx="200" cy="80" r="13" />
                  </g>
                  <g fill="var(--blue)">
                    <circle cx="130" cy="30" r="5">
                      <animate attributeName="r" values="4;7;4" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="60" cy="80" r="5">
                      <animate attributeName="r" values="4;7;4" dur="1.8s" begin="-.6s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="200" cy="80" r="5">
                      <animate attributeName="r" values="4;7;4" dur="1.8s" begin="-1.2s" repeatCount="indefinite" />
                    </circle>
                  </g>
                </svg>
              </span>
            </Link>
          </div>
          <p className="nr rv">
            <Link className="lnk" href="/insights">
              More in the newsroom
            </Link>
          </p>
        </div>
      </section>
      <section className="sec" id="s-reel">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Our products
            </p>
            <h2>
              Built in Doha.{" "}
              <em>
                Run by us every day
              </em>
              .
            </h2>
            <p className="lead">
              Eight products: five run logistics, three sell direct to customers.
            </p>
          </div>
          <div className="ring" id="pring" data-auto="4600" data-wide="" role="group" aria-roledescription="carousel" aria-label="Ajil products" tabIndex={0}>
            <div className="ring-s">
              <Link className="card mc cfc" href="/products?pick=dispatch#s-showcase" data-pick="dispatch" data-k="dispatch">
                <div className="lgp " style={{ "--pbg": "var(--tint2)" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-dispatch" />
                    </svg>
                    <b>
                      ājil
                    </b>
                    <span className="p">
                      Dispatch
                    </span>
                  </span>
                </div>
                <p className="lb">
                  Dispatch platform
                </p>
                <h3>
                  Ajil Dispatch
                </h3>
                <p>
                  Orders, riders and shifts on one live board.
                </p>
                <div className="pf">
                  <span className="st l">
                    Live
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=runner#s-showcase" data-pick="runner" data-k="runner">
                <div className="lgp " style={{ "--pbg": "var(--tint2)" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-runner" />
                    </svg>
                    <b>
                      ājil
                    </b>
                    <span className="p">
                      Runner
                    </span>
                  </span>
                </div>
                <p className="lb">
                  Rider app
                </p>
                <h3>
                  Ajil Runner
                </h3>
                <p>
                  The rider app: accept, navigate, prove delivery.
                </p>
                <div className="pf">
                  <span className="st l">
                    Live
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=kelvin#s-showcase" data-pick="kelvin" data-k="kelvin">
                <div className="lgp " style={{ "--pbg": "#E4F5EE" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-kelvin" />
                    </svg>
                    <b>
                      Kelvin
                    </b>
                  </span>
                </div>
                <p className="lb">
                  Fleet management
                </p>
                <h3>
                  Kelvin
                </h3>
                <p>
                  Vehicles, drivers and maintenance in one system.
                </p>
                <div className="pf">
                  <span className="st c">
                    Coming soon
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=nexus#s-showcase" data-pick="nexus" data-k="nexus">
                <div className="lgp " style={{ "--pbg": "var(--tint2)" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-nexus" />
                    </svg>
                    <b>
                      ājil
                    </b>
                    <span className="p">
                      Nexus
                    </span>
                  </span>
                </div>
                <p className="lb">
                  Workforce platform
                </p>
                <h3>
                  Ajil Nexus
                </h3>
                <p>
                  Deployment, housing, documents and payroll for big fleets.
                </p>
                <div className="pf">
                  <span className="st c">
                    Coming soon
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=culveno#s-showcase" data-pick="culveno" data-k="culveno">
                <div className="lgp " style={{ "--pbg": "#FFF3D9" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-culveno" />
                    </svg>
                    <b>
                      Culveno
                    </b>
                  </span>
                </div>
                <p className="lb">
                  Picking platform
                </p>
                <h3>
                  Culveno
                </h3>
                <p>
                  Picking for stores and dark stores, floor to handover.
                </p>
                <div className="pf">
                  <span className="st c">
                    Coming soon
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=joman#s-showcase" data-pick="joman" data-k="joman">
                <div className="lgp " style={{ "--pbg": "#FBFBF9", "--pbd": "#E3D6B8" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-joman" />
                    </svg>
                    <b className="jm">
                      JOMAN
                    </b>
                  </span>
                </div>
                <p className="lb">
                  Luxury concierge
                </p>
                <h3>
                  Joman
                </h3>
                <p>
                  Doha's luxury stores, brought to your door.
                </p>
                <div className="pf">
                  <span className="st c">
                    Coming soon
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=blushd#s-showcase" data-pick="blushd" data-k="blushd">
                <div className="lgp  dk" style={{ "--pbg": "#15121A" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <b className="wt">
                      blushd
                      <span className="rd">
                        .
                      </span>
                    </b>
                  </span>
                </div>
                <p className="lb">
                  Beauty app
                </p>
                <h3>
                  Blushd
                </h3>
                <p>
                  Beauty shopping made for Qatar.
                </p>
                <div className="pf">
                  <span className="st c">
                    Coming soon
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
              {" "}
              <Link className="card mc cfc" href="/products?pick=kef#s-showcase" data-pick="kef" data-k="kef">
                <div className="lgp  dk" style={{ "--pbg": "#0B0B0F" } as CSSProperties} aria-hidden="true">
                  <span className="lgo">
                    <b className="wt">
                      Ke'f
                    </b>
                  </span>
                </div>
                <p className="lb">
                  Personal shopper
                </p>
                <h3>
                  Ke'f
                </h3>
                <p>
                  A personal shopper for anything, from any shop.
                </p>
                <div className="pf">
                  <span className="st c">
                    Coming soon
                  </span>
                  <span className="lnk">
                    View product
                  </span>
                </div>
              </Link>
            </div>
          </div>
          <div className="cta rv" style={{ justifyContent: "center", marginTop: "18px" }}>
            <Link className="btn alt" href="/products">
              See all eight products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
