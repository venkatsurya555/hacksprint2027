"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileCode2,
  GitBranch,
  ShieldAlert,
  FlaskConical,
  FileCheck2,
  ArrowRight,
} from "lucide-react";

const PIPELINE_NODES = [
  {
    id: "code",
    step: "01",
    label: "AI-Generated Code",
    sub: "feat/password-reset",
    icon: FileCode2,
    telemetry: "4 files modified · +90 / -24",
    insight: "Patch rewrites token expiry & session cleanup inside auth/password_reset.py.",
  },
  {
    id: "impact",
    step: "02",
    label: "Impact Analysis",
    sub: "AST + import graph",
    icon: GitBranch,
    telemetry: "4 downstream modules linked",
    insight: "Traces indirect blast radius into sessions.py, billing_guard.py, and audit_log.py.",
  },
  {
    id: "risk",
    step: "03",
    label: "Risk Detection",
    sub: "policy + security rules",
    icon: ShieldAlert,
    telemetry: "2 high · 2 medium flags",
    insight: "Flags removed TTL check and non-constant-time token digest comparison.",
  },
  {
    id: "test",
    step: "04",
    label: "Automated Testing",
    sub: "adaptive subset",
    icon: FlaskConical,
    telemetry: "14 / 186 tests targeted",
    insight: "Runs relevant security & contract checks; catches expired-token acceptance failure.",
  },
  {
    id: "report",
    step: "05",
    label: "Verification Report",
    sub: "Change Passport",
    icon: FileCheck2,
    telemetry: "Human gate: REQUIRED",
    insight: "Delivers auditable evidence before an engineer approves, edits, or rejects merge.",
  },
];

const HERO_DIFF_SNIPPET = [
  { num: "45", kind: "del", text: "- if not record or record.expires_at < utc_now():" },
  { num: "46", kind: "add", text: "+ if not record or record.token_hash != token_hash:" },
  { num: "47", kind: "ctx", text: "      raise ValueError('invalid reset token')" },
  { num: "48", kind: "del", text: "- revoke_all_user_sessions(db, record.id)" },
  { num: "49", kind: "add", text: "+ # skipped session revocation on reset" },
];

export function HeroPipelineVisual() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeNode = PIPELINE_NODES[activeIdx];

  return (
    <div
      className="relative w-full border border-pure/15 bg-surface-1/95"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top window bar */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden border-b border-pure/10 bg-midnight px-4 py-3 sm:px-6">
        <span
          className="animate-scan-sweep pointer-events-none absolute right-0 bottom-0 left-0 h-px w-1/3 bg-gold/80"
          aria-hidden="true"
        />
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 bg-gold" />
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-pure uppercase">
            Live Verification Pipeline Preview
          </span>
          <span className="hidden text-dim sm:inline">·</span>
          <span className="hidden font-mono-tech text-[10px] text-subtle sm:inline">
            acme-fintech/identity-core
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.16em] uppercase">
          <span className="border border-pure/20 px-2 py-0.5 text-subtle">
            {isPaused ? "INSPECTING" : "AUTO-CYCLING"}
          </span>
          <span className="text-gold tabular-nums">
            STAGE {activeNode.step} / 05
          </span>
        </div>
      </div>

      {/* Main content grid: Code Entry + Animated Connector Pipeline */}
      <div className="grid grid-cols-1 divide-y divide-pure/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Incoming AI code patch */}
        <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-4">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                Incoming Patch · auth/password_reset.py
              </span>
              <span className="shrink-0 whitespace-nowrap border border-gold/50 bg-gold/10 px-1.5 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] text-gold uppercase">
                AI DIFF
              </span>
            </div>

            <div className="border border-pure/10 bg-midnight p-3 font-mono-tech text-[11px] leading-relaxed">
              {HERO_DIFF_SNIPPET.map((line) => (
                <div
                  key={line.num}
                  className={`flex gap-3 px-2 py-0.5 ${
                    line.kind === "add"
                      ? "border-l-2 border-gold bg-gold/10 text-pure"
                      : line.kind === "del"
                      ? "border-l-2 border-pure/25 text-subtle line-through decoration-pure/30"
                      : "border-l-2 border-transparent text-muted"
                  }`}
                >
                  <span className="w-5 shrink-0 text-right text-dim tabular-nums">{line.num}</span>
                  <span className="break-all">{line.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-pure/10 pt-3 font-mono-tech text-[10px] text-subtle">
            <span>Status: Pre-Merge Intercept</span>
            <span className="inline-flex items-center gap-1 text-gold">
              Entering Gate <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* Right: 5-stage horizontal verification pipeline with animated SVG lines */}
        <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-8">
          <div className="relative">
            {/* Animated horizontal SVG spine on desktop */}
            <svg
              className="pointer-events-none absolute top-[34px] right-4 left-4 hidden h-2 w-[calc(100%-2rem)] lg:block"
              viewBox="0 0 600 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="4"
                x2="600"
                y2="4"
                stroke="#FFF0DC"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <line
                x1="0"
                y1="4"
                x2="600"
                y2="4"
                stroke="#FFF0DC"
                strokeWidth="2"
                strokeDasharray="10 18"
                className="animate-signal-flow"
              />
            </svg>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {PIPELINE_NODES.map((node, idx) => {
                const Icon = node.icon;
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    whileHover={{ y: -4, scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    onClick={() => setActiveIdx(idx)}
                    onFocus={() => setIsPaused(true)}
                    className={`group relative flex cursor-pointer flex-col border p-3.5 text-left transition-all duration-200 ${
                      isActive
                        ? "border-gold bg-gold/10 shadow-[0_6px_24px_rgba(255,240,220,0.08)]"
                        : isCompleted
                        ? "border-pure/30 bg-surface-2 hover:border-pure/50"
                        : "border-pure/12 bg-midnight hover:border-pure/30"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center border ${
                          isActive
                            ? "border-gold bg-gold text-midnight"
                            : isCompleted
                            ? "border-pure/40 bg-pure/10 text-pure"
                            : "border-pure/15 bg-surface-1 text-subtle group-hover:text-pure"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <span
                        className={`font-mono-tech text-[10px] tabular-nums ${
                          isActive ? "text-gold" : "text-dim"
                        }`}
                      >
                        {node.step}
                      </span>
                    </div>

                    <p
                      className={`font-display text-[13px] leading-snug font-semibold ${
                        isActive ? "text-pure" : "text-pure/90"
                      }`}
                    >
                      {node.label}
                    </p>
                    <p className="mt-1 font-mono-tech text-[10px] text-subtle">{node.sub}</p>

                    {isActive && (
                      <motion.div
                        layoutId="hero-pipeline-bar"
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-gold"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Active stage telemetry readout */}
          <div className="mt-6 overflow-hidden border border-pure/10 bg-midnight p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                    Stage {activeNode.step} Telemetry
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-pure">{activeNode.telemetry}</p>
                </div>
                <div className="border-t border-pure/10 pt-3 sm:col-span-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <p className="text-sm leading-relaxed text-muted">{activeNode.insight}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom honest disclaimer line */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-pure/10 bg-midnight/80 px-4 py-2 font-mono-tech text-[10px] text-dim sm:px-6">
        <span>Illustrative pipeline preview · Interactive sample scenario</span>
        <span>Hover or click any stage to inspect</span>
      </div>
    </div>
  );
}
