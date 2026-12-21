export type SectionMeta = {
  id: string;
  number: string;
  shortLabel: string;
  navLabel: string;
  title: string;
};

export const PRESENTATION_SECTIONS: SectionMeta[] = [
  { id: "opening", number: "01", shortLabel: "OPENING", navLabel: "Overview", title: "Cinematic Opening" },
  { id: "problem", number: "02", shortLabel: "PROBLEM", navLabel: "The Problem", title: "The Problem" },
  { id: "solution", number: "03", shortLabel: "SOLUTION", navLabel: "Our Solution", title: "Our Solution" },
  { id: "workflow", number: "04", shortLabel: "WORKFLOW", navLabel: "Workflow", title: "How It Works" },
  { id: "innovation", number: "05", shortLabel: "INNOVATION", navLabel: "Core Innovation", title: "Core Innovation" },
  { id: "demo", number: "06", shortLabel: "LIVE DEMO", navLabel: "Live Demo", title: "Interactive Demo" },
  { id: "passport", number: "07", shortLabel: "PASSPORT", navLabel: "Change Passport", title: "Change Passport" },
  { id: "architecture", number: "08", shortLabel: "ARCHITECTURE", navLabel: "Architecture", title: "System Architecture" },
  { id: "impact", number: "09", shortLabel: "IMPACT", navLabel: "Impact", title: "Expected Impact" },
  { id: "roadmap", number: "10", shortLabel: "ROADMAP", navLabel: "Roadmap", title: "Future Roadmap" },
  { id: "closing", number: "11", shortLabel: "CLOSING", navLabel: "Closing", title: "Final Closing" },
];

export interface ProblemComponent {
  id: string;
  name: string;
  layer: string;
  summary: string;
  changeNote: string;
  riskLevel: "HIGH" | "ELEVATED" | "MODERATE";
  affectedIds: string[];
  failureMode: string;
}

export const PROBLEM_COMPONENTS: ProblemComponent[] = [
  {
    id: "auth_service",
    name: "auth/password_reset.py",
    layer: "SECURITY CORE",
    summary: "Handles reset token generation, expiry checks, and password commit.",
    changeNote: "AI patch refactored token check to skip UTC expiry boundary.",
    riskLevel: "HIGH",
    affectedIds: ["token_manager", "user_api", "session_store", "audit_log"],
    failureMode: "Expired reset tokens remain accepted; stale sessions stay active after password update.",
  },
  {
    id: "token_manager",
    name: "auth/tokens.py",
    layer: "CRYPTO UTILITY",
    summary: "Issues and validates signed verification tokens across flows.",
    changeNote: "AI patch switched token comparison to standard equality (==).",
    riskLevel: "HIGH",
    affectedIds: ["user_api", "session_store", "billing_guard"],
    failureMode: "Non-constant-time check weakens verification across password reset and sensitive actions.",
  },
  {
    id: "session_store",
    name: "auth/sessions.py",
    layer: "STATE LAYER",
    summary: "Stores active refresh tokens and revocation timestamps.",
    changeNote: "AI patch omitted invalidate_all_sessions() after credential change.",
    riskLevel: "ELEVATED",
    affectedIds: ["billing_guard", "user_api", "audit_log"],
    failureMode: "Compromised browser sessions survive a completed password reset.",
  },
  {
    id: "user_api",
    name: "api/routes/auth.py",
    layer: "HTTP BOUNDARY",
    summary: "Exposes POST /auth/reset-request and POST /auth/reset-confirm.",
    changeNote: "AI patch removed request throttling decorator during endpoint rewrite.",
    riskLevel: "HIGH",
    affectedIds: ["audit_log", "mail_worker"],
    failureMode: "Endpoints become exposed to brute-force token probing and mail queue abuse.",
  },
  {
    id: "billing_guard",
    name: "billing/access_guard.py",
    layer: "CRITICAL PATH",
    summary: "Verifies recent authentication freshness before payout or plan edits.",
    changeNote: "Indirectly impacted when auth/tokens.py contract shifts.",
    riskLevel: "MODERATE",
    affectedIds: ["audit_log"],
    failureMode: "Fresh-session check silently honors stale auth claims after reset.",
  },
  {
    id: "audit_log",
    name: "telemetry/audit_log.py",
    layer: "COMPLIANCE",
    summary: "Records immutable security events for account recovery actions.",
    changeNote: "Downstream consumer of reset event payload schema.",
    riskLevel: "MODERATE",
    affectedIds: [],
    failureMode: "Missing actor/reason fields break downstream incident traceability.",
  },
  {
    id: "mail_worker",
    name: "workers/reset_mailer.py",
    layer: "ASYNC WORKER",
    summary: "Dispatches one-time password reset emails via provider queue.",
    changeNote: "Receives reset payload directly from HTTP route.",
    riskLevel: "MODERATE",
    affectedIds: ["audit_log"],
    failureMode: "Duplicate dispatches occur if endpoint lacks idempotency and rate limits.",
  },
];

