"use client";

import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Custom geometric verification mark representing an AST node passing through
 * an active red-orange verification gate. Strictly uses #050505, #FDFBD4, #FF4D00.
 */
export function BrandLogo({ className = "", size = 28 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="30" height="30" stroke="#FDFBD4" strokeOpacity="0.22" />
      <path d="M8 22V10L16 6L24 10V22L16 26L8 22Z" stroke="#FDFBD4" strokeWidth="1.5" />
      <path d="M12 16.5L15 19.5L20.5 13" stroke="#FF4D00" strokeWidth="2" strokeLinecap="square" />
      <rect x="15" y="1" width="2" height="4" fill="#FF4D00" />
      <rect x="15" y="27" width="2" height="4" fill="#FF4D00" />
    </svg>
  );
}
