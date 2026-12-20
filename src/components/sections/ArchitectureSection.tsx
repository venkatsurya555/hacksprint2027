"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ARCHITECTURE_NODES } from "@/data/presentationData";

const LAYERS: {
  id: "PRESENTATION" | "ORCHESTRATION" | "INTELLIGENCE" | "EXECUTION" | "STORAGE";
  label: string;
}[] = [
  { id: "PRESENTATION", label: "01 · Frontend" },
  { id: "ORCHESTRATION", label: "02 · API & Repo" },
  { id: "INTELLIGENCE", label: "03 · Analysis & AI" },
  { id: "EXECUTION", label: "04 · Test & Sandbox" },
  { id: "STORAGE", label: "05 · Storage" },
];

export function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState<string>("backend");
  const selected =
    ARCHITECTURE_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_NODES[1];

  return (
    <SectionShell
      id="architecture"
      number="08"
      eyebrow="Technology Architecture"
      headline={
        <>
          BUILT FOR REAL SOFTWARE
          <br />
          <span className="text-gold">ENGINEERING WORKFLOWS.</span>
        </>
      }
      subheadline="A modular verification architecture designed to integrate cleanly with existing repositories, test suites, security scanners, and isolated execution sandboxes. Click any component to inspect its role and integration status."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive layered architecture diagram */}
        <div className="space-y-4 border border-pure/15 bg-surface-1 p-5 sm:p-6 lg:col-span-8">
          {LAYERS.map((layer, lIdx) => {
            const nodes = ARCHITECTURE_NODES.filter((n) => n.layer === layer.id);
            return (
              <div key={layer.id}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-subtle uppercase">
                    {layer.label}
                  </span>
                  <span className="h-px flex-1 bg-pure/10 ml-4" />
                </div>

                <div
                  className={`grid grid-cols-1 gap-2.5 ${
                    nodes.length === 1
                      ? "sm:grid-cols-1"
                      : nodes.length === 2
                      ? "sm:grid-cols-2"
                      : "sm:grid-cols-3"
                  }`}
                >
                  {nodes.map((node) => {
                    const isSelected = node.id === selected.id;
                    const isLinked =
                      selected.connectsTo.includes(node.id) ||
                      node.connectsTo.includes(selected.id);

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        className={`cursor-pointer border p-3.5 text-left transition-all duration-200 ${
                          isSelected
                            ? "border-gold bg-gold/12"
                            : isLinked
                            ? "border-pure/45 bg-surface-2"
                            : "border-pure/12 bg-midnight hover:border-pure/30"
                        }`}
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[9px] tracking-[0.12em] text-gold uppercase">
                            {node.status === "UI PROTOTYPE"
                              ? "PROTOTYPE"
                              : node.status === "SIMULATED IN DEMO"
                              ? "SIMULATED"
                              : "PLANNED"}
                          </span>
                          {(isSelected || isLinked) && (
                            <span
                              className={`h-1.5 w-1.5 ${
                                isSelected ? "bg-gold" : "bg-pure/60"
                              }`}
                            />
                          )}
                        </div>
                        <p className="font-display text-sm font-semibold text-pure">
                          {node.name}
                        </p>
                        <p className="mt-1 font-mono-tech text-[10px] text-muted">
                          {node.techStack}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {lIdx < LAYERS.length - 1 && (
                  <div className="flex justify-center py-1.5">
                    <span className="h-3 w-px bg-gold/40" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Component detail panel */}
        <div className="flex flex-col justify-between border border-pure/15 bg-midnight p-6 lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-subtle uppercase">
                  {selected.layer}
                </span>
                <StatusBadge
                  variant={
                    selected.status === "UI PROTOTYPE"
                      ? "gold"
                      : selected.status === "SIMULATED IN DEMO"
                      ? "gold-outline"
                      : "dashed"
                  }
                >
                  {selected.status}
                </StatusBadge>
              </div>

              <h3 className="font-display text-2xl font-semibold text-pure">
                {selected.name}
              </h3>
              <p className="mt-1.5 font-mono-tech text-xs text-gold">
                {selected.techStack}
              </p>

              <div className="mt-6 space-y-5">
                <div className="border-l-2 border-gold pl-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-gold uppercase">
                    System Role
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-pure/90">
                    {selected.role}
                  </p>
                </div>

                <div className="border-l-2 border-pure/25 pl-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-subtle uppercase">
                    How It Communicates
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {selected.communication}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-pure/10 pt-4">
                <p className="mb-2.5 font-mono-tech text-[10px] tracking-[0.16em] text-subtle uppercase">
                  Connected Components
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.connectsTo.map((cid) => {
                    const target = ARCHITECTURE_NODES.find((n) => n.id === cid);
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setSelectedId(cid)}
                        className="inline-flex cursor-pointer items-center gap-1 border border-pure/20 bg-surface-1 px-2.5 py-1 font-mono-tech text-[10px] text-pure transition-colors hover:border-gold hover:text-gold"
                      >
                        <ArrowRight className="h-3 w-3 text-gold" />
                        {target?.name ?? cid}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 border-t border-pure/10 pt-4 font-mono-tech text-[10px] leading-relaxed text-dim">
            Honesty note: Only this interactive presentation frontend is running live. Backend APIs, Docker sandboxes, scanners, and GitHub webhooks are planned integrations.
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
