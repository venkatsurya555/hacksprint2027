"use client";

import React, { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  windX: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  twinkleSpeed: number;
  rotation: number;
  spinSpeed: number;
  isCrystal: boolean;
}

/**
 * Lively, serene layered snowfall in Warm Ivory Cream (#FFF0DC) over the
 * Deep Crimson Burgundy canvas: soft depth-of-field bokeh flakes plus a few
 * delicate rotating 6-point crystal flakes. Keeps pointer-events: none so
 * text selection, scrolling, graphs, and buttons stay completely unobstructed.
 */
export function AmbientSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isRunning = !document.hidden;

    const createFlakes = (w: number, h: number): Snowflake[] => {
      const count = Math.max(48, Math.min(115, Math.floor(w / 14)));
      return Array.from({ length: count }, (_, idx) => {
        const depth = Math.random(); // 0 = distant, 1 = foreground
        const isCrystal = depth > 0.78 && idx % 3 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: isCrystal ? 4.2 + Math.random() * 2.6 : 1.0 + depth * 3.1,
          speedY: 20 + depth * 40, // lively yet graceful fall (px/s)
          windX: 6 + depth * 12, // gentle diagonal breeze
          driftAmp: 12 + depth * 28,
          driftFreq: 0.45 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          opacity: isCrystal ? 0.28 + Math.random() * 0.24 : 0.16 + depth * 0.36,
          twinkleSpeed: 1.0 + Math.random() * 1.8,
          rotation: Math.random() * Math.PI * 2,
          spinSpeed: (Math.random() - 0.5) * 0.85,
          isCrystal,
        };
      });
    };

    const drawCrystal = (
      context: CanvasRenderingContext2D,
      radius: number,
      alpha: number
    ) => {
      context.strokeStyle = `rgba(255, 240, 220, ${alpha.toFixed(3)})`;
      context.lineWidth = 0.85;
      context.lineCap = "round";
      context.beginPath();
      for (let arm = 0; arm < 3; arm += 1) {
        const angle = (arm * Math.PI) / 3;
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        context.moveTo(-dx, -dy);
        context.lineTo(dx, dy);

        // Delicate side ticks on each arm
        const tickDist = radius * 0.58;
        const tickLen = radius * 0.26;
        for (const dir of [-1, 1]) {
          const bx = Math.cos(angle) * tickDist * dir;
          const by = Math.sin(angle) * tickDist * dir;
          const a1 = angle + Math.PI / 4;
          const a2 = angle - Math.PI / 4;
          context.moveTo(bx, by);
          context.lineTo(bx + Math.cos(a1) * tickLen * dir, by + Math.sin(a1) * tickLen * dir);
          context.moveTo(bx, by);
          context.lineTo(bx + Math.cos(a2) * tickLen * dir, by + Math.sin(a2) * tickLen * dir);
        }
      }
      context.stroke();
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let flakes = createFlakes(width, height);

    const draw = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.x += f.windX * dt;
        f.rotation += f.spinSpeed * dt;

        const swayX = Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp;
        const drawX = ((f.x + swayX) % (width + 24) + (width + 24)) % (width + 24) - 12;

        if (f.y > height + 14) {
          f.y = -12;
          f.x = Math.random() * width;
        }

        const twinkle = 0.78 + Math.sin(elapsed * f.twinkleSpeed + f.phase) * 0.22;
        const alpha = f.opacity * twinkle;

        if (f.isCrystal) {
          ctx.save();
          ctx.translate(drawX, f.y);
          ctx.rotate(f.rotation);
          drawCrystal(ctx, f.r, alpha);
          ctx.restore();
        } else {
          // Soft bokeh glow halo for larger foreground flakes
          if (f.r > 2.4) {
            const grad = ctx.createRadialGradient(drawX, f.y, 0, drawX, f.y, f.r * 2.1);
            grad.addColorStop(0, `rgba(255, 240, 220, ${(alpha * 0.9).toFixed(3)})`);
            grad.addColorStop(0.5, `rgba(255, 240, 220, ${(alpha * 0.3).toFixed(3)})`);
            grad.addColorStop(1, "rgba(255, 240, 220, 0)");
            ctx.beginPath();
            ctx.arc(drawX, f.y, f.r * 2.1, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(drawX, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 240, 220, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        isRunning = false;
        window.cancelAnimationFrame(animId);
      } else {
        isRunning = true;
        lastTime = performance.now();
        animId = window.requestAnimationFrame(draw);
      }
    };

    const handleResize = () => {
      const prevWidth = width;
      resize();
      if (Math.abs(width - prevWidth) > 160) {
        flakes = createFlakes(width, height);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        isRunning = false;
        window.cancelAnimationFrame(animId);
        ctx.clearRect(0, 0, width, height);
      } else {
        isRunning = true;
        lastTime = performance.now();
        animId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    if (isRunning) {
      animId = window.requestAnimationFrame(draw);
    }

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15]"
    />
  );
}
