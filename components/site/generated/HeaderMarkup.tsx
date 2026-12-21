// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";

export default function HeaderMarkup() {
  return (
    <>
      <div className="ann" id="ann" role="region" aria-label="Announcements">
        <div className="w">
          <span className="lb">
            Notice
          </span>
          <div className="ann-v" id="ann-v">
            <Link className="on" href="/about#s-network" data-jump="s-network">
              <span>
                Last-mile delivery now runs across Doha, Lusail, Al Wakra and Al Khor.
              </span>
              <b>
                See the network →
              </b>
            </Link>
            {" "}
            <Link href="/#s-managed" data-jump="s-managed">
              <span>
                No app or website yet? We build it and deliver every order for you.
              </span>
              <b>
                See managed services →
              </b>
            </Link>
            {" "}
            <a href="https://wa.me/97471510274">
              <span>
                Dispatch command centre is open 24 hours, 7 days.
              </span>
              <b>
                WhatsApp us →
              </b>
            </a>
            {" "}
            <Link href="/products#s-pricing" data-jump="s-pricing">
              <span>
                Annual billing on Ajil Dispatch saves 15%.
              </span>
              <b>
                See pricing →
              </b>
            </Link>
          </div>
          <button type="button" id="ann-x" aria-label="Dismiss announcements">
            ×
          </button>
        </div>
      </div>
      <header className="nv" id="nv">
        <div className="nv-in">
          <Link className="brand" href="/" aria-label="ājil, Efficiency in Motion. Home">
            <i className="lg" />
            <i className="tg" />
          </Link>
          <nav aria-label="Main">
            <i className="nv-h" aria-hidden="true" />
            <div className="dd" data-r="/services /dedicated">
              <button type="button" aria-expanded="false">
                Services
              </button>
              <div className="mp">
                <div className="mp-l">
                  <Link href="/#s-lastmile" data-jump="s-lastmile">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-box" />
                      </svg>
                    </i>
                    <b>
                      Last-mile delivery
                    </b>
                    <span>
                      Same-day, express and scheduled delivery across Qatar
                    </span>
                  </Link>
                  {" "}
                  <Link href="/services?tab=dedicated#s-deck" data-tab="dedicated">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-van" />
                      </svg>
                    </i>
                    <b>
                      Dedicated logistics
                    </b>
                    <span>
                      A fleet and team that work only for your brand
                    </span>
                  </Link>
                  {" "}
                  <Link href="/services?tab=ondemand#s-deck" data-tab="ondemand">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-bolt" />
                      </svg>
                    </i>
                    <b>
                      On-demand logistics
                    </b>
                    <span>
                      Riders and cars by the order, the hour or the shift
                    </span>
                  </Link>
                  {" "}
                  <Link href="/services?tab=managed#s-deck" data-tab="managed">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-app" />
                      </svg>
                    </i>
                    <b>
                      Managed services
                    </b>
                    <span>
                      We build your app and website, then deliver every order
                    </span>
                  </Link>
                  {" "}
                  <Link href="/services?tab=saas#s-deck" data-tab="saas">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-layers" />
                      </svg>
                    </i>
                    <b>
                      Software as a service
                    </b>
                    <span>
                      License the Ajil platform and run it with your own fleet
                    </span>
                  </Link>
                  {" "}
                  <Link href="/contact">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-tag" />
                      </svg>
                    </i>
                    <b>
                      Get a delivery quote
                    </b>
                    <span>
                      Tell us your volumes and we will price it
                    </span>
                  </Link>
                </div>
                <Link className="mp-f" href="/#s-managed" data-jump="s-managed">
                  <p className="lb">
                    Managed services
                  </p>
                  <b>
                    No app or website yet?
                  </b>
                  <span>
                    See the kind of store we would build for you, and how each order reaches the door.
                  </span>
                  <em>
                    See the showcase{" "}
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#n-arrow" />
                    </svg>
                  </em>
                </Link>
                <div className="mp-b">
                  <span>
                    Four models under one contract. Start with one and move to another as you grow.
                  </span>
                  <Link href="/services#s-process" data-jump="s-process">
                    How we get you running
                  </Link>
                </div>
              </div>
            </div>
            <div className="dd" data-r="/dispatch /products /track">
              <button type="button" aria-expanded="false">
                Platform
              </button>
              <div className="mp">
                <div className="mp-l">
                  <Link href="/dispatch">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-route" />
                      </svg>
                    </i>
                    <b>
                      Ajil Dispatch
                    </b>
                    <span>
                      Route planning and the live control room
                    </span>
                  </Link>
                  {" "}
                  <Link href="/products">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-grid" />
                      </svg>
                    </i>
                    <b>
                      Products
                    </b>
                    <span>
                      Eight products from the Ajil group
                    </span>
                  </Link>
                  {" "}
                  <Link href="/products#s-pricing" data-jump="s-pricing">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-tag" />
                      </svg>
                    </i>
                    <b>
                      Pricing
                    </b>
                    <span>
                      Plans for Ajil Dispatch, monthly or annual
                    </span>
                  </Link>
                  {" "}
                  <Link href="/track">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-pin" />
                      </svg>
                    </i>
                    <b>
                      Track a delivery
                    </b>
                    <span>
                      Follow an order with its AJL number
                    </span>
                  </Link>
                </div>
                <Link className="mp-f" href="/products#s-suite" data-jump="s-suite">
                  <div className="mks">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-dispatch" />
                    </svg>
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-runner" />
                    </svg>
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-kelvin" />
                    </svg>
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-nexus" />
                    </svg>
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#m-culveno" />
                    </svg>
                  </div>
                  <p className="lb">
                    Product suite
                  </p>
                  <b>
                    One stack, from the first tap to the doorstep.
                  </b>
                  <span>
                    See how the consumer apps, the logistics software and the fleet tools connect.
                  </span>
                  <em>
                    See how it fits{" "}
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#n-arrow" />
                    </svg>
                  </em>
                </Link>
                <div className="mp-b">
                  <span>
                    Software we built to run our own fleet in Qatar, now licensed to other operators.
                  </span>
                  <Link href="/contact">
                    Ask for a demo
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/industries">
              Industries
            </Link>
            <div className="dd" data-r="/about /why /faq /insights /team /trust-security /case-studies">
              <button type="button" aria-expanded="false">
                Company
              </button>
              <div className="mp">
                <div className="mp-l">
                  <Link href="/about">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-home" />
                      </svg>
                    </i>
                    <b>
                      About Ajil
                    </b>
                    <span>
                      Our story, milestones and leadership
                    </span>
                  </Link>
                  {" "}
                  <Link href="/why">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-shield" />
                      </svg>
                    </i>
                    <b>
                      Why Ajil
                    </b>
                    <span>
                      Why operators switch, and how we protect data
                    </span>
                  </Link>
                  {" "}
                  <Link href="/about#s-network" data-jump="s-network">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-globe" />
                      </svg>
                    </i>
                    <b>
                      Network
                    </b>
                    <span>
                      Four hubs in Qatar, built to travel
                    </span>
                  </Link>
                  {" "}
                  <Link href="/insights">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-note" />
                      </svg>
                    </i>
                    <b>
                      Newsroom
                    </b>
                    <span>
                      News, insights and the press kit
                    </span>
                  </Link>
                  {" "}
                  <Link href="/faq">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-help" />
                      </svg>
                    </i>
                    <b>
                      FAQ
                    </b>
                    <span>
                      Every question, answered once
                    </span>
                  </Link>
                  {" "}
                  <Link href="/join#s-careers" data-jump="s-careers">
                    <i>
                      <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#n-users" />
                      </svg>
                    </i>
                    <b>
                      Careers
                    </b>
                    <span>
                      Open roles in Doha
                    </span>
                  </Link>
                </div>
                <Link className="mp-f" href="/contact">
                  <p className="lb">
                    Talk to us
                  </p>
                  <b>
                    Tell us your volumes. We will size the operation.
                  </b>
                  <span>
                    The dispatch command centre is staffed day and night.
                  </span>
                  <em>
                    Book a working session{" "}
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#n-arrow" />
                    </svg>
                  </em>
                </Link>
                <div className="mp-b">
                  <span>
                    Built in Doha. From Qatar to the world.
                  </span>
                  <a href="https://wa.me/97471510274">
                    WhatsApp us
                  </a>
                </div>
              </div>
            </div>
            <Link href="/join">
              Join us
            </Link>
          </nav>
          <div className="nv-a">
            <Link className="nv-t" href="/track">
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-pin" />
              </svg>
              Track
            </Link>
            {" "}
            <Link className="nv-c" href="/contact">
              <i className="live" aria-hidden="true" />
              Talk to us
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-arrow" />
              </svg>
            </Link>
            {" "}
            <button className="nv-m" type="button" id="mb" aria-expanded="false" aria-controls="sheet" aria-label="Open menu">
              <i />
              <i />
            </button>
          </div>
        </div>
        <div className="sheet" id="sheet" hidden>
          <p className="lb">
            Services
          </p>
          <Link href="/#s-lastmile" data-jump="s-lastmile">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-box" />
              </svg>
            </i>
            Last-mile delivery
          </Link>
          <Link href="/services?tab=dedicated#s-deck" data-tab="dedicated">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-van" />
              </svg>
            </i>
            Dedicated logistics
          </Link>
          <Link href="/services?tab=ondemand#s-deck" data-tab="ondemand">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-bolt" />
              </svg>
            </i>
            On-demand logistics
          </Link>
          <Link href="/services?tab=managed#s-deck" data-tab="managed">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-app" />
              </svg>
            </i>
            Managed services
          </Link>
          <Link href="/services?tab=saas#s-deck" data-tab="saas">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-layers" />
              </svg>
            </i>
            Software as a service
          </Link>
          <p className="lb">
            Platform
          </p>
          <Link href="/dispatch">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-route" />
              </svg>
            </i>
            Ajil Dispatch
          </Link>
          <Link href="/products">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-grid" />
              </svg>
            </i>
            Products
          </Link>
          <Link href="/products#s-pricing" data-jump="s-pricing">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-tag" />
              </svg>
            </i>
            Pricing
          </Link>
          <Link href="/track">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-pin" />
              </svg>
            </i>
            Track a delivery
          </Link>
          <p className="lb">
            Company
          </p>
          <Link href="/industries">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-store" />
              </svg>
            </i>
            Industries
          </Link>
          <Link href="/about">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-home" />
              </svg>
            </i>
            About Ajil
          </Link>
          <Link href="/why">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-shield" />
              </svg>
            </i>
            Why Ajil
          </Link>
          <Link href="/join">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-users" />
              </svg>
            </i>
            Join us
          </Link>
          <Link href="/insights">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-note" />
              </svg>
            </i>
            Newsroom
          </Link>
          <Link href="/faq">
            <i>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#n-help" />
              </svg>
            </i>
            FAQ
          </Link>
          <div className="sh-c">
            <Link href="/contact">
              Talk to us
            </Link>
            <a href="https://wa.me/97471510274">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="rp" id="rp" aria-hidden="true">
          <i />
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
          <b>
            <svg viewBox="0 0 12 16">
              <path d="M6 15.2C3 11.4 1 8.9 1 6a5 5 0 0 1 10 0c0 2.9-2 5.4-5 9.200z" fill="currentColor" />
              <circle cx="6" cy="6" r="1.9" fill="var(--on)" />
            </svg>
          </b>
        </div>
      </header>
    </>
  );
}
