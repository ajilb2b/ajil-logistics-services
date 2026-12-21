// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";

export default function WhyView() {
  return (
    <div className="view on" data-view="why">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Why Ajil
          </p>
          <h1>
            Why operators{" "}
            <em>
              switch
            </em>
            .
          </h1>
          <p className="lead">
            Customers usually consolidate three logistics vendors into one Ajil contract within their first year.
          </p>
          <div className="cta">
            <Link className="btn lt" href="/contact">
              Talk to a delivery expert
            </Link>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              Three reasons
            </p>
            <h2>
              An operator,{" "}
              <em>
                not a vendor
              </em>
              .
            </h2>
          </div>
          <div className="g3" data-live="">
            <article className="card cd rv">
              <i className="it">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-pin" />
                </svg>
              </i>
              <p className="lb">
                01
              </p>
              <h3>
                Built for the GCC
              </h3>
              <p>
                Dispatch designed around this region's roads, prayer times and gated compounds.
              </p>
            </article>
            <article className="card cd rv">
              <i className="it">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#n-layers" />
                </svg>
              </i>
              <p className="lb">
                02
              </p>
              <h3>
                One partner for all four
              </h3>
              <p>
                Software, network, dedicated fleet or full outsourcing, from one partner.
              </p>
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
                Operator DNA
              </h3>
              <p>
                We run our own logistics first, so every capability comes from live operations.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec tint" id="s-trust">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Trust and security
            </p>
            <h2>
              Built to be{" "}
              <em>
                trusted
              </em>
              .
            </h2>
            <p className="lead">
              Security and reliability are the foundation of the platform.
            </p>
          </div>
          <div className="rail" aria-label="Trust and security">
            <div className="rl-t" data-live="">
              <article className="card cd hv">
                <i className="it">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#n-lock" />
                  </svg>
                </i>
                <p className="lb">
                  Data
                </p>
                <h3>
                  Data security
                </h3>
                <p>
                  TLS 1.3 in transit, AES-256 at rest. Never sold or shared.
                </p>
              </article>
              <article className="card cd hv">
                <i className="it">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#n-key" />
                  </svg>
                </i>
                <p className="lb">
                  Access
                </p>
                <h3>
                  Access controls
                </h3>
                <p>
                  Role-based access, audit logs, SSO and two-factor.
                </p>
              </article>
              <article className="card cd hv">
                <i className="it">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#n-cloud" />
                  </svg>
                </i>
                <p className="lb">
                  Cloud
                </p>
                <h3>
                  Infrastructure
                </h3>
                <p>
                  99.9% uptime SLA on redundant cloud infrastructure.
                </p>
              </article>
              <article className="card cd hv">
                <i className="it">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#n-pulse" />
                  </svg>
                </i>
                <p className="lb">
                  Uptime
                </p>
                <h3>
                  Reliability
                </h3>
                <p>
                  Monitored around the clock, with incident response SLAs.
                </p>
              </article>
              <article className="card cd hv">
                <i className="it">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#n-shield" />
                  </svg>
                </i>
                <p className="lb">
                  Law
                </p>
                <h3>
                  Compliance
                </h3>
                <p>
                  GCC data protection rules followed. Data Processing Agreement on request.
                </p>
              </article>
              <article className="card cd hv">
                <i className="it">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#n-note" />
                  </svg>
                </i>
                <p className="lb">
                  Disclosure
                </p>
                <h3>
                  Responsible disclosure
                </h3>
                <p>
                  Report vulnerabilities to{" "}
                  <a className="lnk" href="mailto:security@ajilb2b.com">
                    security@ajilb2b.com
                  </a>
                  . We respond within 48 hours.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
