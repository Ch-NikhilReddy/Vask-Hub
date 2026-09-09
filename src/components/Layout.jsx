import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./Header";
import Footer from "./Footer";
import SmoothPageTransition from "./SmoothPageTransition";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll progress indicator.
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to top on route change (unless a #hash anchor is present).
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return (
    <>
      {/* Film grain overlay — cinematic texture */}
      <div className="film-grain" aria-hidden="true" />

      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <Header />
      <main>
        <SmoothPageTransition>
          <Outlet />
        </SmoothPageTransition>
      </main>
      <Footer />
    </>
  );
}
