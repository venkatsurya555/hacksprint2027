"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { DEMO_SELECTED_TESTS } from "@/data/presentationData";

export type HumanDecision = "PENDING" | "APPROVED_WITH_NOTES" | "CHANGES_REQUESTED" | "REJECTED";

export interface PassportSnapshot {
  id: string;
  generatedAt: string;
  mode: "SIMULATED_DEMO";
  repository: string;
  branch: string;
  baseBranch: string;
  commitRef: string;
  changedFiles: string[];
  impactedModules: string[];
  riskSummary: { high: number; medium: number; low: number };
  testsTotalInRepo: number;
  testsSelected: number;
  testsPassed: number;
  testsFailed: number;
  regressionGenerated: boolean;
  regressionApplied: boolean;
  decision: HumanDecision;
  decisionNote: string;
}

interface PresentationContextValue {
  // Demo state shared with Section 07 Verifiable Change Passport
  demoStage: number;
  setDemoStage: React.Dispatch<React.SetStateAction<number>>;
  demoConnected: boolean;
  setDemoConnected: React.Dispatch<React.SetStateAction<boolean>>;
  testsExecuted: boolean;
  setTestsExecuted: React.Dispatch<React.SetStateAction<boolean>>;
  regressionGenerated: boolean;
  setRegressionGenerated: React.Dispatch<React.SetStateAction<boolean>>;
  regressionApplied: boolean;
  setRegressionApplied: React.Dispatch<React.SetStateAction<boolean>>;
  decision: HumanDecision;
  setDecision: React.Dispatch<React.SetStateAction<HumanDecision>>;
  decisionNote: string;
  setDecisionNote: React.Dispatch<React.SetStateAction<string>>;
  passportSnapshot: PassportSnapshot | null;
  generatePassport: () => PassportSnapshot;
  resetDemoState: () => void;
  navigateToSection: (sectionId: string) => void;
}

const PresentationContext = createContext<PresentationContextValue | null>(null);

export function PresentationProvider({ children }: { children: React.ReactNode }) {
  const [demoStage, setDemoStage] = useState<number>(1);
  const [demoConnected, setDemoConnected] = useState<boolean>(true);
  const [testsExecuted, setTestsExecuted] = useState<boolean>(false);
  const [regressionGenerated, setRegressionGenerated] = useState<boolean>(false);
  const [regressionApplied, setRegressionApplied] = useState<boolean>(false);
  const [decision, setDecision] = useState<HumanDecision>("PENDING");
  const [decisionNote, setDecisionNote] = useState<string>(
    "Verify expiry guard & session revocation before merging password reset patch."
  );
  const [passportSnapshot, setPassportSnapshot] = useState<PassportSnapshot | null>(null);

  const buildSnapshot = useCallback((): PassportSnapshot => {
    const failedCount = testsExecuted
      ? regressionApplied
        ? 0
        : DEMO_SELECTED_TESTS.filter((t) => t.initialResult === "FAIL").length
      : 1; // Example snapshot defaults to showing the 1 caught simulated failure
    const passedCount = regressionApplied ? DEMO_SELECTED_TESTS.length : DEMO_SELECTED_TESTS.length - failedCount;
    const now = new Date();
    const stamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(
      now.getUTCDate()
    ).padStart(2, "0")}-${String(now.getUTCHours()).padStart(2, "0")}${String(
      now.getUTCMinutes()
    ).padStart(2, "0")}${String(now.getUTCSeconds()).padStart(2, "0")}`;

    return {
      id: `ACSL-DEMO-${stamp}`,
      generatedAt: now.toISOString(),
      mode: "SIMULATED_DEMO",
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
      testsPassed: passedCount,
      testsFailed: failedCount,
      regressionGenerated,
      regressionApplied,
      decision,
      decisionNote,
    };
  }, [testsExecuted, regressionApplied, regressionGenerated, decision, decisionNote]);

  const generatePassport = useCallback(() => {
    const snap = buildSnapshot();
    setPassportSnapshot(snap);
    return snap;
  }, [buildSnapshot]);

  const resetDemoState = useCallback(() => {
    setDemoStage(1);
    setDemoConnected(true);
    setTestsExecuted(false);
    setRegressionGenerated(false);
    setRegressionApplied(false);
    setDecision("PENDING");
    setDecisionNote(
      "Verify expiry guard & session revocation before merging password reset patch."
    );
    setPassportSnapshot(null);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const value = useMemo<PresentationContextValue>(
    () => ({
      demoStage,
      setDemoStage,
      demoConnected,
      setDemoConnected,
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
      passportSnapshot,
      generatePassport,
      resetDemoState,
      navigateToSection,
    }),
    [
      demoStage,
      demoConnected,
      testsExecuted,
      regressionGenerated,
      regressionApplied,
      decision,
      decisionNote,
      passportSnapshot,
      generatePassport,
      resetDemoState,
      navigateToSection,
    ]
  );

  return (
    <PresentationContext.Provider value={value}>{children}</PresentationContext.Provider>
  );
}

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) {
    throw new Error("usePresentation must be used inside PresentationProvider");
  }
  return ctx;
}
