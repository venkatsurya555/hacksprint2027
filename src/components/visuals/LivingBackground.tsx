"use client";

import React, { useEffect, useRef } from "react";

interface OrbitalPlanet {
  code: string;
  radiusX: number;
  radiusY: number;
  speed: number;
  phase: number;
  size: number;
  isGold: boolean;
  ringStyle?: "single" | "double";
  moons?: { dist: number; speed: number; size: number; phase: number; isGold: boolean }[];
  trailArc: number;
  dashed?: boolean;
  hasScanner?: boolean;
}

interface BeltParticle {
  angle: number;
  radiusFactor: number;
  yJitter: number;
  speed: number;
  size: number;
  alpha: number;
  isGold: boolean;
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

interface CoreWave {
  radius: number;
  maxRadius: number;
  alpha: number;
}

const PLANETS: OrbitalPlanet[] = [
  {
    code: "AST",
    radiusX: 0.22,
    radiusY: 0.095,
    speed: 0.44,
    phase: 0.35,
    size: 4.8,
    isGold: true,
    trailArc: 0.9,
  },
  {
    code: "GRAPH",
    radiusX: 0.36,
    radiusY: 0.155,
    speed: -0.28,
    phase: 2.0,
    size: 6.2,
    isGold: false,
    moons: [
      { dist: 14, speed: 2.2, size: 1.8, phase: 0.2, isGold: true },
      { dist: 21, speed: -1.45, size: 1.3, phase: 3.1, isGold: false },
    ],
    trailArc: 0.95,
    dashed: true,
  },
  {
    code: "RISK",
    radiusX: 0.52,
    radiusY: 0.225,
    speed: 0.185,
    phase: 3.9,
    size: 9.8,
    isGold: true,
    ringStyle: "double",
    trailArc: 0.72,
  },
  {
    code: "TEST",
    radiusX: 0.71,
    radiusY: 0.305,
    speed: -0.13,
    phase: 1.15,
    size: 6.4,
    isGold: false,
    hasScanner: true,
    trailArc: 0.6,
    dashed: true,
  },
  {
    code: "GATE",
    radiusX: 0.91,
    radiusY: 0.39,
    speed: 0.092,
    phase: 5.05,
    size: 8,
    isGold: true,
    ringStyle: "single",
    moons: [{ dist: 19, speed: -1.7, size: 2.0, phase: 1.2, isGold: false }],
    trailArc: 0.56,
  },
];

/**
 * Unique, scroll- and cursor-reactive 3D-illusion AI Orrery / Integrated Solar System
 * strictly in Midnight Black (#08090B), Pure White (#F5F3EF), and Vibrant Golden Yellow (#FFC900).
 *
 * Features:
 * - Dyson-sphere style triple-gimbal AI Core Sun with expanding verification pulse waves
 * - Subtle astrodynamics data-shard belt orbiting between RISK and TEST tracks
 * - Depth-sorted 3D planets (front/back ring occlusion, scale & luminosity shift)
 * - Ultra-faint orbital HUD codes (AST · GRAPH · RISK · TEST · GATE) and target lock reticle
 * - Smooth scroll-linked camera drift + gentle mouse parallax
 * - Faint ambient neural network lattice underneath
 *
 * Always fixed at z-0 with pointer-events-none and soft edge dimming so foreground
 * typography, cards, code diffs, and interactive graphs remain razor-crisp.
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

    let targetScrollRatio = 0;
    let smoothScrollRatio = 0;
    let targetMouseX = 0; // -1..1
    let targetMouseY = 0; // -1..1
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let isRunning = !document.hidden && !motionQuery.matches;

    const createNeuralNodes = (w: number, h: number): NeuralNode[] => {
      const count = Math.max(16, Math.min(34, Math.floor((w * h) / 46000)));
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.5) * 10,
        r: idx % 4 === 0 ? 2 : 1.25,
        isGold: idx % 4 === 0,
      }));
    };

    const createBelt = (): BeltParticle[] =>
      Array.from({ length: 92 }, (_, idx) => ({
        angle: Math.random() * Math.PI * 2,
        radiusFactor: 0.59 + Math.random() * 0.068,
        yJitter: (Math.random() - 0.5) * 0.024,
        speed: 0.065 + Math.random() * 0.055,
        size: 0.75 + Math.random() * 1.35,
        alpha: 0.14 + Math.random() * 0.34,
        isGold: idx % 3 === 0,
      }));

    let neuralNodes = createNeuralNodes(width, height);
    const beltParticles = createBelt();
    let pulses: SignalPulse[] = [
      { planetIndex: 0, progress: 0.25, speed: 0.52, outbound: true },
      { planetIndex: 2, progress: 0.65, speed: 0.35, outbound: false },
      { planetIndex: 4, progress: 0.15, speed: 0.25, outbound: true },
    ];
    let coreWaves: CoreWave[] = [];
    let nextPulseTime = 1.1;
    let nextWaveTime = 0.8;

    const updateScrollRatio = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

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
      const maxDist = Math.min(190, Math.max(115, width * 0.135));
      for (let i = 0; i < neuralNodes.length; i += 1) {
        const n = neuralNodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0) { n.x = 0; n.vx *= -1; }
        if (n.x > width) { n.x = width; n.vx *= -1; }
        if (n.y < 0) { n.y = 0; n.vy *= -1; }
        if (n.y > height) { n.y = height; n.vy *= -1; }
      }

      for (let i = 0; i < neuralNodes.length; i += 1) {
        const a = neuralNodes[i];
        for (let j = i + 1; j < neuralNodes.length; j += 1) {
          const b = neuralNodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const strength = (1 - dist / maxDist) * 0.09;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isGold || b.isGold
                ? `rgba(255, 201, 0, ${strength.toFixed(3)})`
                : `rgba(245, 243, 239, ${(strength * 0.72).toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < neuralNodes.length; i += 1) {
        const n = neuralNodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isGold
          ? "rgba(255, 201, 0, 0.22)"
          : "rgba(245, 243, 239, 0.14)";
        ctx.fill();
      }
    };

    const drawDysonAICore = (t: number, scale: number) => {
      const coreR = Math.max(24, scale * 0.095);
      const breathe = 0.92 + Math.sin(t * 2.1) * 0.08;

      // Soft multi-layer golden solar corona
      const corona = ctx.createRadialGradient(0, 0, coreR * 0.1, 0, 0, coreR * 4.2);
      corona.addColorStop(0, "rgba(255, 201, 0, 0.34)");
      corona.addColorStop(0.24, "rgba(255, 201, 0, 0.14)");
      corona.addColorStop(0.58, "rgba(245, 243, 239, 0.035)");
      corona.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Rotating faint solar sweep beam (subtle lighthouse radar)
      ctx.save();
      ctx.rotate(t * 0.32);
      const sweepGrad = ctx.createRadialGradient(0, 0, coreR, 0, 0, scale * 0.56);
      sweepGrad.addColorStop(0, "rgba(255, 201, 0, 0.085)");
      sweepGrad.addColorStop(1, "rgba(255, 201, 0, 0)");
      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, scale * 0.56, -0.18, 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Triple tilted Dyson-sphere gyroscope rings
      const gimbals = [
        { rx: coreR * 1.62, ry: coreR * 0.58, rot: t * 0.34, dash: [8, 6], color: "rgba(255, 201, 0, 0.36)" },
        { rx: coreR * 1.82, ry: coreR * 0.72, rot: -t * 0.25 + 1.05, dash: [3, 6], color: "rgba(245, 243, 239, 0.24)" },
        { rx: coreR * 2.04, ry: coreR * 0.85, rot: t * 0.16 + 2.1, dash: [14, 10], color: "rgba(255, 201, 0, 0.22)" },
      ];
      gimbals.forEach((g) => {
        ctx.save();
        ctx.rotate(g.rot);
        ctx.setLineDash(g.dash);
        ctx.beginPath();
        ctx.ellipse(0, 0, g.rx, g.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = g.color;
        ctx.lineWidth = 0.95;
        ctx.stroke();
        ctx.restore();
      });
      ctx.setLineDash([]);

      // Segmented inner telemetry collar
      ctx.save();
      ctx.rotate(-t * 0.36);
      ctx.strokeStyle = "rgba(255, 201, 0, 0.44)";
      ctx.lineWidth = 1.25;
      for (let seg = 0; seg < 6; seg += 1) {
        const a0 = (seg * Math.PI) / 3 + 0.15;
        ctx.beginPath();
        ctx.arc(0, 0, coreR * 1.28, a0, a0 + 0.65);
        ctx.stroke();
      }
      ctx.restore();

      // Inner AI hexagonal reactor core
      ctx.save();
      ctx.rotate(t * 0.18);
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const a = (i * Math.PI) / 3;
        const hx = Math.cos(a) * coreR * 0.82 * breathe;
        const hy = Math.sin(a) * coreR * 0.82 * breathe;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 201, 0, 0.18)";
      ctx.strokeStyle = "rgba(255, 201, 0, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.fill();
      ctx.stroke();

      // Radial AI neural spokes
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const a = (i * Math.PI) / 3;
        ctx.moveTo(0, 0);
        ctx.lineTo(
          Math.cos(a) * coreR * 0.82 * breathe,
          Math.sin(a) * coreR * 0.82 * breathe
        );
      }
      ctx.strokeStyle = "rgba(245, 243, 239, 0.28)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();

      // Crisp incandescent center
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.36 * breathe, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 201, 0, 0.68)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(245, 243, 239, 0.88)";
      ctx.fill();
    };

    const drawPlanetEntity = (
      p: OrbitalPlanet,
      px: number,
      py: number,
      depthNorm: number, // 0 = farthest back, 1 = closest front
      t: number,
      isLocked: boolean
    ) => {
      const sizeScale = 0.76 + depthNorm * 0.36;
      const alphaScale = 0.58 + depthNorm * 0.42;
      const r = p.size * sizeScale;
      const rgb = p.isGold ? "255, 201, 0" : "245, 243, 239";

      // Back half of rings
      if (p.ringStyle) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(0.42);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 2.25, r * 0.72, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${(0.28 * alphaScale).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        if (p.ringStyle === "double") {
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 2.85, r * 0.92, 0, Math.PI, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 243, 239, ${(0.18 * alphaScale).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Soft planetary aura
      const aura = ctx.createRadialGradient(px, py, 0, px, py, r * 3.2);
      aura.addColorStop(0, `rgba(${rgb}, ${(0.38 * alphaScale).toFixed(3)})`);
      aura.addColorStop(0.5, `rgba(${rgb}, ${(0.09 * alphaScale).toFixed(3)})`);
      aura.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(px, py, r * 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Planet sphere body
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${(0.62 * alphaScale).toFixed(3)})`;
      ctx.fill();

      // Bright inner core dot
      ctx.beginPath();
      ctx.arc(px - r * 0.16, py - r * 0.16, r * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 243, 239, ${(0.78 * alphaScale).toFixed(3)})`;
      ctx.fill();

      // Front half of rings (true 3D occlusion!)
      if (p.ringStyle) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(0.42);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 2.25, r * 0.72, 0, 0, Math.PI);
        ctx.strokeStyle = `rgba(${rgb}, ${(0.44 * alphaScale).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (p.ringStyle === "double") {
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 2.85, r * 0.92, 0, 0, Math.PI);
          ctx.strokeStyle = `rgba(245, 243, 239, ${(0.28 * alphaScale).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Sweeping orbital radar arc on TEST planet
      if (p.hasScanner) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * 1.45);
        ctx.beginPath();
        ctx.arc(0, 0, r * 2.4, -0.7, 0.7);
        ctx.strokeStyle = `rgba(255, 201, 0, ${(0.34 * alphaScale).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      // Orbiting AI moons / micro-satellites
      if (p.moons) {
        p.moons.forEach((m) => {
          const ma = t * m.speed + m.phase;
          const mDist = m.dist * sizeScale;
          const mx = px + Math.cos(ma) * mDist;
          const my = py + Math.sin(ma) * mDist * 0.62;
          ctx.beginPath();
          ctx.ellipse(px, py, mDist, mDist * 0.62, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 243, 239, ${(0.1 * alphaScale).toFixed(3)})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(mx, my, m.size * sizeScale, 0, Math.PI * 2);
          ctx.fillStyle = m.isGold
            ? `rgba(255, 201, 0, ${(0.64 * alphaScale).toFixed(3)})`
            : `rgba(245, 243, 239, ${(0.58 * alphaScale).toFixed(3)})`;
          ctx.fill();
        });
      }

      // Scroll-linked astrodynamics target-lock reticle on the active phase planet
      if (isLocked) {
        const retR = r * 2.75 + Math.sin(t * 3) * 1.8;
        ctx.save();
        ctx.translate(px, py);
        ctx.strokeStyle = `rgba(255, 201, 0, ${(0.42 * alphaScale).toFixed(3)})`;
        ctx.lineWidth = 0.95;
        const corner = 4.5;
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(sx * retR, sy * (retR - corner));
            ctx.lineTo(sx * retR, sy * retR);
            ctx.lineTo(sx * (retR - corner), sy * retR);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Ultra-faint technical orbital code label (subtle HUD sophistication)
      if (width >= 640) {
        ctx.font = "500 8px 'JetBrains Mono', ui-monospace, monospace";
        ctx.fillStyle = isLocked
          ? `rgba(255, 201, 0, ${(0.42 * alphaScale).toFixed(3)})`
          : `rgba(245, 243, 239, ${(0.18 * alphaScale).toFixed(3)})`;
        ctx.fillText(p.code, px + r + 8, py - r - 2);
      }
    };

    const drawOrrery = (t: number, dt: number) => {
      // Smooth scroll-linked camera journey: glides subtly left/right & shifts inclination as user explores
      const systemX =
        width * (0.64 - Math.sin(smoothScrollRatio * Math.PI) * 0.18) +
        smoothMouseX * 18;
      const systemY =
        height * (0.5 + Math.cos(smoothScrollRatio * Math.PI * 1.5) * 0.04) +
        smoothMouseY * 14 +
        Math.sin(t * 0.25) * 6;
      const scale = Math.min(width * 0.72, height * 0.92, 780);
      const tilt = -0.24 + (smoothScrollRatio - 0.5) * 0.18 + smoothMouseY * 0.04;

      // Determine which verification planet is highlighted by current scroll progress
      const lockedIndex = Math.min(
        PLANETS.length - 1,
        Math.floor(smoothScrollRatio * PLANETS.length)
      );

      ctx.save();
      ctx.translate(systemX, systemY);
      ctx.rotate(tilt);

      // Subtle outer astrodynamics protractor ring with degree ticks
      const compassR = scale * 1.03;
      ctx.save();
      ctx.rotate(t * 0.018);
      ctx.strokeStyle = "rgba(245, 243, 239, 0.065)";
      ctx.lineWidth = 0.7;
      for (let deg = 0; deg < 360; deg += 10) {
        const a = (deg * Math.PI) / 180;
        const inner = deg % 30 === 0 ? compassR - 10 : compassR - 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner * 0.43);
        ctx.lineTo(Math.cos(a) * compassR, Math.sin(a) * compassR * 0.43);
        ctx.stroke();
      }
      ctx.restore();

      // Draw elliptical tracks + glowing trailing orbital arcs
      const computed = PLANETS.map((p, index) => {
        const rx = scale * p.radiusX;
        const ry = scale * p.radiusY;
        const angle = t * p.speed + p.phase + smoothScrollRatio * 1.1;
        const px = Math.cos(angle) * rx;
        const py = Math.sin(angle) * ry;
        const depthNorm = (Math.sin(angle) + 1) / 2; // 0 = back, 1 = front

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        if (p.dashed) ctx.setLineDash([5, 9]);
        else ctx.setLineDash([]);
        ctx.strokeStyle =
          index === lockedIndex
            ? "rgba(255, 201, 0, 0.24)"
            : p.isGold
            ? "rgba(255, 201, 0, 0.12)"
            : "rgba(245, 243, 239, 0.085)";
        ctx.lineWidth = index === lockedIndex ? 1.15 : 0.8;
        ctx.stroke();
        ctx.setLineDash([]);

        // Trailing orbital energy arc
        const dir = p.speed >= 0 ? 1 : -1;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, angle - dir * p.trailArc, angle, dir < 0);
        ctx.strokeStyle = p.isGold
          ? "rgba(255, 201, 0, 0.36)"
          : "rgba(245, 243, 239, 0.24)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        return { p, index, px, py, depthNorm };
      });

      // Shimmering data-shard asteroid belt between RISK and TEST orbits
      beltParticles.forEach((bp) => {
        bp.angle += bp.speed * dt;
        const rx = scale * bp.radiusFactor;
        const ry = scale * bp.radiusFactor * 0.43;
        const bx = Math.cos(bp.angle) * rx;
        const by = Math.sin(bp.angle) * ry + scale * bp.yJitter;
        const depth = (Math.sin(bp.angle) + 1) / 2;
        const alpha = bp.alpha * (0.45 + depth * 0.55);
        ctx.beginPath();
        ctx.arc(bx, by, bp.size, 0, Math.PI * 2);
        ctx.fillStyle = bp.isGold
          ? `rgba(255, 201, 0, ${alpha.toFixed(3)})`
          : `rgba(245, 243, 239, ${alpha.toFixed(3)})`;
        ctx.fill();
      });

      // Expanding golden verification shockwaves from AI Core Sun
      if (t >= nextWaveTime && coreWaves.length < 2) {
        coreWaves.push({ radius: 28, maxRadius: scale * 0.72, alpha: 0.22 });
        nextWaveTime = t + 3.8;
      }
      coreWaves = coreWaves.filter((w) => w.radius < w.maxRadius);
      coreWaves.forEach((w) => {
        w.radius += dt * 78;
        const prog = w.radius / w.maxRadius;
        const a = w.alpha * (1 - prog);
        ctx.beginPath();
        ctx.ellipse(0, 0, w.radius, w.radius * 0.43, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 201, 0, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      });

      // Neural telemetry arcs connecting AI Core Sun to orbiting planets
      if (t >= nextPulseTime && pulses.length < 7) {
        pulses.push({
          planetIndex: Math.floor(Math.random() * PLANETS.length),
          progress: 0,
          speed: 0.34 + Math.random() * 0.28,
          outbound: Math.random() > 0.38,
        });
        nextPulseTime = t + 0.75 + Math.random() * 0.9;
      }
      pulses = pulses.filter((pl) => pl.progress < 1);
      pulses.forEach((pl) => {
        pl.progress += pl.speed * dt;
        const target = computed[pl.planetIndex];
        const frac = pl.outbound ? pl.progress : 1 - pl.progress;
        const ctrlX = -target.py * 0.16;
        const ctrlY = target.px * 0.16;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ctrlX, ctrlY, target.px, target.py);
        ctx.strokeStyle = target.p.isGold
          ? "rgba(255, 201, 0, 0.1)"
          : "rgba(245, 243, 239, 0.08)";
        ctx.lineWidth = 0.7;
        ctx.stroke();

        const inv = 1 - frac;
        const bx = 2 * inv * frac * ctrlX + frac * frac * target.px;
        const by = 2 * inv * frac * ctrlY + frac * frac * target.py;
        const pAlpha = Math.sin(pl.progress * Math.PI) * 0.78;
        ctx.beginPath();
        ctx.arc(bx, by, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = target.p.isGold
          ? `rgba(255, 201, 0, ${pAlpha.toFixed(3)})`
          : `rgba(245, 243, 239, ${pAlpha.toFixed(3)})`;
        ctx.fill();
      });

      // Depth-sorted rendering: Back planets -> AI Core Sun -> Front planets
      computed
        .filter((item) => item.depthNorm < 0.5)
        .forEach((item) =>
          drawPlanetEntity(
            item.p,
            item.px,
            item.py,
            item.depthNorm,
            t,
            item.index === lockedIndex
          )
        );

      drawDysonAICore(t, scale);

      computed
        .filter((item) => item.depthNorm >= 0.5)
        .forEach((item) =>
          drawPlanetEntity(
            item.p,
            item.px,
            item.py,
            item.depthNorm,
            t,
            item.index === lockedIndex
          )
        );

      ctx.restore();
    };

    const drawFrame = (t: number, dt: number) => {
      // Smoothly interpolate scroll & pointer parallax
      smoothScrollRatio += (targetScrollRatio - smoothScrollRatio) * Math.min(1, dt * 4.5);
      smoothMouseX += (targetMouseX - smoothMouseX) * Math.min(1, dt * 3.5);
      smoothMouseY += (targetMouseY - smoothMouseY) * Math.min(1, dt * 3.5);

      ctx.fillStyle = "#08090B";
      ctx.fillRect(0, 0, width, height);

      // Golden-midnight ambient core wash tracking the orrery center
      const washX = width * (0.64 - Math.sin(smoothScrollRatio * Math.PI) * 0.16);
      const wash = ctx.createRadialGradient(
        washX,
        height * 0.5,
        0,
        washX,
        height * 0.5,
        Math.max(width, height) * 0.62
      );
      wash.addColorStop(0, "rgba(255, 201, 0, 0.075)");
      wash.addColorStop(0.42, "rgba(18, 21, 27, 0.36)");
      wash.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      // Drifting hairline engineering grid with scroll parallax
      const gridSize = 72;
      const offsetX = (t * 6) % gridSize;
      const offsetY = (t * 3.5 - smoothScrollRatio * 120) % gridSize;
      ctx.beginPath();
      ctx.strokeStyle = "rgba(245, 243, 239, 0.025)";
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

      drawNeuralLattice(dt);
      drawOrrery(t, dt);

      // Subtle diagonal golden telemetry sheen
      const sheenX = ((t * 0.04) % 1.9 - 0.45) * width;
      const sheenGrad = ctx.createLinearGradient(
        sheenX - width * 0.22,
        0,
        sheenX + width * 0.22,
        height
      );
      sheenGrad.addColorStop(0, "rgba(255, 201, 0, 0)");
      sheenGrad.addColorStop(0.5, "rgba(255, 201, 0, 0.03)");
      sheenGrad.addColorStop(1, "rgba(255, 201, 0, 0)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft edge vignette protecting text readability on all sides
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        Math.min(width, height) * 0.16,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      vignette.addColorStop(0, "rgba(8, 9, 11, 0.06)");
      vignette.addColorStop(1, "rgba(4, 5, 7, 0.68)");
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

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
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
    updateScrollRatio();
    smoothScrollRatio = targetScrollRatio;
    drawFrame(0, 0);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", updateScrollRatio, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    if (isRunning) {
      animId = window.requestAnimationFrame(tick);
    }

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", updateScrollRatio);
      window.removeEventListener("mousemove", handleMouseMove);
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
