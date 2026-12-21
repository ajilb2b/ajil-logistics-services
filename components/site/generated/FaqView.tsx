// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import HeroSky from "@/components/site/HeroSky";
import { SITE_FAQS } from "@/lib/site/faq";

export default function FaqView() {
  return (
    <div className="view on" data-view="faq">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            FAQ
          </p>
          <h1>
            Questions,{" "}
            <em>
              answered plainly
            </em>
            .
          </h1>
          <p className="lead">
            What operators ask most about last-mile delivery in Qatar.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div style={{ maxWidth: "940px" }}>
            <div className="tabs" role="group" aria-label="Topic" id="fq-t">
              <button type="button" data-g="all" aria-pressed="true">
                All questions
              </button>
              <button type="button" data-g="ajil" aria-pressed="false">
                About Ajil
              </button>
              <button type="button" data-g="qatar" aria-pressed="false">
                Delivery in Qatar
              </button>
              <button type="button" data-g="models" aria-pressed="false">
                Models and dispatch
              </button>
              <button type="button" data-g="soft" aria-pressed="false">
                Dedicated and software
              </button>
            </div>
            <div className="fq" id="fq">
              {SITE_FAQS.map((f) => (
                <details key={f.q} data-g={f.group}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
