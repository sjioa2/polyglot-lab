# AI-DLC Master Bootstrap & Engineering Standard

> **Purpose:** This is the single source of truth for bootstrapping and operating any project under the **AI-Driven Development Life Cycle (AI-DLC)**. Any AI coding agent working in this repository MUST follow these rules, folder conventions, templates, and Human-in-the-Loop (HITL) gates without exception.

---

## 0. Agent Bootstrap Instructions (New Project Initialization)
When asked to initialize or scaffold a new project using this file:
1. Create the exact directory structure defined in **Section 1**.
2. Generate `AGENTS.md` at the repository root using **Section 2**.
3. Initialize `aidlc-docs/aidlc-state.md` and `aidlc-docs/audit.md` using **Section 3**.
4. Create `aidlc-docs/inception/intent.md` using **Section 4**.
5. Save the four reusable prompt files under `aidlc-docs/construction/prompts/` using **Section 6**.
6. **STOP** and ask the human for the project's **Intent** (or review the provided prompt) to begin **Phase 1 (Inception)**. Do NOT generate application code under `src/` or `infra/` until Phase 1 and Bolt Design are approved.

---

## 1. Mandatory Repository Folder Structure

```text
project-root/
├── AGENTS.md                        # Master AI instructions (stack, conventions, security rules)
├── .github/                         # CI/CD pipelines & automated quality gates
│   ├── copilot-instructions.md      # (Optional) IDE-specific agent instructions
│   └── workflows/                   # Lint, SAST, unit/integration test, and deploy gates
├── aidlc-docs/                      # All AI-DLC lifecycle artifacts
│   ├── aidlc-state.md               # Live tracker: current phase, active Unit/Bolt, status
│   ├── audit.md                     # Append-only log of HITL approvals & sign-offs
│   ├── inception/                   # Phase 1: Business intent & breakdown
│   │   ├── intent.md                # Core business problem, scope, and success metrics
│   │   ├── requirements.md          # Clarified functional & non-functional requirements
│   │   ├── units/                   # Independent work blocks (e.g., unit-01-ingestion.md)
│   │   └── adrs/                    # Architecture Decision Records (e.g., 001-db-choice.md)
│   ├── construction/                # Phase 2: Design & build artifacts
│   │   ├── bolts/                   # One subfolder per Bolt (short execution cycle)
│   │   │   └── bolt-01-core-api/
│   │   │       ├── plan.md          # Step-by-step execution checklist (approved before coding)
│   │   │       └── design.md        # Data models, API contracts, and edge cases
│   │   └── prompts/                 # Reusable team prompt templates for each phase
│   └── operations/                  # Phase 3: Deployment & reliability
│       ├── runbooks/                # Alert handling & rollback procedures
│       └── postmortems/             # AI-assisted root-cause analyses
├── src/                             # Application source code
├── tests/                           # Unit, integration, and contract test suites
└── infra/                           # Infrastructure as Code (Bicep, Terraform, Docker)
```

---

## 2. Master Operating Rules (`AGENTS.md` Template)

```markdown
# AGENTS.md — AI-DLC Operating Instructions

## 1. Workflow Rules (Mandatory)
- **Read State First:** Before starting any task, read `aidlc-docs/aidlc-state.md` to confirm the active Phase, Unit, and Bolt.
- **Design Before Code:** Never modify files under `src/` or `infra/` until `plan.md` and `design.md` for the active Bolt are explicitly approved by a human.
- **Update State After Every Step:** After completing a task or milestone, update `aidlc-docs/aidlc-state.md` and log any human approvals in `aidlc-docs/audit.md`.
- **Ask, Don't Assume:** If business rules, data contracts, or edge cases are ambiguous, stop and ask clarifying questions before generating code.

## 2. Architecture & Coding Standards
- **Tech Stack:** [Fill in project stack, e.g., .NET 10 / C#, SQL Server, Azure App Service]
- **Timestamps:** Store all dates/times in **UTC** in the database; convert to local time zones only at the presentation layer.
- **Models & Contracts:** Use dedicated, strongly typed DTOs and entity models; avoid generic/dynamic models for database CRUD.
- **Error Handling:** Never swallow exceptions. Log structured errors with correlation IDs and return RFC 7807 `ProblemDetails` for API failures.
- **Security:** Never hardcode secrets, connection strings, or API keys. Use environment variables or a secret manager.

## 3. Testing & Verification Gates
- Every new feature or bug fix in `src/` must include corresponding unit tests in `tests/`.
- Run the full build and test suite before marking a Bolt step as complete.
- Do not bypass or disable linter, static analysis, or security scan rules.

## 4. Forbidden Actions
- Do not run destructive database commands (`DROP`, `TRUNCATE`, unverified migrations) without explicit human approval.
- Do not commit `.env`, local credentials, or generated build artifacts.
- Do not merge PRs or trigger production deployments autonomously.
```

---

