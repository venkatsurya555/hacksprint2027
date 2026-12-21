"use client";

import React, { useEffect, useRef } from "react";

interface OrbitalPlanet {
  radiusX: number; // fraction of system scale
  radiusY: number; // tilted ellipse ratio
  speed: number;
  phase: number;
  size: number;
  isGold: boolean;
  hasRing?: boolean;
  hasMoon?: boolean;
  moonSpeed?: number;
  trailArc: number;
  dashed?: boolean;
  pulseOffset: number;
}

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isGold: boolean;
}

interface SignalPulse {
  planetIndex: number;
  progress: number;
  speed: number;
  outbound: boolean;
}

const PLANETS: OrbitalPlanet[] = [
  {
    radiusX: 0.24,
    radiusY: 0.105,
    speed: 0.42,
    phase: 0.4,
    size: 4.5,
    isGold: true,
    trailArc: 0.75,
    pulseOffset: 0.2,
  },
  {
    radiusX: 0.39,
    radiusY: 0.17,
    speed: -0.27,
    phase: 2.1,
    size: 6,
    isGold: false,
    hasMoon: true,
    moonSpeed: 2.1,
    trailArc: 0.9,
    dashed: true,
    pulseOffset: 1.4,
  },
  {
    radiusX: 0.56,
    radiusY: 0.24,
    speed: 0.19,
    phase: 4.0,
    size: 8.5,
    isGold: true,
    hasRing: true,
    trailArc: 0.68,
    pulseOffset: 2.6,
  },
  {
    radiusX: 0.74,
    radiusY: 0.315,
    speed: -0.135,
    phase: 1.0,
    size: 5.5,
    isGold: false,
    trailArc: 0.55,
    dashed: true,
    pulseOffset: 3.7,
  },
  {
    radiusX: 0.93,
    radiusY: 0.395,
    speed: 0.095,
    phase: 5.2,
    size: 7,
    isGold: true,
    hasMoon: true,
    moonSpeed: -1.65,
    trailArc: 0.5,
    pulseOffset: 4.9,
  },
];

