import React, { useEffect, useRef } from "react";
import { playThwipSound } from "../utils/soundFx";

export default function WebShooterOverlay({
  symbiote = false,
  soundEnabled = false,
}) {
  const canvasRef = useRef(null);
  const symbioteRef = useRef(symbiote);
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    symbioteRef.current = symbiote;
  }, [symbiote]);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const shots = [];
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnShot = (tx, ty) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Shoot from bottom-left or bottom-right wrist edge toward the touch point
      const ox = tx < w * 0.5 ? Math.max(0, tx - w * 0.28) : Math.min(w, tx + w * 0.28);
      const oy = h + 12;
      const baseAngle = Math.atan2(ty - oy, tx - ox);

      const strandCount = 18;
      const strands = [];
      for (let i = 0; i < strandCount; i++) {
        const t = i / (strandCount - 1) - 0.5;
        const angleOffset = t * 0.78 + (Math.random() - 0.5) * 0.05;
        const length = 75 + Math.random() * 95 * (1 - Math.abs(t) * 0.45);
        strands.push({
          angle: baseAngle + angleOffset,
          length,
          jitter: (Math.random() - 0.5) * 0.25,
        });
      }

      shots.push({
        ox,
        oy,
        tx,
        ty,
        strands,
        createdAt: performance.now(),
        duration: 920,
      });

      playThwipSound(soundRef.current);
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const drawSilkLine = (x1, y1, x2, y2, width, alpha, isDark) => {
      if (!isDark) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(30, 41, 59, ${alpha * 0.42})`;
        ctx.lineWidth = width + 1.4;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = isDark
        ? `rgba(226, 238, 255, ${alpha})`
        : `rgba(255, 255, 255, ${alpha * 0.96})`;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.stroke();
    };

    const render = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const isDark = symbioteRef.current;

      for (let sIdx = shots.length - 1; sIdx >= 0; sIdx--) {
        const s = shots[sIdx];
        const elapsed = now - s.createdAt;
        if (elapsed >= s.duration) {
          shots.splice(sIdx, 1);
          continue;
        }

        const shootProgress = Math.min(1, elapsed / 110);
        const burstProgress = Math.max(0, Math.min(1, (elapsed - 70) / 140));
        const fadeAlpha =
          elapsed < 440 ? 1 : Math.max(0, 1 - (elapsed - 440) / (s.duration - 440));

        const curX = s.ox + (s.tx - s.ox) * shootProgress;
        const curY = s.oy + (s.ty - s.oy) * shootProgress;

        // Primary wrist-to-target braided web rope
        drawSilkLine(s.ox, s.oy, curX, curY, 3.0, fadeAlpha * 0.85, isDark);
        drawSilkLine(
          s.ox + 3,
          s.oy,
          curX + 1.5,
          curY - 1.5,
          1.2,
          fadeAlpha * 0.65,
          isDark,
        );
        drawSilkLine(
          s.ox - 3,
          s.oy,
          curX - 1.5,
          curY + 1.5,
          1.1,
          fadeAlpha * 0.55,
          isDark,
        );

        // Jagged fanning web spray at touch point
        if (burstProgress > 0) {
          const tipPoints = [];
          for (let i = 0; i < s.strands.length; i++) {
            const st = s.strands[i];
            const len = st.length * burstProgress;
            const ex = s.tx + Math.cos(st.angle) * len;
            const ey = s.ty + Math.sin(st.angle) * len;
            tipPoints.push({ x: ex, y: ey, angle: st.angle, len });
            drawSilkLine(
              s.tx,
              s.ty,
              ex,
              ey,
              i % 3 === 0 ? 1.55 : 0.9,
              fadeAlpha * (0.45 + (i % 2) * 0.35),
              isDark,
            );
          }

          // Cross-webbing rings linking the fanned strands
          const rings = [0.28, 0.48, 0.68, 0.88];
          for (let r = 0; r < rings.length; r++) {
            const ratio = rings[r];
            for (let i = 0; i < tipPoints.length - 1; i++) {
              const p1 = tipPoints[i];
              const p2 = tipPoints[i + 1];
              const x1 = s.tx + (p1.x - s.tx) * ratio;
              const y1 = s.ty + (p1.y - s.ty) * ratio;
              const x2 = s.tx + (p2.x - s.tx) * ratio;
              const y2 = s.ty + (p2.y - s.ty) * ratio;
              drawSilkLine(x1, y1, x2, y2, 0.85, fadeAlpha * 0.62, isDark);
            }
          }
        }
      }

      if (shots.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const onPointerDown = (e) => {
      const target = e.target;
      if (
        target instanceof Element &&
        target.closest("input, textarea, select, [role='dialog']")
      ) {
        return;
      }
      spawnShot(e.clientX, e.clientY);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
    />
  );
}
