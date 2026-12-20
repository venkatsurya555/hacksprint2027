"use client";

import React from "react";

type BadgeVariant = "gold" | "gold-outline" | "pure" | "muted" | "dashed";

interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  pulse?: boolean;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: "bg-gold text-midnight border-gold font-semibold",
  "gold-outline": "bg-gold/10 text-gold border-gold/50",
  pure: "bg-pure/10 text-pure border-pure/30",
  muted: "bg-surface-2 text-muted border-pure/15",
  dashed: "bg-transparent text-subtle border-pure/25 border-dashed",
};

export function StatusBadge({
  children,
  variant = "muted",
  className = "",
  pulse = false,
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.16em] uppercase whitespace-nowrap ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {pulse && (
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${
            variant === "gold" ? "bg-midnight" : variant === "gold-outline" ? "bg-gold" : "bg-pure"
          } animate-pulse`}
        />
      )}
      {children}
    </span>
  );
}
