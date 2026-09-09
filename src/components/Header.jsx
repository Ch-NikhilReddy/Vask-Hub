import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { SITE } from "../data/content";
import { IconMail } from "./Icons";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/showcase", label: "Showcase" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overlayRef = useRef(null);
  const linkRefs = useRef([]);
  const { pathname } = useLocation();

  // Track scroll state for header border/shadow.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate overlay in/out with GSAP.
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      overlay.style.visibility = "visible";
      // lock body scroll
      document.body.style.overflow = "hidden";

      if (reduce) {
        linkRefs.current.forEach((l) => {
          l.style.transform = "none";
          l.style.opacity = 1;
        });
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        overlay,
        { opacity: 0, clipPath: "inset(0 0 100% 0)" },
        { opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" }
      ).fromTo(
        linkRefs.current,
        { y: 90, opacity: 0, rotationX: -10 },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.7, stagger: 0.08, ease: "power4.out" },
        "-=0.3"
      ).fromTo(
        overlay.querySelector(".menu-overlay-foot"),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
        "-=0.25"
      );

      return () => tl.kill();
    } else {
      document.body.style.overflow = "";
      if (reduce) {
        overlay.style.visibility = "hidden";
        return;
      }
      const tl = gsap.timeline();
      tl.to(linkRefs.current, {
        y: 50,
        opacity: 0,
        rotationX: 8,
        duration: 0.3,
        stagger: 0.04,
        ease: "power3.in",
      })
        .to(
          overlay,
          {
            opacity: 0,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.5,
            ease: "power3.inOut",
            onComplete: () => {
              overlay.style.visibility = "hidden";
            },
          },
          "-=0.15"
        );

      return () => tl.kill();
    }
  }, [open]);

  // Close menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent("I'd like to start a project")}`;

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${
          open ? " is-overlay" : ""
        }`}
      >
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label="VASK HUB — home">
            <span className="brand-mark" aria-hidden="true">
              <b>V</b>
            </span>
            <span className="brand-name">
              VASK<em> HUB</em>
            </span>
          </Link>

          <div className="site-nav">
            <a className="btn btn--primary btn--small nav-cta" href={mailto}>
              <IconMail className="icon" />
              Get in touch
            </a>
            <button
              className={`menu-trigger${open ? " is-open" : ""}`}
              aria-expanded={open}
              aria-controls="menuOverlay"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="trigger-label">{open ? "Close" : "Menu"}</span>
              <span className="burger" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        className="menu-overlay"
        id="menuOverlay"
        ref={overlayRef}
        aria-hidden={!open}
      >
        <div className="menu-overlay-inner">
          <nav aria-label="Full screen navigation">
            <div className="menu-overlay-links">
              {links.map((l, i) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  ref={(el) => (linkRefs.current[i] = el)}
                  className={({ isActive }) =>
                    `menu-overlay-link${isActive ? " is-active" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  <span className="idx">0{i + 1}</span>
                  {l.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="menu-overlay-foot">
            <span>
              Ready to start?{" "}
              <a href={mailto}>{SITE.email}</a>
            </span>
            <span>{SITE.city}</span>
          </div>
        </div>
      </div>
    </>
  );
}