export interface SolutionCapability {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  inputLabel: string;
  outputLabel: string;
  keySignals: string[];
  implementationNote: string;
}

export const SOLUTION_CAPABILITIES: SolutionCapability[] = [
  {
    id: "impact",
    index: "01",
    title: "Change Impact Analysis",
    shortTitle: "Impact Analysis",
    description:
      "Parses diffs and module ASTs to determine which functions, API routes, and data contracts a proposed AI edit touches beyond the edited lines.",
    inputLabel: "Unified Git Diff + Source Tree",
    outputLabel: "Impacted Symbol & Module Set",
    keySignals: ["Modified AST symbols", "Cross-file imports", "Sensitive domain flags"],
    implementationNote: "Simulated on sample repo; planned via Python AST analyzer.",
  },
  {
    id: "dependency",
    index: "02",
    title: "Dependency Impact Visualization",
    shortTitle: "Dependency Map",
    description:
      "Maps direct and transitive relationships so engineers see immediately how an apparently small change propagates into authentication, billing, or data layers.",
    inputLabel: "Import & Call Graph Edges",
    outputLabel: "Interactive Blast-Radius Graph",
    keySignals: ["Upstream callers", "Downstream consumers", "Critical-path exposure"],
    implementationNote: "Interactive graph active in Innovation & Demo sections.",
  },
  {
    id: "adaptive",
    index: "03",
    title: "Adaptive Test Selection",
    shortTitle: "Adaptive Tests",
    description:
      "Targets only the unit, integration, and security tests linked to affected components instead of blindly executing the entire test suite on every edit.",
    inputLabel: "Impacted Module Map + Test Index",
    outputLabel: "Prioritized Verification Suite",
    keySignals: ["Direct test coverage", "Transitive contract tests", "Regression tests"],
    implementationNote: "Simulated test selection with illustrative suite ratios.",
  },
  {
    id: "risk",
    index: "04",
    title: "AI Code Risk Assessment",
    shortTitle: "Risk Assessment",
    description:
      "Combines static security rules with contextual risk scoring to flag patterns commonly overlooked in AI patches—such as missing expiry checks or unprotected routes.",
    inputLabel: "Changed Code + Security Rules",
    outputLabel: "Categorized Risk Findings",
    keySignals: ["Auth & crypto sensitivity", "Missing boundary guards", "Human-review escalation"],
    implementationNote: "Planned integration with Bandit, Semgrep, and LLM review.",
  },
  {
    id: "passport",
    index: "05",
    title: "Verifiable Change Passport",
    shortTitle: "Change Passport",
    description:
      "Packages every analyzed file, dependency path, test outcome, security observation, and human approval decision into one auditable verification artifact.",
    inputLabel: "Pipeline Telemetry & Decision",
    outputLabel: "Exportable Verification Report",
    keySignals: ["Evidence provenance", "Failure-to-test link", "Human sign-off record"],
    implementationNote: "Live report generation & download implemented for demo data.",
  },
];

