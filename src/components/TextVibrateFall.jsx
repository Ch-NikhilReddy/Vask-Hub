import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Dramatic vibrate-fall text — words drop from high above at speed,
 * land with a visceral vibration/shake effect, then settle.
 *
 * Props:
 * - as: tag name (default "span")
 * - children: text content (plain string)
 * - className: additional classes
 * - delay: delay before animation (ms)
 * - stagger: time between each word (ms, default 55)
 * - duration: fall duration per word (ms, default 600)
 * - y: fall distance in px (default -140)
 * - rotateX: 3D tilt (default 25)
 * - scrollTrigger: whether to use ScrollTrigger (default true)
 * - start: ScrollTrigger start (default "top 85%")
 */
export default function TextVibrateFall({
  as: Tag = "span",
  children,
  className = "",
  delay = 0,
  stagger = 55,
  duration = 600,
  y = -140,
  rotateX = 25,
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
      span.className = "text-vibrate-fall-word";
      span.textContent = word;
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
      return span;
    });

    // Start high above, invisible, tilted
    gsap.set(wordSpans, {
      y,
      opacity: 0,
      rotateX,
      transformOrigin: "center bottom",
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
    const fallDur = duration / 1000;

    // Phase 1: Fast fall from above — power3.in accelerates (speed feel)
    tl.to(wordSpans, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: fallDur,
      stagger: stagger / 1000,
      delay: delay / 1000,
      ease: "power3.in",
    });

    // Phase 2: Vibration on landing — rapid x-shake + rotation wobble
    wordSpans.forEach((span, i) => {
      const landTime = (delay / 1000) + fallDur + (i * stagger / 1000);
      const vibrateStart = landTime + fallDur * 0.9; // start vibration near end of fall

      // X vibration sequence: left-right-left-right settling
      tl.to(span, {
        x: -6,
        duration: 0.04,
        ease: "power1.inOut",
      }, vibrateStart)
        .to(span, {
          x: 6,
          duration: 0.04,
          ease: "power1.inOut",
        })
        .to(span, {
          x: -4,
          duration: 0.04,
          ease: "power1.inOut",
        })
        .to(span, {
          x: 4,
          duration: 0.04,
          ease: "power1.inOut",
        })
        .to(span, {
          x: -2,
          duration: 0.03,
          ease: "power1.inOut",
        })
        .to(span, {
          x: 2,
          duration: 0.03,
          ease: "power1.inOut",
        })
        .to(span, {
          x: 0,
          duration: 0.03,
          ease: "power1.inOut",
        });

      // Rotation wobble during vibration
      tl.to(span, {
        rotationZ: -1.5,
        duration: 0.05,
        ease: "power1.inOut",
      }, vibrateStart)
        .to(span, {
          rotationZ: 1.5,
          duration: 0.05,
          ease: "power1.inOut",
        })
        .to(span, {
          rotationZ: -0.5,
          duration: 0.04,
          ease: "power1.inOut",
        })
        .to(span, {
          rotationZ: 0,
          duration: 0.04,
          ease: "power1.inOut",
        });
    });

    tl.eventCallback("onComplete", () => {
      el.classList.add("is-in");
    });

    return () => {
      tl.kill();
      el.textContent = textContent;
      el.removeAttribute("aria-label");
    };
  }, [delay, stagger, duration, y, rotateX, scrollTrigger, start]);

  return (
    <Tag
      ref={ref}
      className={`text-vibrate-fall${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
