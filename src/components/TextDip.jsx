import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Dipping text — words dip down and recover in a cinematic wave.
 * Each word drops, overshoots, then settles back with elastic ease.
 *
 * Props:
 * - as: tag name (default "span")
 * - children: text content (plain string)
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - stagger: time between each word (ms, default 70)
 * - duration: per-word duration (ms, default 1200)
 * - dip: dip distance in px (default 50)
 * - scrollTrigger: whether to use ScrollTrigger (default true)
 * - start: ScrollTrigger start (default "top 85%")
 */
export default function TextDip({
  as: Tag = "span",
  children,
  className = "",
  delay = 0,
  stagger = 70,
  duration = 1200,
  dip = 50,
  scrollTrigger = true,
  start = "top 85%",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.classList.add("is-in"); return; }

    const textContent = el.textContent;
    if (!textContent) return;

    const words = textContent.split(/\s+/).filter(Boolean);
    el.setAttribute("aria-label", textContent);
    el.textContent = "";

    const wordSpans = words.map((word) => {
      const span = document.createElement("span");
      span.className = "text-dip-word";
      span.textContent = word;
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
      return span;
    });

    // Start hidden — above final position
    gsap.set(wordSpans, { y: -dip * 0.6, opacity: 0, scale: 0.92 });

    const triggerConfig = scrollTrigger
      ? {
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none none",
          },
        }
      : {};

    const tl = gsap.timeline(triggerConfig);

    // Phase 1: dip down past final position
    tl.to(wordSpans, {
      y: dip,
      opacity: 1,
      scale: 1.04,
      duration: (duration / 1000) * 0.4,
      stagger: stagger / 1000,
      delay: delay / 1000,
      ease: "power2.in",
    })
      // Phase 2: recover back to origin with elastic overshoot
      .to(wordSpans, {
        y: 0,
        scale: 1,
        duration: (duration / 1000) * 0.6,
        stagger: stagger / 1000,
        ease: "elastic.out(1, 0.4)",
        onComplete: () => {
          el.classList.add("is-in");
        },
      });

    return () => {
      tl.kill();
      el.textContent = textContent;
      el.removeAttribute("aria-label");
    };
  }, [delay, stagger, duration, dip, scrollTrigger, start]);

  return (
    <Tag
      ref={ref}
      className={`text-dip${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
