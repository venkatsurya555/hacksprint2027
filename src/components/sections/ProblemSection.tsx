"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, ShieldCheck, XCircle } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PROBLEM_COMPONENTS } from "@/data/presentationData";

const RISK_CONSEQUENCES = [
  "Unexpected runtime bugs",
  "Broken existing functionality",
  "Subtle security vulnerabilities",
  "Impacted dependent modules",
  "Silent regression failures",
  "Heavy manual review effort",
];

export function ProblemSection() {
  const [selectedId, setSelectedId] = useState<string>("auth_service");
  const selected =
    PROBLEM_COMPONENTS.find((c) => c.id === selectedId) ?? PROBLEM_COMPONENTS[0];

  return (
    <SectionShell
      id="problem"
      number="02"
      eyebrow="The Problem"
      headline={
        <>
          GENERATING CODE IS EASY.
          <br />
          <span className="text-gold">TRUSTING IT IS THE CHALLENGE.</span>
        </>
      }
      subheadline="AI coding assistants can rewrite working modules in seconds. Without impact-aware verification, a small patch can trigger silent regressions and security gaps across connected services."
    >
      {/* Concise 6-point challenge strip */}
      <div className="mb-12 grid grid-cols-1 gap-px border border-pure/12 bg-pure/12 sm:grid-cols-2 lg:grid-cols-3">
        {RISK_CONSEQUENCES.map((item, i) => (
          <div
            key={item}
            className="flex items-center gap-4 bg-midnight px-5 py-4 transition-colors hover:bg-surface-1"
          >
            <span className="font-mono-tech text-[11px] text-gold tabular-nums">
              0{i + 1}
            </span>
            <span className="text-sm text-pure">{item}</span>
          </div>
        ))}
      </div>

      {/* Interactive Blast-Radius Component Explorer */}
      <div className="border border-pure/15 bg-surface-1">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pure/10 bg-midnight px-5 py-3.5">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-gold uppercase">
              Interactive Impact Simulation
            </p>
            <p className="mt-0.5 text-xs text-subtle">
              Select any modified component below to visualize how a single AI edit ripples through dependencies.
            </p>
          </div>
          <StatusBadge variant="dashed">Sample Architecture</StatusBadge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive component tiles */}
          <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:col-span-7 lg:p-6">
            {PROBLEM_COMPONENTS.map((comp) => {
              const isSelected = comp.id === selected.id;
              const isAffected = selected.affectedIds.includes(comp.id);

              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  className={`group relative cursor-pointer border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-gold bg-gold/12"
                      : isAffected
                      ? "bg-risk-hatch border-gold/60"
                      : "border-pure/12 bg-midnight hover:border-pure/35"
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
                      {comp.layer}
                    </span>
                    {isSelected ? (
                      <StatusBadge variant="gold">Modified</StatusBadge>
                    ) : isAffected ? (
                      <StatusBadge variant="gold-outline" pulse>
                        Impacted
                      </StatusBadge>
                    ) : (
                      <span className="font-mono-tech text-[9px] tracking-[0.14em] text-dim uppercase">
                        Idle
                      </span>
                    )}
                  </div>
                  <p className="font-mono-tech text-xs font-medium text-pure sm:text-[13px]">
                    {comp.name}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{comp.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Right detail readout */}
          <div className="flex flex-col justify-between border-t border-pure/10 bg-midnight p-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-7">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-subtle uppercase">
                  Selected Component
                </span>
                <StatusBadge
                  variant={selected.riskLevel === "HIGH" ? "gold" : "gold-outline"}
                >
                  {selected.riskLevel} Risk
                </StatusBadge>
              </div>

              <h3 className="font-mono-tech text-lg font-semibold text-pure">
                {selected.name}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="border-l-2 border-gold pl-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-gold uppercase">
                    Simulated AI Modification
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-pure">
                    {selected.changeNote}
                  </p>
                </div>

                <div className="border-l-2 border-pure/25 pl-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-subtle uppercase">
                    Potential Failure Mode
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {selected.failureMode}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-pure/10 pt-4">
                <p className="mb-2.5 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                  <AlertTriangle className="h-3.5 w-3.5 text-gold" />
                  Downstream Ripple ({selected.affectedIds.length} modules)
                </p>
                {selected.affectedIds.length === 0 ? (
                  <p className="text-xs text-muted">
                    Terminal consumer node — no further downstream service dependencies.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {selected.affectedIds.map((aid) => {
                      const target = PROBLEM_COMPONENTS.find((c) => c.id === aid);
                      return (
                        <button
                          key={aid}
                          type="button"
                          onClick={() => setSelectedId(aid)}
                          className="cursor-pointer border border-gold/40 bg-gold/10 px-2.5 py-1 font-mono-tech text-[10px] text-gold transition-colors hover:bg-gold hover:text-midnight"
                        >
                          → {target?.name ?? aid}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>

            <div className="mt-6 border-t border-pure/10 pt-3 font-mono-tech text-[10px] text-dim">
              Tip: Click any golden downstream pill to trace the chain further.
            </div>
          </div>
        </div>
      </div>

      {/* Visual comparison: Without vs With Verification */}
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="border border-pure/15 bg-surface-1 p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] text-subtle uppercase">
              <XCircle className="h-4 w-4 text-subtle" />
              Without Verification
            </span>
            <span className="font-mono-tech text-[10px] text-dim uppercase">Blind Merge</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
            <span className="border border-pure/15 bg-midnight px-3 py-2 text-muted">AI Code</span>
            <ArrowRight className="h-3.5 w-3.5 text-dim" />
            <span className="border border-pure/15 bg-midnight px-3 py-2 text-muted">Merge</span>
            <ArrowRight className="h-3.5 w-3.5 text-dim" />
            <span className="border border-gold/70 bg-gold/10 px-3 py-2 text-gold">
              Unexpected Failure
            </span>
          </div>
        </div>

        <div className="border border-gold/50 bg-surface-1 p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] text-gold uppercase">
              <ShieldCheck className="h-4 w-4 text-gold" />
              With Verification
            </span>
            <span className="font-mono-tech text-[10px] text-gold uppercase">Evidence Gate</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px]">
            {[
              "AI Code",
              "Impact Analysis",
              "Risk Detection",
              "Testing",
              "Human Approval",
            ].map((step, i, arr) => (
              <React.Fragment key={step}>
                <span
                  className={`border px-2.5 py-1.5 ${
                    i === arr.length - 1
                      ? "border-gold bg-gold font-semibold text-midnight"
                      : "border-pure/20 bg-midnight text-pure"
                  }`}
                >
                  {step}
                </span>
                {i < arr.length - 1 && <ArrowRight className="h-3 w-3 text-gold" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
