import { usePageMeta } from "../lib/usePageMeta";
import { SITE } from "../data/content";
import ContactForm from "../components/ContactForm";
import { IconMail, IconClock, IconPin } from "../components/Icons";

export default function Contact() {
  usePageMeta(
    "Contact — VASK HUB",
    "Get in touch with VASK HUB — describe your project by email or through the contact form, and we'll scope it fast."
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact us</p>
          <h1>
            Tell us about your business — <span className="mark">we'll take it from there.</span>
          </h1>
          <p className="lead">
            Send an email or use the form below. We'll reply with a clear,
            affordable plan — usually the same day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <ContactForm />
            </div>

            <aside className="contact-panel">
              <h3>Reach us directly</h3>
              <p>The fastest way to get a response is email.</p>

              <div className="contact-line">
                <span className="ci">
                  <IconMail />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </div>

              <div className="contact-line">
                <span className="ci">
                  <IconClock />
                </span>
                <div>
                  <strong>Response time</strong>
                  <span>Same day, Mon–Sat</span>
                </div>
              </div>

              <div className="contact-line">
                <span className="ci">
                  <IconPin />
                </span>
                <div>
                  <strong>Location</strong>
                  <span>{SITE.city}</span>
                </div>
              </div>

              <div className="map-tile">
                <IconPin />
                <span>
                  Serving local businesses across your city.
                  <br />
                  Operating online &amp; on-site.
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}