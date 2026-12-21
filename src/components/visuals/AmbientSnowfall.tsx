"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  baseOpacity: number;
  twinkleSpeed: number;
  phase: number;
  rotation: number;
  spinSpeed: number;
  isSparkle: boolean;
  isGold: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  isGold: boolean;
}

/**
 * Serene, cinematic animated starfield rendered strictly in Pure White (#F5F3EF)
 * and Vibrant Golden Yellow (#FFC900) over the Midnight Black (#08090B) moving
 * background. Includes twinkling pinpoint stars, delicate 4-point sparkle stars,
 * and occasional subtle shooting stars. Keeps pointer-events: none so content,
 * graphs, scrolling, and buttons stay completely unobstructed.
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
    let nextShootTime = 2.8 + Math.random() * 2.5;
    let isRunning = !document.hidden;

    const createStars = (w: number, h: number): Star[] => {
      const count = Math.max(58, Math.min(130, Math.floor((w * h) / 11500)));
      return Array.from({ length: count }, (_, idx) => {
        const depth = Math.random();
        const isSparkle = depth > 0.78 && idx % 2 === 0;
        const isGold = idx % 5 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: isSparkle ? 3.8 + Math.random() * 3.0 : 0.7 + depth * 1.9,
          vx: -(2.5 + depth * 6.5), // slow cosmic drift leftward
          vy: 1.5 + depth * 4.5, // gentle downward drift
          baseOpacity: isSparkle
            ? 0.34 + Math.random() * 0.34
            : 0.18 + depth * 0.48,
          twinkleSpeed: 1.1 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI,
          spinSpeed: (Math.random() - 0.5) * 0.35,
          isSparkle,
          isGold,
        };
      });
    };

    let stars = createStars(width, height);
    let shootingStars: ShootingStar[] = [];

    const spawnShootingStar = () => {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop ? width * (0.25 + Math.random() * 0.75) : width + 20;
      const startY = fromTop ? -10 : height * (Math.random() * 0.5);
      const speed = 420 + Math.random() * 260;
      const angle = (140 + Math.random() * 18) * (Math.PI / 180); // diagonal down-left
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 85 + Math.random() * 75,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.45,
        isGold: Math.random() > 0.45,
      });
    };

    const drawSparkleStar = (
      context: CanvasRenderingContext2D,
      radius: number,
      rgb: string,
      alpha: number
    ) => {
      const inner = radius * 0.22;
      context.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const outerAngle = (i * Math.PI) / 2;
        const innerAngle = outerAngle + Math.PI / 4;
        const ox = Math.cos(outerAngle) * radius;
        const oy = Math.sin(outerAngle) * radius;
        const ix = Math.cos(innerAngle) * inner;
        const iy = Math.sin(innerAngle) * inner;
        if (i === 0) context.moveTo(ox, oy);
        else context.lineTo(ox, oy);
        context.lineTo(ix, iy);
      }
      context.closePath();

      // Soft radial core glow
      const glow = context.createRadialGradient(0, 0, 0, 0, 0, radius * 1.45);
      glow.addColorStop(0, `rgba(${rgb}, ${(alpha * 0.75).toFixed(3)})`);
      glow.addColorStop(0.45, `rgba(${rgb}, ${(alpha * 0.22).toFixed(3)})`);
      glow.addColorStop(1, `rgba(${rgb}, 0)`);
      context.fillStyle = glow;
      context.beginPath();
      context.arc(0, 0, radius * 1.45, 0, Math.PI * 2);
      context.fill();

      // Crisp 4-point star polygon
      context.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const outerAngle = (i * Math.PI) / 2;
        const innerAngle = outerAngle + Math.PI / 4;
        const ox = Math.cos(outerAngle) * radius;
        const oy = Math.sin(outerAngle) * radius;
        const ix = Math.cos(innerAngle) * inner;
        const iy = Math.sin(innerAngle) * inner;
        if (i === 0) context.moveTo(ox, oy);
        else context.lineTo(ox, oy);
        context.lineTo(ix, iy);
      }
      context.closePath();
      context.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      context.fill();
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
    stars = createStars(width, height);

    const draw = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Drifting & twinkling stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rotation += s.spinSpeed * dt;

        if (s.x < -16) s.x = width + 16;
        if (s.y > height + 16) s.y = -16;

        const twinkle = 0.55 + Math.sin(elapsed * s.twinkleSpeed + s.phase) * 0.45;
        const alpha = s.baseOpacity * twinkle;
        const rgb = s.isGold ? "255, 201, 0" : "245, 243, 239";

        if (s.isSparkle) {
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rotation);
          drawSparkleStar(ctx, s.r * (0.85 + twinkle * 0.25), rgb, alpha);
          ctx.restore();
        } else {
          if (s.r > 1.7) {
            const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 2.5);
            halo.addColorStop(0, `rgba(${rgb}, ${(alpha * 0.85).toFixed(3)})`);
            halo.addColorStop(0.5, `rgba(${rgb}, ${(alpha * 0.2).toFixed(3)})`);
            halo.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = halo;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // Occasional delicate shooting stars
      if (elapsed >= nextShootTime) {
        spawnShootingStar();
        nextShootTime = elapsed + 3.2 + Math.random() * 4.2;
      }

      shootingStars = shootingStars.filter((st) => st.life < st.maxLife);
      for (let i = 0; i < shootingStars.length; i += 1) {
        const st = shootingStars[i];
        st.life += dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;

        const progress = st.life / st.maxLife;
        const fade = Math.sin(progress * Math.PI); // smooth fade in & out
        const alpha = fade * 0.72;
        const speedMag = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / speedMag) * st.length;
        const tailY = st.y - (st.vy / speedMag) * st.length;
        const rgb = st.isGold ? "255, 201, 0" : "245, 243, 239";

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(${rgb}, ${(alpha * 0.38).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.stroke();

        // Crisp head glint
        ctx.beginPath();
        ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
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
      const prevW = width;
      const prevH = height;
      resize();
      if (Math.abs(width - prevW) > 140 || Math.abs(height - prevH) > 140) {
        stars = createStars(width, height);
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
