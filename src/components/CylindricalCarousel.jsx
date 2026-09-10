import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * CylindricalCarousel
 * ---------------------
 * Arranges its children (cards) around an invisible vertical cylinder and
 * rotates that cylinder as the user scrolls. The card facing the viewer
 * becomes the "active" card — larger, sharp, fully opaque — while cards on
 * the sides shrink, fade, and blur to sell the 3D depth.
 *
 * Architecture notes:
 *  - Each card is wrapped by a `.cyl-card` element (in the parent) that is
 *    the thing transformed in 3D. The card's own content/reveal animation is
 *    untouched, so existing design, content, and hover are preserved.
 *  - Depth is GEOMETRIC: the cylinder axis is offset -radius on Z, so the
 *    front card sits at the focal plane (projected size = 1), side cards at
 *    z=-radius project ~0.8, back cards ~0.7 — no per-frame scale writes.
 *  - A ScrollTrigger scrub drives a `proxy.r` value from scroll progress.
 *    A single rAF ticker writes the cylinder transform (proxy + snap offset)
 *    and grades each card (opacity / blur / active state). There is exactly
 *    one writer to the transform each frame, and the snap never fights the
 *    scroll position — no page jumps, no scroll hijacking.
 *  - Honors prefers-reduced-motion: cards fall back to a plain stacked layout.
 *
 * Position math (per the prompt):
 *    card_angle = (360 / N) * index
 *    card_world = rotateY(angle) translateZ(radius)  inside cylinder rotation
 */
gsap.registerPlugin(ScrollTrigger);

const FOLLOW_LERP = 0.14;
const SNAP_LERP = 0.08;
const SNAP_DELAY = 180;

