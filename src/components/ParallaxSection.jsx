import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Parallax wrapper — moves children at a different speed than scroll.
 *
 * Props:
 * - as: tag name (default "div")
 * - children: content
 * - className: additional classes
 * - speed: parallax intensity in px (default 60, positive = moves up slower)
 * - scrub: ScrollTrigger scrub value (default 1)
 * - start: ScrollTrigger start (default "top bottom")
 * - end: ScrollTrigger end (default "bottom top")
 */
export default function ParallaxSection({
  as: Tag = "div",
  children,
  className = "",
  speed = 60,
  scrub = 1,
  start = "top bottom",
  end = "bottom top",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const tween = gsap.to(el, {
      y: speed,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [speed, scrub, start, end]);

  return (
    <Tag ref={ref} className={`parallax-section${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
