import { Link } from "react-router-dom";
import { SITE } from "../data/content";

const serviceLinks = [
  { to: "/services#web", label: "Website Development" },
  { to: "/services#marketing", label: "Digital Marketing Packs" },
  { to: "/services#schools", label: "School & Institution Kits" },
  { to: "/services#docs", label: "Business Documentation" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="brand-name">
              VASK<em> HUB</em>
            </span>
            <p>
              Digital solutions for local businesses — websites, marketing, and
              documentation delivered fast.
            </p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            {serviceLinks.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About VASK HUB</Link>
            <Link to="/showcase">See sample work</Link>
            <Link to="/contact">Contact us</Link>
            <a href={`mailto:${SITE.email}`}>Email us</a>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <span>{SITE.city}</span>
            <span>Replies same day, Mon–Sat</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </span>
          <span>
            Made with <span style={{ color: "var(--accent)" }}>♥</span> for local
            businesses.
          </span>
        </div>
      </div>
    </footer>
  );
}