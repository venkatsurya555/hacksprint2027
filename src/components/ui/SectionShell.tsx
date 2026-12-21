"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionShellProps {
  id: string;
  number: string;
  eyebrow: string;
  headline: React.ReactNode;
  subheadline?: string;
  children: React.ReactNode;
  className?: string;
  showTopBorder?: boolean;
  rightHeaderSlot?: React.ReactNode;
}

export function SectionShell({
  id,
  number,
  eyebrow,
  headline,
  subheadline,
  children,
  className = "",
  showTopBorder = true,
  rightHeaderSlot,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-section-id={id}
      className={`relative scroll-mt-16 py-24 md:py-32 ${
        showTopBorder ? "border-t border-pure/10" : ""
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-4xl">
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.22em] uppercase">
              <span className="inline-flex h-5 items-center border border-gold/50 bg-gold/10 px-2 text-gold tabular-nums">
                {number}
              </span>
              <span className="text-subtle">{eyebrow}</span>
              <span className="hidden h-px w-12 bg-pure/15 sm:inline-block" />
            </div>
            <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.03em] text-pure sm:text-4xl md:text-5xl lg:text-[54px]">
              {headline}
            </h2>
            {subheadline && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {subheadline}
              </p>
            )}
          </div>
          {rightHeaderSlot && <div className="shrink-0">{rightHeaderSlot}</div>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
