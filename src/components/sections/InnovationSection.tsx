"use client";

import React, { useState } from "react";
import { SectionShell } from "@/components/ui/SectionShell";
import { INNOVATION_PILLARS } from "@/data/presentationData";
import { DependencyFlowGraph } from "@/components/visuals/DependencyFlowGraph";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function InnovationSection() {
  const [activeKey, setActiveKey] = useState<"A" | "B" | "C" | "D" | "E">("A");
  const activePillar =
    INNOVATION_PILLARS.find((p) => p.key === activeKey) ?? INNOVATION_PILLARS[0];
  const [focusedNodeId, setFocusedNodeId] = useState<string>(
    activePillar.focusNodeId ?? "password_reset"
  );

  const handleSelectPillar = (key: "A" | "B" | "C" | "D" | "E") => {
    setActiveKey(key);
    const next = INNOVATION_PILLARS.find((p) => p.key === key);
    if (next?.focusNodeId) setFocusedNodeId(next.focusNodeId);
  };

  return (
    <SectionShell
      id="innovation"
      number="05"
      eyebrow="Core Innovation"
      headline={
        <>
          WE DON&apos;T JUST CHECK CODE.
          <br />
          <span className="text-gold">WE VERIFY ITS IMPACT.</span>
        </>
      }
      subheadline="Traditional linters scan lines in isolation. Our architecture connects diff analysis, dependency graphs, adaptive test selection, failure learning, and risk-gated approval."
      rightHeaderSlot={<StatusBadge variant="gold-outline">Interactive Graph Below</StatusBadge>}
    >
      {/* Five differentiating capability cards A–E */}
      <div className="mb-10 grid grid-cols-1 gap-px border border-pure/12 bg-pure/12 sm:grid-cols-2 lg:grid-cols-5">
        {INNOVATION_PILLARS.map((pillar) => {
          const isActive = pillar.key === activeKey;
          return (
            <button
              key={pillar.key}
              type="button"
              onClick={() => handleSelectPillar(pillar.key)}
              className={`group flex cursor-pointer flex-col justify-between p-5 text-left transition-colors ${
                pillar.key === "E" ? "sm:col-span-2 lg:col-span-1" : ""
              } ${isActive ? "bg-surface-2" : "bg-midnight hover:bg-surface-1"}`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center border font-mono-tech text-xs font-semibold ${
                      isActive
                        ? "border-gold bg-gold text-midnight"
                        : "border-pure/20 text-gold"
                    }`}
                  >
                    {pillar.key}
                  </span>
                  {isActive && <span className="h-1.5 w-1.5 bg-gold" />}
                </div>
                <h3 className="font-display text-sm leading-snug font-semibold text-pure">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{pillar.headline}</p>
              </div>
              <p className="mt-4 border-t border-pure/10 pt-3 font-mono-tech text-[9px] tracking-[0.12em] text-subtle uppercase">
                {pillar.metricLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Focused active pillar brief */}
      <div className="mb-8 flex flex-col gap-4 border-l-2 border-gold bg-surface-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="max-w-3xl">
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-gold uppercase">
            Differentiator {activePillar.key} · {activePillar.title}
          </span>
          <p className="mt-1.5 text-sm leading-relaxed text-pure/95">
            {activePillar.description}
          </p>
        </div>
        <div className="shrink-0 font-mono-tech text-[10px] text-subtle">
          Focused node: <span className="text-gold">{focusedNodeId}</span>
        </div>
      </div>

      {/* Live interactive React Flow dependency graph */}
      <DependencyFlowGraph
        externalSelectedId={focusedNodeId}
        onSelectNode={setFocusedNodeId}
      />
    </SectionShell>
  );
}
