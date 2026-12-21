"use client";

import React, { useEffect, useRef } from "react";

interface RibbonWave {
  baseYRatio: number;
  amplitude: number;
  wavelength: number;
  speed: number;
  phase: number;
  opacity: number;
  lineWidth: number;
}

interface GlowOrb {
  baseX: number;
  baseY: number;
  orbitX: number;
  orbitY: number;
  speedX: number;
  speedY: number;
  radiusRatio: number;
  colorStops: [number, number, number, number][]; // [r, g, b, a]
}

const RIBBONS: RibbonWave[] = [
  { baseYRatio: 0.22, amplitude: 38, wavelength: 0.0022, speed: 0.42, phase: 0.0, opacity: 0.075, lineWidth: 1.0 },
  { baseYRatio: 0.28, amplitude: 52, wavelength: 0.0017, speed: -0.31, phase: 1.4, opacity: 0.055, lineWidth: 0.8 },
  { baseYRatio: 0.52, amplitude: 46, wavelength: 0.002, speed: 0.36, phase: 2.3, opacity: 0.07, lineWidth: 1.1 },
  { baseYRatio: 0.58, amplitude: 60, wavelength: 0.0015, speed: -0.26, phase: 3.9, opacity: 0.05, lineWidth: 0.75 },
  { baseYRatio: 0.8, amplitude: 42, wavelength: 0.0023, speed: 0.33, phase: 0.8, opacity: 0.08, lineWidth: 1.0 },
  { baseYRatio: 0.86, amplitude: 34, wavelength: 0.0018, speed: -0.4, phase: 4.7, opacity: 0.05, lineWidth: 0.7 },
];

const GLOW_ORBS: GlowOrb[] = [
  {
    baseX: 0.22,
    baseY: 0.24,
    orbitX: 0.14,
    orbitY: 0.1,
    speedX: 0.16,
    speedY: 0.12,
    radiusRatio: 0.52,
    colorStops: [
      [158, 22, 32, 0.46],
      [121, 11, 19, 0.14],
      [121, 11, 19, 0],
    ],
  },
  {
    baseX: 0.78,
    baseY: 0.65,
    orbitX: 0.16,
    orbitY: 0.12,
    speedX: -0.14,
    speedY: 0.15,
    radiusRatio: 0.58,
    colorStops: [
      [68, 4, 9, 0.68],
      [95, 8, 15, 0.26],
      [121, 11, 19, 0],
    ],
  },
  {
    baseX: 0.54,
    baseY: 0.38,
    orbitX: 0.18,
    orbitY: 0.14,
    speedX: 0.11,
    speedY: -0.17,
    radiusRatio: 0.44,
    colorStops: [
      [255, 240, 220, 0.075],
      [182, 54, 48, 0.08],
      [121, 11, 19, 0],
    ],
  },
  {
    baseX: 0.18,
    baseY: 0.82,
    orbitX: 0.12,
    orbitY: 0.09,
    speedX: 0.19,
    speedY: -0.13,
    radiusRatio: 0.42,
    colorStops: [
      [255, 240, 220, 0.055],
      [121, 11, 19, 0.08],
      [121, 11, 19, 0],
    ],
  },
];

/**
 * Living cinematic background designed strictly in Deep Crimson Burgundy (#790B13)
 * and Warm Ivory Cream (#FFF0DC):
 * 1. Drifting velvet aurora light pools (burgundy, deep wine, ruby, warm ivory sheen)
 * 2. Continuous silky topographic wave ribbons moving gracefully across the viewport
 * 3. Slow parallax architectural grid + subtle corner compass rings
 * Runs smoothly on 60fps canvas, pauses on hidden tabs, and honors prefers-reduced-motion.
 */
