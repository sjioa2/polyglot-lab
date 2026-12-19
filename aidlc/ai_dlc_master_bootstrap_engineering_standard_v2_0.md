# AI-DLC Master Bootstrap & Engineering Standard (v2.0 — Stack-Agnostic & Multi-Dev)

> **Purpose:** Single source of truth for bootstrapping and operating any software project (Java, .NET, Python, Angular, React, Node, Go, Full-Stack, Serverless) under the **AI-Driven Development Life Cycle (AI-DLC)**. Any AI coding agent working in this repository MUST follow these rules, folder conventions, compatibility gates, and Human-in-the-Loop (HITL) approvals without exception.

---

## 0. Agent Bootstrap Instructions (New Project Initialization)
When asked to initialize or scaffold a new project using this file:
1. **Ask the human for the Stack Profile** (if not already provided): Language/Framework, Runtime/SDK version, Package Manager, Database, Cloud/Host, and External Tracker (Jira/ADO/GitHub Issues).
2. Create the exact directory structure defined in **Section 1**.
3. Generate `AGENTS.md` at the repository root using **Section 2** (filling in the Stack Profile & Command Matrix).
4. Create `aidlc-docs/inception/tech-stack.md` using **Section 3** and add the appropriate toolchain pinning file at root (e.g., `global.json`, `.nvmrc`, `.java-version`, `.python-version`, or `.tool-versions`).
5. Initialize `aidlc-docs/aidlc-state.md`, `aidlc-docs/audit.md`, and `aidlc-docs/work-items/impediments.md` using **Section 4**.
6. Create `aidlc-docs/inception/intent.md` using **Section 5**.
7. Save the six reusable prompt files under `aidlc-docs/construction/prompts/` using **Section 7**.
8. **STOP** and ask the human for the project's **Intent** to begin **Phase 1 (Inception)**. Do NOT generate application code under `src/` or `infra/` until Phase 1 and Bolt Design are approved.

---

## 1. Mandatory Repository Folder Structure

```text
project-root/
├── AGENTS.md                              # Master AI rules, Stack Profile, Command Matrix & Compatibility Gates
├── .tool-versions / global.json / .nvmrc  # Toolchain version pinning (prevents "works on my machine")
├── .github/                               # CI/CD pipelines & automated quality/dependency gates
│   ├── copilot-instructions.md            # (Optional) IDE-specific pointer to AGENTS.md
│   └── workflows/                         # Build, lint, SAST, dependency-audit, unit/integration tests
├── aidlc-docs/                            # All AI-DLC lifecycle & tracking artifacts
│   ├── aidlc-state.md                     # Lightweight team dashboard (active Units, Bolts, owners)
│   ├── audit.md                           # Append-only log of HITL approvals & sign-offs
│   ├── inception/                         # Phase 1: Business intent, stack contract & breakdown
│   │   ├── intent.md                      # Core business problem, scope, and success metrics
│   │   ├── tech-stack.md                  # Pinned runtimes, SDKs, lockfile policy & dependency matrix
│   │   ├── requirements.md                # Clarified functional & non-functional requirements
│   │   ├── units/                         # Independent work blocks (e.g., unit-01-auth.md)
│   │   └── adrs/                          # Architecture Decision Records (e.g., 001-framework-choice.md)
│   ├── work-items/                        # Multi-developer work tracking (isolated files = zero merge conflicts)
│   │   ├── impediments.md                 # Active blockers, SDK/version snags & permanent resolutions
│   │   ├── stories/                       # User Stories (e.g., US-101-user-login.md)
│   │   ├── tasks/                         # Tech tasks & upgrades (e.g., TASK-201-java-21-upgrade.md)
│   │   └── bugs/                          # Bug reports & fix logs (e.g., BUG-301-token-expiry.md)
│   ├── construction/                      # Phase 2: Design & build artifacts
│   │   ├── bolts/                         # One subfolder per Bolt (short vertical slice)
│   │   │   └── bolt-01-core-api/
│   │   │       ├── plan.md                # Step-by-step execution checklist (approved before coding)
│   │   │       └── design.md              # Contracts, schemas, compatibility check & edge cases
│   │   └── prompts/                       # Reusable team prompt templates (01 through 06)
│   └── operations/                        # Phase 3: Deployment & reliability
│       ├── runbooks/                      # Alert handling, env setup & rollback procedures
│       └── postmortems/                   # AI-assisted root-cause analyses
├── src/                                   # Application source code (backend / frontend / services)
├── tests/                                 # Unit, integration, e2e, and contract test suites
└── infra/                                 # Infrastructure as Code (Terraform, Bicep, Docker, Helm)
```

