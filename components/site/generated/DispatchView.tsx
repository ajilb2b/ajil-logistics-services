// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import HeroSky from "@/components/site/HeroSky";

export default function DispatchView() {
  return (
    <div className="view on" data-view="dispatch">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Dispatch & route optimization
          </p>
          <h1>
            Managed dispatch and route optimization{" "}
            <em>
              in Qatar
            </em>
            .
          </h1>
          <p className="lead">
            Our dispatch teams plan and watch thousands of last-mile routes every day.
          </p>
          <div className="cta">
            <Link className="btn lt" href="/contact">
              Talk to a dispatch expert
            </Link>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div className="hd rv">
            <p className="lb">
              The live plan
            </p>
            <h2>
              Fewer drops per route.{" "}
              <em>
                Lower cost per delivery
              </em>
              .
            </h2>
            <p className="lead">
              Switch between the two plans to see what stacking saves.
            </p>
          </div>
          <div className="dp">
            <div className="rt card rv" id="rt" data-m="1">
              <div className="rt-top">
                <span className="lb">
                  Live plan · v3.41 ·{" "}
                  <b id="rt-st">
                    Stacked
                  </b>
                </span>
                <div className="tabs" role="group" aria-label="Route plan">
                  <button type="button" data-m="0" aria-pressed="false">
                    Unstacked
                  </button>
                  <button type="button" data-m="1" aria-pressed="true">
                    Optimized
                  </button>
                </div>
              </div>
              <svg viewBox="0 0 520 300" role="img" aria-label="Six separate delivery trips from one hub merge into a single stacked route">
                <g className="un">
                  <path className="ul" d="M260 160L96 84" />
                  <path className="ul" d="M260 160L214 44" />
                  <path className="ul" d="M260 160L372 58" />
                  <path className="ul" d="M260 160L452 150" />
                  <path className="ul" d="M260 160L392 250" />
                  <path className="ul" d="M260 160L140 238" />
                  <circle r="5" fill="#B8600C">
                    <animateMotion dur="3.6s" repeatCount="indefinite" path="M260 160L96 84L260 160" />
                  </circle>
                  <circle r="5" fill="#B8600C">
                    <animateMotion dur="3s" begin="-1s" repeatCount="indefinite" path="M260 160L214 44L260 160" />
                  </circle>
                  <circle r="5" fill="#B8600C">
                    <animateMotion dur="3.2s" begin="-2s" repeatCount="indefinite" path="M260 160L372 58L260 160" />
                  </circle>
                  <circle r="5" fill="#B8600C">
                    <animateMotion dur="3.8s" begin="-.5s" repeatCount="indefinite" path="M260 160L452 150L260 160" />
                  </circle>
                  <circle r="5" fill="#B8600C">
                    <animateMotion dur="3.4s" begin="-1.6s" repeatCount="indefinite" path="M260 160L392 250L260 160" />
                  </circle>
                  <circle r="5" fill="#B8600C">
                    <animateMotion dur="3.1s" begin="-2.4s" repeatCount="indefinite" path="M260 160L140 238L260 160" />
                  </circle>
                </g>
                <g className="op">
                  <path className="lp" pathLength="1" d="M260 160C200 150 130 120 96 84 130 40 180 36 214 44 270 30 330 40 372 58 420 80 446 110 452 150 452 200 430 232 392 250 300 276 210 270 140 238 170 200 220 176 260 160Z" />
                  <g>
                    <circle r="13" fill="var(--blue)" opacity=".2" />
                    <circle r="6.5" fill="var(--blue)" stroke="var(--on)" strokeWidth="2.5" />
                    <animateMotion dur="9s" repeatCount="indefinite" path="M260 160C200 150 130 120 96 84 130 40 180 36 214 44 270 30 330 40 372 58 420 80 446 110 452 150 452 200 430 232 392 250 300 276 210 270 140 238 170 200 220 176 260 160Z" />
                  </g>
                </g>
                <g className="stp">
                  <circle cx="96" cy="84" r="13" />
                  <text x="96" y="88">
                    01
                  </text>
                  <circle cx="214" cy="44" r="13" />
                  <text x="214" y="48">
                    02
                  </text>
                  <circle cx="372" cy="58" r="13" />
                  <text x="372" y="62">
                    03
                  </text>
                  <circle cx="452" cy="150" r="13" />
                  <text x="452" y="154">
                    04
                  </text>
                  <circle cx="392" cy="250" r="13" />
                  <text x="392" y="254">
                    05
                  </text>
                  <circle cx="140" cy="238" r="13" />
                  <text x="140" y="242">
                    06
                  </text>
                </g>
                <g className="hb">
                  <rect x="238" y="142" width="44" height="36" rx="9" fill="var(--ink)" />
                  <text x="260" y="164" textAnchor="middle" style={{ fill: "var(--on)" }}>
                    HUB
                  </text>
                  <text x="260" y="196" textAnchor="middle">
                    HUB · DOHA
                  </text>
                </g>
              </svg>
              <dl className="rt-m">
                <div>
                  <dt className="lb">
                    Cost / drop
                  </dt>
                  <dd className="g" data-v="−34%" data-b="Baseline">
                    −34%
                  </dd>
                </div>
                <div>
                  <dt className="lb">
                    Time saved
                  </dt>
                  <dd className="g" data-v="−28%" data-b="Baseline">
                    −28%
                  </dd>
                </div>
                <div>
                  <dt className="lb">
                    Stops stacked
                  </dt>
                  <dd data-v="6 / 6" data-b="0 / 6">
                    6 / 6
                  </dd>
                </div>
                <div>
                  <dt className="lb">
                    SLA risk
                  </dt>
                  <dd className="g" data-v="Low" data-b="—">
                    Low
                  </dd>
                </div>
                <div>
                  <dt className="lb">
                    Plan built in
                  </dt>
                  <dd data-v="142 ms" data-b="—">
                    142 ms
                  </dd>
                </div>
              </dl>
            </div>
            <div className="nums rv">
              <div>
                <b className="num">
                  34
                  <small>
                    %
                  </small>
                </b>
                <span className="sm">
                  lower cost per drop, at best, against unoptimized plans
                </span>
              </div>
              <div>
                <b className="num">
                  28
                  <small>
                    %
                  </small>
                </b>
                <span className="sm">
                  less route time, at best
                </span>
              </div>
              <div>
                <b className="num">
                  30
                  <small>
                    %+
                  </small>
                </b>
                <span className="sm">
                  fewer empty kilometres than single-delivery routes
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec dk" id="s-vroom">
        <div className="w g2 vr" style={{ gap: "clamp(30px,5vw,64px)", alignItems: "center" }}>
          <div className="rv">
            <div className="hd solo">
              <p className="lb">
                Route optimisation
              </p>
              <h2>
                Optimised by VROOM.{" "}
                <em>
                  Timed on Qatar's roads
                </em>
                .
              </h2>
              <p className="lead">
                VROOM is the open-source optimisation engine inside Ajil Dispatch.
              </p>
            </div>
            <ol className="vr-s">
              <li>
                <b>
                  Optimise
                </b>
                <span>
                  It weighs every order, rider and vehicle, and returns the best set of routes in milliseconds.
                </span>
              </li>
              <li>
                <b>
                  Stack
                </b>
                <span>
                  Orders from the same pickup, or heading to the same area, ride together, within each vehicle's capacity.
                </span>
              </li>
              <li>
                <b>
                  Estimate
                </b>
                <span>
                  Travel times come from OSRM running on our own Qatar road map, so every ETA follows real streets.
                </span>
              </li>
            </ol>
          </div>
          <figure className="vr-d rv" data-live="">
            <svg viewBox="0 0 560 262" aria-hidden="true">
              <text x="92" y="26" textAnchor="middle">
                ORDERS IN
              </text>
              <text x="280" y="26" textAnchor="middle">
                OPTIMISE
              </text>
              <text x="470" y="26" textAnchor="middle">
                ROUTES OUT
              </text>
              <g className="vr-o">
                <circle cx="40" cy="82" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
                <circle cx="98" cy="58" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
                <circle cx="146" cy="104" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
                <circle cx="62" cy="146" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
                <circle cx="124" cy="166" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
                <circle cx="92" cy="212" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
              </g>
              <path className="vr-a" d="M178 131h44M338 131h44" fill="none" stroke="var(--sky)" strokeWidth="2.200" strokeLinecap="round" strokeDasharray="2 7" />
              <g transform="translate(280 131)">
                <circle className="vr-g" r="50" fill="none" stroke="var(--acc)" strokeWidth="2.200" strokeDasharray="10 12" strokeLinecap="round" />
                <rect x="-44" y="-22" width="88" height="44" rx="12" fill="var(--acc)" />
                <text className="k" x="0" y="6" textAnchor="middle">
                  VROOM
                </text>
              </g>
              <path className="vr-r" pathLength="1" d="M400 222L470 212L440 146L418 82" fill="none" stroke="var(--acc)" strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
              <path className="vr-r b" pathLength="1" d="M544 40L476 58L524 104L502 166" fill="none" stroke="var(--on)" strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="418" cy="82" r="7" fill="var(--deep)" stroke="var(--acc)" strokeWidth="2.400" />
              <circle cx="476" cy="58" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
              <circle cx="524" cy="104" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
              <circle cx="440" cy="146" r="7" fill="var(--deep)" stroke="var(--acc)" strokeWidth="2.400" />
              <circle cx="502" cy="166" r="7" fill="var(--deep)" stroke="var(--on)" strokeWidth="2.400" />
              <circle cx="470" cy="212" r="7" fill="var(--deep)" stroke="var(--acc)" strokeWidth="2.400" />
              <rect x="392" y="214" width="16" height="16" rx="5" fill="var(--acc)" />
              <rect x="536" y="32" width="16" height="16" rx="5" fill="var(--on)" />
              <g className="vr-e">
                <g transform="translate(352 70)">
                  <rect x="0" y="-12" width="58" height="24" rx="12" fill="var(--deep)" stroke="var(--on)" strokeOpacity=".3" />
                  <text className="c" x="29" y="4.500" textAnchor="middle">
                    14 MIN
                  </text>
                </g>
                <g transform="translate(486 190)">
                  <rect x="0" y="-12" width="58" height="24" rx="12" fill="var(--deep)" stroke="var(--on)" strokeOpacity=".3" />
                  <text className="c" x="29" y="4.500" textAnchor="middle">
                    21 MIN
                  </text>
                </g>
              </g>
              <text x="92" y="250" textAnchor="middle">
                6 ORDERS
              </text>
              <text x="470" y="250" textAnchor="middle">
                2 STACKED ROUTES
              </text>
            </svg>
            <figcaption className="ill">
              Illustrative
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="sec tint">
        <div className="w">
          <div className="hd solo rv">
            <p className="lb">
              What the engine does
            </p>
            <h2>
              Planned for{" "}
              <em>
                this region's roads
              </em>
              .
            </h2>
          </div>
          <div className="rail" data-auto="42" aria-label="Dispatch capabilities">
            <div className="rl-t">
              <article className="card cd hv">
                <p className="lb">
                  01
                </p>
                <h3>
                  Stacking logic
                </h3>
                <p>
                  Several deliveries on one route, without breaking SLA.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  02
                </p>
                <h3>
                  Live re-routing
                </h3>
                <p>
                  Routes adjust continuously as traffic, breakdowns and new orders enter the network.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  03
                </p>
                <h3>
                  Local intelligence
                </h3>
                <p>
                  Routes built around prayer times, gated compounds, school zones and Ramadan timings.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  04
                </p>
                <h3>
                  Demand planning
                </h3>
                <p>
                  We anticipate volume by daypart and location, pre-positioning vehicles before peak windows.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  05
                </p>
                <h3>
                  24/7 control room
                </h3>
                <p>
                  A Doha command centre that watches every route and steps in before an SLA is missed.
                </p>
              </article>
              <article className="card cd hv">
                <p className="lb">
                  06
                </p>
                <h3>
                  Your riders too
                </h3>
                <p>
                  By API, the engine plans third-party and in-house riders alongside ours on one live dashboard.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