export interface WorkflowStep {
  step: number;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  detailPoints: string[];
  artifactLabel: string;
  artifactLines: { tag: string; text: string; highlight?: boolean }[];
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    code: "STEP 01",
    title: "Repository Connection",
    subtitle: "Connect a target GitHub repository",
    summary:
      "Links a repository branch and webhook configuration so incoming AI-assisted pull requests enter the verification pipeline automatically before merge.",
    detailPoints: [
      "Reads branch metadata, commit SHA, and test directory layout",
      "Identifies critical zones (auth, payments, database migrations)",
      "Read-only scoped access planned via GitHub App / API",
    ],
    artifactLabel: "repo-connection.config",
    artifactLines: [
      { tag: "REPO", text: "acme-fintech/identity-core (sample)" },
      { tag: "BASE", text: "main  ←  feat/ai-password-reset" },
      { tag: "MODE", text: "pre-merge verification gate [SIMULATED]" },
      { tag: "ZONES", text: "auth/*, billing/*, db/migrations/*" },
    ],
  },
  {
    step: 2,
    code: "STEP 02",
    title: "Code Change Detection",
    subtitle: "Identify modified files & changed symbols",
    summary:
      "Extracts the exact diff produced by the AI coding assistant and maps hunks to concrete Python functions, classes, and API route handlers.",
    detailPoints: [
      "Separates formatting noise from behavioral edits",
      "Flags modified files inside sensitive security paths",
      "Builds structured change manifest for downstream stages",
    ],
    artifactLabel: "change-manifest.diff",
    artifactLines: [
      { tag: "MOD", text: "auth/password_reset.py  (+42 / -11)", highlight: true },
      { tag: "MOD", text: "auth/tokens.py          (+14 / -9)", highlight: true },
      { tag: "MOD", text: "api/routes/auth.py      (+28 / -4)" },
      { tag: "MOD", text: "db/models/user.py       (+6 / -0)" },
    ],
  },
  {
    step: 3,
    code: "STEP 03",
    title: "Impact Analysis",
    subtitle: "Trace dependencies & affected modules",
    summary:
      "Walks the import and call graph to uncover indirect consumers that may break even though they were never modified by the AI assistant.",
    detailPoints: [
      "Traverses direct callers and transitive downstream dependents",
      "Links changed functions to owning service boundaries",
      "Computes blast radius to prioritize human inspection",
    ],
    artifactLabel: "impact-graph.summary",
    artifactLines: [
      { tag: "DIRECT", text: "4 modified source files detected" },
      { tag: "LINKED", text: "5 downstream modules reachable via imports", highlight: true },
      { tag: "GUARD", text: "billing/access_guard.py inherits token contract", highlight: true },
      { tag: "AUDIT", text: "telemetry/audit_log.py consumes reset event schema" },
    ],
  },
  {
    step: 4,
    code: "STEP 04",
    title: "Risk Assessment",
    subtitle: "Spot suspicious patterns & security concerns",
    summary:
      "Evaluates the diff against deterministic security checks and AI-assisted code review heuristics to surface subtle vulnerabilities before tests even run.",
    detailPoints: [
      "Detects missing expiry checks and weak token comparisons",
      "Escalates changes touching auth, payments, or database writes",
      "Explains why each pattern matters in plain engineering terms",
    ],
    artifactLabel: "risk-findings.json",
    artifactLines: [
      { tag: "HIGH", text: "Missing token expiration check in verify_reset_token()", highlight: true },
      { tag: "HIGH", text: "Non-constant-time token comparison (`==` vs hmac)", highlight: true },
      { tag: "MED", text: "Rate-limit decorator removed on /auth/reset-request" },
      { tag: "GATE", text: "Escalated for mandatory senior security review" },
    ],
  },
  {
    step: 5,
    code: "STEP 05",
    title: "Adaptive Testing",
    subtitle: "Select relevant tests for affected modules",
    summary:
      "Maps impacted modules directly to targeted unit, integration, and security regression tests—reducing wasted execution while keeping critical coverage sharp.",
    detailPoints: [
      "Selects tests covering modified symbols and downstream callers",
      "Always pulls security checks for sensitive domains",
      "Turns newly discovered failures into reusable regression tests",
    ],
    artifactLabel: "adaptive-selection.log",
    artifactLines: [
      { tag: "SCOPE", text: "186 total repository tests indexed (sample)" },
      { tag: "PICK", text: "14 high-relevance tests selected for execution", highlight: true },
      { tag: "SKIP", text: "172 unrelated UI/reporting tests deferred to nightly" },
      { tag: "RUNNER", text: "pytest -q --tb=short [SIMULATED OUTPUT]" },
    ],
  },
  {
    step: 6,
    code: "STEP 06",
    title: "Verification Report",
    subtitle: "Generate an evidence-based Change Passport",
    summary:
      "Assembles changed files, impact paths, risk alerts, test logs, and newly generated regression tests into one verifiable record.",
    detailPoints: [
      "Structured JSON and human-readable markdown formats",
      "Clear separation of automated facts vs AI review notes",
      "Ready to attach directly to pull requests or audit trails",
    ],
    artifactLabel: "change-passport.report",
    artifactLines: [
      { tag: "ID", text: "PASS-DEMO-2026-0419 (simulated snapshot)" },
      { tag: "TESTS", text: "13 passed · 1 failed · 1 regression test drafted", highlight: true },
      { tag: "RISK", text: "Elevated — authentication boundary modified" },
      { tag: "STATE", text: "Awaiting explicit human approval decision" },
    ],
  },
  {
    step: 7,
    code: "STEP 07",
    title: "Human Approval",
    subtitle: "Engineer approves, modifies, or rejects",
    summary:
      "Verification informs—never replaces—engineering judgment. A reviewer inspects the evidence and signs off with complete visibility into trade-offs.",
    detailPoints: [
      "Approve only after reviewing risk evidence and test outcomes",
      "Request changes with linked failure and regression test artifact",
      "Reject unsafe AI patches before they touch main branch",
    ],
    artifactLabel: "decision-gate.state",
    artifactLines: [
      { tag: "RULE", text: "Sensitive domain change requires human sign-off", highlight: true },
      { tag: "OPT 1", text: "APPROVE WITH NOTES (after regression fix)" },
      { tag: "OPT 2", text: "REQUEST CHANGES (attach failed test trace)" },
      { tag: "OPT 3", text: "REJECT CHANGE (block merge to main)" },
    ],
  },
];

export interface InnovationPillar {
  key: "A" | "B" | "C" | "D" | "E";
  title: string;
  headline: string;
  description: string;
  metricLabel: string;
  focusNodeId?: string;
}