---

## 2. Master Operating Rules (`AGENTS.md` Template)

```markdown
# AGENTS.md — AI-DLC Operating Instructions

## 1. Stack Profile & Command Matrix (Fill Once Per Project)
- **Primary Stack:** [e.g., Java 21 / Spring Boot 3.4 | .NET 10 / Azure Functions v4 Isolated | Python 3.12 / FastAPI | Angular 19 | React 19 / TypeScript]
- **Runtime / SDK Pinning File:** [e.g., `global.json`, `.nvmrc`, `.java-version`, `.python-version`, `mise.toml`]
- **Package Manager & Lockfile:** [e.g., `NuGet / packages.lock.json` | `Maven / pom.xml` | `npm / package-lock.json` | `uv / uv.lock`]
- **Install Command:** `[e.g., dotnet restore | mvn dependency:resolve | npm ci | uv sync]`
- **Build / Compile Command:** `[e.g., dotnet build | mvn compile | npm run build]`
- **Lint / Format / Typecheck Command:** `[e.g., dotnet format --verify-no-changes | npm run lint && npm run typecheck | ruff check]`
- **Test Command:** `[e.g., dotnet test | mvn test | pytest | npm test]`
- **Dependency / Security Audit Command:** `[e.g., dotnet list package --vulnerable | npm audit | pip-audit | mvn dependency-check:check]`

## 2. Workflow Rules (Mandatory)
- **Read Context First:** Before starting any task, read `aidlc-docs/inception/tech-stack.md`, `aidlc-docs/work-items/impediments.md`, and your assigned Work Item (`US-XXX` / `TASK-XXX` / `BUG-XXX`) or Bolt folder.
- **Design Before Code:** Never modify files under `src/` or `infra/` until `plan.md` and `design.md` for the active Bolt (or root-cause plan for a `BUG-XXX`) are explicitly approved by a human.
- **Update State & Audit:** After completing a milestone, update your Work Item / Bolt file, refresh `aidlc-docs/aidlc-state.md`, and log human approvals in `aidlc-docs/audit.md`.
- **Ask, Don't Assume:** If business rules, data contracts, SDK compatibility, or edge cases are ambiguous, STOP and ask clarifying questions.

## 3. Dependency, SDK & Version Compatibility Rules (CRITICAL)
- **Verify Before Coding (Preflight):** Before adding code or packages, inspect the actual project manifest & lockfile (`*.csproj`, `pom.xml`, `build.gradle`, `package.json`, `pyproject.toml`) to verify exact installed versions. NEVER rely on training-data memory for package versions or SDK APIs.
- **Strict Runtime Alignment:** Only use APIs, language features, and SDK hosting models compatible with the exact pinned versions in `aidlc-docs/inception/tech-stack.md` (e.g., do not mix Azure Functions In-Process and Isolated Worker APIs, or React 18/19 deprecated hooks, or Java 17/21 removed modules).
- **No Silent Upgrades or Unapproved Packages:** Never bump a runtime/framework major version or introduce a new third-party dependency without documenting compatibility (transitive/peer dependencies, license, maintenance status) in `design.md` and getting explicit human approval.
- **Log Environment & Compatibility Fixes:** If a build/SDK/dependency impediment is encountered and resolved, immediately record the symptom and verified fix in `aidlc-docs/work-items/impediments.md` so other developers and AI sessions do not repeat it.

## 4. Architecture & Coding Standards (Stack-Agnostic)
- **Timestamps:** Store and transmit all dates/times in **UTC (ISO-8601)**; convert to local time zones only at the presentation/UI layer.
- **Models & Contracts:** Use strongly typed DTOs/interfaces/schemas (e.g., C# records, Java records, Pydantic models, TypeScript interfaces). Avoid untyped maps/dicts/any for API or DB boundaries.
- **Error Handling:** Never swallow exceptions. Log structured errors with a correlation/trace ID and return a standard error envelope (RFC 7807 `ProblemDetails` or project-defined JSON error schema).
- **Security:** Never hardcode secrets, tokens, or connection strings. Use environment variables or a secret manager. Validate and sanitize all external inputs.

## 5. Multi-Developer & Git Conventions
- **Branch Naming:** `<type>/<WORK-ITEM-ID>-<short-slug>` (e.g., `feat/US-101-oauth-login`, `fix/BUG-304-null-date`, `chore/TASK-202-dotnet11-upgrade`).
- **Commit Messages:** `<type>(<WORK-ITEM-ID>): <concise summary>` (Conventional Commits).
- **Scope Isolation:** Only modify files listed in your Bolt's `plan.md` or Bug's fix plan. If you must touch shared files (config, lockfiles, shared DTOs), coordinate and note it in `aidlc-state.md` to avoid merge conflicts.
- **Zero-Conflict State:** Keep detailed progress inside your own Bolt/Story/Bug file; only update your single row in `aidlc-docs/aidlc-state.md`.

## 6. Testing & Verification Gates
- Every new feature in `src/` must include corresponding unit/integration tests in `tests/`.
- Every bug fix (`BUG-XXX`) MUST start with a failing test that reproduces the bug before applying the fix.
- Run the full **Build + Lint/Typecheck + Test + Dependency Audit** commands from Section 1 before marking any step complete.
- Never bypass, disable, or suppress linter, compiler, SAST, or test checks.

## 7. Forbidden Actions
- Do not run destructive database commands (`DROP`, `TRUNCATE`, unverified migrations) without explicit human approval.
- Do not commit `.env`, local credentials, private keys, or generated build artifacts.
- Do not delete lockfiles to "fix" dependency errors without human review.
- Do not merge PRs or trigger production deployments autonomously.
```

