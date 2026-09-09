import { useEffect, useState } from "react";
import { usePageMeta } from "../lib/usePageMeta";
import { fetchServices } from "../lib/api";
import { seedServices, SITE } from "../data/content";
import { serviceIcons, IconCheck, IconMail } from "../components/Icons";
import ScrollReveal from "../components/ScrollReveal";
import TextMudRise from "../components/TextMudRise";
import TextSlide from "../components/TextSlide";
import CtaBand from "../components/CtaBand";

function ServiceRow({ service, flip }) {
  const Icon = serviceIcons[service.icon] || serviceIcons.web;
  const lead = service.features.slice(0, 4);
  const rest = service.features.slice(4);

  return (
    <ScrollReveal as="section" className={`service-row${flip ? " service-row--flip" : ""}`} id={service.slug} y={36}>
      <div className="service-info">
        <span className="icon-chip">
          <Icon />
        </span>
        <h2>{service.title}</h2>
        <p className="lead">{service.description}</p>
        <ul>
          {lead.map((f) => (
            <li key={f}>
              <IconCheck />
              {f}
            </li>
          ))}
        </ul>
        <div className="service-meta">
          <div className="meta-tile">
            <strong>{service.deliveryBadge}</strong>
            <span>typical delivery</span>
          </div>
          <div className="meta-tile">
            <strong>One team</strong>
            <span>design · build · content</span>
          </div>
        </div>
      </div>

      <div className="included-panel">
        <h3>
          <IconCheck />
          What's included
        </h3>
        <ul>
          {rest.map((f) => (
            <li key={f}>
              <IconCheck />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}

export default function Services() {
  usePageMeta(
    "Services — VASK HUB",
    "Website development, digital marketing packs, school & institution kits, and business documentation — delivered by one team in days."
  );

  const [services, setServices] = useState(seedServices);

  useEffect(() => {
    let alive = true;
    fetchServices().then((rows) => {
      if (alive && rows && rows.length) setServices(rows);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <ScrollReveal y={20} duration={0.6}>
            <p className="eyebrow">Our services</p>
          </ScrollReveal>
          <TextMudRise as="h1" stagger={80} duration={1500} y={60}>
            Everything your business needs, in one place.
          </TextMudRise>
          <ScrollReveal y={20} duration={0.7} delay={300}>
            <p className="lead">
              Pick a service, or bundle a few — every engagement is scoped,
              priced, and delivered by one team in days, not weeks.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {services.map((s, i) => (
            <ServiceRow key={s.slug} service={s} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head section-head--center">
            <ScrollReveal y={20} duration={0.6}>
              <p className="eyebrow">Not sure what you need?</p>
            </ScrollReveal>
            <TextSlide as="h2" stagger={70} duration={1000} distance={55}>
              Tell us about your business — we'll scope it for you.
            </TextSlide>
            <ScrollReveal y={20} duration={0.7} delay={300}>
              <p className="lead">Send us an email and we'll respond with a clear, affordable plan.</p>
            </ScrollReveal>
          </div>
          <div style={{ textAlign: "center" }}>
            <a
              className="btn btn--primary btn--large"
              href={`mailto:${SITE.email}?subject=${encodeURIComponent("I'd like help scoping my business")}`}
            >
              <IconMail className="icon" />
              Email us
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}