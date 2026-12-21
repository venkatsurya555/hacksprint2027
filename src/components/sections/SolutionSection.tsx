"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitCompare,
  Network,
  ListChecks,
  ShieldAlert,
  FileBadge2,
  ArrowRight,
} from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SOLUTION_CAPABILITIES } from "@/data/presentationData";
import { BrandLogo } from "@/components/ui/BrandLogo";

const CAPABILITY_ICONS = [GitCompare, Network, ListChecks, ShieldAlert, FileBadge2];

export function SolutionSection() {
  const [activeId, setActiveId] = useState<string>(SOLUTION_CAPABILITIES[0].id);
  const active =
    SOLUTION_CAPABILITIES.find((c) => c.id === activeId) ?? SOLUTION_CAPABILITIES[0];

  return (
    <SectionShell
      id="solution"
      number="03"
      eyebrow="Our Solution"
      headline={
        <>
          MEET YOUR INTELLIGENT
          <br />
          <span className="text-gold">CODE VERIFICATION LAYER.</span>
        </>
      }
      subheadline="AI Code Safety & Reliability Lab sits between AI-assisted code generation and repository merges—turning every proposed patch into verified, reviewable evidence."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Central platform architecture ring visualization */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto flex min-h-[420px] max-w-[540px] flex-col items-center justify-center border border-pure/12 bg-surface-1 p-6 sm:min-h-[460px] sm:p-10">
            <div
              className="bg-engineering-dots pointer-events-none absolute inset-0 opacity-40"
              aria-hidden="true"
            />

            {/* Precision concentric geometric SVG rings */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 460 460"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="230"
                cy="230"
                r="172"
                stroke="#F5F3EF"
                strokeOpacity="0.16"
                strokeDasharray="6 8"
                className="animate-slow-spin"
              />
              <circle
                cx="230"
                cy="230"
                r="118"
                stroke="#FFC900"
                strokeOpacity="0.38"
                strokeDasharray="3 5"
                className="animate-slow-spin-reverse"
              />
              <circle
                cx="230"
                cy="230"
                r="76"
                stroke="#F5F3EF"
                strokeOpacity="0.22"
                className="animate-ambient-pulse"
              />
              {[0, 1, 2, 3, 4].map((idx) => {
                const angle = (-90 + idx * 72) * (Math.PI / 180);
                const x2 = 230 + Math.cos(angle) * 165;
                const y2 = 230 + Math.sin(angle) * 165;
                const isActive = SOLUTION_CAPABILITIES[idx].id === activeId;
                return (
                  <line
                    key={idx}
                    x1="230"
                    y1="230"
                    x2={x2}
                    y2={y2}
                    stroke={isActive ? "#FFC900" : "#F5F3EF"}
                    strokeOpacity={isActive ? 0.95 : 0.16}
                    strokeWidth={isActive ? 2 : 1}
                    strokeDasharray={isActive ? "6 6" : undefined}
                    className={isActive ? "animate-signal-flow" : undefined}
                  />
                );
              })}
            </svg>

            {/* Center Verification Hub */}
            <div className="animate-gentle-float relative z-10 flex h-32 w-32 flex-col items-center justify-center border border-gold bg-midnight text-center shadow-[0_0_0_8px_rgba(8,9,11,0.9)]">
              <BrandLogo size={26} />
              <span className="mt-2 font-mono-tech text-[9px] tracking-[0.18em] text-gold uppercase">
                Verification
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.18em] text-pure uppercase">
                Core
              </span>
            </div>

            {/* 5 Interactive capability nodes placed cleanly around the ring (desktop) / grid (mobile) */}
            <div className="relative z-20 mt-8 grid w-full grid-cols-1 gap-2 sm:hidden">
              {SOLUTION_CAPABILITIES.map((cap, idx) => {
                const Icon = CAPABILITY_ICONS[idx];
                const isActive = cap.id === activeId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    className={`flex cursor-pointer items-center gap-3 border px-3 py-2.5 text-left ${
                      isActive
                        ? "border-gold bg-gold text-midnight"
                        : "border-pure/15 bg-midnight text-pure"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="font-mono-tech text-[11px] font-medium">
                      {cap.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Orbiting buttons for tablet/desktop */}
            <div className="pointer-events-none absolute inset-0 hidden sm:block">
              {SOLUTION_CAPABILITIES.map((cap, idx) => {
                const Icon = CAPABILITY_ICONS[idx];
                const isActive = cap.id === activeId;
                const angle = (-90 + idx * 72) * (Math.PI / 180);
                const leftPct = 50 + Math.cos(angle) * 37;
                const topPct = 50 + Math.sin(angle) * 37;

                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`pointer-events-auto absolute flex cursor-pointer items-center gap-2 border px-3 py-2 transition-all duration-200 ${
                      isActive
                        ? "z-30 border-gold bg-gold text-midnight"
                        : "z-20 border-pure/20 bg-midnight text-pure hover:border-gold/70"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-mono-tech text-[10px] font-medium tracking-[0.06em] whitespace-nowrap">
                      {cap.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Interactive capability selector & readout */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          {/* Quick tabs */}
          <div className="flex flex-wrap gap-2">
            {SOLUTION_CAPABILITIES.map((cap) => {
              const isActive = cap.id === activeId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  className={`cursor-pointer border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? "border-gold bg-gold/15 text-gold"
                      : "border-pure/15 bg-surface-1 text-subtle hover:border-pure/40 hover:text-pure"
                  }`}
                >
                  {cap.index} · {cap.shortTitle}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="border border-pure/15 bg-surface-1 p-6 sm:p-8"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs tracking-[0.2em] text-gold uppercase">
                  Capability {active.index}
                </span>
                <StatusBadge variant="dashed">Core Layer</StatusBadge>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-pure sm:text-3xl">
                {active.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {active.description}
              </p>

              {/* Input → Output pipeline box */}
              <div className="mt-6 grid grid-cols-1 gap-3 border border-pure/10 bg-midnight p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div>
                  <span className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
                    Input
                  </span>
                  <p className="mt-1 font-mono-tech text-xs text-pure">{active.inputLabel}</p>
                </div>
                <ArrowRight className="hidden h-4 w-4 text-gold sm:block" />
                <div>
                  <span className="font-mono-tech text-[9px] tracking-[0.18em] text-gold uppercase">
                    Output
                  </span>
                  <p className="mt-1 font-mono-tech text-xs text-gold">{active.outputLabel}</p>
                </div>
              </div>

              {/* Signals */}
              <div className="mt-6">
                <p className="mb-2.5 font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                  Key Verification Signals
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.keySignals.map((sig) => (
                    <span
                      key={sig}
                      className="border border-pure/15 bg-midnight px-3 py-1 font-mono-tech text-[11px] text-pure"
                    >
                      {sig}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-pure/10 pt-4 font-mono-tech text-[10px] text-subtle">
                Status note: {active.implementationNote}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionShell>
  );
}
