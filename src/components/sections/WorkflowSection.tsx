"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WORKFLOW_STEPS } from "@/data/presentationData";

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const current =
    WORKFLOW_STEPS.find((s) => s.step === activeStep) ?? WORKFLOW_STEPS[0];

  const handlePrev = () => setActiveStep((s) => Math.max(1, s - 1));
  const handleNext = () => setActiveStep((s) => Math.min(WORKFLOW_STEPS.length, s + 1));

  return (
    <SectionShell
      id="workflow"
      number="04"
      eyebrow="How It Works"
      headline={
        <>
          FROM CODE CHANGE
          <br />
          <span className="text-gold">TO VERIFIED DECISION.</span>
        </>
      }
      subheadline="Seven transparent stages convert an unverified AI-generated diff into an evidence-based merge decision."
      rightHeaderSlot={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeStep === 1}
            aria-label="Previous workflow step"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-pure/20 bg-surface-1 text-pure transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[68px] text-center font-mono-tech text-xs text-pure tabular-nums">
            0{activeStep} / 07
          </span>
          <button
            type="button"
            onClick={handleNext}
            disabled={activeStep === 7}
            aria-label="Next workflow step"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-pure/20 bg-surface-1 text-pure transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      }
    >
      {/* Interactive 7-step clickable timeline rail */}
      <div className="relative mb-8">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {WORKFLOW_STEPS.map((step) => {
            const isActive = step.step === activeStep;
            const isDone = step.step < activeStep;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStep(step.step)}
                className={`relative flex cursor-pointer flex-col border p-3.5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-gold bg-gold/10"
                    : isDone
                    ? "border-pure/30 bg-surface-2 hover:border-pure/50"
                    : "border-pure/12 bg-surface-1 hover:border-pure/30"
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span
                    className={`font-mono-tech text-[10px] tracking-[0.14em] tabular-nums ${
                      isActive ? "text-gold" : "text-subtle"
                    }`}
                  >
                    0{step.step}
                  </span>
                  {isDone && <Check className="h-3.5 w-3.5 text-pure" />}
                  {isActive && <span className="h-1.5 w-1.5 bg-gold" />}
                </div>
                <span className="font-display text-xs leading-tight font-semibold text-pure">
                  {step.title}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="workflow-active-line"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-gold"
                    transition={{ duration: 0.25 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Step Detail Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 border border-pure/15 bg-surface-1 lg:grid-cols-12"
        >
          {/* Explanation pane */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <StatusBadge variant="gold">{current.code}</StatusBadge>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                  {current.subtitle}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-pure sm:text-3xl">
                {current.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {current.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-pure/10 pt-5">
                {current.detailPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-pure/90">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {current.step < 7 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 border border-gold bg-gold/10 px-4 font-mono-tech text-[11px] font-medium tracking-[0.14em] text-gold uppercase transition-colors hover:bg-gold hover:text-midnight"
                >
                  Next Stage: 0{current.step + 1}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
              <span className="font-mono-tech text-[10px] text-dim">
                Click any step tile above to jump
              </span>
            </div>
          </div>

          {/* Visual artifact demonstration pane */}
          <div className="flex flex-col border-t border-pure/10 bg-midnight p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:border-l">
            <div className="mb-4 flex items-center justify-between border-b border-pure/10 pb-3">
              <span className="font-mono-tech text-[11px] text-pure">
                {current.artifactLabel}
              </span>
              <StatusBadge variant="dashed">Illustrative Output</StatusBadge>
            </div>

            <div className="flex-1 space-y-2.5 font-mono-tech text-xs">
              {current.artifactLines.map((line, i) => (
                <div
                  key={`${current.step}-${i}`}
                  className={`flex flex-col gap-1 border p-3.5 sm:flex-row sm:items-center sm:gap-4 ${
                    line.highlight
                      ? "border-gold/55 bg-gold/10 text-pure"
                      : "border-pure/10 bg-surface-1 text-muted"
                  }`}
                >
                  <span
                    className={`w-16 shrink-0 text-[10px] tracking-[0.16em] uppercase ${
                      line.highlight ? "font-semibold text-gold" : "text-subtle"
                    }`}
                  >
                    [{line.tag}]
                  </span>
                  <span className="break-words">{line.text}</span>
                </div>
              ))}
            </div>

            {/* Subtle step completion meter */}
            <div className="mt-6 flex items-center gap-3">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-subtle uppercase">
                Pipeline Progress
              </span>
              <div className="h-1 flex-1 bg-pure/10">
                <motion.div
                  className="h-full bg-gold"
                  initial={false}
                  animate={{ width: `${(current.step / 7) * 100}%` }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <span className="font-mono-tech text-[10px] text-gold tabular-nums">
                {Math.round((current.step / 7) * 100)}%
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}
