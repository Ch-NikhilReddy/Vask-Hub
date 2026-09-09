import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Dramatic falling text — words drop from above with gravity bounce.
 *
 * Props:
 * - as: tag name (default "span")
 * - children: text content (plain string)
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - stagger: time between each word (ms, default 60)
 * - duration: per-word duration (ms, default 1000)
 * - y: fall distance in px (default -80)
 * - rotateX: 3D tilt (default 40)
 * - ease: GSAP ease (default "bounce.out")
 * - scrollTrigger: whether to use ScrollTrigger (default true)
 * - start: ScrollTrigger start (default "top 85%")
 */
export default function TextFall({
  as: Tag = "span",
  children,
  className = "",
  delay = 0,
  stagger = 60,
  duration = 1000,
  y = -80,
  rotateX = 40,
  ease = "bounce.out",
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
      span.className = "text-fall-word";
      span.textContent = word;
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
      return span;
    });

    gsap.set(wordSpans, { y, opacity: 0, rotateX, transformOrigin: "center bottom" });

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
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: duration / 1000,
      stagger: stagger / 1000,
      delay: delay / 1000,
      ease,
      onComplete: () => {
        el.classList.add("is-in");
      },
    });

    return () => {
      tl.kill();
      el.textContent = textContent;
      el.removeAttribute("aria-label");
    };
  }, [delay, stagger, duration, y, rotateX, ease, scrollTrigger, start]);

  return (
    <Tag
      ref={ref}
      className={`text-fall${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
