"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  GitBranch,
  AlertTriangle,
  Check,
  Terminal,
  FileCode2,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DependencyFlowGraph } from "@/components/visuals/DependencyFlowGraph";
import {
  DEMO_STAGES,
  DEMO_DIFF_LINES,
  DEMO_RISK_FINDINGS,
  DEMO_SELECTED_TESTS,
  GENERATED_REGRESSION_TEST,
} from "@/data/presentationData";
import { usePresentation, type HumanDecision } from "@/context/PresentationContext";

export function LiveDemoSection() {
  const {
    demoStage,
    setDemoStage,
    testsExecuted,
    setTestsExecuted,
    regressionGenerated,
    setRegressionGenerated,
    regressionApplied,
    setRegressionApplied,
    decision,
    setDecision,
    decisionNote,
    setDecisionNote,
    generatePassport,
    resetDemoState,
    navigateToSection,
  } = usePresentation();

  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [testProgress, setTestProgress] = useState<number>(0);
  const [executedCount, setExecutedCount] = useState<number>(0);
  const autoTimerRef = useRef<number | null>(null);

  // Clean up auto-play timer on unmount
  useEffect(() => {
    return () => {
      if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
    };
  }, []);

  // Auto-run simulation progression across the 10 stages
  useEffect(() => {
    if (!isAutoPlaying) return;
    if (demoStage >= 10) {
      setIsAutoPlaying(false);
      return;
    }

    const delay = demoStage === 7 ? 2000 : 1500;
    autoTimerRef.current = window.setTimeout(() => {
      const next = demoStage + 1;
      setDemoStage(next);
      if (next >= 7) setTestsExecuted(true);
      if (next >= 9) setRegressionGenerated(true);
    }, delay);

    return () => {
      if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
    };
  }, [isAutoPlaying, demoStage, setDemoStage, setTestsExecuted, setRegressionGenerated]);

  // Animate test execution bar when visiting stage 7
  useEffect(() => {
    if (demoStage !== 7) {
      if (testsExecuted) {
        setTestProgress(100);
        setExecutedCount(DEMO_SELECTED_TESTS.length);
      }
      return;
    }

    setTestProgress(0);
    setExecutedCount(0);
    let step = 0;
    const total = DEMO_SELECTED_TESTS.length;
    const interval = window.setInterval(() => {
      step += 1;
      setExecutedCount(step);
      setTestProgress(Math.round((step / total) * 100));
      if (step >= total) {
        window.clearInterval(interval);
        setTestsExecuted(true);
      }
    }, 170);

    return () => window.clearInterval(interval);
  }, [demoStage, regressionApplied, testsExecuted, setTestsExecuted]);

  const handleStageSelect = (id: number) => {
    setIsAutoPlaying(false);
    setDemoStage(id);
    if (id >= 7) setTestsExecuted(true);
    if (id >= 9) setRegressionGenerated(true);
  };

  const handleRunFullSimulation = () => {
    if (demoStage >= 10) {
      resetDemoState();
      setTestProgress(0);
      setExecutedCount(0);
    }
    setIsAutoPlaying(true);
  };

  const handleReset = () => {
    setIsAutoPlaying(false);
    setTestProgress(0);
    setExecutedCount(0);
    resetDemoState();
  };

  const handleRunTestsNow = () => {
    setDemoStage(7);
    setTestsExecuted(false);
    setTestProgress(0);
    setExecutedCount(0);
  };

  const handleGenerateRegression = () => {
    setRegressionGenerated(true);
    setDemoStage(9);
  };

  const handleApplyFixAndRerun = () => {
    setRegressionGenerated(true);
    setRegressionApplied(true);
    setTestsExecuted(true);
    setTestProgress(100);
    setExecutedCount(DEMO_SELECTED_TESTS.length);
  };

  const handleOpenPassport = () => {
    generatePassport();
    navigateToSection("passport");
  };

  const currentStage = DEMO_STAGES[demoStage - 1] ?? DEMO_STAGES[0];
  const failedTestsCount = regressionApplied ? 0 : 1;
  const passedTestsCount = DEMO_SELECTED_TESTS.length - failedTestsCount;

  const decisionOptions: { id: HumanDecision; label: string; desc: string }[] = [
    {
      id: "CHANGES_REQUESTED",
      label: "Request Changes",
      desc: "Block merge & attach TTL regression trace",
    },
    {
      id: "APPROVED_WITH_NOTES",
      label: "Approve With Notes",
      desc: "Record sign-off after review verification",
    },
    {
      id: "REJECTED",
      label: "Reject Change",
      desc: "Discard AI patch pending manual rewrite",
    },
  ];

  return (
    <SectionShell
      id="demo"
      number="06"
      eyebrow="Interactive Live Demonstration"
      headline={
        <>
          WATCH VERIFICATION
          <br />
          <span className="text-gold">IN ACTION.</span>
        </>
      }
      subheadline="Scenario: A developer uses an AI coding assistant to implement a password reset feature. Step through every verification stage below—changes here feed directly into the Change Passport."
      rightHeaderSlot={
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge variant="gold-outline" pulse>
            Simulated Execution Environment
          </StatusBadge>
        </div>
      }
    >
      {/* Transparency banner */}
      <div className="mb-6 flex flex-col gap-2 border border-gold/35 bg-gold/5 px-4 py-3 text-xs text-pure/90 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 text-gold" />
          <span>
            <strong className="text-gold">Transparent Simulation:</strong> Uses sample repository data and simulated pytest/scanner results. No live GitHub repository or external API credentials are required.
          </span>
        </div>
        <span className="shrink-0 font-mono-tech text-[10px] tracking-[0.14em] text-subtle uppercase">
          Ready for real FastAPI integration
        </span>
      </div>

      {/* Main Developer Verification Dashboard Frame */}
      <div className="border border-pure/18 bg-surface-1">
        {/* Dashboard Top Status Bar */}
        <div className="flex flex-col gap-4 border-b border-pure/12 bg-midnight px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex items-center gap-2 font-mono-tech text-xs text-pure">
              <GitBranch className="h-4 w-4 text-gold" />
              <span className="font-semibold">acme-fintech/identity-core</span>
            </div>
            <div className="font-mono-tech text-[11px] text-subtle">
              Branch: <span className="text-pure">feat/ai-password-reset</span>
            </div>
            <div className="font-mono-tech text-[11px] text-subtle">
              Change: <span className="text-gold">9c4f21a · password reset</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={
                isAutoPlaying ? () => setIsAutoPlaying(false) : handleRunFullSimulation
              }
              className="inline-flex h-9 cursor-pointer items-center gap-2 bg-gold px-4 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-midnight uppercase transition-colors hover:bg-pure"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  Pause Simulation
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {demoStage >= 10 ? "Replay Full Demo" : "Run Full Simulation"}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-pure/20 bg-surface-1 px-3 font-mono-tech text-[10px] tracking-[0.14em] text-pure uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 divide-x divide-y divide-pure/10 border-b border-pure/12 bg-surface-1 sm:grid-cols-4 sm:divide-y-0">
          <div className="px-4 py-3.5 sm:px-5">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Modified / Impacted
            </p>
            <p className="mt-1 font-mono-tech text-sm font-semibold text-pure tabular-nums">
              4 files <span className="text-gold">/ +4 linked</span>
            </p>
          </div>
          <div className="px-4 py-3.5 sm:px-5">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Risk Assessment
            </p>
            <p className="mt-1 font-mono-tech text-sm font-semibold text-gold tabular-nums">
              {regressionApplied ? "2 medium left" : "2 high · 2 medium"}
            </p>
          </div>
          <div className="px-4 py-3.5 sm:px-5">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Adaptive Tests
            </p>
            <p className="mt-1 font-mono-tech text-sm font-semibold text-pure tabular-nums">
              {testsExecuted
                ? `${passedTestsCount} pass · ${failedTestsCount} fail`
                : "14 selected / 186"}
            </p>
          </div>
          <div className="px-4 py-3.5 sm:px-5">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Verification Status
            </p>
            <p className="mt-1 font-mono-tech text-xs font-semibold tracking-[0.08em] text-gold uppercase">
              {decision === "PENDING"
                ? regressionApplied
                  ? "RE-VERIFIED (PENDING GATE)"
                  : testsExecuted
                  ? "FAILURE CAUGHT"
                  : "IN PROGRESS"
                : decision.replace(/_/g, " ")}
            </p>
          </div>
        </div>

        {/* 10-Stage Interactive Horizontal Stepper */}
        <div className="overflow-x-auto border-b border-pure/10 bg-midnight px-3 py-3 sm:px-5">
          <div className="flex min-w-max items-center gap-1.5">
            {DEMO_STAGES.map((stage) => {
              const isActive = stage.id === demoStage;
              const isDone = stage.id < demoStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageSelect(stage.id)}
                  className={`cursor-pointer border px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "border-gold bg-gold font-semibold text-midnight"
                      : isDone
                      ? "border-pure/30 bg-surface-2 text-pure hover:border-gold"
                      : "border-pure/12 bg-surface-1 text-subtle hover:border-pure/30 hover:text-pure"
                  }`}
                >
                  {stage.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Active Workspace */}
        <div className="min-h-[440px] p-5 sm:p-7">
          {/* Active stage header */}
          <div className="mb-6 flex flex-col gap-3 border-b border-pure/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-gold uppercase">
                Stage {String(currentStage.id).padStart(2, "0")} / 10
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-pure sm:text-2xl">
                {currentStage.title}
              </h3>
              <p className="mt-1 text-xs text-muted">{currentStage.caption}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStageSelect(Math.max(1, demoStage - 1))}
                disabled={demoStage === 1}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-pure/20 text-pure hover:border-gold hover:text-gold disabled:opacity-30"
                aria-label="Previous demo stage"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStageSelect(Math.min(10, demoStage + 1))}
                disabled={demoStage === 10}
                className="inline-flex h-8 cursor-pointer items-center gap-1 border border-pure/20 px-3 font-mono-tech text-[10px] text-pure uppercase hover:border-gold hover:text-gold disabled:opacity-30"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${demoStage}-${regressionApplied}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* STAGE 1: CONNECT SAMPLE REPOSITORY */}
              {demoStage === 1 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="border border-pure/12 bg-midnight p-5 lg:col-span-7">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-pure">
                        repository-manifest.yml
                      </span>
                      <StatusBadge variant="pure">Connected (Sample)</StatusBadge>
                    </div>
                    <div className="space-y-2.5 font-mono-tech text-xs text-muted">
                      <p><span className="text-subtle">repository:</span> <span className="text-pure">acme-fintech/identity-core</span></p>
                      <p><span className="text-subtle">base_branch:</span> <span className="text-pure">main</span></p>
                      <p><span className="text-subtle">pull_request:</span> <span className="text-gold">#419 — Implement AI-assisted password reset</span></p>
                      <p><span className="text-subtle">indexed_modules:</span> <span className="text-pure">42 Python modules (sample)</span></p>
                      <p><span className="text-subtle">test_suite:</span> <span className="text-pure">186 pytest tests indexed (illustrative)</span></p>
                      <p><span className="text-subtle">critical_zones:</span> <span className="text-gold">auth/*, billing/*, db/models/*</span></p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between border border-pure/12 bg-surface-2 p-5 lg:col-span-5">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                        What Happens Here
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-pure/90">
                        A read-only webhook attaches this sample pull request before merge. Critical security directories are pre-tagged so auth and billing changes trigger elevated verification.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStageSelect(2)}
                      className="mt-6 inline-flex h-10 w-fit cursor-pointer items-center gap-2 bg-gold px-4 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-midnight uppercase hover:bg-pure"
                    >
                      Inspect AI Code Change <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STAGE 2: PASSWORD RESET CODE DIFF */}
              {demoStage === 2 && (
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-pure">
                      <FileCode2 className="h-4 w-4 text-gold" /> auth/password_reset.py
                    </span>
                    <span className="font-mono-tech text-[10px] text-subtle">
                      2 risky edits highlighted in golden yellow
                    </span>
                  </div>
                  <div className="overflow-x-auto border border-pure/15 bg-midnight font-mono-tech text-[12px]">
                    {DEMO_DIFF_LINES.map((line) => (
                      <div key={`${line.lineNo}-${line.type}`}>
                        <div
                          className={`flex min-w-[620px] items-start gap-4 px-4 py-1 ${
                            line.type === "add"
                              ? "border-l-2 border-gold bg-gold/10 text-pure"
                              : line.type === "del"
                              ? "border-l-2 border-pure/25 bg-surface-1 text-subtle"
                              : "border-l-2 border-transparent text-muted"
                          }`}
                        >
                          <span className="w-6 shrink-0 text-right text-dim tabular-nums">
                            {line.lineNo}
                          </span>
                          <span className="w-3 shrink-0 text-gold">
                            {line.type === "add" ? "+" : line.type === "del" ? "-" : " "}
                          </span>
                          <pre className="whitespace-pre">{line.code}</pre>
                        </div>
                        {line.annotation && (
                          <div className="border-y border-gold/40 bg-gold/15 px-14 py-1.5 font-mono-tech text-[10px] tracking-[0.08em] text-gold">
                            ⚠ {line.annotation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STAGE 3: AFFECTED FILES */}
              {demoStage === 3 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="border border-pure/15 bg-midnight p-5">
                    <p className="mb-4 font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                      Directly Modified Files (4)
                    </p>
                    <div className="space-y-2.5">
                      {[
                        { path: "auth/password_reset.py", stat: "+42 / -11", zone: "AUTH CORE" },
                        { path: "auth/tokens.py", stat: "+14 / -9", zone: "CRYPTO" },
                        { path: "api/routes/auth.py", stat: "+28 / -4", zone: "HTTP API" },
                        { path: "db/models/user.py", stat: "+6 / -0", zone: "DB SCHEMA" },
                      ].map((f) => (
                        <div
                          key={f.path}
                          className="flex items-center justify-between border border-gold/40 bg-gold/5 px-3.5 py-2.5 font-mono-tech text-xs"
                        >
                          <div>
                            <p className="text-pure">{f.path}</p>
                            <p className="mt-0.5 text-[9px] tracking-[0.14em] text-subtle">
                              {f.zone}
                            </p>
                          </div>
                          <span className="text-gold tabular-nums">{f.stat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border border-pure/15 bg-midnight p-5">
                    <p className="mb-4 font-mono-tech text-[10px] tracking-[0.18em] text-pure uppercase">
                      Downstream Impacted Modules (4)
                    </p>
                    <div className="space-y-2.5">
                      {[
                        { path: "auth/sessions.py", why: "Expects session revocation after reset" },
                        { path: "billing/access_guard.py", why: "Checks token freshness before payouts" },
                        { path: "workers/reset_mailer.py", why: "Dispatches emails queued by reset route" },
                        { path: "telemetry/audit_log.py", why: "Consumes reset event schema" },
                      ].map((m) => (
                        <div
                          key={m.path}
                          className="border border-pure/12 bg-surface-1 px-3.5 py-2.5"
                        >
                          <p className="font-mono-tech text-xs text-pure">{m.path}</p>
                          <p className="mt-1 text-xs text-muted">{m.why}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 4: INTERACTIVE DEPENDENCY GRAPH */}
              {demoStage === 4 && <DependencyFlowGraph compact />}

              {/* STAGE 5: RISK & SECURITY ANALYSIS */}
              {demoStage === 5 && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {DEMO_RISK_FINDINGS.map((finding) => (
                    <div
                      key={finding.id}
                      className={`border p-5 ${
                        finding.severity === "HIGH"
                          ? "border-gold/70 bg-gold/5"
                          : "border-pure/15 bg-midnight"
                      }`}
                    >
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-subtle">
                          <ShieldAlert className="h-3.5 w-3.5 text-gold" />
                          {finding.tool}
                        </span>
                        <StatusBadge
                          variant={finding.severity === "HIGH" ? "gold" : "gold-outline"}
                        >
                          {finding.severity}
                        </StatusBadge>
                      </div>
                      <h4 className="font-display text-base font-semibold text-pure">
                        {finding.title}
                      </h4>
                      <p className="mt-1 font-mono-tech text-[11px] text-gold">
                        {finding.file}:{finding.line}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted">
                        {finding.detail}
                      </p>
                      <p className="mt-3 border-t border-pure/10 pt-2.5 text-xs text-pure/90">
                        <span className="font-mono-tech text-[10px] tracking-[0.12em] text-subtle uppercase">
                          Fix:{" "}
                        </span>
                        {finding.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* STAGE 6: ADAPTIVE TEST SELECTION */}
              {demoStage === 6 && (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-pure/12 bg-midnight px-4 py-3">
                    <span className="font-mono-tech text-xs text-pure">
                      Adaptive selector picked <strong className="text-gold">14 targeted checks</strong> from 186 total repository tests (showing 8 representative checks below).
                    </span>
                    <button
                      type="button"
                      onClick={handleRunTestsNow}
                      className="inline-flex h-8 cursor-pointer items-center gap-1.5 bg-gold px-3 font-mono-tech text-[10px] font-semibold text-midnight uppercase hover:bg-pure"
                    >
                      <Play className="h-3 w-3 fill-current" /> Execute Selected Tests
                    </button>
                  </div>
                  <div className="overflow-x-auto border border-pure/12">
                    <table className="w-full min-w-[600px] border-collapse text-left font-mono-tech text-xs">
                      <thead>
                        <tr className="border-b border-pure/15 bg-midnight text-[10px] tracking-[0.14em] text-subtle uppercase">
                          <th className="px-4 py-3">Test Case</th>
                          <th className="px-4 py-3">Module</th>
                          <th className="px-4 py-3">Selection Reason</th>
                          <th className="px-4 py-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-pure/10">
                        {DEMO_SELECTED_TESTS.map((t) => (
                          <tr key={t.id} className="bg-surface-1 hover:bg-surface-2">
                            <td className="px-4 py-2.5 text-pure">{t.name}</td>
                            <td className="px-4 py-2.5 text-muted">{t.module}</td>
                            <td className="px-4 py-2.5 text-subtle">{t.reason}</td>
                            <td className="px-4 py-2.5 text-right text-gold">QUEUED</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* STAGE 7: AUTOMATED TEST EXECUTION */}
              {demoStage === 7 && (
                <div className="space-y-4">
                  <div className="border border-pure/15 bg-midnight p-5">
                    <div className="mb-3 flex items-center justify-between font-mono-tech text-xs">
                      <span className="inline-flex items-center gap-2 text-pure">
                        <Terminal className="h-4 w-4 text-gold" />
                        pytest -q --adaptive-scope [SIMULATED RUN]
                      </span>
                      <span className="text-gold tabular-nums">{testProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-pure/10">
                      <div
                        className="h-full bg-gold transition-all duration-150"
                        style={{ width: `${testProgress}%` }}
                      />
                    </div>
                    <div className="mt-4 max-h-[260px] space-y-1.5 overflow-y-auto font-mono-tech text-[11px]">
                      {DEMO_SELECTED_TESTS.slice(0, executedCount).map((t) => {
                        const result = regressionApplied
                          ? t.afterRegressionFix
                          : t.initialResult;
                        const isFail = result === "FAIL";
                        return (
                          <div
                            key={t.id}
                            className={`flex items-center justify-between px-3 py-1.5 ${
                              isFail
                                ? "border-l-2 border-gold bg-gold/12 text-gold"
                                : "border-l-2 border-pure/25 bg-surface-1 text-pure/85"
                            }`}
                          >
                            <span>
                              {isFail ? "FAIL" : "PASS"} · {t.module}::{t.name}
                            </span>
                            <span className="text-subtle tabular-nums">{t.durationMs}ms</span>
                          </div>
                        );
                      })}
                      {executedCount === 0 && (
                        <p className="text-subtle">Initializing isolated test runner preview...</p>
                      )}
                    </div>
                  </div>

                  {testsExecuted && !regressionApplied && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border border-gold bg-gold/10 px-4 py-3">
                      <span className="font-mono-tech text-xs text-pure">
                        1 simulated failure detected in <strong className="text-gold">test_expired_reset_token_rejected</strong>.
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStageSelect(8)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 bg-gold px-3 font-mono-tech text-[10px] font-semibold text-midnight uppercase hover:bg-pure"
                      >
                        Inspect Failure <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* STAGE 8: SIMULATED FAILURE DETECTION */}
              {demoStage === 8 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="border border-gold bg-midnight p-5 lg:col-span-8">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-gold">
                        FAILED · test_expired_reset_token_rejected
                      </span>
                      <StatusBadge variant="gold">Simulated Failure</StatusBadge>
                    </div>
                    <pre className="overflow-x-auto bg-surface-1 p-4 font-mono-tech text-[11px] leading-relaxed text-pure/90">
{`>   with pytest.raises(InvalidOrExpiredTokenError):
        confirm_password_reset(db_session, expired_token, "NewPass!2026")
E   Failed: DID NOT RAISE <class 'InvalidOrExpiredTokenError'>

Root cause traced to auth/password_reset.py:47
  AI refactor removed UTC expiry comparison:
  record.reset_expires_at < utc_now()`}
                    </pre>
                  </div>

                  <div className="flex flex-col justify-between border border-pure/15 bg-surface-2 p-5 lg:col-span-4">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                        Failure-to-Test Trigger
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-pure/90">
                        Instead of stopping at a failed build log, the platform can synthesize a permanent regression test so this exact expired-token defect is blocked in future AI edits.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGenerateRegression}
                      className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center gap-2 bg-gold px-4 font-mono-tech text-[10px] font-semibold tracking-[0.12em] text-midnight uppercase hover:bg-pure"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Generate Regression Test
                    </button>
                  </div>
                </div>
              )}

              {/* STAGE 9: REGRESSION TEST GENERATION */}
              {demoStage === 9 && (
                <div className="space-y-4">
                  <div className="border border-pure/15 bg-midnight p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs text-pure">
                        tests/security/test_reset_regression.py
                      </span>
                      <StatusBadge variant={regressionApplied ? "pure" : "gold-outline"}>
                        {regressionApplied ? "Simulated Re-Run Passed" : "Draft Regression Test"}
                      </StatusBadge>
                    </div>
                    <pre className="overflow-x-auto border border-pure/10 bg-surface-1 p-4 font-mono-tech text-[11px] leading-relaxed text-pure/90">
                      {GENERATED_REGRESSION_TEST}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border border-pure/15 bg-surface-2 px-4 py-3.5">
                    <span className="text-xs text-muted">
                      {regressionApplied
                        ? "Simulated patch applied: expiry check restored & all 8 displayed adaptive checks now pass."
                        : "Preview what happens when the expiry check is restored and the generated regression test executes."}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {!regressionApplied && (
                        <button
                          type="button"
                          onClick={handleApplyFixAndRerun}
                          className="inline-flex h-9 cursor-pointer items-center gap-2 border border-gold bg-gold/15 px-3.5 font-mono-tech text-[10px] font-semibold text-gold uppercase hover:bg-gold hover:text-midnight"
                        >
                          <Check className="h-3.5 w-3.5" /> Simulate Fix &amp; Re-Verify
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleStageSelect(10)}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-gold px-4 font-mono-tech text-[10px] font-semibold text-midnight uppercase hover:bg-pure"
                      >
                        Go to Final Gate <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 10: FINAL VERIFICATION REPORT & HUMAN GATE */}
              {demoStage === 10 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div className="border border-pure/15 bg-midnight p-5">
                      <p className="mb-3 font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                        Human Approval Decision Gate
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {decisionOptions.map((opt) => {
                          const isSelected = decision === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setDecision(opt.id)}
                              className={`cursor-pointer border p-3.5 text-left transition-colors ${
                                isSelected
                                  ? "border-gold bg-gold text-midnight"
                                  : "border-pure/15 bg-surface-1 text-pure hover:border-gold/70"
                              }`}
                            >
                              <p className="font-mono-tech text-[11px] font-semibold uppercase">
                                {opt.label}
                              </p>
                              <p
                                className={`mt-1 text-[11px] leading-snug ${
                                  isSelected ? "text-midnight/85" : "text-muted"
                                }`}
                              >
                                {opt.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="reviewer-note"
                          className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.16em] text-subtle uppercase"
                        >
                          Reviewer Evidence Note (Synced to Passport)
                        </label>
                        <input
                          id="reviewer-note"
                          type="text"
                          value={decisionNote}
                          onChange={(e) => setDecisionNote(e.target.value)}
                          className="w-full border border-pure/20 bg-surface-1 px-3 py-2 text-xs text-pure placeholder:text-dim focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between border border-gold/60 bg-midnight p-5 lg:col-span-5">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-gold uppercase">
                        Evidence Ready
                      </p>
                      <h4 className="mt-2 font-display text-xl font-semibold text-pure">
                        Compile Verifiable Change Passport
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        Your current demo outcome ({passedTestsCount} passed, {failedTestsCount} failed, decision:{" "}
                        <span className="text-pure">{decision.replace(/_/g, " ")}</span>) will populate Section 07 directly.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenPassport}
                      className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center gap-2 bg-gold px-5 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-midnight uppercase transition-colors hover:bg-pure"
                    >
                      Generate &amp; View Passport <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionShell>
  );
}
