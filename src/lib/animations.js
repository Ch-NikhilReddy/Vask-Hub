import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Split text element into individually animatable word spans.
 * Returns the element and a cleanup function.
 */
export function splitText(el) {
  if (!el) return { el, cleanup: () => {} };

  const text = el.textContent;
  const words = text.split(/\s+/).filter(Boolean);
  el.setAttribute("aria-label", text);
  el.textContent = "";

  const spans = words.map((word) => {
    const span = document.createElement("span");
    span.className = "split-word";
    span.textContent = word;
    span.style.display = "inline-block";
    span.style.whiteSpace = "nowrap";
    el.appendChild(span);
    el.appendChild(document.createTextNode(" "));
    return span;
  });

  return {
    el,
    spans,
    cleanup: () => {
      el.textContent = text;
      el.removeAttribute("aria-label");
    },
  };
}

/**
 * Animate a text element word-by-word on scroll.
 * Uses GSAP ScrollTrigger.
 */
export function animateTextReveal(
  el,
  {
    y = 40,
    opacity = 0,
    duration = 0.8,
    stagger = 0.04,
    delay = 0,
    ease = "power3.out",
    scrollTrigger = true,
    start = "top 85%",
  } = {}
) {
  if (!el) return;

  const { spans, cleanup } = splitText(el);
  if (!spans || !spans.length) return;

  gsap.set(spans, { y, opacity: 0 });

  const tl = gsap.timeline(
    scrollTrigger
      ? {
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none none",
          },
        }
      : {}
  );

  tl.to(spans, {
    y: 0,
    opacity: 1,
    duration,
    stagger,
    delay,
    ease,
  });

  return { tl, cleanup };
}

/**
 * Stagger-reveal multiple elements on scroll.
 * selector can be a CSS selector string or an array of elements.
 */
export function animateStaggerReveal(
  selector,
  {
    y = 30,
    opacity = 0,
    duration = 0.7,
    stagger = 0.1,
    delay = 0,
    ease = "power3.out",
    start = "top 88%",
  } = {}
) {
  const elements =
    typeof selector === "string"
      ? gsap.utils.toArray(selector)
      : Array.isArray(selector)
      ? selector
      : [selector];

  if (!elements.length) return;

  gsap.set(elements, { y, opacity: 0 });

  return gsap.to(elements, {
    y: 0,
    opacity: 1,
    duration,
    stagger,
    delay,
    ease,
    scrollTrigger: {
      trigger: elements[0],
      start,
      toggleActions: "play none none none",
    },
  });
}

/**
 * Attach parallax movement to an element based on scroll.
 */
export function setupParallax(
  el,
  {
    y = 80,
    ease = "none",
    start = "top bottom",
    end = "bottom top",
  } = {}
) {
  if (!el) return;

  return gsap.to(el, {
    y,
    ease,
    scrollTrigger: {
      trigger: el,
      start,
      end,
      scrub: 1,
    },
  });
}

/**
 * Hero entrance timeline — orchestrated entrance of hero elements.
 * Call this on page load (no ScrollTrigger needed).
 */
export function createHeroEntrance(container) {
  if (!container) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const eyebrow = container.querySelector(".hero-eyebrow");
  const title = container.querySelector(".hero-title");
  const subtitle = container.querySelector(".hero-sub");
  const actions = container.querySelector(".hero-actions");
  const stats = container.querySelector(".hero-stats");
  const art = container.querySelector(".hero-art");

  // Build the timeline
  if (title) {
    const titleWords = title.querySelectorAll(".split-word");
    if (titleWords.length) {
      tl.from(titleWords, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.04,
      }, 0.15);
    }
  }

  if (eyebrow) {
    tl.from(eyebrow, {
      y: 20,
      opacity: 0,
      duration: 0.6,
    }, 0);
  }

  if (subtitle) {
    tl.from(subtitle, {
      y: 20,
      opacity: 0,
      duration: 0.6,
    }, 0.5);
  }

  if (actions) {
    tl.from(actions.children, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
    }, 0.6);
  }

  if (stats) {
    const statItems = stats.querySelectorAll(":scope > div");
    tl.from(statItems, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
    }, 0.7);
  }

  if (art) {
    tl.from(art, {
      scale: 0.92,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    }, 0.3);
  }

  return tl;
}

/**
 * Kill all ScrollTriggers (call on page unmount or route change).
 */
export function cleanupScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => st.kill());
}