## 3. Lifecycle Tracking Templates

### 3.1 `aidlc-docs/aidlc-state.md`

```markdown
# AI-DLC Live State

**Last Updated (UTC):** YYYY-MM-DDTHH:MM:SSZ  
**Updated By:** [Engineer Name / AI Agent]

## Current Focus
- **Active Phase:** Inception | Construction | Operations
- **Active Unit:** `unit-01-[name]`
- **Active Bolt:** `bolt-01-[name]`
- **Current Status:** `Awaiting Approval` | `In Progress` | `In Review` | `Done`

## Bolt Progress Checklist
- [ ] Intent clarified and approved (`aidlc-docs/inception/intent.md`)
- [ ] Bolt design and plan drafted (`aidlc-docs/construction/bolts/bolt-01-[name]/`)
- [ ] Human sign-off on `plan.md` and `design.md`
- [ ] Implementation and unit tests completed
- [ ] CI checks (lint, SAST, tests) passing
- [ ] PR reviewed and merged

## Open Questions & Blockers
- [ ] *[List any unresolved questions or blockers here]*

## Next Immediate Action
> [Single clear instruction for the next AI session or engineer]
```

### 3.2 `aidlc-docs/audit.md`

```markdown
# AI-DLC Human Approval & Audit Log

> **Rule:** Append a new row for every mandatory HITL gate (Intent sign-off, ADR approval, Bolt plan/design sign-off, PR merge, Production deploy). Never delete past entries.

| Timestamp (UTC) | Phase | Gate / Decision | Artifact Link | Approved By | Notes / Conditions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| YYYY-MM-DDTHH:MMZ | Inception | Intent Approved | `aidlc-docs/inception/intent.md` | [Name] | Initial scope approved |
```

---

## 4. Phase 1 — Inception Template (`aidlc-docs/inception/intent.md`)

```markdown
# Intent: [Short Feature or System Name]

**Owner:** [Product / Tech Lead Name]  
**Date (UTC):** YYYY-MM-DD  
**Status:** Draft | Approved

## 1. Business Problem
*What problem are we solving, and why does it matter now?*
- [Describe the core problem]

## 2. Target Outcome & Success Metrics
- **Primary Metric:** [e.g., Latency, throughput, or time saved]
- **Quality Metric:** [e.g., Validation accuracy, zero silent drops]

## 3. Scope
### In Scope
- [Capability 1]
- [Capability 2]

### Out of Scope (Explicitly Excluded)
- [Non-goal 1 — prevents over-engineering]
- [Non-goal 2]

## 4. Constraints & Non-Functional Requirements
- **Performance / Volume:** [Targets]
- **Security & Compliance:** [Auth, encryption, PII rules]
- **Integrations:** [Upstream and downstream systems]

## 5. Proposed Units (High-Level Breakdown)
1. **Unit 01:** [Name & responsibility]
2. **Unit 02:** [Name & responsibility]
3. **Unit 03:** [Name & responsibility]
```

---

## 5. Phase 2 — Construction Templates

### 5.1 `aidlc-docs/construction/bolts/bolt-XX-[name]/design.md`

```markdown
# Bolt Design: [Bolt ID & Short Name]

**Parent Unit:** `unit-XX-[name]`  
**Related ADRs:** [e.g., `aidlc-docs/inception/adrs/001-db-choice.md`]

## 1. Architecture & Component Flow
1. Caller sends request / event arrives at `[Entry Point]`.
2. `[Validator]` enforces schema and business rules.
3. `[Service]` executes domain logic and persists via `[Repository]`.
4. Returns `[Response / Event]`.

## 2. Data Models & Contracts
### Input Contract (API / Event Payload)
```json
{
  "id": "string (required, UUID)",
  "createdAtUtc": "2026-01-01T00:00:00Z",
  "payload": {}
}
```

### Persistence Schema / Entity Changes
| Table / Entity | Column / Field | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `[table_name]` | `id` | `UNIQUEIDENTIFIER` | `PK, NOT NULL` | |
| `[table_name]` | `created_at_utc` | `DATETIME2(3)` | `NOT NULL` | Always UTC |

## 3. Edge Cases & Error Handling
| Scenario | Expected Behavior | HTTP Status / Action |
| :--- | :--- | :--- |
| Invalid or missing required field | Reject with structured `ProblemDetails` | `400 Bad Request` |
| Duplicate record / idempotency key | Ignore or return existing state safely | `200 OK` / `409 Conflict` |
| Downstream DB or queue timeout | Log with correlation ID; do not swallow | `503 Service Unavailable` / Retry |

## 4. Security & Non-Functional Notes
- **AuthZ / AuthN:** [Required scopes/roles]
- **PII / Logging:** [Masking and structured logging rules]
- **Performance Target:** [Latency/throughput target]

## 5. Test Plan
- **Unit Tests:** [Validation failures, mapping logic, edge cases]
- **Integration Tests:** [End-to-end persistence, idempotency check]
```