---

## 3. Stack & Environment Contract (`aidlc-docs/inception/tech-stack.md`)

```markdown
# Tech Stack & Compatibility Contract

**Last Verified (UTC):** YYYY-MM-DD  
**Verified By:** [Tech Lead / Architect]

## 1. Pinned Runtimes & Tooling
| Component | Exact Version / Range | Pinning File | Notes / Hosting Model |
| :--- | :--- | :--- | :--- |
| Language / Runtime | e.g., `.NET 10.0.x` / `Java 21 LTS` / `Node 22 LTS` / `Python 3.12` | `global.json` / `.nvmrc` | |
| Primary Framework | e.g., `Spring Boot 3.4.x` / `Angular 19.x` / `FastAPI 0.115.x` | `pom.xml` / `package.json` | |
| Cloud / Serverless SDK | e.g., `Azure Functions v4 (Isolated Worker)` | `*.csproj` | **Explicitly exclude In-Process SDK** |
| Database & Migration Tool | e.g., `PostgreSQL 16 + Flyway` / `SQL Server + EF Core` | `docker-compose.yml` | |
| Package Manager | e.g., `npm 10` / `uv` / `Maven 3.9` | Lockfile committed: **Yes** | Always use frozen/CI install |

## 2. Approved Core Libraries
| Concern | Approved Package | Pinned Version | Notes |
| :--- | :--- | :--- | :--- |
| HTTP / API Client | [Package] | `x.y.z` | |
| Validation | [Package] | `x.y.z` | |
| Logging / Telemetry | [Package] | `x.y.z` | OpenTelemetry / structured JSON |
| Testing | [Package] | `x.y.z` | |

## 3. Known Compatibility Constraints & Forbidden Packages
- **Do NOT use:** [e.g., `Microsoft.Azure.WebJobs` (legacy in-process), `javax.*` (use `jakarta.*` for Java 21/Spring 3), `moment.js`]
- **Known Version Constraints:** [e.g., `Library X v4.x` requires `SDK Y >= 2.1`; do not upgrade `Z` past `v5.x` until runtime migrates]

## 4. Upgrade Policy
- Patch updates: Allowed in normal Bolts with green CI.
- Minor/Major framework or runtime upgrades (e.g., `.NET 10 -> 11`, `Java 17 -> 21`): Must be tracked as a dedicated `TASK-XXX` using Prompt `05-dependency-and-upgrade.md`.
```

