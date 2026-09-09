import { useEffect, useRef } from "react";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const easeIn = (value) => value * value;
const easeOut = (value) => 1 - Math.pow(1 - value, 3);

export default function HeroWordmark() {
  const stageRef = useRef(null);
  const vaskRef = useRef(null);
  const hubRef = useRef(null);
  const ropeRef = useRef(null);
  const impactRef = useRef(null);
  const hubMeasureRef = useRef(null);
  const hubMeasureHURef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const vask = vaskRef.current;
    const hub = hubRef.current;
    const rope = ropeRef.current;
    const impactLayer = impactRef.current;
    const ropePath = rope?.querySelector("path");
    const tiePath = rope?.querySelector(".hero-wordmark-tie");
    const hubMeasure = hubMeasureRef.current;
    const hubMeasureHU = hubMeasureHURef.current;
    if (!stage || !vask || !hub || !rope || !ropePath || !tiePath || !impactLayer || !hubMeasure || !hubMeasureHU) return undefined;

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
    let ropeAttachX = 0;
    let ropeAttachY = 0;
    let ropeLetterH = 0;
    let ropeLetterU = 0;
    let ropeLetterB = 0;
    let layoutFrame;
    let vaskImpactCreated = false;
    let hubImpactCreated = false;
    let impactCleanupTimer;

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
      // Measure character widths for rope tie positions
      const hubRect = hub.getBoundingClientRect();
      const hWidth = hubMeasure.getBoundingClientRect().width;
      const huWidth = hubMeasureHU.getBoundingClientRect().width;
      const uWidth = huWidth - hWidth;
      ropeAttachX = hubRect.left + hubRect.width / 2;
      ropeAttachY = hubRect.top;
      // Calculate center of each letter
      const bWidth = hubRect.width - huWidth;
      ropeLetterH = hubRect.left + hWidth / 2;
      ropeLetterU = hubRect.left + hWidth + uWidth / 2;
      ropeLetterB = hubRect.left + huWidth + bWidth / 2;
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

    const createImpact = (element) => {
      const stageRect = stage.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();
      const originX = elementRect.left - stageRect.left + elementRect.width / 2;
      const originY = elementRect.bottom - stageRect.top - 3;
      const fragmentCount = 24;

      impactLayer.style.setProperty("--impact-x", `${originX}px`);
      impactLayer.style.setProperty("--impact-y", `${originY}px`);
      impactLayer.innerHTML = '<span class="wordmark-impact-ring" aria-hidden="true"></span><span class="wordmark-impact-flash" aria-hidden="true"></span>';

      for (let index = 0; index < fragmentCount; index += 1) {
        const particle = document.createElement("span");
        const angle = Math.PI * (0.08 + Math.random() * 0.84);
        const distance = 38 + Math.random() * 150;
        const size = 3 + Math.random() * 7;
        const duration = 0.95 + Math.random() * 0.75;
        const delay = Math.random() * 0.08;
        const horizontal = Math.cos(angle) * distance * (Math.random() > 0.5 ? 1 : -1);
        const vertical = -Math.sin(angle) * distance * (0.55 + Math.random() * 0.55);
        const hitsScreen = index % 5 === 0;

        particle.className = `wordmark-impact-particle${hitsScreen ? " wordmark-impact-particle--screen" : ""}`;
        particle.setAttribute("aria-hidden", "true");
        particle.style.setProperty("--particle-x", `${horizontal}px`);
        particle.style.setProperty("--particle-y", `${vertical}px`);
        particle.style.setProperty("--screen-x", `${horizontal * (1.25 + Math.random() * 0.45)}px`);
        particle.style.setProperty("--screen-y", `${vertical * (0.7 + Math.random() * 0.35)}px`);
        particle.style.setProperty("--particle-size", `${size}px`);
        particle.style.setProperty("--particle-duration", `${duration}s`);
        particle.style.setProperty("--particle-delay", `${delay}s`);
        particle.style.setProperty("--particle-rotate", `${-140 + Math.random() * 280}deg`);
        impactLayer.appendChild(particle);
      }

      impactCleanupTimer = window.setTimeout(() => {
        impactLayer.innerHTML = "";
      }, 3600);
    };

    const renderRope = (elapsed, sway) => {
      const wordCenterX = ropeAttachX + hubX;
      const letterHx = ropeLetterH + hubX;
      const letterUx = ropeLetterU + hubX;
      const letterBx = ropeLetterB + hubX;
      const letterTopY = ropeAttachY + 2;
      const controlX = wordCenterX + sway * 1.8;
      const controlY = Math.max(0, letterTopY * 0.45);
      rope.style.opacity = elapsed < 7.5 ? "1" : "0";

      // Main rope from viewport top to word center
      const mainRope = `M ${wordCenterX.toFixed(1)} 0 Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${wordCenterX.toFixed(1)} ${(letterTopY - 16).toFixed(1)}`;

      // Horizontal cross-bar across all three letters
      const crossBar = `M ${letterHx.toFixed(1)} ${letterTopY.toFixed(1)} L ${letterBx.toFixed(1)} ${letterTopY.toFixed(1)}`;

      // Short vertical ties from cross-bar down to each letter's top
      const tieH = `M ${letterHx.toFixed(1)} ${(letterTopY - 2).toFixed(1)} L ${letterHx.toFixed(1)} ${(letterTopY + 4).toFixed(1)}`;
      const tieU = `M ${letterUx.toFixed(1)} ${(letterTopY - 2).toFixed(1)} L ${letterUx.toFixed(1)} ${(letterTopY + 4).toFixed(1)}`;
      const tieB = `M ${letterBx.toFixed(1)} ${(letterTopY - 2).toFixed(1)} L ${letterBx.toFixed(1)} ${(letterTopY + 4).toFixed(1)}`;

      // Small knot loops at each tie point
      const kH = `M ${(letterHx - 2.5).toFixed(1)} ${letterTopY.toFixed(1)} C ${(letterHx - 3.5).toFixed(1)} ${(letterTopY - 4).toFixed(1)}, ${(letterHx + 3.5).toFixed(1)} ${(letterTopY - 4).toFixed(1)}, ${(letterHx + 2.5).toFixed(1)} ${letterTopY.toFixed(1)}`;
      const kU = `M ${(letterUx - 2.5).toFixed(1)} ${letterTopY.toFixed(1)} C ${(letterUx - 3.5).toFixed(1)} ${(letterTopY - 4).toFixed(1)}, ${(letterUx + 3.5).toFixed(1)} ${(letterTopY - 4).toFixed(1)}, ${(letterUx + 2.5).toFixed(1)} ${letterTopY.toFixed(1)}`;
      const kB = `M ${(letterBx - 2.5).toFixed(1)} ${letterTopY.toFixed(1)} C ${(letterBx - 3.5).toFixed(1)} ${(letterTopY - 4).toFixed(1)}, ${(letterBx + 3.5).toFixed(1)} ${(letterTopY - 4).toFixed(1)}, ${(letterBx + 2.5).toFixed(1)} ${letterTopY.toFixed(1)}`;

      ropePath.setAttribute("d", mainRope);
      tiePath.setAttribute("d", [crossBar, tieH, tieU, tieB, kH, kU, kB].join(" "));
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
        if (!vaskImpactCreated) {
          vaskImpactCreated = true;
          createImpact(vask);
        }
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
        if (elapsed >= 2.75 && !hubImpactCreated) {
          hubImpactCreated = true;
          createImpact(hub);
        }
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
      window.clearTimeout(impactCleanupTimer);
      impactLayer.innerHTML = "";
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
      <div ref={impactRef} className="wordmark-impact" aria-hidden="true" />
      <div className="hero-wordmark-line">
        <span ref={vaskRef} className="hero-word hero-word--vask">VASK</span>
        <span ref={hubRef} className="hero-word hero-word--hub">HUB</span>
        {/* Hidden span to measure the "H" character for rope attachment */}
        <span
          ref={hubMeasureRef}
          className="hero-word hero-word--hub hero-word--measure"
          aria-hidden="true"
        >H</span>
        <span
          ref={hubMeasureHURef}
          className="hero-word hero-word--hub hero-word--measure"
          aria-hidden="true"
        >HU</span>
      </div>
    </div>
  );
}
