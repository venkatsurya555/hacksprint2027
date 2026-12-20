"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ROADMAP_PHASES } from "@/data/presentationData";

export function RoadmapSection() {
  const [openPhase, setOpenPhase] = useState<string>("PHASE 01");

  return (
    <SectionShell
      id="roadmap"
      number="10"
      eyebrow="Future Roadmap"
      headline={
        <>
          THE NEXT LAYER OF
          <br />
          <span className="text-gold">SOFTWARE RELIABILITY.</span>
        </>
      }
      subheadline="All four phases below represent planned engineering milestones designed to evolve this prototype into a production-ready verification platform."
      rightHeaderSlot={<StatusBadge variant="dashed">Planned Phases · Not Completed</StatusBadge>}
    >
      {/* Visual 4-phase progression strip */}
      <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-4">
        {ROADMAP_PHASES.map((item, idx) => {
          const isOpen = openPhase === item.phase;
          return (
            <div
              key={item.phase}
              className={`relative flex flex-col border transition-colors ${
                isOpen
                  ? "border-gold bg-surface-1"
                  : "border-pure/15 bg-midnight hover:border-pure/35"
              }`}
            >
              {/* Top connector bar */}
              <div className="flex items-center justify-between border-b border-pure/10 px-5 py-3">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                  {item.phase}
                </span>
                <StatusBadge variant="dashed">{item.statusLabel}</StatusBadge>
              </div>

              <button
                type="button"
                onClick={() => setOpenPhase(isOpen ? "" : item.phase)}
                className="flex flex-1 cursor-pointer flex-col justify-between p-5 text-left"
              >
                <div>
                  <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
                    {item.horizon}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-pure">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-pure/10 pt-3 font-mono-tech text-[10px] text-subtle uppercase">
                  <span>{isOpen ? "Hide scope" : "View deliverables"}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-gold transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-pure/10 bg-midnight"
                  >
                    <div className="space-y-4 p-5">
                      <div>
                        <p className="mb-2 font-mono-tech text-[9px] tracking-[0.16em] text-gold uppercase">
                          Planned Deliverables
                        </p>
                        <ul className="space-y-1.5">
                          {item.deliverables.map((del) => (
                            <li key={del} className="flex items-start gap-2 text-xs text-pure/90">
                              <span className="mt-1.5 h-1 w-1 shrink-0 bg-gold" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-pure/10 pt-3">
                        <p className="font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
                          Validation Goal
                        </p>
                        <p className="mt-1 text-xs text-muted">{item.validationGoal}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step progress bar */}
              <div className="h-[2px] w-full bg-pure/10">
                <div
                  className="h-full bg-gold"
                  style={{ width: `${((idx + 1) / ROADMAP_PHASES.length) * 100}%`, opacity: isOpen ? 1 : 0.3 }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