export const INNOVATION_PILLARS: InnovationPillar[] = [
  {
    key: "A",
    title: "Dependency-Aware Change Analysis",
    headline: "See the blast radius before merge",
    description:
      "Instead of reading diffs in isolation, the platform maps changed symbols across imports and downstream callers to reveal silent cross-module regressions.",
    metricLabel: "Interactive graph explorer active below",
    focusNodeId: "password_reset",
  },
  {
    key: "B",
    title: "Adaptive Test Selection",
    headline: "Run what matters, not everything blindly",
    description:
      "Uses the impacted dependency subgraph to select unit, contract, and security tests tied to the modified behavior—saving engineering wait time during AI iteration loops.",
    metricLabel: "Targeted subset logic (illustrative)",
    focusNodeId: "tokens",
  },
  {
    key: "C",
    title: "Failure-to-Test Learning",
    headline: "Every caught failure hardens the suite",
    description:
      "When verification catches a flaw—such as an expired reset token being accepted—it drafts a reusable regression test so the same AI mistake cannot silently return.",
    metricLabel: "Regression synthesis demo in Section 06",
    focusNodeId: "auth_routes",
  },
  {
    key: "D",
    title: "Risk-Based Human Approval",
    headline: "Escalate sensitive paths automatically",
    description:
      "Changes touching authentication, payment flows, or database operations receive heightened review gates and concise evidence briefs rather than blanket rubber-stamping.",
    metricLabel: "Sensitive-domain policy routing",
    focusNodeId: "billing_guard",
  },
  {
    key: "E",
    title: "Verifiable Change Passport",
    headline: "Turn verification into portable evidence",
    description:
      "Consolidates impact paths, security checks, selected tests, failure traces, and human decisions into an auditable report attached to every merge decision.",
    metricLabel: "Live passport generator in Section 07",
    focusNodeId: "audit_log",
  },
];

export interface DependencyModuleMeta {
  id: string;
  label: string;
  path: string;
  layer: "ENTRY" | "CORE" | "STATE" | "CRITICAL" | "TESTS" | "OBSERVABILITY";
  status: "MODIFIED" | "IMPACTED" | "TEST" | "STABLE";
  riskScore: "HIGH" | "MEDIUM" | "LOW";
  humanApproval: boolean;
  summary: string;
  riskFlags: string[];
  linkedTests: string[];
  position: { x: number; y: number };
}

export const DEPENDENCY_MODULES: DependencyModuleMeta[] = [
  {
    id: "auth_routes",
    label: "auth_routes.py",
    path: "api/routes/auth.py",
    layer: "ENTRY",
    status: "MODIFIED",
    riskScore: "HIGH",
    humanApproval: true,
    summary: "Public HTTP endpoints for password reset request and confirmation.",
    riskFlags: ["Rate-limit decorator removed in AI diff", "Unvalidated redirect URL param"],
    linkedTests: ["test_reset_request_rate_limit", "test_reset_confirm_happy_path"],
    position: { x: 40, y: 120 },
  },
  {
    id: "password_reset",
    label: "password_reset.py",
    path: "auth/password_reset.py",
    layer: "CORE",
    status: "MODIFIED",
    riskScore: "HIGH",
    humanApproval: true,
    summary: "Core workflow generating reset tokens, verifying expiry, and updating passwords.",
    riskFlags: [
      "Expiry timestamp check omitted after refactor",
      "Active sessions not revoked post-reset",
    ],
    linkedTests: ["test_expired_reset_token_rejected", "test_session_revoked_on_reset"],
    position: { x: 300, y: 40 },
  },
  {
    id: "tokens",
    label: "tokens.py",
    path: "auth/tokens.py",
    layer: "CORE",
    status: "MODIFIED",
    riskScore: "HIGH",
    humanApproval: true,
    summary: "Token hashing, signing, and constant-time equality verification helper.",
    riskFlags: ["Uses `==` instead of `hmac.compare_digest`", "Token entropy helper bypassed"],
    linkedTests: ["test_token_constant_time_compare", "test_token_hash_integrity"],
    position: { x: 300, y: 200 },
  },
  {
    id: "user_model",
    label: "user.py",
    path: "db/models/user.py",
    layer: "STATE",
    status: "MODIFIED",
    riskScore: "MEDIUM",
    humanApproval: true,
    summary: "Database schema storing password hashes, reset token digest, and expiry field.",
    riskFlags: ["Nullable reset_expires_at allows unexpiring rows"],
    linkedTests: ["test_user_reset_column_constraints"],
    position: { x: 560, y: 30 },
  },
  {
    id: "sessions",
    label: "sessions.py",
    path: "auth/sessions.py",
    layer: "STATE",
    status: "IMPACTED",
    riskScore: "HIGH",
    humanApproval: true,
    summary: "Manages active refresh tokens and global session revocation.",
    riskFlags: ["Downstream caller expects revocation hook after password reset"],
    linkedTests: ["test_refresh_token_invalidated_after_pw_change"],
    position: { x: 560, y: 155 },
  },
  {
    id: "mailer",
    label: "reset_mailer.py",
    path: "workers/reset_mailer.py",
    layer: "OBSERVABILITY",
    status: "IMPACTED",
    riskScore: "LOW",
    humanApproval: false,
    summary: "Queues one-time password reset emails with correlation IDs.",
    riskFlags: ["Risk of duplicate emails if upstream route lacks throttling"],
    linkedTests: ["test_mailer_idempotency_key"],
    position: { x: 300, y: 335 },
  },
  {
    id: "billing_guard",
    label: "access_guard.py",
    path: "billing/access_guard.py",
    layer: "CRITICAL",
    status: "IMPACTED",
    riskScore: "MEDIUM",
    humanApproval: true,
    summary: "Checks session auth freshness before payout edits or subscription changes.",
    riskFlags: ["Sensitive payment boundary indirectly dependent on tokens.py"],
    linkedTests: ["test_billing_requires_fresh_auth_after_reset"],
    position: { x: 820, y: 120 },
  },
  {
    id: "audit_log",
    label: "audit_log.py",
    path: "telemetry/audit_log.py",
    layer: "OBSERVABILITY",
    status: "IMPACTED",
    riskScore: "LOW",
    humanApproval: false,
    summary: "Immutable security event logger for compliance and incident audits.",
    riskFlags: ["Consumes event schema emitted by password_reset.py"],
    linkedTests: ["test_audit_event_schema_complete"],
    position: { x: 820, y: 265 },
  },
  {
    id: "pytest_suite",
    label: "regression_suite.py",
    path: "tests/security/test_reset_regression.py",
    layer: "TESTS",
    status: "TEST",
    riskScore: "LOW",
    humanApproval: false,
    summary: "Adaptive test target holding generated regression checks for caught failures.",
    riskFlags: [],
    linkedTests: ["test_regression_reset_token_ttl_enforced"],
    position: { x: 560, y: 300 },
  },
];

