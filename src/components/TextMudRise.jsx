import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Text rises out of "mud" — heavy, sticky, organic emergence.
 * Words start compressed, blurred, rotated — then slowly pull free
 * with resistance, wobble, and settle.
 *
 * Props:
 * - as: tag name (default "span")
 * - children: text content (plain string)
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - stagger: time between each word (ms, default 90)
 * - duration: per-word duration (ms, default 1400)
 * - y: rise distance in px (default 60)
 * - scrollTrigger: whether to use ScrollTrigger (default true)
 * - start: ScrollTrigger start (default "top 85%")
 */
export default function TextMudRise({
  as: Tag = "span",
  children,
  className = "",
  delay = 0,
  stagger = 90,
  duration = 1400,
  y = 60,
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
      span.className = "text-mud-word";
      span.textContent = word;
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
      return span;
    });

    // Buried in mud — compressed, blurred, shifted down
    gsap.set(wordSpans, {
      y,
      opacity: 0,
      scaleY: 0.3,
      scaleX: 1.15,
      filter: "blur(6px)",
      rotationZ: () => gsap.utils.random(-3, 3),
    });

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

    // Phase 1: Pull out of mud — heavy, resistant
    tl.to(wordSpans, {
      y: y * 0.15,
      opacity: 0.7,
      scaleY: 0.7,
      scaleX: 1.06,
      filter: "blur(3px)",
      rotationZ: 0,
      duration: (duration / 1000) * 0.5,
      stagger: stagger / 1000,
      delay: delay / 1000,
      ease: "power3.in",
    })
      // Phase 2: Break free — elastic snap with wobble
      .to(wordSpans, {
        y: -8,
        opacity: 1,
        scaleY: 1.08,
        scaleX: 0.97,
        filter: "blur(0px)",
        duration: (duration / 1000) * 0.25,
        stagger: stagger / 1000,
        ease: "power2.out",
      })
      // Phase 3: Settle with slight bounce
      .to(wordSpans, {
        y: 0,
        scaleY: 1,
        scaleX: 1,
        duration: (duration / 1000) * 0.25,
        stagger: stagger / 1000,
        ease: "elastic.out(1, 0.3)",
        onComplete: () => {
          el.classList.add("is-in");
        },
      });

    return () => {
      tl.kill();
      el.textContent = textContent;
      el.removeAttribute("aria-label");
    };
  }, [delay, stagger, duration, y, scrollTrigger, start]);

  return (
    <Tag
      ref={ref}
      className={`text-mud-rise${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