/**
 * High-tech AI Orbital Solar System & Neural Lattice background strictly in
 * Midnight Black (#08090B), Pure White (#F5F3EF), and Vibrant Golden Yellow (#FFC900).
 * Layered softly at z-0 with pointer-events-none so foreground typography, cards,
 * diffs, and interactive graphs remain completely sharp and unobstructed.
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
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let animId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let scrollY = window.scrollY || 0;
    let isRunning = !document.hidden && !motionQuery.matches;

    const createNeuralNodes = (w: number, h: number): NeuralNode[] => {
      const count = Math.max(18, Math.min(36, Math.floor((w * h) / 42000)));
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 12,
        r: idx % 4 === 0 ? 2.1 : 1.3,
        isGold: idx % 4 === 0,
      }));
    };

    let neuralNodes = createNeuralNodes(width, height);
    let pulses: SignalPulse[] = [
      { planetIndex: 0, progress: 0.2, speed: 0.55, outbound: true },
      { planetIndex: 2, progress: 0.65, speed: 0.38, outbound: false },
      { planetIndex: 4, progress: 0.1, speed: 0.28, outbound: true },
    ];
    let nextPulseTime = 1.6;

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

    const drawNeuralLattice = (dt: number) => {
      const maxDist = Math.min(200, Math.max(120, width * 0.14));

      for (let i = 0; i < neuralNodes.length; i += 1) {
        const n = neuralNodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0) { n.x = 0; n.vx *= -1; }
        if (n.x > width) { n.x = width; n.vx *= -1; }
        if (n.y < 0) { n.y = 0; n.vy *= -1; }
        if (n.y > height) { n.y = height; n.vy *= -1; }
      }

      // Faint AI neural links between nearby nodes
      for (let i = 0; i < neuralNodes.length; i += 1) {
        const a = neuralNodes[i];
        for (let j = i + 1; j < neuralNodes.length; j += 1) {
          const b = neuralNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const strength = (1 - dist / maxDist) * 0.11;
            const useGold = a.isGold || b.isGold;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = useGold
              ? `rgba(255, 201, 0, ${(strength * 0.95).toFixed(3)})`
              : `rgba(245, 243, 239, ${(strength * 0.72).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Neural vertices
      for (let i = 0; i < neuralNodes.length; i += 1) {
        const n = neuralNodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isGold
          ? "rgba(255, 201, 0, 0.24)"
          : "rgba(245, 243, 239, 0.16)";
        ctx.fill();
      }
    };

    const drawAICoreSun = (t: number, scale: number) => {
      const coreR = Math.max(22, scale * 0.095);
      const pulse = 0.92 + Math.sin(t * 2.2) * 0.08;

      // Soft golden solar corona
      const corona = ctx.createRadialGradient(0, 0, coreR * 0.15, 0, 0, coreR * 3.6);
      corona.addColorStop(0, "rgba(255, 201, 0, 0.28)");
      corona.addColorStop(0.32, "rgba(255, 201, 0, 0.1)");
      corona.addColorStop(0.65, "rgba(245, 243, 239, 0.025)");
      corona.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Rotating segmented AI telemetry ring
      ctx.save();
      ctx.rotate(t * 0.28);
      ctx.strokeStyle = "rgba(255, 201, 0, 0.34)";
      ctx.lineWidth = 1.1;
      for (let seg = 0; seg < 6; seg += 1) {
        const a0 = (seg * Math.PI) / 3 + 0.12;
        const a1 = a0 + 0.7;
        ctx.beginPath();
        ctx.arc(0, 0, coreR * 1.48, a0, a1);
        ctx.stroke();
      }
      ctx.restore();

      // Counter-rotating dashed precision aperture
      ctx.save();
      ctx.rotate(-t * 0.19);
      ctx.strokeStyle = "rgba(245, 243, 239, 0.2)";
      ctx.lineWidth = 0.9;
      ctx.setLineDash([4, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 1.88, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Geometric inner hexagon (AI core chip silhouette)
      ctx.save();
      ctx.rotate(t * 0.14);
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (i * Math.PI) / 3;
        const hx = Math.cos(angle) * coreR * 0.86 * pulse;
        const hy = Math.sin(angle) * coreR * 0.86 * pulse;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 201, 0, 0.16)";
      ctx.strokeStyle = "rgba(255, 201, 0, 0.42)";
      ctx.lineWidth = 1.15;
      ctx.fill();
      ctx.stroke();

      // Inner AI neural node star spokes
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (i * Math.PI) / 3;
        ctx.moveTo(0, 0);
        ctx.lineTo(
          Math.cos(angle) * coreR * 0.86 * pulse,
          Math.sin(angle) * coreR * 0.86 * pulse
        );
      }
      ctx.strokeStyle = "rgba(245, 243, 239, 0.22)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();

      // Bright central AI nucleus
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.34 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 201, 0, 0.55)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(245, 243, 239, 0.68)";
      ctx.fill();
    };

    const drawSolarSystem = (t: number, dt: number) => {
      // Elegant placement slightly off-center right so hero headline remains ultra crisp
      const systemX = width * 0.63;
      const systemY = height * 0.52 + Math.sin(t * 0.25) * 8 - (scrollY * 0.03) % 40;
      const scale = Math.min(width * 0.72, height * 0.92, 760);
      const tilt = -0.24; // refined astronomical inclination

      ctx.save();
      ctx.translate(systemX, systemY);
      ctx.rotate(tilt);

      // Subtle outer astrodynamics crosshair ticks
      ctx.strokeStyle = "rgba(245, 243, 239, 0.06)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-scale * 1.05, 0);
      ctx.lineTo(scale * 1.05, 0);
      ctx.moveTo(0, -scale * 0.48);
      ctx.lineTo(0, scale * 0.48);
      ctx.stroke();

      // Compute current planet coordinates for neural sync beams
      const planetPositions: { x: number; y: number; angle: number }[] = [];

      // Draw elliptical orbital tracks first
      PLANETS.forEach((p) => {
        const rx = scale * p.radiusX;
        const ry = scale * p.radiusY;
        const angle = t * p.speed + p.phase;
        const px = Math.cos(angle) * rx;
        const py = Math.sin(angle) * ry;
        planetPositions.push({ x: px, y: py, angle });

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        if (p.dashed) ctx.setLineDash([5, 9]);
        else ctx.setLineDash([]);
        ctx.strokeStyle = p.isGold
          ? "rgba(255, 201, 0, 0.13)"
          : "rgba(245, 243, 239, 0.095)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
        ctx.setLineDash([]);

        // Glowing trailing arc behind each orbiting planet
        const dir = p.speed >= 0 ? 1 : -1;
        const trailStart = angle - dir * p.trailArc;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, trailStart, angle, dir < 0);
        ctx.strokeStyle = p.isGold
          ? "rgba(255, 201, 0, 0.34)"
          : "rgba(245, 243, 239, 0.24)";
        ctx.lineWidth = 1.45;
        ctx.stroke();
      });

      // Neural data beams connecting central AI Core to orbiting planets
      if (t >= nextPulseTime && pulses.length < 6) {
        pulses.push({
          planetIndex: Math.floor(Math.random() * PLANETS.length),
          progress: 0,
          speed: 0.32 + Math.random() * 0.28,
          outbound: Math.random() > 0.4,
        });
        nextPulseTime = t + 0.9 + Math.random() * 1.1;
      }

      pulses = pulses.filter((pl) => pl.progress < 1);
      for (let i = 0; i < pulses.length; i += 1) {
        const pl = pulses[i];
        pl.progress += pl.speed * dt;
        const target = planetPositions[pl.planetIndex];
        const p = PLANETS[pl.planetIndex];
        const frac = pl.outbound ? pl.progress : 1 - pl.progress;

        // Subtle curved tether line
        const ctrlX = -target.y * 0.14;
        const ctrlY = target.x * 0.14;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ctrlX, ctrlY, target.x, target.y);
        ctx.strokeStyle = p.isGold
          ? "rgba(255, 201, 0, 0.1)"
          : "rgba(245, 243, 239, 0.08)";
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Moving AI telemetry packet along the quadratic curve
        const inv = 1 - frac;
        const bx = inv * inv * 0 + 2 * inv * frac * ctrlX + frac * frac * target.x;
        const by = inv * inv * 0 + 2 * inv * frac * ctrlY + frac * frac * target.y;
        const packetAlpha = Math.sin(pl.progress * Math.PI) * 0.68;

        ctx.beginPath();
        ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgba(255, 201, 0, ${packetAlpha.toFixed(3)})`
          : `rgba(245, 243, 239, ${packetAlpha.toFixed(3)})`;
        ctx.fill();
      }

      // Draw central AI Reactor Core / Sun
      drawAICoreSun(t, scale);

      // Draw orbiting planets with subtle halos, rings, and moons
      PLANETS.forEach((p, idx) => {
        const { x: px, y: py } = planetPositions[idx];
        const rgb = p.isGold ? "255, 201, 0" : "245, 243, 239";
        const glowR = p.size * 3.1;

        const pGlow = ctx.createRadialGradient(px, py, 0, px, py, glowR);
        pGlow.addColorStop(0, `rgba(${rgb}, 0.34)`);
        pGlow.addColorStop(0.5, `rgba(${rgb}, 0.09)`);
        pGlow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Saturn-style HUD ring
        if (p.hasRing) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(0.45);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 2.15, p.size * 0.68, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(245, 243, 239, 0.32)";
          ctx.lineWidth = 1.0;
          ctx.stroke();
          ctx.restore();
        }

        // Planet core
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold ? "rgba(255, 201, 0, 0.56)" : "rgba(245, 243, 239, 0.48)";
        ctx.fill();

        // Tiny bright highlight center
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 243, 239, 0.72)";
        ctx.fill();

        // Orbiting AI satellite / moon
        if (p.hasMoon && p.moonSpeed) {
          const mAngle = t * p.moonSpeed + p.pulseOffset;
          const mDist = p.size * 2.4;
          const mx = px + Math.cos(mAngle) * mDist;
          const my = py + Math.sin(mAngle) * mDist * 0.65;

          ctx.beginPath();
          ctx.ellipse(px, py, mDist, mDist * 0.65, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(245, 243, 239, 0.12)";
          ctx.lineWidth = 0.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(mx, my, 1.9, 0, Math.PI * 2);
          ctx.fillStyle = p.isGold
            ? "rgba(245, 243, 239, 0.58)"
            : "rgba(255, 201, 0, 0.58)";
          ctx.fill();
        }
      });

      ctx.restore();
    };

    const drawFrame = (t: number, dt: number) => {
      // Base Midnight Black fill
      ctx.fillStyle = "#08090B";
      ctx.fillRect(0, 0, width, height);

      // Subtle golden & slate ambient depth pools
      const topPool = ctx.createRadialGradient(
        width * 0.64,
        height * 0.5,
        0,
        width * 0.64,
        height * 0.5,
        Math.max(width, height) * 0.58
      );
      topPool.addColorStop(0, "rgba(255, 201, 0, 0.068)");
      topPool.addColorStop(0.45, "rgba(18, 21, 27, 0.35)");
      topPool.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = topPool;
      ctx.fillRect(0, 0, width, height);

      // Slowly drifting subtle engineering grid with scroll parallax
      const gridSize = 72;
      const offsetX = (t * 6) % gridSize;
      const offsetY = (t * 4 - scrollY * 0.06) % gridSize;
      ctx.beginPath();
      ctx.strokeStyle = "rgba(245, 243, 239, 0.028)";
      ctx.lineWidth = 0.7;
      for (let x = offsetX - gridSize; x < width + gridSize; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY - gridSize; y < height + gridSize; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Background subtle AI neural network lattice
      drawNeuralLattice(dt);

      // Centerpiece Integrated AI Orbital Solar System
      drawSolarSystem(t, dt);

      // Subtle diagonal golden telemetry sweep
      const sheenX = ((t * 0.042) % 1.9 - 0.45) * width;
      const sheenGrad = ctx.createLinearGradient(
        sheenX - width * 0.22,
        0,
        sheenX + width * 0.22,
        height
      );
      sheenGrad.addColorStop(0, "rgba(255, 201, 0, 0)");
      sheenGrad.addColorStop(0.5, "rgba(255, 201, 0, 0.032)");
      sheenGrad.addColorStop(1, "rgba(255, 201, 0, 0)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft edge vignette so foreground copy and cards stay razor-crisp
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        Math.min(width, height) * 0.16,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      vignette.addColorStop(0, "rgba(8, 9, 11, 0.08)");
      vignette.addColorStop(1, "rgba(4, 5, 7, 0.66)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    const tick = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      drawFrame(elapsed, dt);
      animId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleResize = () => {
      const prevW = width;
      resize();
      if (Math.abs(width - prevW) > 160) {
        neuralNodes = createNeuralNodes(width, height);
      }
      if (!isRunning) drawFrame(elapsed, 0);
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
        drawFrame(0, 0);
      } else {
        isRunning = true;
        lastTime = performance.now();
        animId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(0, 0);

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