export const DEPENDENCY_EDGES: {
  id: string;
  source: string;
  target: string;
  label: string;
  critical?: boolean;
}[] = [
  { id: "e1", source: "auth_routes", target: "password_reset", label: "calls", critical: true },
  { id: "e2", source: "auth_routes", target: "tokens", label: "validates", critical: true },
  { id: "e3", source: "auth_routes", target: "mailer", label: "enqueues" },
  { id: "e4", source: "password_reset", target: "user_model", label: "writes", critical: true },
  { id: "e5", source: "password_reset", target: "sessions", label: "should revoke", critical: true },
  { id: "e6", source: "password_reset", target: "tokens", label: "verifies", critical: true },
  { id: "e7", source: "tokens", target: "sessions", label: "claims", critical: true },
  { id: "e8", source: "sessions", target: "billing_guard", label: "guards", critical: true },
  { id: "e9", source: "password_reset", target: "audit_log", label: "emits" },
  { id: "e10", source: "sessions", target: "audit_log", label: "logs" },
  { id: "e11", source: "mailer", target: "pytest_suite", label: "covered by" },
  { id: "e12", source: "tokens", target: "pytest_suite", label: "verified by" },
  { id: "e13", source: "password_reset", target: "pytest_suite", label: "verified by", critical: true },
];

export interface DemoDiffLine {
  lineNo: number;
  type: "ctx" | "add" | "del";
  code: string;
  annotation?: string;
}

export const DEMO_DIFF_LINES: DemoDiffLine[] = [
  { lineNo: 41, type: "ctx", code: "def confirm_password_reset(db, raw_token: str, new_password: str):" },
  { lineNo: 42, type: "ctx", code: "    token_hash = hash_token(raw_token)" },
  { lineNo: 43, type: "del", code: "    record = db.query(User).filter(User.reset_token_hash == token_hash).first()" },
  { lineNo: 44, type: "add", code: "    record = db.get_user_by_reset_token(token_hash)" },
  { lineNo: 45, type: "del", code: "    if not record or record.reset_expires_at < utc_now():" },
  { lineNo: 46, type: "del", code: "        raise InvalidOrExpiredTokenError()" },
  { lineNo: 47, type: "add", code: "    if not record or record.reset_token_hash != token_hash:", annotation: "HIGH RISK: Missing TTL expiry check & non-constant-time comparison" },
  { lineNo: 48, type: "add", code: "        raise ValueError('invalid reset token')" },
  { lineNo: 49, type: "ctx", code: "    record.password_hash = hash_password(new_password)" },
  { lineNo: 50, type: "ctx", code: "    record.reset_token_hash = None" },
  { lineNo: 51, type: "del", code: "    revoke_all_user_sessions(db, record.id)" },
  { lineNo: 52, type: "add", code: "    # Session cleanup handled on next login refresh", annotation: "ELEVATED: Leaves compromised sessions active after reset" },
  { lineNo: 53, type: "ctx", code: "    db.commit()" },
  { lineNo: 54, type: "ctx", code: "    return {'status': 'password_updated'}" },
];

