import { usePageMeta } from "../lib/usePageMeta";
import { SITE } from "../data/content";
import { showcaseCategories, curatedLinks, LIVE_DEMO_URLS } from "../data/demos";
import { serviceIcons, IconMail, IconExternal } from "../components/Icons";
import DemoPreview from "../components/DemoPreview";
import ScrollReveal from "../components/ScrollReveal";
import TextMudRise from "../components/TextMudRise";
import CtaBand from "../components/CtaBand";

function mailtoFor(label) {
  const subject = encodeURIComponent(`I'd like a "${label}" for my business`);
  return `mailto:${SITE.email}?subject=${subject}`;
}

/* ---- Curated links grid ---- */
function CuratedLinks({ categorySlug }) {
  const links = curatedLinks[categorySlug];
  if (!links || !links.length) return null;
  return (
    <div className="curated-section">
      <h3 className="curated-heading">Real-world inspiration</h3>
      <p className="curated-sub">
        Browse these live sites to see what's possible — then ask us to build
        something like it, tailored to your business.
      </p>
      <div className="curated-grid">
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="curated-card"
          >
            <span className="curated-label">{link.label}</span>
            <span className="curated-note">{link.note}</span>
            <span className="curated-url">{link.url.replace("https://", "")}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---- Demo card actions ---- */
function DemoActions({ demo, featured }) {
  const cls = featured ? "btn btn--primary" : "btn btn--primary btn--small";
  return (
    <div className="demo-actions">
      <a className={cls} href={mailtoFor(demo.title)}>
        <IconMail className="icon" />
        {demo.url ? "Get one" : "Get one like this"}
      </a>
      {demo.url && (
        <a
          className={`btn btn--ghost${featured ? "" : " btn--small"}`}
          href={demo.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconExternal className="icon" />
          Live demo
        </a>
      )}
    </div>
  );
}

/* ---- Single-demo feature card ---- */
function FeatureCard({ category }) {
  const demo = category.demos[0];
  const Icon = serviceIcons[category.icon] || serviceIcons.web;
  return (
    <div className="demo-feature">
      <div className="demo-info">
        <span className="icon-chip">
          <Icon />
        </span>
        <h3>{demo.title}</h3>
        <p className="demo-blurb">{demo.blurb}</p>
        {demo.url ? (
          <p className="demo-live-note">
            Open the live sample, then come back — your version will be
            custom-built for your business.
          </p>
        ) : (
          <p className="demo-live-note">
            This is a sample preview. Ask us and we'll build one like it,
            custom for your business.
          </p>
        )}
        <DemoActions demo={demo} featured />
      </div>
      <DemoPreview demo={demo} />
    </div>
  );
}

/* ---- Multi-demo card ---- */
function DemoCard({ demo }) {
  return (
    <article className="demo-card">
      <DemoPreview demo={demo} />
      <div className="demo-body">
        <h3>{demo.title}</h3>
        <p className="demo-blurb">{demo.blurb}</p>
        <DemoActions demo={demo} />
      </div>
    </article>
  );
}

/* ---- Full category block ---- */
function Category({ category, index }) {
  const Icon = serviceIcons[category.icon] || serviceIcons.web;
  const multi = category.demos.length > 1;
  return (
    <ScrollReveal
      as="section"
      className="demo-cat"
      id={category.slug}
      delay={index * 60}
    >
      <div className="demo-cat-head">
        <span className="icon-chip">
          <Icon />
        </span>
        <div className="cat-titles">
          <h2>{category.title}</h2>
          <p>{category.tagline}</p>
        </div>
      </div>

      {multi ? (
        <div className="demo-grid">
          {category.demos.map((d) => (
            <DemoCard key={d.id} demo={d} />
          ))}
        </div>
      ) : (
        <FeatureCard category={category} />
      )}

      <CuratedLinks categorySlug={category.slug} />
    </ScrollReveal>
  );
}

/* ---- Page ---- */
export default function Showcase() {
  usePageMeta(
    "Showcase — see sample work — VASK HUB",
    "Sample websites and digital work across our service categories — a look at what your business gets, before you buy."
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <ScrollReveal y={20} duration={0.6}>
            <p className="eyebrow">Showcase</p>
          </ScrollReveal>
          <TextMudRise as="h1" stagger={75} duration={1500} y={55}>
            See the kind of work we build.
          </TextMudRise>
          <ScrollReveal y={20} duration={0.7} delay={300}>
            <p className="lead">
              These are sample previews across our service categories — a taste of
              what your business would get. Everything we deliver is designed and
              built custom for you, and most projects go live within a week.
            </p>
          </ScrollReveal>
          <div className="hero-stats showcase-stats">
            <div>
              <strong>
                4<i>+</i>
              </strong>
              <span>sample categories</span>
            </div>
            <div>
              <strong>
                2<i>–7</i>
              </strong>
              <span>days to deliver</span>
            </div>
            <div>
              <strong>
                One<i>.</i>
              </strong>
              <span>team, end to end</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {showcaseCategories.map((c, i) => (
            <Category key={c.slug} category={c} index={i} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
