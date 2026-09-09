import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Text sinks into the surface — drowning effect.
 * Words compress, blur, and sink downward with a squish.
 * Used for dramatic section exits or transition text.
 *
 * Props:
 * - as: tag name (default "span")
 * - children: text content (plain string)
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - stagger: time between each word (ms, default 70)
 * - duration: per-word duration (ms, default 1100)
 * - sink: sink distance in px (default 50)
 * - scrollTrigger: whether to use ScrollTrigger (default true)
 * - start: ScrollTrigger start (default "top 80%")
 */
export default function TextSink({
  as: Tag = "span",
  children,
  className = "",
  delay = 0,
  stagger = 70,
  duration = 1100,
  sink = 50,
  scrollTrigger = true,
  start = "top 80%",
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
      span.className = "text-sink-word";
      span.textContent = word;
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
      return span;
    });

    // Start visible — will animate INTO the mud
    gsap.set(wordSpans, { y: 0, opacity: 1, scaleY: 1, scaleX: 1, filter: "blur(0px)" });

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

    // Phase 1: Start sinking — compress and blur
    tl.to(wordSpans, {
      y: sink * 0.4,
      opacity: 0.5,
      scaleY: 0.6,
      scaleX: 1.12,
      filter: "blur(2px)",
      duration: (duration / 1000) * 0.5,
      stagger: stagger / 1000,
      delay: delay / 1000,
      ease: "power2.in",
    })
      // Phase 2: Fully submerged — disappear into mud
      .to(wordSpans, {
        y: sink,
        opacity: 0,
        scaleY: 0.2,
        scaleX: 1.2,
        filter: "blur(6px)",
        rotationZ: () => gsap.utils.random(-2, 2),
        duration: (duration / 1000) * 0.5,
        stagger: stagger / 1000,
        ease: "power3.in",
        onComplete: () => {
          el.classList.add("is-in");
        },
      });

    return () => {
      tl.kill();
      el.textContent = textContent;
      el.removeAttribute("aria-label");
    };
  }, [delay, stagger, duration, sink, scrollTrigger, start]);

  return (
    <Tag
      ref={ref}
      className={`text-sink${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
