import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Sliding text — words slide in from alternating left/right sides.
 *
 * Props:
 * - as: tag name (default "span")
 * - children: text content (plain string)
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - stagger: time between each word (ms, default 50)
 * - duration: per-word duration (ms, default 900)
 * - distance: slide distance in px (default 60)
 * - scrollTrigger: whether to use ScrollTrigger (default true)
 * - start: ScrollTrigger start (default "top 85%")
 */
export default function TextSlide({
  as: Tag = "span",
  children,
  className = "",
  delay = 0,
  stagger = 50,
  duration = 900,
  distance = 60,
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

    const wordSpans = words.map((word, i) => {
      const span = document.createElement("span");
      span.className = "text-slide-word";
      span.textContent = word;
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
      return span;
    });

    // Alternate words slide from left and right
    gsap.set(wordSpans, (i) => ({
      x: i % 2 === 0 ? -distance : distance,
      opacity: 0,
      rotationZ: i % 2 === 0 ? -4 : 4,
    }));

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

    tl.to(wordSpans, {
      x: 0,
      opacity: 1,
      rotationZ: 0,
      duration: duration / 1000,
      stagger: stagger / 1000,
      delay: delay / 1000,
      ease: "power4.out",
      onComplete: () => {
        el.classList.add("is-in");
      },
    });

    return () => {
      tl.kill();
      el.textContent = textContent;
      el.removeAttribute("aria-label");
    };
  }, [delay, stagger, duration, distance, scrollTrigger, start]);

  return (
    <Tag
      ref={ref}
      className={`text-slide${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