export function LivingBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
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
    let scrollY = window.scrollY || 0;
    let isRunning = !document.hidden && !motionQuery.matches;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCornerArcs = (t: number) => {
      const arcColor = "rgba(255, 240, 220, 0.085)";
      const arcAccent = "rgba(255, 240, 220, 0.14)";
      const rBase = Math.min(width, height) * 0.34;

      // Top-right rotating compass geometry
      ctx.save();
      ctx.translate(width * 0.94, height * 0.08);
      ctx.rotate(t * 0.055);
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, rBase, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-t * 0.09);
      ctx.setLineDash([2, 16]);
      ctx.strokeStyle = arcAccent;
      ctx.beginPath();
      ctx.arc(0, 0, rBase * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Bottom-left slow counter-rotating arc
      ctx.save();
      ctx.translate(width * 0.04, height * 0.92);
      ctx.rotate(-t * 0.045);
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([12, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, rBase * 0.88, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = (t: number) => {
      // Base rich crimson burgundy fill
      ctx.fillStyle = "#790B13";
      ctx.fillRect(0, 0, width, height);

      // Layer 1: Drifting liquid-silk gradient light pools
      for (const orb of GLOW_ORBS) {
        const cx = (orb.baseX + Math.sin(t * orb.speedX) * orb.orbitX) * width;
        const cy = (orb.baseY + Math.cos(t * orb.speedY) * orb.orbitY) * height;
        const radius = Math.max(width, height) * orb.radiusRatio;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(
          0,
          `rgba(${orb.colorStops[0][0]}, ${orb.colorStops[0][1]}, ${orb.colorStops[0][2]}, ${orb.colorStops[0][3]})`
        );
        grad.addColorStop(
          0.52,
          `rgba(${orb.colorStops[1][0]}, ${orb.colorStops[1][1]}, ${orb.colorStops[1][2]}, ${orb.colorStops[1][3]})`
        );
        grad.addColorStop(
          1,
          `rgba(${orb.colorStops[2][0]}, ${orb.colorStops[2][1]}, ${orb.colorStops[2][2]}, ${orb.colorStops[2][3]})`
        );
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Layer 2: Slowly drifting hairline architectural grid with subtle scroll parallax
      const gridSize = 72;
      const offsetX = (t * 8) % gridSize;
      const offsetY = ((t * 5) - scrollY * 0.08) % gridSize;
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 240, 220, 0.042)";
      ctx.lineWidth = 0.75;
      for (let x = offsetX - gridSize; x < width + gridSize; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY - gridSize; y < height + gridSize; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Layer 3: Continuous silky contour ribbons flowing horizontally
      const step = Math.max(18, Math.floor(width / 64));
      for (const wave of RIBBONS) {
        const baseY = wave.baseYRatio * height;
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * wave.wavelength + t * wave.speed + wave.phase) * wave.amplitude +
            Math.cos(x * wave.wavelength * 0.45 - t * wave.speed * 0.6) * (wave.amplitude * 0.42);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = `rgba(255, 240, 220, ${wave.opacity})`;
        ctx.lineWidth = wave.lineWidth;
        ctx.stroke();
      }

      // Layer 4: Subtle corner rotating geometric compass arcs
      drawCornerArcs(t);

      // Subtle diagonal light sheen sweeping smoothly across canvas
      const sheenX = ((t * 0.045) % 1.8 - 0.4) * width;
      const sheenGrad = ctx.createLinearGradient(
        sheenX - width * 0.25,
        0,
        sheenX + width * 0.25,
        height
      );
      sheenGrad.addColorStop(0, "rgba(255, 240, 220, 0)");
      sheenGrad.addColorStop(0.5, "rgba(255, 240, 220, 0.038)");
      sheenGrad.addColorStop(1, "rgba(255, 240, 220, 0)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, width, height);

      // Layer 5: Soft cinematic edge vignette so foreground copy always pops
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.46,
        Math.min(width, height) * 0.18,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      vignette.addColorStop(0, "rgba(121, 11, 19, 0)");
      vignette.addColorStop(1, "rgba(58, 4, 9, 0.52)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    const tick = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      drawFrame(elapsed);
      animId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleResize = () => {
      resize();
      if (!isRunning) drawFrame(elapsed);
    };

    const handleVisibility = () => {
      if (document.hidden || motionQuery.matches) {
        isRunning = false;
        window.cancelAnimationFrame(animId);
      } else {
        isRunning = true;
        lastTime = performance.now();
        animId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        isRunning = false;
        window.cancelAnimationFrame(animId);
        drawFrame(0);
      } else {
        isRunning = true;
        lastTime = performance.now();
        animId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(0);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    if (isRunning) {
      animId = window.requestAnimationFrame(tick);
    }

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
