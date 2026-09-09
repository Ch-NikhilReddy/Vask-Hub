import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePageMeta } from "../lib/usePageMeta";
import { fetchServices } from "../lib/api";
import { seedServices, values, steps, stats, SITE } from "../data/content";
import ServiceCard from "../components/ServiceCard";
import ScrollReveal from "../components/ScrollReveal";
import TextReveal from "../components/TextReveal";
import TextFall from "../components/TextFall";
import TextSlide from "../components/TextSlide";
import TextDip from "../components/TextDip";
import TextMudRise from "../components/TextMudRise";
import TextSink from "../components/TextSink";
import TextVibrateFall from "../components/TextVibrateFall";
import HeroWordmark from "../components/HeroWordmark";
import CtaBand from "../components/CtaBand";
import MagneticButton from "../components/MagneticButton";
import {
  IconCheck,
  IconMail,
  IconChat,
  IconSpark,
  IconArrow,
} from "../components/Icons";

const stepIcons = { chat: IconChat, spark: IconSpark, check: IconCheck };

/** Count-up hook — animates a number from 0 to `end`. */
function useCountUp(end, duration = 1.8, delay = 0) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setVal(end); return; }

    const num = parseInt(end, 10);
    if (isNaN(num)) return;

    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          io.disconnect();
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min((now - start) / (duration * 1000), 1);
            const ease = 1 - Math.pow(1 - t, 3); // easeOutCubic
            setVal(Math.round(ease * num));
            if (t < 1) requestAnimationFrame(tick);
          };
          setTimeout(() => requestAnimationFrame(tick), delay * 1000);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration, delay]);

  return { val, ref };
}

function StatItem({ s, index }) {
  const { val, ref } = useCountUp(s.value, 2, 0.8 + index * 0.15);
  return (
    <div ref={ref}>
      <strong>
        {s.value.match(/\D/) ? s.value : val}
        {s.suffix ? <i>{s.suffix}</i> : null}
      </strong>
      <span>{s.label}</span>
    </div>
  );
}

