import { useEffect, useState } from "react";
import { usePageMeta } from "../lib/usePageMeta";
import { fetchTeam } from "../lib/api";
import { seedTeam, values } from "../data/content";
import Leadership from "../components/Leadership";
import ScrollReveal from "../components/ScrollReveal";
import TextFall from "../components/TextFall";
import TextMudRise from "../components/TextMudRise";
import TextSlide from "../components/TextSlide";
import CtaBand from "../components/CtaBand";
import { IconCheck, IconBolt } from "../components/Icons";

const beliefs = [
  "Digital should be simple, not overwhelming",
  "Speed matters — businesses can't wait weeks",
  "Transparent pricing builds lasting trust",
  "One team should own the whole job",
];

const handles = [
  { num: "01", title: "Website design & development", body: "From a single page to a full business site — responsive, polished, and live in days." },
  { num: "02", title: "Social media set up", body: "Instagram and Google profiles set up properly, with content to keep you active." },
  { num: "03", title: "Branding essentials", body: "Digital visiting cards, creatives, posters, and consistent identity across everything." },
  { num: "04", title: "Business documentation", body: "Pitch decks, proposals, and DPRs written and designed to a professional standard." },
];

export default function About() {
  usePageMeta(
    "About — VASK HUB",
    "VASK HUB is a digital services company helping local businesses build a professional online presence — fast, affordable, and without the complexity."
  );

  const [team, setTeam] = useState(seedTeam);

  useEffect(() => {
    let alive = true;
    fetchTeam().then((rows) => {
      if (alive && rows && rows.length) setTeam(rows);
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
            <p className="eyebrow">About VASK HUB</p>
          </ScrollReveal>
          <TextMudRise as="h1" stagger={85} duration={1600} y={65}>
            Digital help, built for the businesses that built our streets.
          </TextMudRise>
          <ScrollReveal y={20} duration={0.7} delay={400}>
            <p className="lead">
              VASK HUB is a digital services company helping small and local
              businesses build a professional online presence — fast, affordable,
              and without the complexity.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ Why we exist ============ */}
      <section className="section">
        <div className="container">
          <div className="service-row">
            <div className="service-info">
              <p className="eyebrow">Why we exist</p>
              <h2>
                Most small businesses don't need a tech team — they need a digital identity.
              </h2>
              <p className="lead">
                Tuition centres, schools, clinics, restaurants, salons, gyms,
                real estate agents, consultants, NGOs, startups, and local shops.
                Those are the businesses we work with — the ones that need a
                website or digital presence but don't have the time, budget, or
                technical know-how to build it alone.
              </p>
            </div>
            <div className="included-panel">
              <h3>
                <IconBolt />
                What we believe
              </h3>
              <ul>
                {beliefs.map((b) => (
                  <li key={b}>
                    <IconCheck />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ What we handle ============ */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head section-head--center">
            <ScrollReveal y={20} duration={0.6}>
              <p className="eyebrow">End to end</p>
            </ScrollReveal>
            <TextSlide as="h2" stagger={75} duration={1000} distance={60}>
              We handle everything, so you don't have to
            </TextSlide>
          </div>
          <div className="value-grid">
            {handles.map((h, i) => (
              <ScrollReveal className="value-item" key={h.num} delay={i * 90} y={30}>
                <span className="num">{h.num}</span>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Leadership ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <ScrollReveal y={20} duration={0.6}>
              <p className="eyebrow">Leadership</p>
            </ScrollReveal>
            <TextFall as="h2" stagger={70} duration={1000} y={-90} rotateX={40} ease="bounce.out">
              The people behind VASK HUB
            </TextFall>
          </div>
          <Leadership team={team} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}