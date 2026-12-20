"use client";

import React from "react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { IMPACT_BENEFITS, EVALUATION_METRICS } from "@/data/presentationData";
import { ImpactCharts } from "@/components/visuals/ImpactCharts";

export function ImpactSection() {
  return (
    <SectionShell
      id="impact"
      number="09"
      eyebrow="Expected Impact"
      headline={
        <>
          MAKE AI-ASSISTED DEVELOPMENT
          <br />
          <span className="text-gold">MORE TRUSTWORTHY.</span>
        </>
      }
      subheadline="Rather than claiming unmeasured benchmark percentages, this presentation clearly labels illustrative visuals and defines how real-world effectiveness will be evaluated."
      rightHeaderSlot={<StatusBadge variant="dashed">Illustrative Metrics Only</StatusBadge>}
    >
      {/* 6 Expected Benefits */}
      <div className="mb-10 grid grid-cols-1 gap-px border border-pure/12 bg-pure/12 sm:grid-cols-2 lg:grid-cols-3">
        {IMPACT_BENEFITS.map((benefit) => (
          <div
            key={benefit.number}
            className="bg-midnight p-6 transition-colors hover:bg-surface-1"
          >
            <span className="font-mono-tech text-[11px] text-gold tabular-nums">
              {benefit.number}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-pure">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.desc}</p>
          </div>
        ))}
      </div>

      {/* Illustrative Recharts visualizations */}
      <div className="mb-10">
        <ImpactCharts />
      </div>

      {/* Evaluation Methodology */}
      <div className="border border-pure/15 bg-surface-1">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pure/10 bg-midnight px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-gold uppercase">
              Evaluation Framework
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-pure">
              How Actual Effectiveness Will Be Measured
            </h3>
          </div>
          <span className="font-mono-tech text-[10px] text-subtle uppercase">
            5 Core Engineering Metrics
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-pure/10 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {EVALUATION_METRICS.map((metric) => (
            <div key={metric.name} className="flex flex-col justify-between p-5">
              <div>
                <h4 className="font-display text-sm leading-snug font-semibold text-pure">
                  {metric.name}
                </h4>
                <p className="mt-2 border-l border-gold/60 pl-2.5 font-mono-tech text-[10px] text-gold">
                  {metric.formula}
                </p>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted">{metric.purpose}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
