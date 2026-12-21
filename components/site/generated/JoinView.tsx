// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";

export default function JoinView() {
  return (
    <div className="view on" data-view="join">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Join us
          </p>
          <h1>
            Drive, build or{" "}
            <em>
              partner with Ajil
            </em>
            .
          </h1>
          <p className="lead">
            We hire riders and drivers every week, and we are growing the team in Doha.
          </p>
          <div className="cta">
            <a className="btn lt" href="https://wa.me/97441404004">
              Apply to drive
            </a>
            <Link className="btn gl" href="/join#s-careers" data-jump="s-careers">
              See open roles
            </Link>
          </div>
        </div>
      </section>
      <section className="sec" id="s-drivers">
        <div className="w g2" style={{ gap: "clamp(30px,5vw,64px)", alignItems: "start" }}>
          <div className="rv" style={{ display: "grid", gap: "16px" }}>
            <div className="hd solo" style={{ margin: "0" }}>
              <p className="lb">
                Riders and drivers
              </p>
              <h2>
                Daily routes.{" "}
                <em>
                  Weekly pay
                </em>
                .
              </h2>
            </div>
            <p className="lead">
              Bikes, cars and vans, owned or rented, with steady routes.
            </p>
            <div className="cta">
              <a className="btn" href="https://wa.me/97441404004">
                Start your application
              </a>
              <Link className="btn alt" href="/driver-application">
                Application form
              </Link>
            </div>
            <p className="sm">
              Driver enquiries: drivers@ajilb2b.com · WhatsApp +974 4140 4004
            </p>
          </div>
          <ul className="cl rv">
            <li>
              Weekly pay in QAR
            </li>
            <li>
              Stacked daily routes that lift hourly earnings
            </li>
            <li>
              Bike, vehicle and fuel support
            </li>
            <li>
              Health insurance and visa support
            </li>
            <li>
              Monthly performance bonuses
            </li>
          </ul>
        </div>
      </section>
      <section className="sec tint" id="s-careers">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Careers
            </p>
            <h2>
              Build the logistics infrastructure{" "}
              <em>
                of this region
              </em>
              .
            </h2>
            <p className="lead">
              A small team solving a large problem, hiring across engineering, operations and growth.
            </p>
          </div>
          <div className="rail" aria-label="Why work at Ajil">
            <div className="rl-t">
              <article className="card cd hv">
                <p className="lb">
                  01
                </p>
                <h3>
                  Build for the region
                </h3>
                <p>
                  Work on infrastructure that moves goods across Qatar every day.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  02
                </p>
                <h3>
                  Move fast
                </h3>
                <p>
                  Flat structure, quick shipping and visible impact within weeks.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  03
                </p>
                <h3>
                  Work with operators
                </h3>
                <p>
                  Colleagues who have run the fleets and warehouses they now build for.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  04
                </p>
                <h3>
                  Competitive package
                </h3>
                <p>
                  Market-rate salaries, visa support, health insurance and performance bonuses.
                </p>
              </article>
            </div>
          </div>
          <div className="roles rv" style={{ marginTop: "34px" }}>
            <div className="role">
              <b>
                Dispatch manager
              </b>
              <span className="lb">
                Operations · Doha, Qatar
              </span>
              <a className="lnk" href="mailto:careers@ajilb2b.com?subject=Dispatch%20manager">
                Apply
              </a>
            </div>
            <div className="role">
              <b>
                Senior full-stack engineer
              </b>
              <span className="lb">
                Technology · Remote or Doha
              </span>
              <a className="lnk" href="mailto:careers@ajilb2b.com?subject=Senior%20full-stack%20engineer">
                Apply
              </a>
            </div>
            <div className="role">
              <b>
                Product manager, dispatch platform
              </b>
              <span className="lb">
                Technology · Doha, Qatar
              </span>
              <a className="lnk" href="mailto:careers@ajilb2b.com?subject=Product%20manager">
                Apply
              </a>
            </div>
            <div className="role">
              <b>
                Enterprise account executive
              </b>
              <span className="lb">
                Sales · Doha, Qatar
              </span>
              <a className="lnk" href="mailto:careers@ajilb2b.com?subject=Enterprise%20account%20executive">
                Apply
              </a>
            </div>
          </div>
          <p className="rv" style={{ marginTop: "18px" }}>
            No role that fits? Send your CV to careers@ajilb2b.com and tell us where you would add value.
          </p>
        </div>
      </section>
      <section className="sec" id="s-partners">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Partner programme
            </p>
            <h2>
              Three ways to{" "}
              <em>
                plug in
              </em>
              .
            </h2>
            <p className="lead">
              Send a short intro covering who you are, what you do and how we could work together.
            </p>
          </div>
          <div className="g3" data-live="">
            <article className="card cd rv">
              <i className="it">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-code" />
                </svg>
              </i>
              <p className="lb">
                01
              </p>
              <h3>
                Technology partner
              </h3>
              <p>
                Plug your platform into the Ajil API for dispatch, tracking and delivery.
              </p>
              <ul className="chips">
                <li>
                  API access
                </li>
                <li>
                  White-label
                </li>
                <li>
                  Revenue share
                </li>
              </ul>
            </article>
            <article className="card cd rv">
              <i className="it">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-hands" />
                </svg>
              </i>
              <p className="lb">
                02
              </p>
              <h3>
                Logistics reseller
              </h3>
              <p>
                Resell our logistics to your clients. You own the relationship.
              </p>
              <ul className="chips">
                <li>
                  Commission model
                </li>
                <li>
                  Full support
                </li>
                <li>
                  Co-branding
                </li>
              </ul>
            </article>
            <article className="card cd rv">
              <i className="it">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-van" />
                </svg>
              </i>
              <p className="lb">
                03
              </p>
              <h3>
                Fleet partner
              </h3>
              <p>
                Connect your vehicles or riders and earn per completed delivery.
              </p>
              <ul className="chips">
                <li>
                  Capacity network
                </li>
                <li>
                  Per-drop revenue
                </li>
                <li>
                  Flexible hours
                </li>
              </ul>
            </article>
          </div>
          <div className="cta rv" style={{ marginTop: "28px" }}>
            <a className="btn" href="mailto:hello@ajilb2b.com?subject=Partner%20programme">
              Enquire about partnering
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