---

## 4. Multi-Developer Tracking & Lifecycle Templates

### 4.1 `aidlc-docs/aidlc-state.md` (Team Dashboard — Low Merge Conflict)
```markdown
# AI-DLC Team Live Dashboard

**Last Updated (UTC):** YYYY-MM-DDTHH:MM:SSZ  
**Active Phase:** Inception | Construction | Operations

## Active Work Streams (1 Row Per Developer / Active Branch)
| Work Item ID | Type | Title / Bolt | Assignee | Branch | Status | Artifact Link |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `US-101` | Story | `bolt-01-auth-api` | @dev1 | `feat/US-101-auth` | `In Progress` | `aidlc-docs/construction/bolts/bolt-01-auth-api/plan.md` |
| `BUG-301` | Bug | Fix token UTC skew | @dev2 | `fix/BUG-301-utc` | `In Review` | `aidlc-docs/work-items/bugs/BUG-301-utc.md` |
| `TASK-201` | Task | Upgrade SDK v4.x | @dev3 | `chore/TASK-201-sdk` | `Blocked` | `aidlc-docs/work-items/tasks/TASK-201-sdk.md` |

## Active Blockers & Impediments
- See `aidlc-docs/work-items/impediments.md` (Current Open Count: `0`)

## Next Immediate Actions
- **@dev1:** Complete Step 4 (tests) in `bolt-01-auth-api/plan.md`.
- **@dev2:** Awaiting PR review for `BUG-301`.
```

### 4.2 `aidlc-docs/work-items/impediments.md` (Compatibility & Blocker Registry)
```markdown
# Impediments, Environment & Compatibility Log

> **Purpose:** Record every SDK mismatch, missing dependency, CI failure, or team blocker along with its verified fix so no developer or AI agent wastes time on the same issue twice.

| ID | Date (UTC) | Category | Symptom / Error | Root Cause | Verified Resolution / Workaround | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMP-001` | YYYY-MM-DD | `SDK / Dependency` | e.g., `Could not load file or assembly...` | Mixed In-Process & Isolated Azure Functions packages | Removed `Microsoft.NET.Sdk.Functions`; pinned `Microsoft.Azure.Functions.Worker.Sdk` v2.x | @dev1 | `Resolved` |
```

### 4.3 `aidlc-docs/work-items/stories/US-XXX-template.md`
```markdown
# User Story: US-XXX — [Short Title]

**External Link:** [Jira / ADO / GitHub Issue URL]  
**Parent Unit:** `unit-XX-[name]`  
**Assignee:** @[dev]  
**Priority:** High | Medium | Low  
**Status:** Backlog | In Design | Awaiting Approval | In Progress | In Review | Done

## User Story
As a **[persona]**, I want **[capability]** so that **[business value]**.

## Acceptance Criteria
- [ ] **Given** [context], **When** [action], **Then** [observable outcome].
- [ ] **Given** [edge case], **When** [invalid input], **Then** [standard error response].

## Linked Bolts & Tasks
- [ ] `aidlc-docs/construction/bolts/bolt-XX-[name]/plan.md`
- [ ] `aidlc-docs/work-items/tasks/TASK-XXX-[name].md`
```

### 4.4 `aidlc-docs/work-items/bugs/BUG-XXX-template.md`
```markdown
# Bug Report & Fix Log: BUG-XXX — [Short Title]

**External Link:** [Jira / ADO / GitHub Issue URL]  
**Severity:** Critical | High | Medium | Low  
**Assignee:** @[dev]  
**Branch:** `fix/BUG-XXX-[slug]`  
**Status:** Triage | Fix Approved | In Progress | In Review | Done

## 1. Reproduction & Environment
- **Runtime / Stack Version:** [e.g., Java 21.0.2 / Node 22.11 / .NET 10.0.1]
- **Steps to Reproduce:**
  1. [Step 1]
  2. [Step 2]
- **Expected Behavior:** [What should happen]
- **Actual Behavior / Error Log:** [Exact error / stack trace]

## 2. Root Cause Analysis
- **File(s) & Line(s):** `src/[path]:[line]`
- **Cause:** [Why it failed — logic bug, version mismatch, missing dependency, race condition]

