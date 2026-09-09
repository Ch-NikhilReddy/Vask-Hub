import { useRef, useCallback } from "react";

/**
 * Magnetic button — subtly follows cursor for tactile cinematic feel.
 * Wraps children in a container; applies transform via GSAP-free RAF for zero deps.
 *
 * Props:
 * - strength: pull strength in px (default 0.3)
 * - children: button content
 * - className: extra classes
 * - as: tag (default "span")
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.3,
  as: Tag = "span",
  ...rest
}) {
  const ref = useRef(null);
  const raf = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const animate = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    current.current.x += (target.current.x - current.current.x) * 0.15;
    current.current.y += (target.current.y - current.current.y) * 0.15;

    if (
      Math.abs(target.current.x - current.current.x) < 0.1 &&
      Math.abs(target.current.y - current.current.y) < 0.1
    ) {
      current.current.x = 0;
      current.current.y = 0;
      el.style.transform = "";
      el.classList.remove("is-magnetic-active");
      return;
    }

    el.style.transform = `translate(${current.current.x}px, ${current.current.y}px)`;
    raf.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      target.current.x = (e.clientX - centerX) * strength;
      target.current.y = (e.clientY - centerY) * strength;
      el.classList.add("is-magnetic-active");
      if (!raf.current) raf.current = requestAnimationFrame(animate);
    },
    [strength, animate]
  );

  const handleMouseLeave = useCallback(() => {
    target.current.x = 0;
    target.current.y = 0;
    if (!raf.current) raf.current = requestAnimationFrame(animate);
  }, [animate]);

  return (
    <Tag
      ref={ref}
      className={`btn--magnetic${className ? ` ${className}` : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
