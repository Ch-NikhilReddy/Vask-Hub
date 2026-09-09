import React from "react";

// A decorative, self-contained miniature of a sample "website".
// Rendered with CSS blocks (no images) so it's instant and crisp,
// and each kind maps to a distinct layout. `demo.tone` optionally
// tints accent areas so the web variants feel like different brands.
export default function DemoPreview({ demo }) {
  return (
    <div
      className={`mock mock--${demo.kind}`}
      style={demo.tone ? { "--tone": demo.tone } : undefined}
      aria-hidden="true"
    >
      <div className="mock-bar">
        <span className="mock-dot d-r" />
        <span className="mock-dot d-y" />
        <span className="mock-dot d-g" />
        <span className="mock-url">{urlFor(demo.kind)}</span>
      </div>
      {body(demo.kind)}
    </div>
  );
}

function urlFor(kind) {
  switch (kind) {
    case "instagram":
      return "@sample.business";
    case "google":
      return "google.com/maps";
    case "school":
      return "school-admission.in";
    case "deck":
      return "sample-deck.pdf";
    default:
      return "sample-biz.in";
  }
}

function body(kind) {
  switch (kind) {
    case "instagram":
      return (
        <div className="mock-ig-wrap">
          <div className="mock-ig-profile">
            <span className="mock-avatar" />
            <div className="mock-ig-info">
              <span className="mock-ig-name" />
              <span className="mock-ig-stats" />
            </div>
          </div>
          <div className="mock-ig-grid">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      );
    case "google":
      return (
        <div className="mock-g">
          <span className="mock-g-avatar" />
          <div className="mock-g-main">
            <span className="mock-g-name" />
            <span className="mock-g-stars" />
            <span className="mock-g-cats" />
          </div>
          <span className="mock-g-map" />
        </div>
      );
    case "school":
      return (
        <div className="mock-school">
          <div className="mock-s-top">
            <span className="mock-s-logo" />
            <span className="mock-s-name" />
          </div>
          <div className="mock-s-hero">
            <div className="mock-s-copy">
              <span className="mock-s-h1" />
              <span className="mock-s-h1 s" />
              <span className="mock-s-btn" />
            </div>
            <span className="mock-s-img" />
          </div>
          <div className="mock-s-cards">
            <span />
            <span />
            <span />
          </div>
        </div>
      );
    case "deck":
      return (
        <div className="mock-deck">
          <div className="mock-deck-page mock-deck-cover">
            <span className="mock-d-kicker" />
            <span className="mock-d-title" />
            <span className="mock-d-sub" />
          </div>
          <div className="mock-deck-page">
            <span className="mock-d-chart" />
            <span className="mock-d-lines" />
            <span className="mock-d-lines" />
          </div>
        </div>
      );
    default:
      return (
        <div className="mock-web">
          <div className="mock-nav">
            <span className="mock-logo" />
            <span className="mock-navlinks" />
          </div>
          <div className="mock-hero">
            <div className="mock-hero-copy">
              <span className="mock-h1" />
              <span className="mock-h1 s" />
              <span className="mock-cta" />
            </div>
            <span className="mock-hero-img" />
          </div>
          <div className="mock-cards">
            <span />
            <span />
            <span />
          </div>
        </div>
      );
  }
}