## 3. Minimal Fix Plan (Requires Approval Before Editing `src/`)
- [ ] Add failing regression test in `tests/[path]` reproducing the bug.
- [ ] Apply minimal fix in `src/[path]`.
- [ ] Run full build, lint, test, and dependency audit commands.
```

### 4.5 `aidlc-docs/audit.md`
```markdown
# AI-DLC Human Approval & Audit Log

> **Rule:** Append a new row for every mandatory HITL gate (Intent sign-off, Tech Stack/Dependency approval, ADR approval, Bolt plan/design sign-off, Bug fix approval, PR merge, Production deploy). Never delete past entries.

| Timestamp (UTC) | Work Item | Phase | Gate / Decision | Artifact Link | Approved By | Notes / Conditions |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| YYYY-MM-DDTHH:MMZ | `INIT` | Inception | Intent & Tech Stack Approved | `aidlc-docs/inception/tech-stack.md` | [Name] | Stack pinned |
```

---

## 5. Phase 1 — Inception Template (`aidlc-docs/inception/intent.md`)

```markdown
# Intent: [Short Feature or System Name]

**Owner:** [Product / Tech Lead Name]  
**Date (UTC):** YYYY-MM-DD  
**Status:** Draft | Approved

## 1. Business Problem
- [Describe the core problem and why it matters now]

## 2. Target Outcome & Success Metrics
- **Primary Metric:** [e.g., Latency, throughput, conversion, or time saved]
- **Quality Metric:** [e.g., Zero silent drops, <0.1% error rate, test coverage target]

## 3. Scope
### In Scope
- [Capability 1]
- [Capability 2]

### Out of Scope (Explicitly Excluded)
- [Non-goal 1 — prevents over-engineering]

## 4. Constraints & Non-Functional Requirements
- **Performance / Volume:** [Targets]
- **Security & Compliance:** [Auth, encryption, PII/GDPR/HIPAA rules]
- **Integrations:** [Upstream/downstream APIs, queues, databases]

## 5. Proposed Units (High-Level Breakdown)
1. **Unit 01:** [Name & responsibility]
2. **Unit 02:** [Name & responsibility]
```

---

## 6. Phase 2 — Construction Templates (Stack-Agnostic)

### 6.1 `aidlc-docs/construction/bolts/bolt-XX-[name]/design.md`

```markdown
# Bolt Design: [Bolt ID & Short Name]

**Work Item(s):** `US-XXX` / `TASK-XXX`  
**Parent Unit:** `unit-XX-[name]`  
**Assignee:** @[dev]  
**Related ADRs:** [e.g., `aidlc-docs/inception/adrs/001-db-choice.md`]

## 1. Pre-Flight Stack & Dependency Compatibility Check
- **Verified Runtime / SDK:** [Exact version verified from `tech-stack.md` & local manifest]
- **New / Updated Dependencies Required:** `None` *(or list package, exact version, transitive compatibility check, and license)*
- **Shared Files Impacted (Multi-Dev Coordination):** [e.g., `package.json`, `pom.xml`, shared DTOs — or `None`]

## 2. Architecture & Component Flow
1. Caller / UI / Event triggers `[Entry Point]`.
2. `[Validator / Schema]` enforces input contract and business rules.
3. `[Service / Domain Handler]` executes logic and persists via `[Repository / Client]`.
4. Returns `[Typed Response / Event / UI State]`.

## 3. Data Models & Contracts
### Input / Output Contract (API, Event, or Component Props)
```json
{
  "id": "string (UUID, required)",
  "createdAtUtc": "2026-01-01T00:00:00Z",
  "payload": {}
}
```

### Persistence / State Schema Changes (Stack-Agnostic)
| Entity / Table / Collection | Field / Column | Logical Type | Constraints | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `[entity_name]` | `id` | `UUID / String` | `PK, NOT NULL` | |
| `[entity_name]` | `created_at_utc` | `Timestamp (UTC)` | `NOT NULL` | Always UTC |

