import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Wraps routed page content and plays a smooth entrance on every
 * route change — a gentle fade + rise for a cinematic feel.
 *
 * Place this around <Outlet /> inside Layout.
 */
export default function SmoothPageTransition({ children }) {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.style.opacity = 1;
      el.style.transform = "none";
      return;
    }

    gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform,opacity",
        onComplete: () => ScrollTrigger.refresh(),
      }
    );
  }, [pathname]);

  return (
    <div ref={ref} style={{ willChange: "transform,opacity" }}>
      {children}
    </div>
  );
}
