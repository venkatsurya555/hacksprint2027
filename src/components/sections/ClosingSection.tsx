"use client";

import React from "react";
import { motion } from "framer-motion";
import { RotateCcw, Play, FileCheck2, ArrowRight, Check } from "lucide-react";
import { usePresentation } from "@/context/PresentationContext";
import { BrandLogo } from "@/components/ui/BrandLogo";

const CLOSING_STAGES = [
  "AI Patch",
  "Impact Graph",
  "Risk Check",
  "Adaptive Tests",
  "Change Passport",
];

export function ClosingSection() {
  const { navigateToSection, resetDemoState } = usePresentation();

  const handleRestartPresentation = () => {
    resetDemoState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="closing"
      data-section-id="closing"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-t border-pure/12 bg-midnight py-24 md:py-28"
    >
      <div
        className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div
        className="animate-ambient-pulse pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 60%, rgba(255,240,220,0.11), transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="mb-6 inline-flex items-center gap-3 border border-pure/15 bg-surface-1 px-4 py-2 font-mono-tech text-[10px] tracking-[0.22em] text-subtle uppercase">
            <span className="text-gold">11</span>
            <span>Final Closing</span>
          </div>

          <h2 className="mx-auto max-w-5xl font-display text-4xl leading-[0.98] font-bold tracking-[-0.035em] text-pure sm:text-6xl md:text-7xl lg:text-[80px]">
            GENERATE WITH AI.
            <br />
            <span className="text-gold">VERIFY WITH CONFIDENCE.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-xl">
            AI-generated code deserves more than a quick review. It deserves evidence.
          </p>

          {/* Animated final verification pipeline strip */}
          <div className="relative mx-auto mt-14 max-w-4xl overflow-hidden border border-pure/15 bg-surface-1/90 p-5 sm:p-7">
            <span
              className="animate-scan-sweep pointer-events-none absolute right-0 top-0 left-0 h-px w-1/3 bg-gold/75"
              aria-hidden="true"
            />
            <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
              {CLOSING_STAGES.map((stage, i) => (
                <React.Fragment key={stage}>
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex w-full items-center justify-center gap-2 border px-3.5 py-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase md:w-auto ${
                      i === CLOSING_STAGES.length - 1
                        ? "border-gold bg-gold font-semibold text-midnight"
                        : "border-pure/20 bg-midnight text-pure"
                    }`}
                  >
                    {i === CLOSING_STAGES.length - 1 && <Check className="h-3.5 w-3.5" />}
                    <span>{stage}</span>
                  </motion.div>
                  {i < CLOSING_STAGES.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-gold md:block" />
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-pure/10 pt-4 font-mono-tech text-[10px] text-subtle">
              <span className="uppercase tracking-[0.16em]">
                Pipeline Gate Outcome
              </span>
              <span className="inline-flex items-center gap-2 text-gold uppercase tracking-[0.16em]">
                <span className="h-1.5 w-1.5 bg-gold animate-pulse" />
                Evidence-Backed · Human-Approved
              </span>
            </div>
          </div>

          {/* Final actions */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRestartPresentation}
              className="inline-flex h-12 cursor-pointer items-center gap-2.5 bg-gold px-6 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-midnight uppercase transition-colors hover:bg-pure"
            >
              <RotateCcw className="h-4 w-4" />
              Restart Presentation
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("demo")}
              className="inline-flex h-12 cursor-pointer items-center gap-2 border border-pure/25 bg-surface-1 px-5 font-mono-tech text-[11px] tracking-[0.14em] text-pure uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <Play className="h-3.5 w-3.5" />
              Reopen Live Demo
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("passport")}
              className="inline-flex h-12 cursor-pointer items-center gap-2 border border-pure/25 bg-surface-1 px-5 font-mono-tech text-[11px] tracking-[0.14em] text-pure uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <FileCheck2 className="h-3.5 w-3.5" />
              View Passport
            </button>
          </div>
        </motion.div>
      </div>

      {/* Minimal Keynote Footer */}
      <footer className="relative z-10 mx-auto mt-16 w-full max-w-[1360px] border-t border-pure/10 px-5 pt-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <BrandLogo size={22} />
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-pure uppercase">
              AI Code Safety &amp; Reliability Lab
            </span>
          </div>
          <p className="font-mono-tech text-[10px] tracking-[0.14em] text-dim uppercase">
            National-Level Hackathon Prototype · Simulated Demo &amp; Planned Integrations
          </p>
        </div>
      </footer>
    </section>
  );
}
