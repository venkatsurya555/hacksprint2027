"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Play, ShieldCheck } from "lucide-react";
import { usePresentation } from "@/context/PresentationContext";
import { HeroPipelineVisual } from "@/components/visuals/HeroPipelineVisual";

export function OpeningSection() {
  const { navigateToSection } = usePresentation();

  return (
    <section
      id="opening"
      data-section-id="opening"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-midnight pt-24 pb-16 md:pt-28 md:pb-20"
    >
      {/* Subtle architectural engineering grid backdrop */}
      <div
        className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />
      {/* Top vignette fading edges gently into deep crimson burgundy */}
      <div
        className="animate-ambient-pulse pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 15%, rgba(255,240,220,0.09), transparent 70%), linear-gradient(180deg, rgba(75,6,11,0.35) 0%, #790B13 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top identity line */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-pure/10 pb-5"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={1.8} />
            <span className="font-mono-tech text-[11px] tracking-[0.24em] text-pure uppercase">
              AI Code Safety &amp; Reliability Lab
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.2em] text-subtle uppercase">
            <span>Section 01</span>
            <span className="h-1 w-1 bg-gold" />
            <span>Pre-Merge Verification Platform</span>
          </div>
        </motion.div>

        {/* Main Hero Typography & CTAs */}
        <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-14 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <p className="mb-4 font-mono-tech text-xs tracking-[0.22em] text-gold uppercase">
              AI CODE · SAFETY &amp; · RELIABILITY LAB
            </p>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.035em] text-pure sm:text-6xl md:text-7xl lg:text-[76px]">
              AI CAN WRITE CODE.
              <br />
              <span className="text-gold">CAN YOU TRUST IT?</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-4 lg:pb-2"
          >
            <p className="text-base leading-relaxed text-muted md:text-[17px]">
              An intelligent verification platform that evaluates AI-generated code changes
              before they reach production.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                onClick={() => navigateToSection("problem")}
                className="group inline-flex h-12 cursor-pointer items-center gap-2.5 border border-pure/25 bg-surface-1 px-5 font-mono-tech text-[11px] font-medium tracking-[0.14em] text-pure uppercase transition-colors hover:border-pure hover:bg-pure hover:text-midnight"
              >
                <span>Explore the Platform</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                onClick={() => navigateToSection("demo")}
                className="group inline-flex h-12 cursor-pointer items-center gap-2.5 bg-gold px-5 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-midnight uppercase transition-colors hover:bg-pure"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Experience Live Demo</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Centerpiece animated pipeline visual */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroPipelineVisual />
        </motion.div>

        {/* Bottom quiet scroll cue */}
        <div className="mt-8 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-dim uppercase">
          <span>Scroll or press ↓ to advance</span>
          <span className="hidden sm:inline">Prototype Presentation · Simulated Demo Data</span>
        </div>
      </div>
    </section>
  );
}