### 5.2 `aidlc-docs/construction/bolts/bolt-XX-[name]/plan.md`

```markdown
# Bolt Plan: [Bolt ID & Short Name]

**Parent Unit:** `unit-XX-[name]`  
**Owner:** [Engineer Name]  
**Created (UTC):** YYYY-MM-DD  
**Status:** Draft | Approved | In Progress | Done  
**Approved By:** [Human Reviewer Name & Date]

## 1. Objective
- [One sentence describing the exact vertical slice this Bolt delivers.]

## 2. Scope Boundaries
- **Files to Create/Modify:**
  - `src/[path/to/file]`
  - `tests/[path/to/test-file]`
- **Explicitly Out of Scope for This Bolt:**
  - [Deferred items]

## 3. Execution Steps
- [ ] **Step 1 — Contracts & Models:** Define strongly typed request/response DTOs and entity models.
- [ ] **Step 2 — Core Logic:** Implement service/handler logic per `design.md`.
- [ ] **Step 3 — Persistence / Integration:** Wire up repository, migrations, or external clients.
- [ ] **Step 4 — Tests:** Add unit tests (happy path + edge cases) and integration tests.
- [ ] **Step 5 — Verification:** Run build, full test suite, linter, and security checks.
- [ ] **Step 6 — State Update:** Update `aidlc-docs/aidlc-state.md` and open PR.

## 4. Definition of Done
- All acceptance criteria in `design.md` are verified by automated tests.
- Zero new linter warnings or SAST/secret-scan findings.
- Human PR review approved.
```

---

## 6. Phase Execution Prompts (`aidlc-docs/construction/prompts/`)

### 6.1 `01-inception-mob-elaboration.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/aidlc-state.md`, and `aidlc-docs/inception/intent.md`.

Facilitate Phase 1 (Inception):
1. Identify all ambiguities, missing edge cases, data contract gaps, and non-functional risks in `intent.md`.
2. Output a concise, numbered list of clarifying questions grouped by:
   - Business Rules & Scope
   - Data Contracts & Integrations
   - Security, Compliance & Scale
3. STOP and wait for human answers. Do not write requirements, Units, or code yet.

Once answered:
- Update `aidlc-docs/inception/requirements.md`.
- Break the work into independent Units under `aidlc-docs/inception/units/`.
- Draft needed ADRs under `aidlc-docs/inception/adrs/`.
- Update `aidlc-docs/aidlc-state.md` to `Awaiting Approval`.
```

### 6.2 `02-construction-bolt-design.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/aidlc-state.md`, and the target Unit spec: `aidlc-docs/inception/units/[unit-XX-name.md]`.

Start Bolt `[bolt-XX-name]` to deliver: `[1-sentence vertical slice goal]`.

1. Create `aidlc-docs/construction/bolts/[bolt-XX-name]/design.md` (component flow, strongly typed contracts, UTC schema changes, edge cases, `ProblemDetails` error handling, security, test plan).
2. Create `aidlc-docs/construction/bolts/[bolt-XX-name]/plan.md` (ordered file checklist and explicit out-of-scope items).
3. Update `aidlc-docs/aidlc-state.md` to `Awaiting Approval`.

Constraint: Do NOT create or modify any files under `src/`, `tests/`, or `infra/` until `plan.md` and `design.md` are explicitly approved.
```

### 6.3 `03-construction-bolt-build.md`
```markdown
Human approval has been granted for `aidlc-docs/construction/bolts/[bolt-XX-name]/plan.md` and `design.md`.

Read `AGENTS.md`, `plan.md`, and `design.md`, then execute:
1. Log the human approval in `aidlc-docs/audit.md` (Approved By: `[Name]`).
2. Implement the steps in `plan.md` strictly in order following `AGENTS.md`.
3. Write unit and integration tests in `tests/` covering every happy path and edge case in `design.md`.
4. Run the full build, test suite, and linter. Fix any failures before proceeding.
5. Check off completed items in `plan.md`, update `aidlc-docs/aidlc-state.md` to `In Review`, and summarize the diff for PR review.

Constraint: Stay strictly within the files listed in `plan.md`. Stop and ask before modifying out-of-scope files.
```

### 6.4 `04-operations-incident-triage.md`
```markdown
Read `AGENTS.md` and the relevant runbook(s) in `aidlc-docs/operations/runbooks/`.

Failure context (logs / stack trace / alert payload):
```text
[Paste logs, telemetry, or CI error here]
```

1. Identify the most likely root cause and trace it to exact files/lines in `src/` or `infra/`.
2. Propose a minimal, safe remediation plan (or rollback command for immediate mitigation).
3. Draft a postmortem under `aidlc-docs/operations/postmortems/YYYY-MM-DD-[short-title].md` with root cause, impact, and preventative test coverage.
4. STOP and wait for approval before modifying production code, infrastructure, or runbooks.
```