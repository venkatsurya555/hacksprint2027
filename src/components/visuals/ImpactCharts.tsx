"use client";

import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const TEST_SCOPE_DATA = [
  { scenario: "Docs Edit", fullSuite: 186, adaptive: 4 },
  { scenario: "UI Tweaks", fullSuite: 186, adaptive: 12 },
  { scenario: "API Route", fullSuite: 186, adaptive: 26 },
  { scenario: "Auth Reset", fullSuite: 186, adaptive: 14 },
  { scenario: "DB Schema", fullSuite: 186, adaptive: 48 },
];

const SIGNAL_COVERAGE_DATA = [
  { signal: "Diff Only", coverage: 28 },
  { signal: "+ AST Graph", coverage: 54 },
  { signal: "+ Risk Rules", coverage: 72 },
  { signal: "+ Adaptive Tests", coverage: 88 },
  { signal: "+ Human Gate", coverage: 96 },
];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number; color?: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-gold/60 bg-midnight px-3 py-2 font-mono-tech text-[11px]">
      <p className="mb-1 text-gold uppercase">{label}</p>
      {payload.map((entry, idx) => (
        <p key={idx} className="text-pure">
          {entry.name}: <span className="tabular-nums">{entry.value}</span>
        </p>
      ))}
      <p className="mt-1 text-[9px] text-dim">Illustrative only</p>
    </div>
  );
}

export function ImpactCharts() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Chart 1: Adaptive vs Full Suite Scope (Illustrative) */}
      <div className="border border-pure/15 bg-surface-1 p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
              Illustrative Example · Test Scope
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-pure">
              Full Suite vs Adaptive Selection
            </h3>
          </div>
          <span className="border border-dashed border-pure/25 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-subtle uppercase">
            Not Measured Data
          </span>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={TEST_SCOPE_DATA}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid stroke="rgba(255,240,220,0.12)" vertical={false} />
              <XAxis
                dataKey="scenario"
                tick={{ fill: "#E4C8B4", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                axisLine={{ stroke: "rgba(255,240,220,0.24)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#CCA28D", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,240,220,0.06)" }} />
              <Bar dataKey="fullSuite" name="Full Suite Tests" fill="rgba(255,240,220,0.24)" />
              <Bar dataKey="adaptive" name="Adaptive Subset" fill="#FFF0DC" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-pure/10 pt-3 font-mono-tech text-[10px] text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-pure/20" /> Full Suite Baseline (186 tests)
          </span>
          <span className="inline-flex items-center gap-1.5 text-gold">
            <span className="h-2.5 w-2.5 bg-gold" /> Illustrative Targeted Subset
          </span>
        </div>
      </div>

      {/* Chart 2: Verification Layer Signal Depth (Illustrative Concept) */}
      <div className="border border-pure/15 bg-surface-1 p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
              Illustrative Framework · Signal Layers
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-pure">
              Conceptual Verification Depth
            </h3>
          </div>
          <span className="border border-dashed border-pure/25 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-subtle uppercase">
            Illustrative Index
          </span>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={SIGNAL_COVERAGE_DATA}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid stroke="rgba(255,240,220,0.12)" vertical={false} />
              <XAxis
                dataKey="signal"
                tick={{ fill: "#E4C8B4", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                axisLine={{ stroke: "rgba(255,240,220,0.24)" }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#CCA28D", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,240,220,0.06)" }} />
              <Bar dataKey="coverage" name="Illustrative Signal Index">
                {SIGNAL_COVERAGE_DATA.map((entry, idx) => (
                  <Cell
                    key={entry.signal}
                    fill={idx >= 3 ? "#FFF0DC" : idx === 2 ? "rgba(255,240,220,0.62)" : "rgba(255,240,220,0.28)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 border-t border-pure/10 pt-3 font-mono-tech text-[10px] text-dim">
          Conceptual progression only — actual platform effectiveness will be measured using the evaluation metrics below.
        </div>
      </div>
    </div>
  );
}
