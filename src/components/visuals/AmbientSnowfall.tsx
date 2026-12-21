"use client";

import React, { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
}

/**
 * Subtle, non-intrusive ambient snowfall rendered in Warm Ivory Cream (#FFF0DC)
 * over the Deep Crimson Burgundy canvas. Automatically respects prefers-reduced-motion
 * and pauses when the browser tab is hidden.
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
      // Sparse, serene count scaled smoothly to viewport width
      const count = Math.max(22, Math.min(54, Math.floor(w / 32)));
      return Array.from({ length: count }, () => {
        const depth = Math.random(); // 0 = distant tiny speck, 1 = closer soft flake
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.75 + depth * 1.9,
          speedY: 14 + depth * 22, // pixels per second (gentle, unhurried fall)
          driftAmp: 8 + depth * 16,
          driftFreq: 0.35 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.09 + depth * 0.16,
        };
      });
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
        const swayX = Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp;
        const drawX = (f.x + swayX + width) % width;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(drawX, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 220, ${f.opacity.toFixed(3)})`;
        ctx.fill();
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