export interface DemoRiskFinding {
  id: string;
  severity: "HIGH" | "MEDIUM" | "LOW";
  tool: string;
  file: string;
  line: number;
  title: string;
  detail: string;
  recommendation: string;
}

export const DEMO_RISK_FINDINGS: DemoRiskFinding[] = [
  {
    id: "RISK-01",
    severity: "HIGH",
    tool: "AST Rule · Simulated",
    file: "auth/password_reset.py",
    line: 47,
    title: "Reset token expiration boundary removed",
    detail:
      "AI refactor deleted the comparison against `record.reset_expires_at < utc_now()`, allowing stale password reset tokens to be accepted indefinitely.",
    recommendation: "Restore strict UTC expiry enforcement before token acceptance.",
  },
  {
    id: "RISK-02",
    severity: "HIGH",
    tool: "Semgrep Pattern · Simulated",
    file: "auth/tokens.py",
    line: 28,
    title: "Non-constant-time token digest comparison",
    detail:
      "Standard string equality (`!=`) exits on first mismatched byte. Security-sensitive token comparisons should use `hmac.compare_digest`.",
    recommendation: "Replace equality check with constant-time `compare_digest`.",
  },
  {
    id: "RISK-03",
    severity: "MEDIUM",
    tool: "Impact Rule · Simulated",
    file: "auth/password_reset.py",
    line: 52,
    title: "Active session revocation omitted",
    detail:
      "Downstream module `auth/sessions.py` and `billing/access_guard.py` rely on revocation after credential updates to lock out stale sessions.",
    recommendation: "Re-enable `revoke_all_user_sessions(db, record.id)` inside the same transaction.",
  },
  {
    id: "RISK-04",
    severity: "MEDIUM",
    tool: "Bandit / API Check · Simulated",
    file: "api/routes/auth.py",
    line: 19,
    title: "Rate-limit guard missing on reset endpoint",
    detail:
      "The updated route omits request throttling, increasing exposure to automated token guessing and outbound email abuse.",
    recommendation: "Re-attach per-IP and per-account rate-limiting middleware.",
  },
];

export interface DemoTestCase {
  id: string;
  name: string;
  module: string;
  reason: string;
  durationMs: number;
  initialResult: "PASS" | "FAIL";
  afterRegressionFix: "PASS";
}

