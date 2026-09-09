import { Link, useLocation } from "react-router-dom";
import { SITE } from "../data/content";
import { IconMail, IconArrow } from "./Icons";
import ScrollReveal from "./ScrollReveal";
import TextMudRise from "./TextMudRise";
import MagneticButton from "./MagneticButton";

/** Full-width ink band used to end pages with an email call-to-action. */
export default function CtaBand({ title, sub }) {
  const { pathname } = useLocation();
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent("I'd like to talk about a project")}`;

  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <TextMudRise
          as="h2"
          className="cta-title"
          stagger={95}
          duration={1600}
          y={70}
        >
          {title || "Let's put your business online."}
        </TextMudRise>
        <ScrollReveal y={28} duration={1.0} delay={200}>
          <p>
            {sub ||
              "Fast turnaround, transparent pricing, one team for everything. Email us and we'll scope your project the same day."}
          </p>
        </ScrollReveal>
        <ScrollReveal y={24} delay={350} duration={0.8}>
          <div className="cta-actions">
            <MagneticButton as="a" className="btn btn--on-ink btn--large" href={mailto} strength={0.2}>
              <IconMail className="icon" />
              Email us
            </MagneticButton>
            {pathname !== "/services" && (
              <MagneticButton
                as={Link}
                className="btn btn--light btn--large"
                to="/services"
                onClick={() => window.scrollTo({ top: 0 })}
                strength={0.2}
              >
                Explore services <IconArrow className="icon" />
              </MagneticButton>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}