// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";
import type { CSSProperties } from "react";

export default function CompanyView() {
  return (
    <div className="view on" data-view="company">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            About Ajil
          </p>
          <h1>
            We ran logistics{" "}
            <em>
              before we sold it
            </em>
            .
          </h1>
          <p className="lead">
            Born as a holding group's in-house logistics team. Now that software and those last-mile operations serve other operators.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="w g2" style={{ gap: "clamp(36px,5vw,64px)" }}>
          <div className="rv">
            <div className="hd solo">
              <p className="lb">
                Milestones
              </p>
              <h2>
                From Doha,{" "}
                <em>
                  outward
                </em>
                .
              </h2>
            </div>
            <ol className="ms">
              <li>
                <b className="h2s">
                  2023
                </b>
                <div>
                  <h3>
                    Founded in Doha
                  </h3>
                  <p>
                    An end-to-end logistics partner for modern commerce.
                  </p>
                </div>
              </li>
              <li>
                <b className="h2s">
                  2025
                </b>
                <div>
                  <h3>
                    Ajil Dispatch launches
                  </h3>
                  <p>
                    Our own platform goes live and the first external clients are onboarded.
                  </p>
                </div>
              </li>
              <li>
                <b className="h2s">
                  2026
                </b>
                <div>
                  <h3>
                    Expanding
                  </h3>
                  <p>
                    Growing the network at home and taking the platform beyond Qatar.
                  </p>
                </div>
              </li>
            </ol>
          </div>
          <div className="rv">
            <div className="hd solo">
              <p className="lb">
                Leadership
              </p>
              <h2>
                The person{" "}
                <em>
                  accountable
                </em>
                .
              </h2>
            </div>
            <article className="card cd">
              <div className="av" aria-hidden="true">
                UK
              </div>
              <h3>
                <Link href="/team/umair-naseem-khan">
                  Umair Naseem Khan
                </Link>
              </h3>
              <p className="lb">
                Founder and chief executive officer
              </p>
              <p>
                About eight years building and scaling logistics operations across the GCC, including as talabat country head before founding Ajil.
              </p>
              <ul className="chips">
                <li>
                  talabat · 5+ years
                </li>
                <li>
                  Baladi Express · COO
                </li>
                <li>
                  Fetchr · Ops leader
                </li>
                <li>
                  PepsiCo · Supply chain
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="sec tint" id="s-network">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              Network
            </p>
            <h2>
              From Qatar{" "}
              <em>
                to the world
              </em>
              .
            </h2>
            <p className="lead">
              Four hubs and one command centre in Doha today, built to travel.
            </p>
          </div>
          <div className="qn rv">
            <div className="qn-q">
              <p className="lb">
                Qatar · 4 hubs
              </p>
              <div className="qn-m">
                <div className="qm" role="img" aria-label="Relief map of Qatar" />
                <ul className="qn-h" aria-label="Hubs">
                  <li style={{ "--y": "29.6%" } as CSSProperties}>
                    <i />
                    Al Khor
                  </li>
                  <li style={{ "--y": "44.8%" } as CSSProperties}>
                    <i />
                    Lusail
                  </li>
                  <li className="hq" style={{ "--y": "52.6%" } as CSSProperties}>
                    <i />
                    Doha{" "}
                    <span>
                      HQ · 24/7 command
                    </span>
                  </li>
                  <li style={{ "--y": "59.3%" } as CSSProperties}>
                    <i />
                    Al Wakra
                  </li>
                </ul>
              </div>
              <p className="qn-n">
                The world · next
              </p>
            </div>
            <svg className="qn-a" viewBox="0 0 560 380" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
              <text x="548" y="22" textAnchor="end">
                THE WORLD · NEXT
              </text>
              <g className="gl" transform="translate(430 200)">
                <circle r="112" />
                <path d="M-112 0H112M-97-56H97M-97 56H97" />
                <ellipse ry="112" rx="56">
                  <animate attributeName="rx" values="8;112;8" dur="10s" repeatCount="indefinite" />
                </ellipse>
                <ellipse ry="112" rx="100">
                  <animate attributeName="rx" values="112;8;112" dur="10s" repeatCount="indefinite" />
                </ellipse>
              </g>
              <path className="arc" d="M6 200C40 40 230 60 348 124" />
              <path className="arc" d="M6 200C60 190 220 196 318 200" />
              <path className="arc" d="M6 200C40 360 230 340 352 280" />
              <circle className="mv" r="5">
                <animateMotion dur="4.5s" repeatCount="indefinite" path="M6 200C40 40 230 60 348 124" />
              </circle>
              <circle className="mv" r="5">
                <animateMotion dur="4.5s" begin="-1.5s" repeatCount="indefinite" path="M6 200C60 190 220 196 318 200" />
              </circle>
              <circle className="mv" r="5">
                <animateMotion dur="4.5s" begin="-3s" repeatCount="indefinite" path="M6 200C40 360 230 340 352 280" />
              </circle>
              <circle className="nd" cx="348" cy="124" r="6" />
              <circle className="nd" cx="318" cy="200" r="6" />
              <circle className="nd" cx="352" cy="280" r="6" />
            </svg>
          </div>
          <div className="g2">
            <article className="card cd zn rv">
              <h3>
                Qatar{" "}
                <span className="st v">
                  4 hubs
                </span>
              </h3>
              <p>
                Routing tuned for Qatar's roads, prayer windows and Ramadan.
              </p>
              <dl className="fx">
                <div>
                  <dt>
                    Doha
                  </dt>
                  <dd>
                    West Bay · The Pearl · Lusail City · Msheireb Downtown · Duhail and Ain Khaled
                  </dd>
                </div>
                <div>
                  <dt>
                    Industrial
                  </dt>
                  <dd>
                    Industrial Area, for B2B distribution
                  </dd>
                </div>
                <div>
                  <dt>
                    South
                  </dt>
                  <dd>
                    Al Wakra and the south corridor
                  </dd>
                </div>
                <div>
                  <dt>
                    North
                  </dt>
                  <dd>
                    Al Khor
                  </dd>
                </div>
              </dl>
            </article>
            <article className="card cd zn rv">
              <h3>
                The world{" "}
                <span className="st c">
                  Next
                </span>
              </h3>
              <p>
                The model was built and proven in Qatar, and made to be taken further.
              </p>
              <dl className="fx">
                <div>
                  <dt>
                    Operations
                  </dt>
                  <dd>
                    Taken to new markets one at a time
                  </dd>
                </div>
                <div>
                  <dt>
                    Software
                  </dt>
                  <dd>
                    Licensed to operators who run their own fleets
                  </dd>
                </div>
                <div>
                  <dt>
                    Your market
                  </dt>
                  <dd>
                    <Link href="/contact">
                      Tell us where you operate
                    </Link>
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
