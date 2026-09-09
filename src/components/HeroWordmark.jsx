import { useEffect, useRef } from "react";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const easeIn = (value) => value * value;
const easeOut = (value) => 1 - Math.pow(1 - value, 3);

export default function HeroWordmark() {
  const stageRef = useRef(null);
  const vaskRef = useRef(null);
  const hubRef = useRef(null);
  const ropeRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const vask = vaskRef.current;
    const hub = hubRef.current;
    const rope = ropeRef.current;
    const ropePath = rope?.querySelector("path");
    const tiePath = rope?.querySelector(".hero-wordmark-tie");
    if (!stage || !vask || !hub || !rope || !ropePath || !tiePath) return undefined;

    let frameId;
    let startedAt = performance.now();
    let lastTime = startedAt;
    let viewportHeight = window.innerHeight;
    let stageRect = stage.getBoundingClientRect();
    let mouseTarget = 0;
    let mouseX = 0;
    let mouseVelocity = 0;
    let hubX = 0;
    let hubVelocity = 0;
    let layoutFrame;

    const setWord = (element, x, y, rotation, scaleY = 1) => {
      element.style.setProperty("--word-x", `${x}px`);
      element.style.setProperty("--word-y", `${y}px`);
      element.style.setProperty("--word-rotate", `${rotation}deg`);
      element.style.setProperty("--word-scale-y", scaleY);
    };

    const measure = () => {
      viewportHeight = window.innerHeight;
      stageRect = stage.getBoundingClientRect();
      rope.setAttribute("viewBox", `0 0 ${window.innerWidth} ${viewportHeight}`);
    };

    const onResize = () => {
      cancelAnimationFrame(layoutFrame);
      layoutFrame = requestAnimationFrame(measure);
    };

    const onPointerMove = (event) => {
      const center = window.innerWidth / 2;
      const distance = clamp((event.clientX - center) / Math.max(center, 1), -1, 1);
      mouseTarget = distance * Math.min(26, window.innerWidth * 0.045);
      mouseVelocity += (mouseTarget - mouseX) * 0.025;
    };

    const settle = () => {
      setWord(vask, 0, 0, 0, 1);
      setWord(hub, 0, 0, 0, 1);
      rope.style.opacity = "0";
    };

    const renderRope = (elapsed, sway) => {
      const hubRect = hub.getBoundingClientRect();
      const anchorX = hubRect.left + hubRect.width / 2;
      const anchorY = hubRect.top + 2;
      const controlX = anchorX + sway * 1.8;
      const controlY = Math.max(0, anchorY * 0.45);
      rope.style.opacity = elapsed < 4.9 ? "1" : "0";
      ropePath.setAttribute("d", `M ${anchorX.toFixed(1)} 0 Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${anchorX.toFixed(1)} ${(anchorY + 5).toFixed(1)}`);
      tiePath.setAttribute(
        "d",
        `M ${(anchorX - 13).toFixed(1)} ${(anchorY + 3).toFixed(1)}
         C ${(anchorX - 15).toFixed(1)} ${(anchorY + 15).toFixed(1)}, ${(anchorX - 7).toFixed(1)} ${(anchorY + 21).toFixed(1)}, ${anchorX.toFixed(1)} ${(anchorY + 13).toFixed(1)}
         C ${(anchorX + 7).toFixed(1)} ${(anchorY + 21).toFixed(1)}, ${(anchorX + 15).toFixed(1)} ${(anchorY + 15).toFixed(1)}, ${(anchorX + 13).toFixed(1)} ${(anchorY + 3).toFixed(1)}`
      );
      rope.style.setProperty("--rope-angle", `${clamp(sway * 0.12, -4, 4)}deg`);
    };

    const tick = (now) => {
      const elapsed = (now - startedAt) / 1000;
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      const startY = -(viewportHeight + Math.max(stageRect.top, 0) + 80);

      if (elapsed < 1.3) {
        const progress = clamp(elapsed / 1.3, 0, 1);
        const fall = easeIn(progress);
        const impact = progress > 0.82 ? Math.sin((progress - 0.82) * 32) * (1 - progress) * 4 : 0;
        setWord(vask, 0, startY * (1 - fall) + impact, impact * 0.35, 1 - Math.abs(impact) * 0.008);
      } else {
        const impactTime = elapsed - 1.3;
        const impact = Math.sin(impactTime * 34) * Math.exp(-impactTime * 7);
        setWord(vask, impact * 0.6, impact * 0.8, impact * 0.12, 1 - Math.abs(impact) * 0.015);
      }

      if (elapsed < 1.55) {
        setWord(hub, 0, startY, 0, 1);
      } else {
        const descentProgress = clamp((elapsed - 1.55) / 1.2, 0, 1);
        const descent = easeOut(descentProgress);
        const hangTime = Math.max(0, elapsed - 2.75);
        const hanging = elapsed < 4;
        const releaseProgress = clamp((elapsed - 4) / 1.15, 0, 1);
        const release = easeIn(releaseProgress);
        const sway = hubX;
        const hangingY = Math.sin(hangTime * 3.3) * Math.exp(-hangTime * 0.45) * 4;
        const releasedY = releaseProgress > 0 ? Math.max(0, startY * (1 - release) + 8 * Math.sin(releaseProgress * 16) * (1 - releaseProgress)) : 0;

        if (hanging) {
          mouseVelocity += (mouseTarget - mouseX) * 0.08;
          mouseVelocity *= Math.pow(0.83, dt * 60);
          mouseX += mouseVelocity * dt * 60;
          hubVelocity += (mouseX - hubX) * 0.06;
          hubVelocity *= Math.pow(0.78, dt * 60);
          hubX += hubVelocity * dt * 60;
        } else {
          hubX *= Math.pow(0.82, dt * 60);
        }

        const y = elapsed < 2.75 ? startY * (1 - descent) : hangingY + releasedY;
        const rotation = clamp(hubX * 0.18 + hubVelocity * 0.1, -5, 5);
        const squash = elapsed >= 5.05 ? 1 - Math.sin((elapsed - 5.05) * 36) * Math.exp(-(elapsed - 5.05) * 8) * 0.018 : 1;
        setWord(hub, hubX, y, rotation, squash);
        renderRope(elapsed, sway);
      }

      if (elapsed < 5.7) {
        frameId = requestAnimationFrame(tick);
      } else {
        settle();
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    measure();
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(layoutFrame);
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div ref={stageRef} className="hero-wordmark-stage" aria-label="VASK HUB">
      <svg ref={ropeRef} className="hero-wordmark-rope" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path />
        <path className="hero-wordmark-tie" />
      </svg>
      <div className="hero-wordmark-line">
        <span ref={vaskRef} className="hero-word hero-word--vask">VASK</span>
        <span ref={hubRef} className="hero-word hero-word--hub">HUB</span>
      </div>
    </div>
  );
}
