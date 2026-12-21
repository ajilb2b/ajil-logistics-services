// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import HeroSky from "@/components/site/HeroSky";
import TrackLookup from "@/components/site/TrackLookup";
import type { CSSProperties } from "react";

export default function TrackView() {
  return (
    <div className="view on" data-view="track">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Track a delivery
          </p>
          <h1>
            Track your{" "}
            <em>
              delivery
            </em>
            .
          </h1>
          <p className="lead">
            Your tracking number is in the confirmation message or email the retailer sent you.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="w" style={{ display: "grid", gap: "22px" }}>
          <TrackLookup />
          <div className="tj card rv">
            <div className="tj-h">
              <h3>
                What you will see
              </h3>
              <p className="lb">
                Example delivery
              </p>
            </div>
            <div className="tj-r" data-live="" aria-hidden="true">
              <i />
              <b style={{ "--i": "0" } as CSSProperties} />
              <b style={{ "--i": "1" } as CSSProperties} />
              <b style={{ "--i": "2" } as CSSProperties} />
              <b style={{ "--i": "3" } as CSSProperties} />
              <span>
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
              </span>
              <em>
                ✓
              </em>
            </div>
            <ol className="tj-s" data-live="">
              <li>
                <b>
                  Picked up
                </b>
                <span>
                  From the store or kitchen
                </span>
              </li>
              <li>
                <b>
                  In transit
                </b>
                <span>
                  On the way to your area
                </span>
              </li>
              <li>
                <b>
                  Out for delivery
                </b>
                <span>
                  Your rider is close
                </span>
              </li>
              <li>
                <b>
                  Delivered
                </b>
                <span>
                  Photo and signature saved
                </span>
              </li>
            </ol>
          </div>
          <div className="g2" style={{ maxWidth: "940px" }}>
            <article className="card cd rv">
              <p className="lb">
                How it works
              </p>
              <h3>
                From pickup to proof
              </h3>
              <p>
                Enter your number above to see where your delivery is right now.
              </p>
            </article>
            <article className="card cd rv">
              <p className="lb">
                Need help
              </p>
              <h3>
                Something not right?
              </h3>
              <p>
                Message us on WhatsApp at{" "}
                <a className="lnk" href="https://wa.me/97471510274">
                  +974 7151 0274
                </a>
                {" "}or write to support@ajilb2b.com with your tracking number.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