export default function Home() {
  usePageMeta(
    "VASK HUB — Digital Solutions for Local Businesses",
    "VASK HUB builds websites, digital marketing packs, school kits, and business documentation for local businesses — delivered in days, not weeks."
  );

  const heroRef = useRef(null);
  const glowRef = useRef(null);
  const [services, setServices] = useState(seedServices);

  // Mouse-follow glow on hero.
  useEffect(() => {
    const hero = heroRef.current;
    const glow = glowRef.current;
    if (!hero || !glow) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let rafId;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
      });
    };
    hero.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      hero.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Cinematic hero entrance — dramatic, slow, layered.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lines = hero.querySelectorAll(".hero-line-inner");
    const eyebrow = hero.querySelector(".hero-eyebrow");
    const sub = hero.querySelector(".hero-sub");
    const actions = hero.querySelector(".hero-actions");
    const statsEl = hero.querySelector(".hero-stats");
    const art = hero.querySelector(".hero-art");
    const floatCards = hero.querySelectorAll(".float-card");
    const blobs = hero.querySelectorAll(".blob");

    // Set initial states
    gsap.set(blobs, { scale: 0, opacity: 0 });
    gsap.set(floatCards, { scale: 0.8, opacity: 0, y: 20 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl
      // Blobs fade in slowly — cinematic ambient light
      .to(blobs, { scale: 1, opacity: 1, duration: 2.4, stagger: 0.4, ease: "power2.out" }, 0)
      // Eyebrow slides up with slight rotation
      .fromTo(eyebrow, { y: 30, opacity: 0, rotationX: -8 }, { y: 0, opacity: 1, rotationX: 0, duration: 0.9, ease: "power4.out" }, 0.4)
      // Title lines reveal — dramatic slow sweep from below
      .to(lines, { y: 0, duration: 1.6, stagger: 0.22, ease: "power4.out" }, 0.6)
      // Art scales in with slight rotation settle
      .fromTo(art, { scale: 0.85, opacity: 0, rotation: -3 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.6, ease: "power2.out" }, 0.8)
      // Float cards bounce in with dramatic spring
      .to(floatCards, { scale: 1, opacity: 1, y: 0, duration: 0.9, stagger: 0.18, ease: "back.out(1.7)" }, 1.4)
      // Subtitle fades up
      .fromTo(sub, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 1.1)
      // Buttons slide up
      .fromTo(actions.children, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.14 }, 1.3)
      // Stats with slight scale
      .fromTo(statsEl?.children, { y: 24, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: "back.out(1.2)" }, 1.5);

    // Floating card idle animation
    floatCards.forEach((card, i) => {
      gsap.to(card, {
        y: i % 2 === 0 ? -6 : 6,
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });
    });

    // Browser mockup click → hero collapse + re-entrance
    let clicking = false;
    const onArtClick = () => {
      if (clicking) return;
      clicking = true;

      const collapseTl = gsap.timeline({
        onComplete: () => {
          // Reset all hero elements to initial states, then replay entrance
          gsap.set(blobs, { scale: 0, opacity: 0 });
          gsap.set(floatCards, { scale: 0.8, opacity: 0, y: 20 });
          gsap.set(eyebrow, { y: 30, opacity: 0, rotationX: -8 });
          gsap.set(lines, { y: "110%" });
          gsap.set(sub, { y: 28, opacity: 0 });
          gsap.set(actions.children, { y: 28, opacity: 0 });
          gsap.set(statsEl?.children || [], { y: 24, opacity: 0, scale: 0.9 });
          gsap.set(art, { scale: 0.85, opacity: 0, rotation: -3 });

          // Re-entrance after brief pause
          gsap.delayedCall(0.3, () => {
            const re = gsap.timeline({ defaults: { ease: "power3.out" } });
            re.to(blobs, { scale: 1, opacity: 1, duration: 2.4, stagger: 0.4, ease: "power2.out" }, 0)
              .fromTo(eyebrow, { y: 30, opacity: 0, rotationX: -8 }, { y: 0, opacity: 1, rotationX: 0, duration: 0.9, ease: "power4.out" }, 0.2)
              .to(lines, { y: 0, duration: 1.6, stagger: 0.22, ease: "power4.out" }, 0.3)
              .fromTo(art, { scale: 0.85, opacity: 0, rotation: -3 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.6, ease: "power2.out" }, 0.4)
              .to(floatCards, { scale: 1, opacity: 1, y: 0, duration: 0.9, stagger: 0.18, ease: "back.out(1.7)" }, 0.8)
              .fromTo(sub, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.6)
              .fromTo(actions.children, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.14 }, 0.8)
              .fromTo(statsEl?.children, { y: 24, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: "back.out(1.2)" }, 0.9);

            re.eventCallback("onComplete", () => { clicking = false; });
          });
        },
      });

      // Collapse phase — everything falls down and fades
      collapseTl
        // Art shrinks + fades
        .to(art, { scale: 0.85, opacity: 0, rotation: -3, duration: 0.4, ease: "power2.in" }, 0)
        // Float cards fly out with rotation
        .to(floatCards, {
          y: 60, opacity: 0, rotation: () => gsap.utils.random(-15, 15),
          duration: 0.35, stagger: 0.05, ease: "power3.in",
        }, 0)
        // Title lines fall down
        .to(lines, { y: "110%", duration: 0.55, stagger: 0.06, ease: "power3.in" }, 0.08)
        // Subtitle, buttons, stats fall
        .to(sub, { y: 50, opacity: 0, duration: 0.45, ease: "power3.in" }, 0.12)
        .to(actions.children, { y: 40, opacity: 0, duration: 0.4, stagger: 0.04, ease: "power3.in" }, 0.14)
        .to(statsEl?.children || [], { y: 40, opacity: 0, duration: 0.4, stagger: 0.04, ease: "power3.in" }, 0.16)
        // Blobs fade
        .to(blobs, { opacity: 0, scale: 0.5, duration: 0.3, ease: "power2.in" }, 0.1);
    };
    art?.addEventListener("click", onArtClick);

    return () => {
      tl.kill();
      art?.removeEventListener("click", onArtClick);
    };
  }, []);

  // Data fetch.
  useEffect(() => {
    let alive = true;
    fetchServices().then((rows) => {
      if (alive && rows && rows.length) setServices(rows);
    });
    return () => { alive = false; };
  }, []);

  return (
    <>
      {/* ============ Hero ============ */}
      <section className="hero" ref={heroRef}>
        <div className="hero-glow" aria-hidden="true">
          <div className="hero-glow-dot" ref={glowRef} />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <HeroWordmark />
            <p className="eyebrow hero-eyebrow">{SITE.tagline}</p>
            <h1>
              <span className="hero-line">
                <span className="hero-line-inner">Your business deserves</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner">
                  to be <span className="mark">found online.</span>
                </span>
              </span>
            </h1>
            <p className="hero-sub">
              VASK HUB designs and builds websites, social media, school kits,
              and business documentation for small businesses — fast,
              affordable, and without the technical headache.
            </p>
            <div className="hero-actions">
              <MagneticButton as="a" className="btn btn--primary btn--large" href="#services" strength={0.25}>
                See what we do
              </MagneticButton>
              <MagneticButton
                as="a"
                className="btn btn--ghost btn--large"
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("I'd like to talk about a project")}`}
                strength={0.25}
              >
                Email us
              </MagneticButton>
            </div>
            <div className="hero-stats">
              {stats.map((s, i) => (
                <StatItem key={s.label} s={s} index={i} />
              ))}
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <span className="blob blob--a" />
            <span className="blob blob--b" />
            <div className="browser">
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span className="url">yourbusiness.com</span>
              </div>
              <div className="browser-body">
                <span className="mini-eyebrow" />
                <span className="mini-head" />
                <span className="mini-head mini-head--2" />
                <div className="mini-cards">
                  <span className="mini-card" />
                  <span className="mini-card" />
                  <span className="mini-card" />
                </div>
              </div>
            </div>
            <div className="float-card float-card--days">
              <span className="tick">
                <IconCheck size={18} />
              </span>
              Live in 2–7 days
            </div>
            <div className="float-card float-card--mail">
              <span className="tick">
                <IconMail size={18} />
              </span>
              <span>{SITE.email}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Services ============ */}
      <section className="section section--soft" id="services">
        <div className="container">
          <div className="section-head">
            <ScrollReveal y={20} duration={0.6}>
              <p className="eyebrow">What we do</p>
            </ScrollReveal>
            <TextMudRise as="h2" stagger={90} duration={1500} y={60}>
              Four ways we put your business online
            </TextMudRise>
            <ScrollReveal y={20} duration={0.7} delay={400}>
              <p className="lead">
                One team for design, development, and content — so you don't
                juggle vendors or wait weeks for a quote.
              </p>
            </ScrollReveal>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ Why VASK HUB ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <ScrollReveal y={20} duration={0.6}>
              <p className="eyebrow">Why VASK HUB</p>
            </ScrollReveal>
            <TextFall as="h2" stagger={65} duration={900} y={-80} rotateX={35} ease="bounce.out">
              Built for how small businesses actually work
            </TextFall>
          </div>
          <div className="value-grid">
            {values.map((v, i) => (
              <ScrollReveal className="value-item" key={v.num} delay={i * 100} y={40} duration={0.8}>
                <span className="num">{v.num}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ How it works ============ */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <ScrollReveal y={20} duration={0.6}>
              <p className="eyebrow">How it works</p>
            </ScrollReveal>
            <TextVibrateFall as="h2" stagger={85} duration={550} y={-130} rotateX={20}>
              From hello to live in a week
            </TextVibrateFall>
          </div>
          <div className="steps-grid">
            {steps.map((s, i) => {
              const Icon = stepIcons[s.icon] || IconSpark;
              return (
                <ScrollReveal className="step" key={s.title} delay={i * 130} y={50} duration={0.85}>
                  <span className="step-dot">
                    <Icon />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </ScrollReveal>
              );
            })}
          </div>
          <ScrollReveal y={20} delay={300}>
            <div style={{ textAlign: "center", marginTop: 44 }}>
              <a
                className="card-link"
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("I'd like to start a project")}`}
              >
                Start today — email us <IconArrow size={16} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <CtaBand />
    </>
  );
}
