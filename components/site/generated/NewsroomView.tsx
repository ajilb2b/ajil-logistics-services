// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";

export default function NewsroomView() {
  return (
    <div className="view on" data-view="newsroom">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Newsroom
          </p>
          <h1>
            News, insights{" "}
            <em>
              and press
            </em>
            .
          </h1>
          <p className="lead">
            Updates from Ajil, field notes for delivery teams and a kit for the press.
          </p>
          <div className="cta">
            <Link className="btn lt" href="/contact?need=Press" data-need="Press">
              Send a press enquiry
            </Link>
          </div>
        </div>
      </section>
      <section className="sec" id="s-latest">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              Latest
            </p>
            <h2>
              What is new{" "}
              <em>
                at Ajil
              </em>
              .
            </h2>
          </div>
          <div className="nw">
            <Link className="card cd hv rv" href="/about#s-network" data-jump="s-network">
              <span className="it">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-globe" />
                </svg>
              </span>
              <p className="lb">
                Coverage
              </p>
              <h3>
                Coverage reaches Al Khor and Al Wakra
              </h3>
              <p>
                Riders now cover Doha, Lusail, Al Wakra and Al Khor from four hubs.
              </p>
              <span className="lnk">
                See the network
              </span>
            </Link>
            {" "}
            <Link className="card cd hv rv" href="/services?tab=ondemand#s-deck" data-tab="ondemand">
              <span className="it">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-box" />
                </svg>
              </span>
              <p className="lb">
                Services
              </p>
              <h3>
                Fulfilment and storage with on-demand logistics
              </h3>
              <p>
                Keep your stock with us and we pick, pack and deliver each order.
              </p>
              <span className="lnk">
                How on-demand works
              </span>
            </Link>
            {" "}
            <Link className="card cd hv rv" href="/dispatch#s-vroom" data-jump="s-vroom">
              <span className="it">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-route" />
                </svg>
              </span>
              <p className="lb">
                Platform
              </p>
              <h3>
                VROOM route optimisation in Ajil Dispatch
              </h3>
              <p>
                Orders are stacked and routed in milliseconds, with ETAs from real streets.
              </p>
              <span className="lnk">
                See how routing works
              </span>
            </Link>
            {" "}
            <Link className="card cd hv rv" href="/contact">
              <span className="it">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-clock" />
                </svg>
              </span>
              <p className="lb">
                Operations
              </p>
              <h3>
                Dispatch command centre runs day and night
              </h3>
              <p>
                A live desk for your orders, every day of the week.
              </p>
              <span className="lnk">
                Talk to the team
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section className="sec tint" id="s-insights">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              Insights
            </p>
            <h2>
              Field notes from{" "}
              <em>
                running logistics
              </em>
              .
            </h2>
          </div>
          <div className="g3">
            <Link className="card cd hv rv" href="/insights/last-mile-delivery-cost-qatar">
              <p className="lb">
                4 min read
              </p>
              <h3>
                Last-mile delivery cost in Qatar: what drives it
              </h3>
              <p>
                What drives the cost of a drop, and how to bring it down.
              </p>
              <span className="lnk">
                Read the article
              </span>
            </Link>
            {" "}
            <Link className="card cd hv rv" href="/insights/ramadan-peak-delivery-planning">
              <p className="lb">
                3 min read
              </p>
              <h3>
                Ramadan delivery planning
              </h3>
              <p>
                Iftar and suhoor demand, shift planning, rider welfare, stock and customer communication.
              </p>
              <span className="lnk">
                Read the article
              </span>
            </Link>
            {" "}
            <Link className="card cd hv rv" href="/insights/on-demand-vs-dedicated-riders-qatar">
              <p className="lb">
                5 min read
              </p>
              <h3>
                On-demand or dedicated riders: which costs less?
              </h3>
              <p>
                Per-delivery and per-rider pricing, break-even volume, and when a hybrid fleet is cheaper.
              </p>
              <span className="lnk">
                Read the article
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section className="sec" id="s-press">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Press and media
            </p>
            <h2>
              For journalists{" "}
              <em>
                and partners
              </em>
              .
            </h2>
            <p className="lead">
              Ajil in short, our logo, and a direct line to the team.
            </p>
          </div>
          <div className="pk">
            <div className="pk-a rv">
              <p>
                Ajil Logistics Services runs last-mile delivery and logistics for brands across Qatar, with its own fleet, dispatch desk and software. Brands work with Ajil in four ways: dedicated logistics, on-demand logistics with fulfilment and storage, managed services, and software as a service.
              </p>
              <dl className="fx">
                <div>
                  <dt>
                    Legal name
                  </dt>
                  <dd>
                    Ajil Logistics Services W.L.L.
                  </dd>
                </div>
                <div>
                  <dt>
                    Head office
                  </dt>
                  <dd>
                    Doha, Qatar
                  </dd>
                </div>
                <div>
                  <dt>
                    Coverage
                  </dt>
                  <dd>
                    Doha, Lusail, Al Wakra and Al Khor
                  </dd>
                </div>
                <div>
                  <dt>
                    Products
                  </dt>
                  <dd>
                    Eight, led by Ajil Dispatch
                  </dd>
                </div>
              </dl>
            </div>
            <div className="pk-b rv">
              <p className="lb">
                Brand assets
              </p>
              <div className="pk-l">
                <a className="pk-t" href="/brand/logo.png" download="ajil-logo.png">
                  <span className="lg" aria-hidden="true" />
                  <b>
                    Logo, colour
                  </b>
                  <span className="lb">
                    Download PNG
                  </span>
                </a>
                {" "}
                <a className="pk-t k" href="/brand/logow.png" download="ajil-logo-white.png">
                  <span className="lg" aria-hidden="true" />
                  <b>
                    Logo, white
                  </b>
                  <span className="lb">
                    Download PNG
                  </span>
                </a>
              </div>
              <div className="card pk-m">
                <p className="lb">
                  Media enquiries
                </p>
                <h3>
                  Writing about delivery in Qatar?
                </h3>
                <p>
                  Tell us your deadline and what you need. We reply within one business day.
                </p>
                <Link className="btn" href="/contact?need=Press" data-need="Press">
                  Send a press enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
