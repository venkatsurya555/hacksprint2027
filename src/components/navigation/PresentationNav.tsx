"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X, RotateCcw } from "lucide-react";
import { PRESENTATION_SECTIONS } from "@/data/presentationData";
import { usePresentation } from "@/context/PresentationContext";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function PresentationNav() {
  const { navigateToSection, resetDemoState } = usePresentation();
  const [activeId, setActiveId] = useState<string>("opening");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const desktopTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = PRESENTATION_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Auto-scroll active navigation tab into view smoothly on scroll/key navigation
  useEffect(() => {
    desktopTabRefs.current[activeId]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    mobileTabRefs.current[activeId]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeId]);

  // Keyboard navigation between presentation sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const idx = PRESENTATION_SECTIONS.findIndex((s) => s.id === activeId);
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "j") {
        if (idx < PRESENTATION_SECTIONS.length - 1) {
          e.preventDefault();
          navigateToSection(PRESENTATION_SECTIONS[idx + 1].id);
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "k") {
        if (idx > 0) {
          e.preventDefault();
          navigateToSection(PRESENTATION_SECTIONS[idx - 1].id);
        }
      } else if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      } else if (e.key === "Home") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.key === "End") {
        e.preventDefault();
        navigateToSection("closing");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId, menuOpen, navigateToSection]);

  const handleRestart = () => {
    resetDemoState();
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-pure/10 bg-midnight/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand logo + project name */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex shrink-0 cursor-pointer items-center gap-3 text-left transition-opacity hover:opacity-85"
            aria-label="Go to overview"
          >
            <BrandLogo size={26} />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xs font-semibold tracking-[0.12em] text-pure sm:text-[13px]">
                AI CODE SAFETY
              </span>
              <span className="mt-1 font-mono-tech text-[9px] tracking-[0.2em] text-subtle uppercase">
                &amp; RELIABILITY LAB
              </span>
            </div>
          </button>

          {/* Center (Desktop): Clean project-named section tabs with golden active pill & bottom bar */}
          <nav
            aria-label="Presentation sections"
            className="no-scrollbar hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto px-2 lg:flex"
          >
            {PRESENTATION_SECTIONS.map((sec) => {
              const isActive = sec.id === activeId;
              return (
                <button
                  key={sec.id}
                  ref={(el) => {
                    desktopTabRefs.current[sec.id] = el;
                  }}
                  type="button"
                  onClick={() => navigateToSection(sec.id)}
                  title={`${sec.number} · ${sec.title}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-center font-sans text-[12px] leading-tight font-medium transition-colors ${
                    isActive
                      ? "text-gold"
                      : "text-muted hover:bg-surface-2/80 hover:text-pure"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill-desktop"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-0 rounded-md border border-gold/25 bg-gold/14"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{sec.navLabel}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline-desktop"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Start Demo + Index drawer toggle */}
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5 lg:ml-0">
            <button
              type="button"
              onClick={() => navigateToSection("demo")}
              className="group inline-flex h-9 cursor-pointer items-center gap-2 bg-gold px-3.5 font-mono-tech text-[11px] font-semibold tracking-[0.12em] text-midnight uppercase transition-colors hover:bg-pure sm:px-4"
            >
              <span>Start Demo</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close section index" : "Open section index"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-pure/15 bg-surface-1 text-pure transition-colors hover:border-gold hover:text-gold"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet: Compact scrollable named section tabs bar */}
        <nav
          aria-label="Mobile presentation sections"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-pure/10 bg-midnight/95 px-3 py-1.5 lg:hidden"
        >
          {PRESENTATION_SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <button
                key={sec.id}
                ref={(el) => {
                  mobileTabRefs.current[sec.id] = el;
                }}
                type="button"
                onClick={() => navigateToSection(sec.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative shrink-0 cursor-pointer rounded-md px-3 py-1.5 font-sans text-[12px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "border border-gold/25 bg-gold/14 text-gold"
                    : "text-muted hover:text-pure"
                }`}
              >
                {sec.navLabel}
                {isActive && (
                  <span className="pointer-events-none absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-gold" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Continuous Golden Progress Indicator */}
        <motion.div
          className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gold"
          style={{ scaleX: smoothProgress }}
        />
      </header>

      {/* Slide-out full presentation index */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-midnight/80 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-pure/12 bg-surface-1 pt-28 pb-8 lg:pt-20"
              aria-label="Presentation Index Drawer"
            >
              <div className="border-b border-pure/10 px-6 pb-4">
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-gold uppercase">
                  Presentation Index
                </p>
                <p className="mt-1 text-xs text-subtle">
                  Use arrow keys (↑ ↓) or J / K to step through sections.
                </p>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-4">
                {PRESENTATION_SECTIONS.map((sec) => {
                  const isActive = sec.id === activeId;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        navigateToSection(sec.id);
                        setMenuOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between border-b border-pure/5 px-3 py-3 text-left transition-colors ${
                        isActive
                          ? "bg-gold/10 text-pure"
                          : "text-muted hover:bg-surface-2 hover:text-pure"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono-tech text-xs tabular-nums ${
                            isActive ? "text-gold" : "text-subtle"
                          }`}
                        >
                          {sec.number}
                        </span>
                        <span className="font-display text-sm font-medium">{sec.navLabel}</span>
                      </div>
                      {isActive && <span className="h-1.5 w-1.5 bg-gold" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-pure/10 px-6 pt-5">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 border border-pure/20 font-mono-tech text-[11px] tracking-[0.16em] text-pure uppercase transition-colors hover:border-gold hover:text-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart Presentation
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle right-edge desktop vertical navigator */}
      <aside
        aria-label="Quick section rail"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
      >
        {PRESENTATION_SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => navigateToSection(sec.id)}
              className="group flex cursor-pointer items-center gap-2"
              aria-label={`Section ${sec.number}: ${sec.navLabel}`}
            >
              <span
                className={`font-mono-tech text-[9px] tracking-[0.18em] uppercase transition-opacity ${
                  isActive
                    ? "text-gold opacity-100"
                    : "text-subtle opacity-0 group-hover:opacity-100"
                }`}
              >
                {sec.navLabel}
              </span>
              <span
                className={`block transition-all ${
                  isActive ? "h-0.5 w-6 bg-gold" : "h-0.5 w-2.5 bg-pure/25 group-hover:w-4 group-hover:bg-pure"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
