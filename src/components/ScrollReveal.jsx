import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP-powered scroll reveal — smooth, dramatic, cinematic.
 *
 * Props:
 * - as: tag name (default "div")
 * - children: content
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - y: vertical offset in px (default 40)
 * - x: horizontal offset in px (default 0)
 * - scale: initial scale (default 0.95)
 * - duration: animation duration in seconds (default 1.0)
 * - stagger: stagger for direct children (ms, default 0)
 * - start: ScrollTrigger start (default "top 85%")
 */
export default function ScrollReveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  y = 40,
  x = 0,
  scale = 0.95,
  duration = 1.0,
  stagger = 0,
  start = "top 85%",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const targets = stagger ? gsap.utils.toArray(el.children) : el;

    gsap.set(targets, { y, x, scale, opacity: 0 });

    const tween = gsap.to(targets, {
      y: 0,
      x: 0,
      scale: 1,
      opacity: 1,
      duration: duration || 1.0,
      delay: delay / 1000 || 0,
      stagger: stagger / 1000 || 0,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: "play none none none",
      },
      onComplete: () => {
        gsap.set(targets, { clearProps: "all" });
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [delay, y, x, scale, duration, stagger, start]);

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
