"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileCheck2, Download, RefreshCw, ShieldAlert, Check, AlertTriangle } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { usePresentation } from "@/context/PresentationContext";
import { DEMO_RISK_FINDINGS, DEMO_SELECTED_TESTS } from "@/data/presentationData";
import { downloadPassportJson, downloadPassportMarkdown } from "@/lib/passportExport";

export function PassportSection() {
  const {
    passportSnapshot,
    generatePassport,
    testsExecuted,
    regressionGenerated,
    regressionApplied,
    decision,
    decisionNote,
    navigateToSection,
  } = usePresentation();

  const [isCompiling, setIsCompiling] = useState<boolean>(false);

  const handleGenerate = () => {
    setIsCompiling(true);
    window.setTimeout(() => {
      generatePassport();
      setIsCompiling(false);
    }, 550);
  };

  // Display generated snapshot if available, otherwise live example derived from current demo state
  const activeFailed = regressionApplied ? 0 : 1;
  const activePassed = DEMO_SELECTED_TESTS.length - activeFailed;

  const displayPassport = passportSnapshot ?? {
    id: "ACSL-EXAMPLE-0419",
    generatedAt: "Example Snapshot · Click Generate",
    mode: "SIMULATED_DEMO" as const,
    repository: "acme-fintech/identity-core",
    branch: "feat/ai-password-reset",
    baseBranch: "main",
    commitRef: "9c4f21a (sample)",
    changedFiles: [
      "auth/password_reset.py",
      "auth/tokens.py",
      "api/routes/auth.py",
      "db/models/user.py",
    ],
    impactedModules: [
      "auth/sessions.py",
      "billing/access_guard.py",
      "workers/reset_mailer.py",
      "telemetry/audit_log.py",
    ],
    riskSummary: { high: 2, medium: 2, low: 0 },
    testsTotalInRepo: 186,
    testsSelected: DEMO_SELECTED_TESTS.length,
    testsPassed: activePassed,
    testsFailed: activeFailed,
    regressionGenerated,
    regressionApplied,
    decision,
    decisionNote,
  };

  return (
    <SectionShell
      id="passport"
      number="07"
      eyebrow="Verifiable Change Passport"
      headline={
        <>
          EVIDENCE
          <br />
          <span className="text-gold">BEFORE APPROVAL.</span>
        </>
      }
      subheadline="Every analyzed AI code change can produce a portable verification record documenting exact files, dependency impacts, risks, test outcomes, and human sign-off."
      rightHeaderSlot={
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isCompiling}
            className="inline-flex h-11 cursor-pointer items-center gap-2 bg-gold px-5 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-midnight uppercase transition-colors hover:bg-pure disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isCompiling ? "animate-spin" : ""}`} />
            {isCompiling ? "Compiling..." : "Generate Change Passport"}
          </button>
        </div>
      }
    >
      {/* Clear distinction notice */}
      <div className="mb-6 flex flex-col gap-2 border border-pure/15 bg-surface-1 px-4 py-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-gold" />
          <span>
            <strong className="text-pure">Data Provenance:</strong> Report fields marked{" "}
            <span className="font-mono-tech text-gold">SIMULATED</span> come from the interactive sample scenario. Real AST/Pytest/GitHub signing is part of the planned backend architecture.
          </span>
        </span>
        <button
          type="button"
          onClick={() => navigateToSection("demo")}
          className="shrink-0 cursor-pointer font-mono-tech text-[10px] tracking-[0.14em] text-gold uppercase underline-offset-4 hover:underline"
        >
          Modify Demo State →
        </button>
      </div>

      {/* Digital Passport Document */}
      <motion.div
        key={displayPassport.id}
        initial={{ opacity: 0.85, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="border border-pure/22 bg-midnight"
      >
        {/* Document Header Stamp */}
        <div className="flex flex-col gap-4 border-b border-pure/15 bg-surface-1 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold bg-gold/10 text-gold">
              <FileCheck2 className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-gold uppercase">
                  Verifiable Change Passport
                </p>
                <StatusBadge variant={passportSnapshot ? "gold" : "dashed"}>
                  {passportSnapshot ? "Generated Snapshot" : "Example Preview"}
                </StatusBadge>
              </div>
              <h3 className="mt-1.5 font-mono-tech text-lg font-semibold text-pure sm:text-xl">
                {displayPassport.id}
              </h3>
              <p className="mt-1 font-mono-tech text-[11px] text-subtle">
                {displayPassport.generatedAt} · {testsExecuted ? "Synced with Demo Run" : "Baseline Scenario"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadPassportJson(passportSnapshot ?? generatePassport())}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-pure/20 bg-midnight px-3.5 font-mono-tech text-[10px] tracking-[0.12em] text-pure uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => downloadPassportMarkdown(passportSnapshot ?? generatePassport())}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-gold/50 bg-gold/10 px-3.5 font-mono-tech text-[10px] tracking-[0.12em] text-gold uppercase transition-colors hover:bg-gold hover:text-midnight"
            >
              <Download className="h-3.5 w-3.5" /> Export Report (.md)
            </button>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-1 divide-y divide-pure/10 border-b border-pure/12 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="px-5 py-4 sm:px-6">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Repository
            </p>
            <p className="mt-1 font-mono-tech text-xs text-pure">
              {displayPassport.repository}
            </p>
          </div>
          <div className="px-5 py-4 sm:px-6">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Branch Target
            </p>
            <p className="mt-1 font-mono-tech text-xs text-pure">
              {displayPassport.branch} → {displayPassport.baseBranch}
            </p>
          </div>
          <div className="px-5 py-4 sm:px-6">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Commit Reference
            </p>
            <p className="mt-1 font-mono-tech text-xs text-gold">
              {displayPassport.commitRef}
            </p>
          </div>
          <div className="px-5 py-4 sm:px-6">
            <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
              Human Approval Status
            </p>
            <p className="mt-1 font-mono-tech text-xs font-semibold text-gold">
              {displayPassport.decision.replace(/_/g, " ")}
            </p>
          </div>
        </div>

        {/* Body Grid */}
        <div className="grid grid-cols-1 divide-y divide-pure/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left column: Files & Dependency Impact */}
          <div className="space-y-6 p-5 sm:p-7 lg:col-span-5">
            <div>
              <p className="mb-3 font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                Changed Files ({displayPassport.changedFiles.length})
              </p>
              <ul className="space-y-1.5">
                {displayPassport.changedFiles.map((file) => (
                  <li
                    key={file}
                    className="border-l-2 border-gold bg-surface-1 px-3 py-2 font-mono-tech text-xs text-pure"
                  >
                    {file}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                Impacted Components ({displayPassport.impactedModules.length})
              </p>
              <ul className="space-y-1.5">
                {displayPassport.impactedModules.map((mod) => (
                  <li
                    key={mod}
                    className="border border-pure/10 bg-surface-1 px-3 py-2 font-mono-tech text-xs text-muted"
                  >
                    {mod}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-pure/10 pt-4">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                Dependency Analysis Summary
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Auth token contract changes propagate across session revocation, billing freshness guards, and compliance audit logging—qualifying this patch for elevated human review.
              </p>
            </div>
          </div>

          {/* Right column: Risks, Security, Tests, Reviewer Note */}
          <div className="space-y-6 p-5 sm:p-7 lg:col-span-7">
            {/* Test execution summary metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="border border-pure/12 bg-surface-1 p-4">
                <p className="font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
                  Selected Tests
                </p>
                <p className="mt-1.5 font-display text-2xl font-semibold text-pure tabular-nums">
                  {displayPassport.testsSelected}
                </p>
                <p className="font-mono-tech text-[9px] text-dim">
                  of {displayPassport.testsTotalInRepo} indexed
                </p>
              </div>
              <div className="border border-pure/12 bg-surface-1 p-4">
                <p className="font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
                  Tests Passed
                </p>
                <p className="mt-1.5 font-display text-2xl font-semibold text-pure tabular-nums">
                  {displayPassport.testsPassed}
                </p>
                <p className="font-mono-tech text-[9px] text-subtle">Simulated</p>
              </div>
              <div
                className={`border p-4 ${
                  displayPassport.testsFailed > 0
                    ? "border-gold bg-gold/10"
                    : "border-pure/25 bg-surface-1"
                }`}
              >
                <p className="font-mono-tech text-[9px] tracking-[0.16em] text-gold uppercase">
                  Tests Failed
                </p>
                <p className="mt-1.5 font-display text-2xl font-semibold text-gold tabular-nums">
                  {displayPassport.testsFailed}
                </p>
                <p className="font-mono-tech text-[9px] text-gold/80">
                  {displayPassport.testsFailed > 0 ? "Action Required" : "Re-verified"}
                </p>
              </div>
            </div>

            {/* Security observations */}
            <div>
              <p className="mb-3 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-gold uppercase">
                <ShieldAlert className="h-3.5 w-3.5" />
                Risk &amp; Security Observations (Simulated)
              </p>
              <div className="space-y-2">
                {DEMO_RISK_FINDINGS.map((rf) => (
                  <div
                    key={rf.id}
                    className="flex flex-col gap-1 border border-pure/10 bg-surface-1 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <span className="font-mono-tech text-[11px] text-pure">
                        {rf.title}
                      </span>
                      <p className="font-mono-tech text-[10px] text-subtle">
                        {rf.file}:{rf.line} · {rf.tool}
                      </p>
                    </div>
                    <StatusBadge
                      variant={rf.severity === "HIGH" ? "gold" : "gold-outline"}
                      className="w-fit"
                    >
                      {rf.severity}
                    </StatusBadge>
                  </div>
                ))}
              </div>
            </div>

            {/* Regression & execution details */}
            <div className="flex flex-wrap items-center gap-3 border-t border-pure/10 pt-4 font-mono-tech text-[11px]">
              <span className="inline-flex items-center gap-1.5 border border-pure/15 bg-surface-1 px-3 py-1.5 text-pure">
                <Check className="h-3.5 w-3.5 text-gold" />
                Regression test drafted:{" "}
                <strong className="text-gold">
                  {displayPassport.regressionGenerated ? "YES" : "NO"}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5 border border-pure/15 bg-surface-1 px-3 py-1.5 text-pure">
                Simulated fix re-run:{" "}
                <strong className="text-gold">
                  {displayPassport.regressionApplied ? "VERIFIED" : "NOT RUN"}
                </strong>
              </span>
            </div>

            {/* Reviewer note */}
            <div className="border-l-2 border-gold bg-surface-1 px-4 py-3">
              <p className="font-mono-tech text-[9px] tracking-[0.18em] text-subtle uppercase">
                Reviewer Note
              </p>
              <p className="mt-1 text-xs leading-relaxed text-pure">
                {displayPassport.decisionNote}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