## 4. Edge Cases & Error Handling
| Scenario | Expected Behavior | Status / Action |
| :--- | :--- | :--- |
| Invalid or missing required field | Reject with standard error envelope | `400 Bad Request` / UI validation |
| Duplicate record / idempotency key | Return existing state safely | `200 OK` / `409 Conflict` |
| Downstream timeout / dependency failure | Log with correlation ID; do not swallow | `503 Service Unavailable` / Retry |

## 5. Security & Non-Functional Notes
- **AuthN / AuthZ:** [Required roles/scopes]
- **PII / Logging:** [Masking & structured logging rules]
- **Performance Target:** [Latency/render/throughput target]

## 6. Test Plan
- **Unit Tests:** [Validation, domain rules, edge cases]
- **Integration / E2E Tests:** [Persistence, API contract, or UI flow]
```

### 6.2 `aidlc-docs/construction/bolts/bolt-XX-[name]/plan.md`

```markdown
# Bolt Plan: [Bolt ID & Short Name]

**Work Item(s):** `US-XXX`  
**Parent Unit:** `unit-XX-[name]`  
**Assignee:** @[dev]  
**Branch:** `feat/US-XXX-[slug]`  
**Created (UTC):** YYYY-MM-DD  
**Status:** Draft | Approved | In Progress | In Review | Done  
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
- [ ] **Step 0 — Preflight Check:** Verify runtime version and manifest/lockfile alignment per `tech-stack.md`.
- [ ] **Step 1 — Contracts & Models:** Define strongly typed DTOs, schemas, or interfaces.
- [ ] **Step 2 — Core Logic:** Implement service/component/handler logic per `design.md`.
- [ ] **Step 3 — Persistence / Integration:** Wire up repository, migrations, or external/API clients.
- [ ] **Step 4 — Tests:** Add unit and integration/E2E tests (happy path + edge cases).
- [ ] **Step 5 — Verification:** Run Build, Lint/Typecheck, Test, and Dependency Audit commands from `AGENTS.md`.
- [ ] **Step 6 — State Update:** Update `aidlc-docs/aidlc-state.md`, check off `US-XXX`, and prepare PR summary.

## 4. Definition of Done
- All acceptance criteria in `US-XXX` and `design.md` verified by automated tests.
- Zero new linter, typecheck, SAST, or vulnerable-dependency findings.
- Human PR review approved.
```

---

## 7. Phase Execution Prompts (`aidlc-docs/construction/prompts/`)

### 7.1 `01-inception-mob-elaboration.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/inception/intent.md`, and `aidlc-docs/inception/tech-stack.md`.

Facilitate Phase 1 (Inception):
1. Identify all ambiguities, missing edge cases, data contract gaps, SDK/version risks, and non-functional gaps.
2. Output a concise, numbered list of clarifying questions grouped by:
   - Business Rules & Scope
   - Data Contracts & Integrations
   - Tech Stack, SDK Versions & Compatibility
   - Security, Compliance & Scale
3. STOP and wait for human answers. Do not write requirements, stories, Units, or code yet.

Once answered:
- Update `aidlc-docs/inception/requirements.md` and finalize `aidlc-docs/inception/tech-stack.md`.
- Break work into independent Units under `aidlc-docs/inception/units/` and initial User Stories under `aidlc-docs/work-items/stories/`.
- Draft needed ADRs under `aidlc-docs/inception/adrs/`.
- Update `aidlc-docs/aidlc-state.md` to `Awaiting Approval`.
```

### 7.2 `02-construction-bolt-design.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md`, `aidlc-docs/work-items/impediments.md`, and target Work Item `aidlc-docs/work-items/stories/[US-XXX.md]`.

Start Bolt `[bolt-XX-name]` (Assignee: `@[dev]`, Branch: `[branch-name]`) to deliver: `[1-sentence goal]`.

1. Inspect the actual dependency manifest/lockfile in the repo to verify installed versions (Preflight Check).
2. Create `aidlc-docs/construction/bolts/[bolt-XX-name]/design.md` (including Pre-Flight Compatibility Check, contracts, UTC schema, edge cases, security, and test plan).
3. Create `aidlc-docs/construction/bolts/[bolt-XX-name]/plan.md` (ordered checklist, exact file list, out-of-scope items).
4. Add/update your row in `aidlc-docs/aidlc-state.md` to `Awaiting Approval`.

