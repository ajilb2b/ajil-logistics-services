// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import HeroSky from "@/components/site/HeroSky";
import ContactForm from "@/components/site/ContactForm";

export default function ContactView() {
  return (
    <div className="view on" data-view="contact">
      <section className="hero cmp" data-m=".62">
        <HeroSky />
        <div className="w">
          <p className="lb">
            Talk to us
          </p>
          <h1>
            Bring your numbers.{" "}
            <em>
              We'll show you the model
            </em>
            .
          </h1>
          <p className="lead">
            Send us a message and we reply within one business day. For anything urgent, WhatsApp is fastest.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="w g2" style={{ gap: "clamp(30px,5vw,64px)", alignItems: "start" }}>
          <ContactForm />
          <dl className="fx rv">
            <div>
              <dt>
                Sales
              </dt>
              <dd>
                <a href="mailto:sonam@ajilb2b.com">
                  sonam@ajilb2b.com
                </a>
                <small>
                  Sales and partnerships
                </small>
              </dd>
            </div>
            <div>
              <dt>
                WhatsApp
              </dt>
              <dd>
                <a href="https://wa.me/97471510274">
                  +974 7151 0274
                </a>
                <small>
                  Phone and WhatsApp
                </small>
              </dd>
            </div>
            <div>
              <dt>
                Support
              </dt>
              <dd>
                <a href="mailto:support@ajilb2b.com">
                  support@ajilb2b.com
                </a>
                <small>
                  Existing customers
                </small>
              </dd>
            </div>
            <div>
              <dt>
                Drivers
              </dt>
              <dd>
                <a href="mailto:drivers@ajilb2b.com">
                  drivers@ajilb2b.com
                </a>
              </dd>
            </div>
            <div>
              <dt>
                Careers
              </dt>
              <dd>
                <a href="mailto:careers@ajilb2b.com">
                  careers@ajilb2b.com
                </a>
              </dd>
            </div>
            <div>
              <dt>
                Head office
              </dt>
              <dd>
                Office No. 7, 3rd Floor, Building 1, Al Muntazah Trading Center, Doha, Qatar
                <small>
                  <a href="https://maps.app.goo.gl/dGAVrTQtTL7XDsZ2A">
                    Open in Maps
                  </a>
                </small>
              </dd>
            </div>
            <div>
              <dt>
                Hours
              </dt>
              <dd>
                Sunday to Thursday, 08:00–18:00
                <small>
                  Dispatch command centre: 24/7
                </small>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
