import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * "VASK HUB" brand text with split timing —
 * "VASK" falls first with bounce, "HUB" hangs for a beat then falls.
 * Both land with a vibration/shake effect.
 *
 * Props:
 * - className: additional classes
 * - hangDuration: ms to wait before "HUB" falls (default 400)
 * - delay: ms to wait before the animation starts (default 0)
 * - children: text (default "VASK HUB")
 */
export default function BrandSplit({
  className = "",
  hangDuration = 400,
  delay = 0,
  children = "VASK HUB",
}) {
  const ref = useRef(null);
  const vaskRef = useRef(null);
  const hubRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const vask = vaskRef.current;
    const hub = hubRef.current;
    if (!vask || !hub) return;

    const tl = gsap.timeline({ delay: delay / 1000 });

    // Set initial states — both high above
    gsap.set([vask, hub], { y: -100, opacity: 0, rotateX: 12 });

    // VASK falls first with bounce
    tl.to(vask, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: 0.85,
      ease: "bounce.out",
    })
      // VASK vibration on landing
      .to(vask, { x: -4, duration: 0.04, ease: "power1.inOut" })
      .to(vask, { x: 4, duration: 0.04, ease: "power1.inOut" })
      .to(vask, { x: -2, duration: 0.03, ease: "power1.inOut" })
      .to(vask, { x: 2, duration: 0.03, ease: "power1.inOut" })
      .to(vask, { x: 0, duration: 0.03, ease: "power1.inOut" });

    // HUB hangs, then falls after hangDuration
    tl.to(hub, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: 0.9,
      ease: "bounce.out",
    }, `+=${hangDuration / 1000}`)
      // HUB vibration on landing
      .to(hub, { x: -4, duration: 0.04, ease: "power1.inOut" })
      .to(hub, { x: 4, duration: 0.04, ease: "power1.inOut" })
      .to(hub, { x: -2, duration: 0.03, ease: "power1.inOut" })
      .to(hub, { x: 2, duration: 0.03, ease: "power1.inOut" })
      .to(hub, { x: 0, duration: 0.03, ease: "power1.inOut" });

    return () => tl.kill();
  }, [delay, hangDuration]);

  // Split children text into words — take first word as VASK, rest as HUB
  const text = typeof children === "string" ? children : "";
  const parts = text.split(/\s+/);
  const vaskWord = parts[0] || "VASK";
  const hubWord = parts.slice(1).join(" ") || "HUB";

  return (
    <span
      ref={ref}
      className={`brand-split${className ? ` ${className}` : ""}`}
      aria-label={text}
    >
      <span ref={vaskRef} className="brand-split-vask">
        {vaskWord}
      </span>
      <span ref={hubRef} className="brand-split-hub">
        {hubWord}
      </span>
    </span>
  );
}