Constraint: Do NOT create or modify any files under `src/`, `tests/`, or `infra/` until `plan.md` and `design.md` are explicitly approved.
```

### 7.3 `03-construction-bolt-build.md`
```markdown
Human approval has been granted for `aidlc-docs/construction/bolts/[bolt-XX-name]/plan.md` and `design.md`.

Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md`, `plan.md`, and `design.md`, then execute:
1. Log the human approval in `aidlc-docs/audit.md` (Work Item: `[US-XXX]`, Approved By: `[Name]`).
2. Implement the steps in `plan.md` strictly in order following `AGENTS.md`.
3. Write unit and integration tests in `tests/` covering every happy path and edge case in `design.md`.
4. Run the Build, Lint/Typecheck, Test, and Dependency Audit commands from `AGENTS.md`. Fix all failures before proceeding.
5. If you hit and resolve any SDK/environment/dependency snag, log it in `aidlc-docs/work-items/impediments.md`.
6. Check off completed items in `plan.md`, update your row in `aidlc-docs/aidlc-state.md` to `In Review`, and summarize the diff for PR review.

Constraint: Stay strictly within the files listed in `plan.md`. Stop and ask before modifying out-of-scope files or adding unapproved packages.
```

### 7.4 `04-operations-incident-triage.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md`, `aidlc-docs/work-items/impediments.md`, and relevant runbooks in `aidlc-docs/operations/runbooks/`.

Failure context (logs / stack trace / alert payload):
```text
[Paste logs, telemetry, or CI error here]
```

1. Identify the most likely root cause (code bug, config drift, or SDK/dependency incompatibility) and trace it to exact files/lines.
2. Propose a minimal, safe remediation plan (and immediate rollback command if production is impacted).
3. Draft a postmortem under `aidlc-docs/operations/postmortems/YYYY-MM-DD-[short-title].md` and log any environment/SDK issue in `impediments.md`.
4. STOP and wait for approval before modifying production code, dependencies, or infrastructure.
```

### 7.5 `05-dependency-and-upgrade.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md`, and inspect the repository's actual manifest/lockfiles and toolchain pinning files.

Target Upgrade (`TASK-XXX`): Upgrade `[runtime / framework / SDK]` from `[current version]` to `[target version]` (e.g., `.NET 10 -> 11`, `Java 17 -> 21`, `Angular 18 -> 19`, `Azure Functions SDK`).

Phase A — Compatibility Audit (DO NOT MODIFY CODE YET):
1. List all affected manifests, lockfiles, Dockerfiles, CI workflows, and toolchain pinning files.
2. Identify breaking API changes, removed/deprecated symbols, and incompatible transitive/peer dependencies.
3. Produce a compatibility matrix and step-by-step migration plan in `aidlc-docs/work-items/tasks/[TASK-XXX.md]`.
4. STOP and wait for human approval.

Phase B — Execute After Approval:
1. Log approval in `aidlc-docs/audit.md`.
2. Update pinning files, manifests, lockfiles, and affected `src/`/`tests/`/`infra/` code.
3. Run Build, Lint/Typecheck, full Test suite, and Dependency Audit commands.
4. Update `aidlc-docs/inception/tech-stack.md` and record any migration gotchas in `aidlc-docs/work-items/impediments.md`.
```

### 7.6 `06-bugfix-and-hotfix.md`
```markdown
Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md`, and `aidlc-docs/work-items/impediments.md`.

Bug Report (`BUG-XXX`):
[Paste error message, stack trace, or steps to reproduce]

Phase A — Diagnosis & Plan (DO NOT MODIFY `src/` YET):
1. Create `aidlc-docs/work-items/bugs/BUG-XXX-[slug].md` using the bug template.
2. Trace the root cause to exact files/lines (check for version/dependency mismatch as well as logic errors).
3. Propose the minimal fix and the exact regression test that will reproduce the bug.
4. STOP and wait for human approval.

Phase B — Execute After Approval:
1. Log approval in `aidlc-docs/audit.md`.
2. Write the failing regression test first and confirm it fails for the expected reason.
3. Apply the minimal fix in `src/` and verify the regression test + full test/lint/build suite pass.
4. Update `BUG-XXX`, update your row in `aidlc-docs/aidlc-state.md` to `In Review`, and summarize the PR diff.
```