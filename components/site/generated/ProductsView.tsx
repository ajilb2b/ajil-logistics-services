// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";
import type { CSSProperties } from "react";

export default function ProductsView() {
  return (
    <div className="view on" data-view="products">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Product suite
          </p>
          <h1>
            Tools built for{" "}
            <em>
              logistics operations
            </em>
            .
          </h1>
          <p className="lead">
            Software built to run our own fleet, now licensed to other operators.
          </p>
          <div className="cta">
            <a className="btn lt" href="https://dispatch.ajilb2b.com">
              Open Ajil Dispatch
            </a>
            <Link className="btn gl" href="/products#s-pricing" data-jump="s-pricing">
              See pricing
            </Link>
          </div>
        </div>
      </section>
      <section className="sec" id="s-showcase">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Eight products
            </p>
            <h2>
              Pick a product.{" "}
              <em>
                See it in motion
              </em>
              .
            </h2>
            <p className="lead">
              Turn the carousel, or let it turn by itself.
            </p>
          </div>
          <div id="sc">
            <div className="ring" id="pr2" data-auto="6000" data-once="" data-wide="" role="group" aria-roledescription="carousel" aria-label="Choose a product" tabIndex={0}>
              <div className="ring-s">
                <article className="card mc cfc" data-k="dispatch" aria-label="Ajil Dispatch">
                  <div className="lgp tl" style={{ "--pbg": "var(--tint2)" } as CSSProperties}>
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
                  <div className="pf">
                    <span className="lb">
                      Dispatch platform
                    </span>
                    <span className="st l">
                      Live
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="runner" aria-label="Ajil Runner">
                  <div className="lgp tl" style={{ "--pbg": "var(--tint2)" } as CSSProperties}>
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
                  <div className="pf">
                    <span className="lb">
                      Rider app
                    </span>
                    <span className="st l">
                      Live
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="kelvin" aria-label="Kelvin">
                  <div className="lgp tl" style={{ "--pbg": "#E4F5EE" } as CSSProperties}>
                    <span className="lgo">
                      <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                        <use href="#m-kelvin" />
                      </svg>
                      <b>
                        Kelvin
                      </b>
                    </span>
                  </div>
                  <div className="pf">
                    <span className="lb">
                      Fleet management
                    </span>
                    <span className="st c">
                      Coming soon
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="nexus" aria-label="Ajil Nexus">
                  <div className="lgp tl" style={{ "--pbg": "var(--tint2)" } as CSSProperties}>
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
                  <div className="pf">
                    <span className="lb">
                      Workforce platform
                    </span>
                    <span className="st c">
                      Coming soon
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="culveno" aria-label="Culveno">
                  <div className="lgp tl" style={{ "--pbg": "#FFF3D9" } as CSSProperties}>
                    <span className="lgo">
                      <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                        <use href="#m-culveno" />
                      </svg>
                      <b>
                        Culveno
                      </b>
                    </span>
                  </div>
                  <div className="pf">
                    <span className="lb">
                      Picking platform
                    </span>
                    <span className="st c">
                      Coming soon
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="joman" aria-label="Joman">
                  <div className="lgp tl" style={{ "--pbg": "#FBFBF9", "--pbd": "#E3D6B8" } as CSSProperties}>
                    <span className="lgo">
                      <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                        <use href="#m-joman" />
                      </svg>
                      <b className="jm">
                        JOMAN
                      </b>
                    </span>
                  </div>
                  <div className="pf">
                    <span className="lb">
                      Luxury concierge
                    </span>
                    <span className="st c">
                      Coming soon
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="blushd" aria-label="Blushd">
                  <div className="lgp tl dk" style={{ "--pbg": "#15121A" } as CSSProperties}>
                    <span className="lgo">
                      <b className="wt">
                        blushd
                        <span className="rd">
                          .
                        </span>
                      </b>
                    </span>
                  </div>
                  <div className="pf">
                    <span className="lb">
                      Beauty app
                    </span>
                    <span className="st c">
                      Coming soon
                    </span>
                  </div>
                </article>
                <article className="card mc cfc" data-k="kef" aria-label="Ke'f">
                  <div className="lgp tl dk" style={{ "--pbg": "#0B0B0F" } as CSSProperties}>
                    <span className="lgo">
                      <b className="wt">
                        Ke'f
                      </b>
                    </span>
                  </div>
                  <div className="pf">
                    <span className="lb">
                      Personal shopper
                    </span>
                    <span className="st c">
                      Coming soon
                    </span>
                  </div>
                </article>
              </div>
            </div>
            <article className="sp card on" data-k="dispatch">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="web">
                  <div className="web-b">
                    <i />
                    <i />
                    <i />
                    <span>
                      Ajil Dispatch · Live board · Doha
                    </span>
                  </div>
                  <div className="web-c">
                    <div className="kp">
                      <div>
                        <b>
                          128
                        </b>
                        <span>
                          Active orders
                        </span>
                      </div>
                      <div>
                        <b>
                          86
                        </b>
                        <span>
                          Riders online
                        </span>
                      </div>
                      <div>
                        <b>
                          98.4%
                        </b>
                        <span>
                          On time today
                        </span>
                      </div>
                    </div>
                    <div className="rw" style={{ color: "#F5A300" }}>
                      <span>
                        <b>
                          AJL-20481
                        </b>
                        <br />
                        <small>
                          Grocery · Chiller van · Lusail
                        </small>
                      </span>
                      <span className="pp a">
                        Out for delivery
                      </span>
                      <span className="tr">
                        <i style={{ "--p": "74%" } as CSSProperties} />
                      </span>
                    </div>
                    <div className="rw" style={{ color: "var(--sky)" }}>
                      <span>
                        <b>
                          AJL-20482
                        </b>
                        <br />
                        <small>
                          Restaurant · Bike · West Bay
                        </small>
                      </span>
                      <span className="pp b">
                        Picked up
                      </span>
                      <span className="tr">
                        <i style={{ "--p": "42%" } as CSSProperties} />
                      </span>
                    </div>
                    <div className="rw" style={{ color: "#F5A300" }}>
                      <span>
                        <b>
                          AJL-20484
                        </b>
                        <br />
                        <small>
                          Flowers · Car · Al Sadd
                        </small>
                      </span>
                      <span className="pp a">
                        Out for delivery
                      </span>
                      <span className="tr">
                        <i style={{ "--p": "86%" } as CSSProperties} />
                      </span>
                    </div>
                    <div className="rw" style={{ color: "#3DD598" }}>
                      <span>
                        <b>
                          AJL-20479
                        </b>
                        <br />
                        <small>
                          Fashion · Car · The Pearl
                        </small>
                      </span>
                      <span className="pp g">
                        Delivered
                      </span>
                      <span className="tr">
                        <i style={{ "--p": "100%", animation: "none" } as CSSProperties} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big" style={{ "--pbg": "var(--tint2)" } as CSSProperties} aria-label="Ajil Dispatch">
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
                </h3>
                <span className="st l">
                  Live · Dispatch platform
                </span>
                <p>
                  Our logistics platform, also known as LogisticOS. One console for orders, riders, clients and shifts, used by our own control room every day.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Auto and manual order assignment
                      </li>
                      <li>
                        Live operations map and SLA alerting
                      </li>
                      <li>
                        Client portals, shifts and rosters
                      </li>
                      <li>
                        Brand integrations: POS, Talabat, noon
                      </li>
                      <li>
                        Multi-tenant and white-label
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <a className="btn" href="https://dispatch.ajilb2b.com">
                    Open platform
                  </a>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="runner">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="ph">
                  <div className="ph-h">
                    <b>
                      Ajil Runner
                    </b>
                    <span className="pp g" style={{ color: "#0E9D6F" }}>
                      Online
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="pc">
                      <small>
                        NEW ORDER
                      </small>
                      <b>
                        AJL-20481
                      </b>
                    </div>
                    <div className="tick y">
                      <i />
                      <span>
                        Pickup · Msheireb store
                      </span>
                      <small>
                        0.8 km
                      </small>
                    </div>
                    <div className="tick">
                      <i />
                      <span>
                        Drop · The Pearl, Tower 12
                      </span>
                      <small>
                        4.2 km
                      </small>
                    </div>
                    <div className="pc" style={{ "--pk": "var(--tint2)" } as CSSProperties}>
                      <small>
                        STACKED ROUTE
                      </small>
                      <span>
                        2 more drops on the way
                      </span>
                    </div>
                    <div className="pc" style={{ "--pk": "#E3F5EE", color: "#0E9D6F" } as CSSProperties}>
                      <small>
                        TODAY
                      </small>
                      <span>
                        14 drops · QAR earnings updated live
                      </span>
                    </div>
                  </div>
                  <div className="ph-f">
                    <span className="pbtn">
                      Slide to accept
                    </span>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big" style={{ "--pbg": "var(--tint2)" } as CSSProperties} aria-label="Ajil Runner">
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
                </h3>
                <span className="st l">
                  Live · Rider app
                </span>
                <p>
                  The rider app for iOS and Android. Riders receive orders, navigate, capture proof of delivery and track their earnings.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Receives orders straight from Dispatch
                      </li>
                      <li>
                        Photo and signature proof of delivery
                      </li>
                      <li>
                        Earnings and performance dashboard
                      </li>
                      <li>
                        Works offline, in English, Arabic, Urdu and French
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Book a demo
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="kelvin">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="web">
                  <div className="web-b">
                    <i />
                    <i />
                    <i />
                    <span>
                      Kelvin · Fleet
                    </span>
                  </div>
                  <div className="web-c">
                    <div className="kp">
                      <div>
                        <b>
                          412
                        </b>
                        <span>
                          On the road
                        </span>
                      </div>
                      <div>
                        <b>
                          9
                        </b>
                        <span>
                          In the garage
                        </span>
                      </div>
                      <div>
                        <b>
                          14
                        </b>
                        <span>
                          Service due
                        </span>
                      </div>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Bike · 48213
                        </b>
                        <br />
                        <small>
                          Driver assigned · Shift A
                        </small>
                      </span>
                      <span className="pp g">
                        On road
                      </span>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Chiller van · 77120
                        </b>
                        <br />
                        <small>
                          Service due in 3 days
                        </small>
                      </span>
                      <span className="pp a">
                        Book service
                      </span>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Car · 55309
                        </b>
                        <br />
                        <small>
                          Brake pads · bay 2
                        </small>
                      </span>
                      <span className="pp r">
                        In garage
                      </span>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Bike · 48377
                        </b>
                        <br />
                        <small>
                          Registration renews in 21 days
                        </small>
                      </span>
                      <span className="pp b">
                        Reminder set
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big" style={{ "--pbg": "#E4F5EE" } as CSSProperties} aria-label="Kelvin">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-kelvin" />
                    </svg>
                    <b>
                      Kelvin
                    </b>
                  </span>
                </h3>
                <span className="st c">
                  Coming soon · Fleet management
                </span>
                <p>
                  Fleet management for delivery operators. Vehicles, drivers and maintenance schedules kept in one system.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Vehicle and driver records in one place
                      </li>
                      <li>
                        Service and maintenance schedules
                      </li>
                      <li>
                        Delivered as software as a service
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Book a demo
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="nexus">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="web">
                  <div className="web-b">
                    <i />
                    <i />
                    <i />
                    <span>
                      Ajil Nexus · Workforce
                    </span>
                  </div>
                  <div className="web-c">
                    <div className="kp">
                      <div>
                        <b>
                          596
                        </b>
                        <span>
                          Active riders
                        </span>
                      </div>
                      <div>
                        <b>
                          12
                        </b>
                        <span>
                          On leave
                        </span>
                      </div>
                      <div>
                        <b>
                          7
                        </b>
                        <span>
                          Docs expiring
                        </span>
                      </div>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          On-demand · Doha
                        </b>
                        <br />
                        <small>
                          86 riders · 2 shifts
                        </small>
                      </span>
                      <span className="pp g">
                        Fully staffed
                      </span>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Dedicated · Grocery
                        </b>
                        <br />
                        <small>
                          140 riders · 4 dark stores
                        </small>
                      </span>
                      <span className="pp b">
                        3 joining
                      </span>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Accommodation · Camp B
                        </b>
                        <br />
                        <small>
                          212 beds · 6 free
                        </small>
                      </span>
                      <span className="pp a">
                        Request pending
                      </span>
                    </div>
                    <div className="rw">
                      <span>
                        <b>
                          Payroll · This month
                        </b>
                        <br />
                        <small>
                          Ops manager approved
                        </small>
                      </span>
                      <span className="pp b">
                        Final approval
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big" style={{ "--pbg": "var(--tint2)" } as CSSProperties} aria-label="Ajil Nexus">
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
                </h3>
                <span className="st c">
                  Coming soon · Workforce platform
                </span>
                <p>
                  A workforce platform for large rider fleets: who is deployed where, living where, with which documents, and paid how.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Deployment by project and company
                      </li>
                      <li>
                        Accommodation, inventory and documents
                      </li>
                      <li>
                        Approval chains and payroll
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Register interest
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="culveno">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="ph">
                  <div className="ph-h">
                    <b>
                      Order #1042
                    </b>
                    <span>
                      4 of 6 picked
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="tick y">
                      <i />
                      <span>
                        Laban 1 L
                      </span>
                      <small>
                        ×2
                      </small>
                    </div>
                    <div className="tick y">
                      <i />
                      <span>
                        Dates 500 g
                      </span>
                      <small>
                        ×1
                      </small>
                    </div>
                    <div className="tick y">
                      <i />
                      <span>
                        Karak tea
                      </span>
                      <small>
                        ×1
                      </small>
                    </div>
                    <div className="tick y">
                      <i />
                      <span>
                        Basmati rice 5 kg
                      </span>
                      <small>
                        ×1
                      </small>
                    </div>
                    <div className="tick">
                      <i />
                      <span>
                        Eggs, tray of 30
                      </span>
                      <small>
                        ×1
                      </small>
                    </div>
                    <div className="tick">
                      <i />
                      <span>
                        Arabic bread
                      </span>
                      <small>
                        ×2
                      </small>
                    </div>
                    <div className="pc" style={{ "--pk": "var(--tint2)" } as CSSProperties}>
                      <small>
                        AISLE 7 NEXT
                      </small>
                      <span className="tr" style={{ background: "color-mix(in srgb,var(--ink) 12%,transparent)", color: "var(--blue)" }}>
                        <i style={{ "--p": "67%" } as CSSProperties} />
                      </span>
                    </div>
                  </div>
                  <div className="ph-f">
                    <span className="pbtn">
                      Hand to rider
                    </span>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big" style={{ "--pbg": "#FFF3D9" } as CSSProperties} aria-label="Culveno">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-culveno" />
                    </svg>
                    <b>
                      Culveno
                    </b>
                  </span>
                </h3>
                <span className="st c">
                  Coming soon · Picking platform
                </span>
                <p>
                  A picking platform for stores and dark stores: an app for the picker on the floor and a console for the operator running the shift.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Picker app for the shop floor
                      </li>
                      <li>
                        Operator console for supervisors
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Register interest
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="joman">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="ph" style={{ "--pb": "#FBFBF9", "--pc": "#1C2340", "--pk": "#F1EEE6", "--pa": "#1C2340" } as CSSProperties}>
                  <div className="ph-h">
                    <b style={{ letterSpacing: ".2em" }}>
                      JOMAN
                    </b>
                    <span>
                      EN · ع
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="pc" style={{ "--pk": "#1C2340", color: "#E7D3A6", padding: "16px 12px" } as CSSProperties}>
                      <small>
                        YOUR CONCIERGE
                      </small>
                      <b>
                        Luxury. At one place.
                      </b>
                    </div>
                    <div className="pc">
                      <small>
                        LIVE
                      </small>
                      <span>
                        Your concierge is in the boutique now
                      </span>
                    </div>
                    <div className="tiles">
                      <div style={{ background: "#E7D3A6" }}>
                        New drops
                      </div>
                      <div style={{ background: "#1C2340", color: "#E7D3A6" }}>
                        Azhar · Flowers & gifts
                      </div>
                    </div>
                  </div>
                  <div className="ph-f">
                    <span className="pbtn">
                      Ask your concierge
                    </span>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big" style={{ "--pbg": "#FBFBF9", "--pbd": "#E3D6B8" } as CSSProperties} aria-label="Joman">
                  <span className="lgo">
                    <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-joman" />
                    </svg>
                    <b className="jm">
                      JOMAN
                    </b>
                  </span>
                </h3>
                <span className="st c">
                  Coming soon · Luxury concierge
                </span>
                <p>
                  Luxury. At one place. Doha's luxury stores brought to your door by a personal concierge, with Azhar flowers and gifts in the same app.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Concierge-led shopping from partner stores
                      </li>
                      <li>
                        Azhar same-day flowers and gifts
                      </li>
                      <li>
                        English and Arabic in one build
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Register interest
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="blushd">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="ph" style={{ "--pb": "#15121A", "--pc": "#F6EEF0", "--pk": "#241E2A", "--pa": "#E11D48" } as CSSProperties}>
                  <div className="ph-h">
                    <b>
                      blushd
                      <span style={{ color: "#E11D48" }}>
                        .
                      </span>
                    </b>
                    <span>
                      Doha
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="seg2" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                      <span className="y">
                        Beauty
                      </span>
                      <span>
                        Flowers
                      </span>
                      <span>
                        Gifts
                      </span>
                    </div>
                    <div className="tiles">
                      <div style={{ background: "#B4536B" }}>
                        Lip
                        <br />
                        QAR 85
                      </div>
                      <div style={{ background: "#5B2A4A" }}>
                        Fragrance
                        <br />
                        QAR 320
                      </div>
                      <div style={{ background: "#C9A27E", color: "#15121A" }}>
                        Skin
                        <br />
                        QAR 140
                      </div>
                      <div style={{ background: "#7A2136" }}>
                        Palette
                        <br />
                        QAR 210
                      </div>
                    </div>
                    <div className="pc">
                      <small>
                        HIGHLIGHTS
                      </small>
                      <span>
                        Find your shade
                      </span>
                    </div>
                  </div>
                  <div className="ph-f">
                    <span className="pbtn">
                      Add to bag
                    </span>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big dk" style={{ "--pbg": "#15121A" } as CSSProperties} aria-label="Blushd">
                  <span className="lgo">
                    <b className="wt">
                      blushd
                      <span className="rd">
                        .
                      </span>
                    </b>
                  </span>
                </h3>
                <span className="st c">
                  Coming soon · Beauty app
                </span>
                <p>
                  A beauty shopping app made for Qatar: our own store first, then a marketplace where local sellers list alongside it.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Beauty first, with flowers and gifts to follow
                      </li>
                      <li>
                        Marketplace for Qatar stores
                      </li>
                      <li>
                        Highlights reels and concierge chat
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Register interest
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
            <article className="sp card" data-k="kef">
              <div className="sp-m">
                <span className="ill">
                  Illustrative screen
                </span>
                <div className="ph" style={{ "--pb": "#0B0B0F", "--pc": "#fff", "--pk": "#1B1B22", "--pa": "#fff", "--pt": "#0B0B0F" } as CSSProperties}>
                  <div className="ph-h">
                    <b>
                      Ke'f
                    </b>
                    <span>
                      Doha
                    </span>
                  </div>
                  <div className="ph-c">
                    <div className="seg2">
                      <span className="y">
                        Shop for Me
                      </span>
                      <span>
                        Send Something
                      </span>
                    </div>
                    <div className="pc" style={{ padding: "14px 12px" }}>
                      <small>
                        WHAT SHOULD WE GET YOU?
                      </small>
                      <span className="caret">
                        Two karak and a box of dates from the souq
                      </span>
                    </div>
                    <div className="pc">
                      <small>
                        SHOPPER NEARBY
                      </small>
                      <span>
                        Verified · 4 minutes away
                      </span>
                    </div>
                    <div className="tick y" style={{ borderColor: "color-mix(in srgb,var(--on) 12%,transparent)" }}>
                      <i />
                      <span>
                        Ask me before checkout
                      </span>
                      <small />
                    </div>
                  </div>
                  <div className="ph-f">
                    <span className="pbtn">
                      Send request
                    </span>
                  </div>
                </div>
              </div>
              <div className="sp-i">
                <h3 className="lgp big dk" style={{ "--pbg": "#0B0B0F" } as CSSProperties} aria-label="Ke'f">
                  <span className="lgo">
                    <b className="wt">
                      Ke'f
                    </b>
                  </span>
                </h3>
                <span className="st c">
                  Coming soon · Personal shopper
                </span>
                <p>
                  Personal shoppers on demand. Ask a nearby verified shopper to buy anything from any shop, or send something across town.
                </p>
                <div className="more" data-wide="">
                  <button type="button" className="more-b" data-less="Hide key features">
                    Key features
                  </button>
                  <div className="more-c">
                    <ul className="cl">
                      <li>
                        Shop for Me: the request is the catalogue
                      </li>
                      <li>
                        Send Something: door-to-door errands
                      </li>
                      <li>
                        You approve the spend before checkout
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="cta">
                  <Link className="btn" href="/contact">
                    Register interest
                  </Link>
                  <button className="btn alt" type="button" data-next="">
                    Next product
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="sec tint" id="s-suite">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              How it fits
            </p>
            <h2>
              How the suite{" "}
              <em>
                fits together
              </em>
              .
            </h2>
            <p className="lead">
              Consumer platforms create the orders. The logistics software picks, routes and delivers them.
            </p>
          </div>
          <div className="suite rv" data-live="">
            <div className="su-r">
              <p className="lb">
                Demand · consumer platforms
              </p>
              <div className="su-c">
                <Link className="su-k card hv" href="/products?pick=joman#s-showcase" data-pick="joman">
                  <span className="lgp in" style={{ "--pbg": "#FBFBF9", "--pbd": "#E3D6B8" } as CSSProperties}>
                    <span className="lgo">
                      <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                        <use href="#m-joman" />
                      </svg>
                      <b className="jm">
                        JOMAN
                      </b>
                    </span>
                  </span>
                  <span className="sm">
                    Luxury concierge
                  </span>
                </Link>
                <Link className="su-k card hv" href="/products?pick=blushd#s-showcase" data-pick="blushd">
                  <span className="lgp in dk" style={{ "--pbg": "#15121A" } as CSSProperties}>
                    <span className="lgo">
                      <b className="wt">
                        blushd
                        <span className="rd">
                          .
                        </span>
                      </b>
                    </span>
                  </span>
                  <span className="sm">
                    Beauty
                  </span>
                </Link>
                <Link className="su-k card hv" href="/products?pick=kef#s-showcase" data-pick="kef">
                  <span className="lgp in dk" style={{ "--pbg": "#0B0B0F" } as CSSProperties}>
                    <span className="lgo">
                      <b className="wt">
                        Ke'f
                      </b>
                    </span>
                  </span>
                  <span className="sm">
                    Personal shopper
                  </span>
                </Link>
              </div>
            </div>
            <div className="su-a" aria-hidden="true">
              <i />
              <span className="lb">
                Orders
              </span>
              <i />
            </div>
            <div className="su-r">
              <p className="lb">
                Flow · every order
              </p>
              <div className="su-c su-f">
                <Link className="su-k card hv" href="/products?pick=culveno#s-showcase" data-pick="culveno">
                  <span className="lgp in" style={{ "--pbg": "#FFF3D9" } as CSSProperties}>
                    <span className="lgo">
                      <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                        <use href="#m-culveno" />
                      </svg>
                      <b>
                        Culveno
                      </b>
                    </span>
                  </span>
                  <span className="sm">
                    Pick
                  </span>
                </Link>
                <b className="ar" aria-hidden="true" />
                <Link className="su-k card hv" href="/products?pick=dispatch#s-showcase" data-pick="dispatch">
                  <span className="lgp in" style={{ "--pbg": "var(--tint2)" } as CSSProperties}>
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
                  </span>
                  <span className="sm">
                    Assign and route
                  </span>
                </Link>
                <b className="ar" aria-hidden="true" />
                <Link className="su-k card hv" href="/products?pick=runner#s-showcase" data-pick="runner">
                  <span className="lgp in" style={{ "--pbg": "var(--tint2)" } as CSSProperties}>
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
                  </span>
                  <span className="sm">
                    Deliver and prove
                  </span>
                </Link>
              </div>
            </div>
            <div className="su-a" aria-hidden="true">
              <i />
              <span className="lb">
                Runs on
              </span>
              <i />
            </div>
            <div className="su-r">
              <p className="lb">
                Foundation · fleet and people
              </p>
              <div className="su-c">
                <Link className="su-k card hv" href="/products?pick=kelvin#s-showcase" data-pick="kelvin">
                  <span className="lgp in" style={{ "--pbg": "#E4F5EE" } as CSSProperties}>
                    <span className="lgo">
                      <svg className="mk" viewBox="0 0 48 48" aria-hidden="true">
                        <use href="#m-kelvin" />
                      </svg>
                      <b>
                        Kelvin
                      </b>
                    </span>
                  </span>
                  <span className="sm">
                    Vehicles
                  </span>
                </Link>
                <Link className="su-k card hv" href="/products?pick=nexus#s-showcase" data-pick="nexus">
                  <span className="lgp in" style={{ "--pbg": "var(--tint2)" } as CSSProperties}>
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
                  </span>
                  <span className="sm">
                    Workforce
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="s-pricing">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Pricing · Ajil Dispatch
            </p>
            <h2>
              Simple,{" "}
              <em>
                transparent pricing
              </em>
              .
            </h2>
            <p className="lead">
              No setup fees. Cancel anytime. Extra dispatches are QAR 0.30 each.
            </p>
          </div>
          <div className="tabs" role="group" aria-label="Billing period" id="bill" style={{ marginBottom: "28px" }}>
            <button type="button" data-b="m" aria-pressed="true">
              Monthly
            </button>
            <button type="button" data-b="y" aria-pressed="false">
              Annual · save 15%
            </button>
          </div>
          <div className="g3">
            <article className="tier card cd rv">
              <p className="lb">
                Starter
              </p>
              <p className="num">
                <span className="u">
                  QAR
                </span>
                <span data-m="1,200" data-y="1,020">
                  1,200
                </span>
                <small>
                  / month
                </small>
              </p>
              <div className="more" data-wide="">
                <button type="button" className="more-b" data-less="Hide the list">
                  What is included
                </button>
                <div className="more-c">
                  <ul className="cl">
                    <li>
                      Up to 500 orders and 10 riders
                    </li>
                    <li>
                      1 client workspace
                    </li>
                    <li>
                      Basic reporting
                    </li>
                    <li>
                      Email support
                    </li>
                  </ul>
                </div>
              </div>
              <a className="btn alt" href="https://dispatch.ajilb2b.com">
                Get started
              </a>
            </article>
            <article className="tier card cd pop rv">
              <span className="tag">
                Most popular
              </span>
              <p className="lb">
                Growth
              </p>
              <p className="num">
                <span className="u">
                  QAR
                </span>
                <span data-m="3,500" data-y="2,975">
                  3,500
                </span>
                <small>
                  / month
                </small>
              </p>
              <div className="more" data-wide="">
                <button type="button" className="more-b" data-less="Hide the list">
                  What is included
                </button>
                <div className="more-c">
                  <ul className="cl">
                    <li>
                      Up to 5,000 orders, unlimited riders
                    </li>
                    <li>
                      Up to 10 client workspaces
                    </li>
                    <li>
                      Shift and roster management
                    </li>
                    <li>
                      Brand integrations and live map
                    </li>
                    <li>
                      SLA alerting and priority support
                    </li>
                  </ul>
                </div>
              </div>
              <Link className="btn" href="/contact">
                Start free trial
              </Link>
            </article>
            <article className="tier card cd rv">
              <p className="lb">
                Enterprise
              </p>
              <p className="num">
                Custom
              </p>
              <div className="more" data-wide="">
                <button type="button" className="more-b" data-less="Hide the list">
                  What is included
                </button>
                <div className="more-c">
                  <ul className="cl">
                    <li>
                      Unlimited orders and clients
                    </li>
                    <li>
                      Custom integrations and white-label branding
                    </li>
                    <li>
                      Private cloud or on-premise hosting
                    </li>
                    <li>
                      Dedicated account manager
                    </li>
                    <li>
                      SLA-backed uptime, 24/7 phone support
                    </li>
                  </ul>
                </div>
              </div>
              <Link className="btn alt" href="/contact">
                Talk to sales
              </Link>
            </article>
          </div>
          <article className="bn bn-a rv" style={{ marginTop: "28px", minHeight: "0" }}>
            <span className="stk">
              No card needed
            </span>
            <p className="lb">
              Ajil Dispatch · Free trial
            </p>
            <p className="h2s">
              Fourteen days.{" "}
              <em>
                Your data, your brand.
              </em>
            </p>
            <p>
              A Growth sandbox within 24 hours, with a solutions engineer.
            </p>
            <Link className="btn" href="/contact">
              Start free trial
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
