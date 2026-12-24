// Converted from the approved HTML prototype (ajil-website-final.html). Hand-edited since; not regenerated.
import Link from "next/link";
import { publishedServicePages } from "@/lib/content/service-pages";

export default function FooterMarkup() {
  return (
    <>
      <footer>
        <div className="w">
          <div className="f-g">
            <div className="f-b">
              <Link className="brand" href="/" aria-label="ājil home">
                <i className="lg" />
                <i className="tg" />
              </Link>
              <p className="sm">
                Last-mile delivery and end-to-end logistics for modern commerce. Built in Doha. From Qatar to the world.
              </p>
              <a className="f-wa" href="https://wa.me/97471510274">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8 19.2z" />
                  <path d="M9 8.6c0 3 3.4 6.4 6.4 6.4l1.2-1.6-2.1-1.1-.8.8c-.9-.4-1.9-1.4-2.3-2.3l.8-.8L11.1 7.9z" />
                </svg>
                <span>
                  WhatsApp us
                  <small>
                    +974 7151 0274
                  </small>
                </span>
              </a>
            </div>
            <div>
              <p className="lb">
                Services
              </p>
              <ul className="sm">
                <li>
                  <Link href="/#s-lastmile" data-jump="s-lastmile">
                    Last-mile delivery
                  </Link>
                </li>
                <li>
                  <Link href="/services?tab=dedicated#s-deck" data-tab="dedicated">
                    Dedicated logistics
                  </Link>
                </li>
                <li>
                  <Link href="/services?tab=ondemand#s-deck" data-tab="ondemand">
                    On-demand logistics
                  </Link>
                </li>
                <li>
                  <Link href="/services?tab=managed#s-deck" data-tab="managed">
                    Managed services
                  </Link>
                </li>
                <li>
                  <Link href="/services?tab=saas#s-deck" data-tab="saas">
                    Software as a service
                  </Link>
                </li>
                <li>
                  <Link href="/industries">
                    Industries
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="lb">
                Platform
              </p>
              <ul className="sm">
                <li>
                  <Link href="/dispatch">
                    Dispatch
                  </Link>
                </li>
                <li>
                  <Link href="/products">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/products#s-pricing" data-jump="s-pricing">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/track">
                    Track a delivery
                  </Link>
                </li>
                <li>
                  <a href="https://dispatch.ajilb2b.com">
                    Platform sign-in
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="lb">
                Company
              </p>
              <ul className="sm">
                <li>
                  <Link href="/about">
                    About Ajil
                  </Link>
                </li>
                <li>
                  <Link href="/team">
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link href="/why">
                    Why Ajil
                  </Link>
                </li>
                <li>
                  <Link href="/why#s-trust" data-jump="s-trust">
                    Trust and security
                  </Link>
                </li>
                <li>
                  <Link href="/about#s-network" data-jump="s-network">
                    Network
                  </Link>
                </li>
                <li>
                  <Link href="/insights">
                    Newsroom
                  </Link>
                </li>
                <li>
                  <Link href="/faq">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="lb">
                Join us
              </p>
              <ul className="sm">
                <li>
                  <Link href="/join">
                    Drive with Ajil
                  </Link>
                </li>
                <li>
                  <Link href="/join#s-careers" data-jump="s-careers">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/join#s-partners" data-jump="s-partners">
                    Partner programme
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {/* These pages target the Qatar searches, so every page links to them; the redesign had left them several clicks deep. */}
          <nav className="f-q sm" aria-label="Delivery in Qatar">
            <p className="lb">
              Delivery in Qatar
            </p>
            <ul>
              <li>
                <Link href="/qatar">
                  Logistics company in Qatar
                </Link>
              </li>
              {publishedServicePages().map((p) => (
                <li key={p.path}>
                  <Link href={p.path}>
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="f-l sm">
            <p>
              <span>
                © 2026 Ajil Logistics Services W.L.L.
              </span>
              <span>
                CR 195257
              </span>
              <span>
                Al Muntazah Trading Center, Doha, Qatar
              </span>
            </p>
            <p>
              <Link href="/terms">
                Terms
              </Link>
              <Link href="/privacy">
                Privacy
              </Link>
              <a href="https://wa.me/97471510274">
                WhatsApp
              </a>
              <a href="https://www.linkedin.com/company/ajilb2b">
                LinkedIn
              </a>
              <a href="https://twitter.com/ajilb2b">
                X
              </a>
              <a href="https://www.instagram.com/ajilb2b">
                Instagram
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