export default function CylindricalCarousel({ children }) {
  const rootRef = useRef(null);
  const cylRef = useRef(null);

  const count = Array.isArray(children) ? children.length : children ? 1 : 0;

  useEffect(() => {
    const root = rootRef.current;
    const cylinder = cylRef.current;
    if (!root || !cylinder || !count) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      // CSS (prefers-reduced-motion block) renders the plain stacked layout.
      cylinder.style.transform = "none";
      return;
    }

    const cards = gsap.utils.toArray(".cyl-card", root);
    if (cards.length !== count) return;

    const step = 360 / count;
    const totalRotation = step * Math.max(count - 1, 1);

    // Responsive cylinder radius — desktop wider / more dramatic.
    const mqMobile = window.matchMedia("(max-width: 720px)");
    let radius = 0;

    const getRadius = () => {
      const cardWidth = Math.min(mqMobile.matches ? 340 : 420, root.clientWidth * (mqMobile.matches ? 0.86 : 0.88));
      const geometricRadius = cardWidth / (2 * Math.tan(Math.PI / count));
      const minimum = mqMobile.matches ? 145 : 210;
      const maximum = mqMobile.matches ? 250 : 360;
      return Math.max(minimum, Math.min(maximum, geometricRadius * 1.08));
    };

    // Pre-position each card around the cylinder. These transforms are
    // static — only the cylinder's rotationY (and -radius Z offset) changes.
    // translate(-50%,-50%) centers each card on the cylinder axis.
    const positionCards = () => {
      radius = getRadius();
      cards.forEach((card, i) => {
        gsap.set(card, {
          x: 0,
          xPercent: 0,
          yPercent: -50,
          rotationY: step * i,
          z: radius,
          opacity: 0, // revealed by the first tick
        });
      });
    };
    positionCards();
    gsap.set(cylinder, { rotationY: 0, z: -radius });

    // Scroll → rotation. `proxy.r` never touches the real scroll position.
    // Downward scroll is a negative angle so the front card travels to the
    // RIGHT and the next card swings in from the LEFT — the "Next card
    // rotates from the left toward the center" feel from the brief.
    const proxy = { r: 0 };
    let currentRotation = 0;
    let cursorTarget = 0;
    let cursorRotation = 0;
    let lastScrollAt = performance.now();
    const scrub = gsap.to(proxy, {
      r: -totalRotation,
      ease: "none",
      onUpdate: () => {
        lastScrollAt = performance.now();
      },
      scrollTrigger: {
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
    const st = scrub.scrollTrigger;

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const bounds = root.getBoundingClientRect();
      const normalizedX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      cursorTarget = Math.max(-1, Math.min(1, normalizedX)) * Math.min(step * 0.45, 28);
    };
    const onPointerLeave = () => {
      cursorTarget = 0;
    };
    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave, { passive: true });

    // Horizontal wheel / trackpad swipe rotates the carousel directly.
    // Only horizontal deltas are consumed so vertical page scroll passes through.
    let wheelTarget = 0;
    const WHEEL_SENSITIVITY = 0.35;
    const onWheel = (event) => {
      const delta = event.deltaX;
      if (!Math.abs(delta)) return;
      // Negative deltaX means scrolling left (previous card).
      wheelTarget = Math.max(-totalRotation, Math.min(0, wheelTarget - delta * WHEEL_SENSITIVITY));
    };
    root.addEventListener("wheel", onWheel, { passive: true });

    // Spring-smoothed rotation. Always gently pulls toward the nearest
    // aligned rotation (a multiple of `step`), so a card always faces forward
    // when the user pauses scrolling. Runs every frame — no tween lifecycle
    // to manage, no velocity gating, and no fighting with Lenis momentum.
    const lastBlur = new Array(cards.length).fill(null);
    const lastBack = new Array(cards.length).fill(undefined);
    const lastActive = new Array(cards.length).fill(undefined);

    const grade = (card, i, rot) => {
      // Normalize the angular distance from the front card to [-180, 180]
      // so sign-agnostic math holds for negative rotations too.
      let rel = ((step * i + rot) % 360 + 360) % 360;
      if (rel > 180) rel -= 360;
      const dist = Math.abs(rel);

      // Smooth opacity falloff — sides remain clearly visible, back fades naturally.
      // At dist = 0 (front): opacity = 1
      // At dist = step/2 (halfway to side): opacity ~ 0.85-0.9
      // At dist = step (side): opacity ~ 0.6-0.7
      // At dist = 180 (back): opacity = 0
      const normalizedDist = dist / 180; // 0 to 1
      const opacity = Math.max(0, 1 - Math.pow(normalizedDist, 1.5));
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(Math.round((1 - normalizedDist) * 100));

      // Gentle blur only for distant cards (beyond ~90 degrees)
      const blurPx = dist > 90 ? `${Math.min((dist - 90) / 20, 4).toFixed(1)}px` : "none";
      if (lastBlur[i] !== blurPx) {
        card.style.filter = `blur(${blurPx})`;
        lastBlur[i] = blurPx;
      }

      const isBack = dist > 160;
      if (lastBack[i] !== isBack) {
        card.classList.toggle("cyl-card--back", isBack);
        lastBack[i] = isBack;
      }

      const isActive = dist < step / 2;
      if (lastActive[i] !== isActive) {
        card.classList.toggle("cyl-card--active", isActive);
        lastActive[i] = isActive;
      }
    };

    const tick = () => {
      if (!st.isActive) return;

      cursorRotation += (cursorTarget - cursorRotation) * FOLLOW_LERP;
      const targetRotation = proxy.r + cursorRotation + wheelTarget;
      const isSettling = performance.now() - lastScrollAt > SNAP_DELAY && Math.abs(cursorTarget) < 0.01;
      const destination = isSettling
        ? Math.round(currentRotation / step) * step
        : targetRotation;
      const lerp = isSettling ? SNAP_LERP : FOLLOW_LERP;
      currentRotation += (destination - currentRotation) * lerp;

      gsap.set(cylinder, { rotationY: 0, z: -radius });

      for (let i = 0; i < cards.length; i++) {
        gsap.set(cards[i], { rotationY: step * i + currentRotation, z: radius });
        grade(cards[i], i, currentRotation);
      }
    };

    gsap.ticker.add(tick);

    // Recompose on orientation/size change without rebuilding the triggers.
    const mqListener = () => {
      radius = getRadius();
      gsap.set(cards, { z: radius });
      gsap.set(cylinder, { z: -radius });
      ScrollTrigger.refresh();
    };
    mqMobile.addEventListener("change", mqListener);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      scrub.scrollTrigger?.kill();
      scrub.kill();
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      root.removeEventListener("wheel", onWheel);
      mqMobile.removeEventListener("change", mqListener);
    };
  }, [count]);

  return (
    <div className="cyl" ref={rootRef}>
      <div className="cyl-stage">
        <div className="cyl-cylinder" ref={cylRef}>
          {children}
        </div>
      </div>
    </div>
  );
}