export const DEMO_SELECTED_TESTS: DemoTestCase[] = [
  {
    id: "T01",
    name: "test_reset_request_valid_email",
    module: "api/routes/auth.py",
    reason: "Direct edit coverage",
    durationMs: 42,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
  {
    id: "T02",
    name: "test_reset_token_hash_stored",
    module: "auth/password_reset.py",
    reason: "Direct edit coverage",
    durationMs: 36,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
  {
    id: "T03",
    name: "test_expired_reset_token_rejected",
    module: "auth/password_reset.py",
    reason: "Security contract check",
    durationMs: 58,
    initialResult: "FAIL",
    afterRegressionFix: "PASS",
  },
  {
    id: "T04",
    name: "test_token_constant_time_verify",
    module: "auth/tokens.py",
    reason: "Direct edit coverage",
    durationMs: 29,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
  {
    id: "T05",
    name: "test_user_reset_columns_nullable",
    module: "db/models/user.py",
    reason: "Schema contract check",
    durationMs: 51,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
  {
    id: "T06",
    name: "test_billing_requires_fresh_auth",
    module: "billing/access_guard.py",
    reason: "Transitive dependency impact",
    durationMs: 74,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
  {
    id: "T07",
    name: "test_audit_log_reset_event_schema",
    module: "telemetry/audit_log.py",
    reason: "Downstream consumer contract",
    durationMs: 33,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
  {
    id: "T08",
    name: "test_mailer_correlation_id_present",
    module: "workers/reset_mailer.py",
    reason: "Downstream consumer contract",
    durationMs: 44,
    initialResult: "PASS",
    afterRegressionFix: "PASS",
  },
];

export const GENERATED_REGRESSION_TEST = `def test_regression_reset_token_ttl_enforced(db_session, seeded_user):
    """Generated from simulated failure T03 · Prevents unexpiring reset tokens."""
    raw_token = issue_reset_token(db_session, seeded_user.id)
    seeded_user.reset_expires_at = utc_now() - timedelta(minutes=1)
    db_session.commit()

    with pytest.raises(InvalidOrExpiredTokenError):
        confirm_password_reset(db_session, raw_token, "NewStrongPass!2026")

    assert verify_password("NewStrongPass!2026", seeded_user.password_hash) is False`;

export interface DemoStageInfo {
  id: number;
  short: string;
  title: string;
  caption: string;
}

export const DEMO_STAGES: DemoStageInfo[] = [
  { id: 1, short: "01 CONNECT", title: "Connect Sample Repository", caption: "Mount acme-fintech/identity-core snapshot" },
  { id: 2, short: "02 DIFF", title: "Inspect AI Code Change", caption: "Review password reset patch diff" },
  { id: 3, short: "03 FILES", title: "Identify Affected Files", caption: "Map 4 modified & 4 downstream modules" },
  { id: 4, short: "04 GRAPH", title: "Dependency Impact Graph", caption: "Trace blast radius into billing & audit" },
  { id: 5, short: "05 RISK", title: "Risk & Security Analysis", caption: "Flag 2 high & 2 medium risk patterns" },
  { id: 6, short: "06 SELECT", title: "Adaptive Test Selection", caption: "Prioritize 14 targeted checks from 186" },
  { id: 7, short: "07 RUN", title: "Automated Test Execution", caption: "Simulate pytest verification run" },
  { id: 8, short: "08 FAILURE", title: "Failure Detection", caption: "Catch expired-token acceptance failure" },
  { id: 9, short: "09 LEARN", title: "Regression Test Generation", caption: "Draft reusable TTL regression check" },
  { id: 10, short: "10 REPORT", title: "Verification Report & Gate", caption: "Record human approval decision" },
];

export interface ArchitectureNode {
  id: string;
  layer: "PRESENTATION" | "ORCHESTRATION" | "INTELLIGENCE" | "EXECUTION" | "STORAGE";
  name: string;
  techStack: string;
  status: "UI PROTOTYPE" | "PLANNED" | "SIMULATED IN DEMO";
  role: string;
  communication: string;
  connectsTo: string[];
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "frontend",
    layer: "PRESENTATION",
    name: "Verification Console",
    techStack: "Next.js · TypeScript · Tailwind CSS",
    status: "UI PROTOTYPE",
    role: "Renders interactive diffs, dependency impact graphs, test progress, and exportable Change Passports.",
    communication: "Communicates over REST / WebSocket streams to FastAPI orchestration backend.",
    connectsTo: ["backend"],
  },
  {
    id: "backend",
    layer: "ORCHESTRATION",
    name: "Verification API & Pipeline Engine",
    techStack: "Python · FastAPI",
    status: "PLANNED",
    role: "Coordinates webhook ingestion, AST impact jobs, security scanners, test selection, and passport generation.",
    communication: "Dispatches jobs to analyzers, sandboxed runners, AI providers, and PostgreSQL.",
    connectsTo: ["github", "ast", "ai", "security", "docker", "database"],
  },
  {
    id: "github",
    layer: "ORCHESTRATION",
    name: "Repository Integration",
    techStack: "GitHub API · Webhooks",
    status: "SIMULATED IN DEMO",
    role: "Fetches pull-request diffs, branch metadata, and posts Change Passport summaries back as PR checks.",
    communication: "Authenticated webhook & REST payloads routed into FastAPI orchestrator.",
    connectsTo: ["backend"],
  },
  {
    id: "ast",
    layer: "INTELLIGENCE",
    name: "Code & Dependency Analyzer",
    techStack: "Python AST · Dependency Graph",
    status: "SIMULATED IN DEMO",
    role: "Parses changed syntax trees, resolves imports/callers, and computes downstream blast-radius paths.",
    communication: "Returns structured symbol and edge graphs consumed by test selection & UI.",
    connectsTo: ["testing", "database"],
  },
  {
    id: "ai",
    layer: "INTELLIGENCE",
    name: "AI Risk & Test Synthesizer",
    techStack: "OpenAI · Gemini · Anthropic",
    status: "PLANNED",
    role: "Generates plain-language risk explanations and drafts reusable regression tests from verified failures.",
    communication: "Prompted only with scoped diffs, AST context, and scanner traces.",
    connectsTo: ["backend", "testing"],
  },
  {
    id: "security",
    layer: "INTELLIGENCE",
    name: "Static Security Scanners",
    techStack: "Bandit · Semgrep",
    status: "SIMULATED IN DEMO",
    role: "Runs deterministic security rules for auth, crypto, injection, and access-control patterns.",
    communication: "Outputs normalized JSON findings merged into the risk assessment stage.",
    connectsTo: ["database"],
  },
  {
    id: "testing",
    layer: "EXECUTION",
    name: "Adaptive Test Runner",
    techStack: "Pytest · Project Test Frameworks",
    status: "SIMULATED IN DEMO",
    role: "Executes only tests linked to affected modules plus generated regression checks.",
    communication: "Runs inside isolated Docker containers and streams structured JUnit/JSON results.",
    connectsTo: ["docker"],
  },
  {
    id: "docker",
    layer: "EXECUTION",
    name: "Isolated Sandbox Execution",
    techStack: "Docker Containers",
    status: "PLANNED",
    role: "Executes untrusted AI-generated code and tests inside ephemeral, resource-capped containers.",
    communication: "No production credentials or host filesystem mounts permitted.",
    connectsTo: ["database"],
  },
  {
    id: "database",
    layer: "STORAGE",
    name: "Verification Ledger",
    techStack: "PostgreSQL",
    status: "PLANNED",
    role: "Persists repository mappings, dependency snapshots, risk findings, test history, and approval audit logs.",
    communication: "Stores immutable Change Passport records linked to commit SHAs.",
    connectsTo: ["frontend"],
  },
];

export const IMPACT_BENEFITS = [
  {
    number: "01",
    title: "Reduced Regression Risks",
    desc: "Surfaces hidden downstream impacts before AI-edited code reaches main branches.",
  },
  {
    number: "02",
    title: "Better Visibility Into Changes",
    desc: "Translates opaque multi-file AI diffs into readable component blast-radius maps.",
  },
  {
    number: "03",
    title: "Earlier Vulnerability Detection",
    desc: "Flags missing auth checks, weak token comparisons, and unguarded routes before review.",
  },
  {
    number: "04",
    title: "More Efficient Test Selection",
    desc: "Prioritizes tests connected to affected modules rather than running full suites blindly.",
  },
  {
    number: "05",
    title: "Improved Developer Confidence",
    desc: "Replaces guesswork with concrete test execution traces and dependency reasoning.",
  },
  {
    number: "06",
    title: "Evidence-Based Approval",
    desc: "Equips reviewers with a structured Change Passport to approve, edit, or reject cleanly.",
  },
];

export const EVALUATION_METRICS = [
  {
    name: "Regression Detection Rate",
    formula: "Caught regressions ÷ Total injected regressions",
    purpose: "Measures how reliably dependency-aware verification prevents breaking changes.",
  },
  {
    name: "Test Execution Time",
    formula: "Adaptive suite runtime vs Full suite runtime",
    purpose: "Tracks whether targeted selection shortens feedback loops during AI coding.",
  },
  {
    name: "Relevant Test Selection Accuracy",
    formula: "Impacted failures covered ÷ Total impacted failures",
    purpose: "Verifies the selector does not miss critical tests tied to downstream modules.",
  },
  {
    name: "Risk Detection Precision",
    formula: "Confirmed real risks ÷ Total raised risk alerts",
    purpose: "Ensures flagged authentication and security findings reflect genuine issues.",
  },
  {
    name: "False-Positive Rate",
    formula: "Benign edits flagged ÷ Total benign edits evaluated",
    purpose: "Monitors alert fatigue so developers continue trusting verification gates.",
  },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  horizon: string;
  statusLabel: string;
  summary: string;
  deliverables: string[];
  validationGoal: string;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "PHASE 01",
    title: "Repository Integration & Change Analysis",
    horizon: "PLANNED FOUNDATION",
    statusLabel: "Planned",
    summary:
      "Replace sample repository data with live GitHub App webhooks, Python AST parsing, and baseline dependency graph extraction.",
    deliverables: [
      "Read-only GitHub PR webhook ingestion via FastAPI",
      "AST-based symbol & import graph builder stored in PostgreSQL",
      "Automated diff-to-module impact mapping for Python repos",
    ],
    validationGoal: "Benchmark graph accuracy across curated open-source Python repositories.",
  },
  {
    phase: "PHASE 02",
    title: "Adaptive Testing & Regression Detection",
    horizon: "PLANNED CORE",
    statusLabel: "Planned",
    summary:
      "Execute real targeted test subsets inside ephemeral Docker sandboxes and persist failure-to-test regression drafts.",
    deliverables: [
      "Sandboxed Pytest execution runner with log streaming",
      "Dependency-guided test selection engine",
      "Human-reviewable regression test drafting workflow",
    ],
    validationGoal: "Measure regression detection rate and runtime delta vs full-suite runs.",
  },
  {
    phase: "PHASE 03",
    title: "Advanced Security & Risk Intelligence",
    horizon: "PLANNED HARDENING",
    statusLabel: "Planned",
    summary:
      "Combine Bandit/Semgrep static rulebooks with multi-provider LLM reasoning tuned to reduce false positives on AI-generated patches.",
    deliverables: [
      "Automated Bandit & Semgrep rule orchestration",
      "Domain policy engine for auth, payment, and database paths",
      "Precision tuning loop tracking reviewer feedback",
    ],
    validationGoal: "Evaluate risk precision and false-positive rate on seeded defect sets.",
  },
  {
    phase: "PHASE 04",
    title: "Continuous Verification Workflows",
    horizon: "PLANNED SCALE",
    statusLabel: "Planned",
    summary:
      "Embed Change Passports across multi-language CI/CD pipelines so every AI-assisted pull request carries portable verification evidence.",
    deliverables: [
      "GitHub Checks & PR comment Change Passport publishing",
      "Multi-language analyzers (TypeScript, Go, Java)",
      "Longitudinal audit trail and team reliability dashboards",
    ],
    validationGoal: "Pilot continuous verification gates with volunteer engineering teams.",
  },
];
