# AI-DLC Master Bootstrap & Engineering Standard — .NET Backend Edition (v4.0)

> **Purpose:** Reusable baseline for bootstrapping and operating **.NET backend services** (ASP.NET Core Minimal APIs, Worker Services, or Azure Functions Isolated) under an **adaptive, risk-based AI-Driven Development Life Cycle (AI-DLC)**. Select the host, framework, data stores, packages, and performance techniques per project; the examples below are not universal requirements. Verify support and package versions against current official sources before adopting them.

---

## 0. Risk-Based Workflow & Approval Rules

### 0.1 Change Tiers (Use the Lightest Safe Path)

| Tier | Scope Examples | Required Workflow | Human Approval Gate |
| :--- | :--- | :--- | :--- |
| **Tier 1 — Fast-Track** | Small, reversible bug fixes, urgent hotfixes, test additions, non-breaking config/doc tweaks | Diagnose → failing test (for bugs) → minimal fix → run `dotnet` verification commands | **PR review before merge** (no pre-code design gate) |
| **Tier 2 — Standard Bolt** | New endpoints/features, non-trivial logic, new NuGet packages, EF Core/SQL schema or index changes | Draft `design.md` & `plan.md` → **Gate** → implement → verify → PR | **Explicit approval of `design.md`/`plan.md`** before editing `src/` or `infra/`, plus PR review |
| **Tier 3 — High-Risk** | .NET SDK/TFM or Functions worker upgrades, destructive migrations, auth/security changes | Compatibility audit → ADR → phased plan → **Gate** → implement → verify → PR | **Explicit lead/architect approval** before changes + staged verification + PR review |

### 0.2 What Counts as Human Approval
* **Valid Approval:** Explicit written sign-off from a human reviewer/owner in the active chat, PR, or linked issue stating what is approved (e.g., *"Approved `bolt-01` design — @alex"*).
* **Strict Recording Rule:** Record **only** approvals actually observed (approver handle, UTC timestamp, scope, source). **Never** pre-fill or assume approval from a template. If missing for Tier 2/3, **STOP and ask**.

### 0.3 New .NET Project Bootstrap Sequence
1. Ask the human for: initial business intent and actors/outcomes; a currently supported Target Framework (verify the .NET support lifecycle); Host Type (ASP.NET Core Minimal API, Background Worker, or Azure Functions Isolated); persistence/messaging services; deployment environment; security constraints; and Expected Workload.
2. Create the folder structure in **Section 1**.
3. Create root pinning & dependency files: `global.json`, `Directory.Build.props`, `Directory.Packages.props` (Central Package Management).
4. Create the lean root `AGENTS.md` (**Section 2**), `aidlc-docs/inception/tech-stack.md` (**Section 3**), and `aidlc-docs/inception/intent.md` (**Section 5**) from the agreed inputs.
5. Save the work-item templates (**Section 6**) and prompts (**Section 7**) under `aidlc-docs/`.
6. **STOP** and ask clarifying Inception questions for unresolved requirements before implementing business features (or scaffold the ASP.NET Core starter from **Section 8** if explicitly requested).

---

## 1. Compact, Conflict-Free .NET Repository Structure

```text
project-root/
├── AGENTS.md                           # Short root AI rules, Risk Tiers, dotnet Command Matrix
├── global.json                         # Pins exact .NET SDK version (prevents SDK drift)
├── Directory.Build.props               # Shared TFM, Nullable=enable, ImplicitUsings, Analyzers, Lockfile
├── Directory.Packages.props            # Central Package Management (CPM) — single version truth
├── Solution.slnx                       # Modern compact XML solution file (.NET 9/10+)
├── .github/workflows/ci.yml            # Restore (--locked-mode), build, test, vulnerable-package check
├── aidlc-docs/
│   ├── inception/
│   │   ├── intent.md                   # Business problem, scope, expected workload
│   │   ├── tech-stack.md               # Pinned SDK/packages, agreed perf targets, forbidden packages
│   │   ├── units/                      # Domain slices (unit-01-ingestion.md)
│   │   └── adrs/                       # Architecture Decision Records
│   ├── work-items/                     # 1 file per item = zero merge conflicts (or use Jira/ADO/GitHub)
│   │   ├── impediments.md              # SDK/NuGet/runtime gotchas & permanent fixes
│   │   ├── stories/                    # US-101-*.md
│   │   ├── tasks/                      # TASK-201-*.md
│   │   └── bugs/                       # BUG-301-*.md
│   ├── construction/
│   │   ├── bolts/bolt-XX-<name>/       # Tier 2/3 only: design.md + plan.md (with local Approval Log)
│   │   └── prompts/                    # Reusable prompts (01–08)
│   └── operations/                     # Runbooks & postmortems
├── src/
│   └── ServiceName/                     # API host; use host-specific projects for workers/functions
│       ├── ServiceName.csproj
│       ├── packages.lock.json            # Per-project lock file; commit after restore
│       ├── Program.cs                  # Host-specific composition root and DI
│       ├── Features/                   # Vertical slices (Endpoint, Handler, Validator, Query, DTOs)
│       └── Shared/                     # Minimal kernel (DB factory, ProblemDetails, JsonContext)
├── tests/
│   ├── ServiceName.UnitTests/          # xUnit / TUnit fast unit tests
│   └── ServiceName.IntegrationTests/   # WebApplicationFactory + Testcontainers
├── benchmarks/
│   └── ServiceName.Benchmarks/         # BenchmarkDotNet (added when profiling hot paths)
└── infra/                              # Multi-stage chiseled Dockerfile, Bicep/Terraform, migrations
```

---

## 2. Lean Root `AGENTS.md` Template (.NET)

````markdown
# AGENTS.md — .NET Backend AI Operating Rules

> **Read First:** This file + `aidlc-docs/inception/tech-stack.md` + `Directory.Packages.props` + your assigned Work Item/Bolt.

## 1. .NET Stack Profile & Verification Commands
- **Stack:** [Currently supported .NET TFM | selected host (ASP.NET Core / Worker / Azure Functions Isolated) | selected persistence and messaging services]
- **Pinning & CPM:** `global.json` + `Directory.Build.props` + `Directory.Packages.props` + `packages.lock.json`
- **Restore:** `dotnet restore --locked-mode`
- **Build:** `dotnet build --no-restore -c Release`
- **Format / Analyzers:** `dotnet format --verify-no-changes`
- **Test:** `dotnet test --no-build -c Release`
- **Security / Dependency Audit:** `dotnet list package --vulnerable --include-transitive`

## 2. Risk-Based Workflow & Approval Gate
- **Tier 1 (Small, reversible fix / urgent hotfix):** Diagnose → failing test (for bugs) → minimal fix → verify → PR.
- **Tier 2 (New feature, contract/schema change, new NuGet package):** Draft `design.md` & `plan.md` → **STOP for explicit human approval** → implement → verify → PR.
- **Tier 3 (.NET SDK/TFM upgrade, destructive migration, auth/security change):** Audit + ADR → **STOP for explicit lead approval** → implement → verify → PR.
- **Approval Integrity:** Record only actual human approvals observed (approver, UTC time, scope, source). Never assume or fabricate approval.

## 3. .NET Engineering Rules (Applies When & Verify Via)

| Rule | Applies When | Verify Via |
| :--- | :--- | :--- |
| **Preflight SDK & CPM Check:** Inspect `global.json`, `Directory.Build.props`, and `Directory.Packages.props` before adding code or packages. Never add `Version="..."` directly in `.csproj` when CPM is enabled. | Always before coding or adding packages | Inspect CPM files + `dotnet restore --locked-mode` |
| **Strict Hosting Model Alignment:** Never mix Azure Functions In-Process (`Microsoft.NET.Sdk.Functions`, `Microsoft.Azure.WebJobs`) with Isolated Worker (`Microsoft.Azure.Functions.Worker`). | Any Azure Functions project | Check `.csproj` + `Directory.Packages.props` |
| **JSON & Contracts:** Prefer `System.Text.Json` for new code. Use source generation when Native AOT/trimming, startup cost, or measured serialization overhead justifies it. Use `DateTimeOffset` for instants and normalize to UTC; use RFC 7807 `ProblemDetails` for HTTP errors. | New APIs, events, and message contracts | Contract tests; verify AOT/trimming requirements when applicable |
| **Streaming & Allocation:** Stream inputs whose size is large, unbounded, or constrained by an agreed memory budget. Consider `IAsyncEnumerable<T>`, `Stream`, `PipeReader`, `Utf8JsonReader`, or a suitable CSV parser. Use `Span<T>` / `ArrayPool<T>` only where they simplify a measured bottleneck. | File upload, bulk ingestion, or payloads exceeding project limits | Memory/streaming test + code review |
| **Async End-to-End & Cancellation:** Propagate `CancellationToken` to all DB/HTTP/Queue calls. Never block thread-pool threads with `.Result`, `.Wait()`, or `.GetAwaiter().GetResult()`. | All I/O-bound endpoints and workers | Analyzer rules + async/cancellation tests |
| **Bounded Queries & Measured Indexing:** Bound result sets and project only needed columns; use `AsNoTracking()` for read-only EF Core queries. Choose Dapper or provider-specific bulk APIs only when workload and measurements justify them. Check query plans and write cost before adding indexes. | Any new/modified DB query or bulk write | Query-count check + provider-appropriate query plan in `design.md` |
| **Conditional Retries & Resilience:** Use `Microsoft.Extensions.Http.Resilience` (Polly v8). Retry only transient failures when safe to repeat, with bounded attempts, backoff + jitter, `CancellationToken`, and `Retry-After`. Never retry non-idempotent ops without an idempotency safeguard. | Any outbound HTTP (`IHttpClientFactory`) or external client | Unit tests for transient vs. non-transient & idempotency |
| **Conditional Caching:** Add `HybridCache` / `IMemoryCache` / Redis only when there is a measured need or clear freshness requirement. Define TTL, size limit, and invalidation rule. | Hot read paths with proven latency/load need | Metric/benchmark baseline + invalidation test |
| **Logging & Security:** Use structured logs; never log secrets, credentials, or unnecessary PII. Consider `[LoggerMessage]` on high-volume paths. Use trace context where observability is configured. Validate external input at the boundary. | Always | Secret scan + analyzer checks + log review |

## 4. Heuristics to Investigate (Prompts, Not Pass/Fail Rules)
- **Large files or pass-through layers:** If a slice file grows unwieldy or a wrapper adds no behavior, consider splitting or simplifying—do not refactor arbitrarily.
- **Heavy CPU/allocation hot paths:** Profile with `BenchmarkDotNet`, `dotnet-trace`, or suitable production telemetry before optimizing with `ValueTask`, `Span<T>`, or `ObjectPool`.
- **Repeated NuGet/SDK snags:** Log verified fixes in `aidlc-docs/work-items/impediments.md`.

## 5. Forbidden Actions
- Never run destructive DB commands (`DROP`, `TRUNCATE`, unverified migrations) without explicit human approval.
- Never commit `.env`, `appsettings.Development.json` secrets, or delete `packages.lock.json` to bypass conflicts without human review.
- Never merge PRs or deploy to production autonomously.
````

---

## 3. Optional .NET Stack Choices (`aidlc-docs/inception/tech-stack.md`)

````markdown
# .NET Tech Stack, Dependencies & Workload Targets

**Last Verified (UTC):** YYYY-MM-DD | **Verified By:** [Tech Lead]

> Select only dependencies needed by this project. The options below are examples, not required packages or universal performance winners. Verify support, compatibility, license, security posture, and current stable versions before pinning them.

## 1. Pinned Runtime & Build Configuration
- **SDK Pin (`global.json`):** Exact SDK version selected and verified for this repository; choose roll-forward behavior deliberately.
- **Target Framework (`Directory.Build.props`):** Currently supported TFM selected for this project, `<Nullable>enable</Nullable>`, `<RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>`.
- **Container Base Image:** Match the selected TFM and host (ASP.NET Core, Worker, or Functions); verify supported tags and security updates.

## 2. Candidate Technologies (Choose Per Workload)
| Concern | Candidate | When It May Fit | Trade-offs / Avoid |
| :--- | :--- | :--- | :--- |
| **Web / API** | ASP.NET Core Minimal APIs or MVC | Choose by API complexity, team familiarity, and required framework features | Do not assume one hosting style is always faster or simpler |
| **JSON Parsing** | `System.Text.Json`; source generation is optional | Built-in serializer; source generation can help AOT, trimming, or measured overhead | Add other serializers only for a concrete compatibility or feature need |
| **CSV / Tabular Parsing** | A maintained streaming CSV parser appropriate to the format | Large or streamed inputs with bounded memory | Avoid full-file buffering when input size is unbounded |
| **Binary / Line Parsing** | `Stream`, `PipeReader`, or span-based parsing | Backpressure or allocation limits justify the added complexity | Avoid custom pipelines when ordinary streaming is sufficient |
| **SQL Reads / CRUD** | EF Core, Dapper, or ADO.NET | Choose based on domain needs, query complexity, team expertise, and measurements | Avoid N+1 queries and unbounded result sets |
| **Bulk Writes** | Provider-specific bulk API (for example `SqlBulkCopy`) | Measured throughput requirements exceed ordinary batched writes | Provider APIs can reduce portability and bypass normal change tracking |
| **Background Work** | `BackgroundService`, bounded `Channel<T>`, or a durable queue | Use bounded in-process channels for local flow control; durable brokers for reliability across restarts | Avoid unbounded work queues and fire-and-forget tasks |
| **HTTP & Resilience** | `IHttpClientFactory` and supported resilience packages | Outbound HTTP calls requiring pooled clients and explicit transient-failure policies | Avoid per-request `HttpClient` instances and unsafe retries |
| **Caching** | In-memory, distributed, or hybrid cache | A measured latency/load need with a defined freshness and invalidation policy | Do not cache by default |
| **Object Mapping** | Explicit mapping or a compile-time mapper | Choose based on mapping complexity and maintainability | Avoid adding a mapper for trivial projections |
| **Validation** | Built-in validation or a maintained validation library | Pick one coherent boundary-validation approach | Avoid duplicated or inconsistent validation across layers |
| **Logging & Telemetry** | Structured logging and OpenTelemetry where operationally needed | Use source-generated logging on hot paths; instrument according to SLOs | Avoid high-cardinality attributes and logging secrets/PII |
| **Testing** | Test framework plus host/provider-specific integration tooling | Use real provider-backed tests for relational/provider-specific behavior | EF InMemory is not a substitute for relational database semantics |

## 3. Project-Specific Performance Targets (Agreed — Not Universal Defaults)
- **Stated Workload & Environment:** [e.g., 500 RPS API + 50MB CSV/NDJSON batch ingestion, 2 vCPU / 1GB container]
| Metric | Agreed Target | Measurement Method |
| :--- | :--- | :--- |
| Key API Latency (p95 / p99) | [e.g., `< 50ms` / `< 150ms` or N/A] | `k6` / OpenTelemetry |
| Heavy Parsing Throughput | [e.g., `100k rows/sec`, `< 150MB` peak RSS] | `BenchmarkDotNet` / `dotnet-counters` |
| Query Budget (Hot Paths) | [e.g., `<= 2 queries/req`] | Integration test / SQL profiler |
````

---

## 4. Starter Pinning Files (Adapt and Verify Per Repository)

### 4.1 `global.json`
Replace this example with the exact SDK version selected and verified for the repository. Do not copy a stale SDK pin.
```json
{
  "sdk": {
    "version": "10.0.100",
    "rollForward": "disable"
  }
}
```

### 4.2 `Directory.Build.props`
Set the target framework to the supported TFM selected for this project. Central Package Management is enabled in `Directory.Packages.props`, not here.
```xml
<Project>
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
    <AnalysisLevel>latest-recommended</AnalysisLevel>
    <RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>
  </PropertyGroup>
</Project>
```

### 4.3 `Directory.Packages.props`
Add only dependencies the project actually uses, and verify compatible, supported versions before pinning them.
```xml
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
  </PropertyGroup>
  <ItemGroup>
    <!-- Add PackageVersion entries only for dependencies this repository uses. -->
  </ItemGroup>
</Project>
```

---

## 5. Inception & Bolt Templates (Conflict-Free)

### 5.1 `aidlc-docs/inception/intent.md`
````markdown
# Intent: [Service or Feature Name]
**Owner:** [Name] | **Date (UTC):** YYYY-MM-DD | **Status:** Draft | Approved

## 1. Problem & Success Criteria
- **Problem:** [Core problem]
- **Success Metrics:** [Business & technical outcomes]

## 2. Scope
- **In Scope:** [Capabilities]
- **Out of Scope:** [Explicit non-goals]

## 3. Expected Workload & Constraints
- **Traffic & Heavy Jobs:** [RPS, payload/file sizes, batch sizes, DB growth]
- **Security & Integrations:** [Auth, PII, upstream/downstream systems]

## 4. Proposed Units
1. **Unit 01:** [Name & responsibility]
````

### 5.2 `aidlc-docs/construction/bolts/bolt-XX-<name>/design.md` (Tier 2 / 3)
````markdown
# Bolt Design: [Bolt ID & Short Name]
**Work Item:** `[US-XXX / Link]` | **Risk Tier:** `Tier 2` | **Assignee:** `@[dev]`

## 1. Preflight SDK & CPM Check
- **Verified SDK / TFM:** [From `global.json` & `Directory.Build.props`]
- **New NuGet Packages:** `None` *(or package, exact version for `Directory.Packages.props`, justification)*

## 2. Vertical Slice Flow & Contracts
- **Endpoint / Worker:** [Route or trigger + `JsonSerializerContext` DTOs + `ProblemDetails` errors]
- **Heavy Parsing / Streaming Plan:** [If applicable: `PipeReader` / `IAsyncEnumerable` / `Channel<T>` bounded capacity]

## 3. Data Access, Indexing & Caching (Measured Decisions)
- **Expected Volume & Access Pattern:** [Row count, read/write ratio]
- **Query Plan & Index Trade-off:** [EF Core `AsNoTracking` vs. Dapper vs. `SqlBulkCopy`; `EXPLAIN` plan vs. write cost]
- **Caching:** `Not needed yet` *(or measured justification + `HybridCache` TTL & invalidation)*

## 4. Resilience & Security
- **Retries & Idempotency:** [Transient failures only, bounded jitter, `CancellationToken`, idempotency key]
- **AuthZ & PII:** [Checks & `[LoggerMessage]` redaction]

## 5. Verification Plan
- **Tests:** [Unit + `WebApplicationFactory`/Testcontainers integration tests]
- **Perf Check:** [Only if workload-sensitive: `BenchmarkDotNet` / `EXPLAIN` / memory check]
````

### 5.3 `aidlc-docs/construction/bolts/bolt-XX-<name>/plan.md` (Tier 2 / 3)
````markdown
# Bolt Plan: [Bolt ID & Short Name]
**Work Item:** `[US-XXX]` | **Branch:** `feat/US-XXX-<slug>` | **Status:** `Draft`

## 1. Objective & Exact File Scope
- **Goal:** [1 sentence]
- **Files:** `src/ServiceName/Features/...`, `tests/...`
- **Out of Scope:** [Deferred items]

## 2. Execution Steps
- [ ] Preflight check (`global.json`, `Directory.Packages.props`)
- [ ] Implement contracts (`JsonSerializerContext`), migrations, and vertical slice
- [ ] Add unit + integration tests
- [ ] Run `dotnet restore --locked-mode`, `dotnet build`, `dotnet format --verify-no-changes`, `dotnet test`, and `dotnet list package --vulnerable --include-transitive`

## 3. Approval Log (Record ONLY Actually Observed Approvals)
| Timestamp (UTC) | Gate | Scope Approved | Approved By | Source (Chat / PR / Issue) |
| :--- | :--- | :--- | :--- | :--- |
| *(Pending human approval)* | | | | |
````

---

## 6. Work-Item Templates, Title Standards & Impediments Log

### 6.1 Title, File & Branch Naming Convention
| Work Item Type | Title Format | File Path | Git Branch |
| :--- | :--- | :--- | :--- |
| **User Story** | `[US-XXX] <Verb> <Capability> for <Actor>` | `aidlc-docs/work-items/stories/US-XXX-<slug>.md` | `feat/US-XXX-<slug>` |
| **Technical Task** | `[TASK-XXX] <Action> <Component/Upgrade>` | `aidlc-docs/work-items/tasks/TASK-XXX-<slug>.md` | `chore/TASK-XXX-<slug>` or `perf/TASK-XXX-<slug>` |
| **Bug / Hotfix** | `[BUG-XXX] <Symptom> when <Condition>` | `aidlc-docs/work-items/bugs/BUG-XXX-<slug>.md` | `fix/BUG-XXX-<slug>` |

### 6.2 User Story Template (`aidlc-docs/work-items/stories/US-XXX-<slug>.md`)
````markdown
# [US-XXX] <Verb> <Capability> for <Actor>

**External Tracker:** [Jira / ADO / GitHub Issue URL] | **Parent Unit:** `unit-XX` | **Risk Tier:** `Tier 2`  
**Assignee:** `@[dev]` | **Priority:** High / Medium / Low | **Status:** Backlog | In Design | In Progress | In Review | Done

## 1. User Story
As a **[actor / calling service]**,  
I want **[specific capability]**,  
So that **[measurable business or system outcome]**.

## 2. Acceptance Criteria (Testable)
- [ ] **Given** [precondition], **When** [request/event], **Then** [expected HTTP status / response / DB state].
- [ ] **Given** [invalid or malformed input], **When** [request/event], **Then** return RFC 7807 `ProblemDetails` (`400`/`422`).
- [ ] **Where the operation has retryable side effects:** define idempotency behavior, including the result of a replayed request.
- [ ] **Workload / Perf (if applicable):** [e.g., streams 25MB CSV without LOH spike; meets agreed p95 target].

## 3. Scope & Out of Scope
- **In Scope:** [Bullet list]
- **Out of Scope:** [Explicitly excluded items]

## 4. Linked Tasks & Bolts
- [ ] `aidlc-docs/construction/bolts/bolt-XX-<name>/design.md`
- [ ] `aidlc-docs/work-items/tasks/TASK-XXX-<slug>.md`

## 5. Approval Log (Record ONLY Actually Observed Approvals)
| Timestamp (UTC) | Gate | Scope Approved | Approved By | Source |
| :--- | :--- | :--- | :--- | :--- |
| *(Empty until human explicitly approves)* | | | | |
````

### 6.3 Technical Task Template (`aidlc-docs/work-items/tasks/TASK-XXX-<slug>.md`)
````markdown
# [TASK-XXX] <Action> <Component / Upgrade / Optimization>

**External Tracker:** [URL] | **Parent Story/Unit:** `[US-XXX / unit-XX]` | **Risk Tier:** `Tier 1 / 2 / 3`  
**Assignee:** `@[dev]` | **Branch:** `chore/TASK-XXX-<slug>` | **Status:** Todo | In Progress | In Review | Done

## 1. Objective & Why Now
- **Goal:** [1–2 sentences describing the technical deliverable.]
- **Context / Trigger:** [e.g., .NET 10 upgrade, add composite index, add `k6` load test, configure OTel exporter.]

## 2. Implementation Checklist
- [ ] Preflight check (`global.json`, `Directory.Packages.props`)
- [ ] [Concrete step 1]
- [ ] [Concrete step 2]
- [ ] Add/update automated tests or benchmarks
- [ ] Run `dotnet restore --locked-mode`, `dotnet build`, `dotnet format --verify-no-changes`, `dotnet test`, and vulnerability audit

## 3. Definition of Done
- [ ] All checklist items verified with green CI.
- [ ] `tech-stack.md` or `impediments.md` updated if dependencies/tooling changed.

## 4. Approval Log (Required for Tier 2 / 3 — Record ONLY Observed Approvals)
| Timestamp (UTC) | Gate | Scope Approved | Approved By | Source |
| :--- | :--- | :--- | :--- | :--- |
| *(Empty until human explicitly approves)* | | | | |
````

### 6.4 Bug Report & TDD Fix Template (`aidlc-docs/work-items/bugs/BUG-XXX-<slug>.md`)
````markdown
# [BUG-XXX] <Symptom> when <Condition>

**External Tracker:** [URL] | **Severity:** Critical / High / Medium / Low | **Risk Tier:** `Tier 1` *(escalate to Tier 2 if schema/contract changes)*  
**Assignee:** `@[dev]` | **Branch:** `fix/BUG-XXX-<slug>` | **Status:** Triage | In Progress | In Review | Done

## 1. Reproduction & Environment
- **Runtime / Package Version:** [e.g., `.NET 10.0.1`, `Dapper 2.1.66`]
- **Steps to Reproduce:**
  1. [Step 1]
  2. [Step 2]
- **Expected vs. Actual:** [Exact exception, stack trace, or wrong response]

## 2. Root Cause Analysis
- **File(s) & Line(s):** `src/ServiceName/...:<line>`
- **Category:** `Logic` | `Async/Deadlock` | `N+1 / Perf` | `NuGet / SDK Mismatch`
- **Root Cause:** [Concise technical explanation]

## 3. TDD Fix Checklist
- [ ] Write failing regression test in `tests/...` reproducing the bug
- [ ] Apply minimal fix in `src/...`
- [ ] Verify full `dotnet` build, format, test, and vulnerability audit pass
````

### 6.5 Impediments Log (`aidlc-docs/work-items/impediments.md`)
````markdown
# .NET Impediments, SDK & NuGet Compatibility Log

| ID | Date (UTC) | Category | Symptom / Error | Root Cause | Verified Resolution | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMP-001` | YYYY-MM-DD | `SDK / NuGet` | e.g., `NU1008` or Azure Functions host crash | Version in `.csproj` instead of CPM / mixed In-Process SDK | Moved version to `Directory.Packages.props` / removed `Microsoft.NET.Sdk.Functions` | @dev | `Resolved` |
````

---

## 7. Adaptive Execution Prompts (`aidlc-docs/construction/prompts/`)

### `01-inception.md`
````markdown
Read `AGENTS.md`, `aidlc-docs/inception/intent.md`, and `aidlc-docs/inception/tech-stack.md`.
1. Identify ambiguities in business rules, contracts, expected workload/file sizes, .NET SDK/hosting compatibility, and security.
2. Output a concise numbered list of clarifying questions. STOP and wait for human answers.
3. Once answered, update `tech-stack.md` (with agreed workload targets), create Units/ADRs, and request human approval.
````

### `02-bolt-design.md` (Tier 2 / 3)
````markdown
Read `AGENTS.md`, `tech-stack.md`, `Directory.Packages.props`, `impediments.md`, and the target Work Item.
1. Run Preflight Check on `global.json`, `Directory.Build.props`, and `Directory.Packages.props`.
2. Draft `design.md` (vertical slice, `System.Text.Json` source-gen contracts, streaming/parsing plan if heavy, measured indexing/caching, conditional retries) and `plan.md` under `aidlc-docs/construction/bolts/[bolt-XX]/`.
3. Leave the Approval Log empty and STOP to request explicit human approval.
````

### `03-bolt-build.md` (Tier 2 / 3 — No Assumed Approval)
````markdown
Read `AGENTS.md`, `tech-stack.md`, and `aidlc-docs/construction/bolts/[bolt-XX]/` (`design.md`, `plan.md`).
1. **Verify Approval First:** Confirm explicit human approval exists in the current chat, PR, or issue. If NOT, STOP and ask.
2. Record the actual approver, UTC timestamp, and source in `plan.md`'s Approval Log.
3. Implement `plan.md` in order, write unit + integration tests, and run all `dotnet` verification commands in `AGENTS.md`.
4. Log any resolved SDK/NuGet snag in `impediments.md` and summarize the diff for PR review.
````

### `04-fast-track-fix.md` (Tier 1 — Small/Urgent Reversible Fixes)
````markdown
Read `AGENTS.md`, `tech-stack.md`, and `impediments.md`.
Bug (`BUG-XXX`): [Paste error, stack trace, or repro]
1. Confirm this is a **Tier 1** change (small, reversible, no breaking schema/contract/NuGet change). If Tier 2/3, escalate to `02-bolt-design.md`.
2. Trace root cause to exact files/lines.
3. Write a failing regression test first and confirm it fails.
4. Apply minimal fix, run all `dotnet` verification commands, and summarize root cause + diff for PR review.
````

### `05-dotnet-upgrade.md` (Tier 3 — e.g., a TFM or Azure Functions worker upgrade)
````markdown
Read `AGENTS.md`, `tech-stack.md`, `global.json`, `Directory.Build.props`, `Directory.Packages.props`, Dockerfile, and CI workflows.
Target Upgrade (`TASK-XXX`): Upgrade `[SDK / TFM / Package]` from `[old supported version]` to `[selected supported version]`.
1. **Audit First (Do NOT edit code):** List affected files, breaking APIs, and transitive NuGet conflicts in `aidlc-docs/work-items/tasks/[TASK-XXX].md`. STOP for explicit human approval.
2. **After Verified Approval:** Log the actual approval, update `global.json`/`Directory.Build.props`/`Directory.Packages.props`, regenerate lockfiles, run full `dotnet` verification + vulnerability audit, and update `tech-stack.md` & `impediments.md`.
````

### `06-performance-audit.md` (Evidence-Driven .NET Profiling)
````markdown
Read `AGENTS.md`, `tech-stack.md` (Workload Targets), and inspect `[target feature in src/]`.
1. Check for evidence-backed .NET bottlenecks: blocking `.Result`/`.Wait()`, N+1 EF Core queries or missing `AsNoTracking()`, LOH allocations from `ReadToEndAsync()`/`string` buffering, reflection-based JSON/mapping, or unsafe retries.
2. Output a prioritized table (Impact, Evidence, Exact File/Line, Trade-off, `BenchmarkDotNet` or `EXPLAIN` verification).
3. STOP for human approval before refactoring `src/`.
````

### `07-incident-triage.md`
````markdown
Read `AGENTS.md`, `tech-stack.md`, `impediments.md`, and relevant `aidlc-docs/operations/runbooks/`.
Context: `[Paste logs / exception / trace]`
1. Identify likely root cause down to exact files/lines and propose immediate safe mitigation/rollback.
2. Draft a postmortem in `aidlc-docs/operations/postmortems/YYYY-MM-DD-[slug].md`.
3. If mitigation is a Tier 1 hotfix, follow `04-fast-track-fix.md`; for Tier 2/3 changes, STOP for explicit human approval.
````

### `08-work-item-authoring.md` (Create Titles, User Stories & Tasks)
````markdown
Read `AGENTS.md`, `aidlc-docs/inception/intent.md`, and `aidlc-docs/inception/tech-stack.md`.

Raw Requirement / Idea:
[Paste rough feature request, meeting notes, or Jira/ADO ticket summary here]

Instructions:
1. Classify the work into the appropriate **Risk Tier** (`Tier 1`, `Tier 2`, or `Tier 3`).
2. Generate standardized **Titles**, **User Story (`US-XXX`)** file(s), and **Technical Task (`TASK-XXX`)** breakdown using the templates in Section 6.
3. Include clear, testable Given/When/Then Acceptance Criteria (including error handling, idempotency, and workload/streaming expectations where relevant).
4. Leave all Approval Logs empty and STOP for human review before starting `02-bolt-design.md`.
````

---

## 8. Barebone .NET Starter Templates (Kickoff & Verification)

> **Scope:** The code and Dockerfile in this section are ASP.NET Core Minimal API examples only. Worker Services and Azure Functions require their own SDK, hosting, health, and deployment templates; do not copy this Web SDK starter for those hosts.
>
> **How to Use:** When starting an ASP.NET Core project, paste the Kickoff Prompt below with your requirements. The AI will scaffold these barebone files, verify `dotnet restore/build/test`, and then STOP for your enhancements and approvals.

### 8.1 Copy-Paste Project Kickoff Prompt
````markdown
Bootstrap a new .NET backend project using the .NET backend standard file provided with this request.

Project Details:
- Service Name: [e.g., OrderIngestionApi]
- Target Framework: [currently supported TFM, verified against the .NET lifecycle]
- Host Type: [ASP.NET Core Minimal API | Background Worker | Azure Functions Isolated]
- Database / Queue: [e.g., PostgreSQL + Redis | SQL Server + Azure Service Bus]
- Expected Workload: [e.g., 300 RPS + 25MB CSV batch uploads]
- Initial Business Intent: [1–3 sentences describing what this service does]

Instructions:
1. Scaffold the folder structure, pinning files (`global.json`, `Directory.Build.props`, `Directory.Packages.props`), `AGENTS.md`, and `aidlc-docs/`. Use Section 8 only for ASP.NET Core; select and verify host-specific templates for Workers or Functions.
2. Run `dotnet restore`, `dotnet build`, and `dotnet test` to verify the barebone baseline compiles and passes cleanly.
3. STOP and ask clarifying Inception questions before implementing business features.
````

### 8.2 Barebone `src/ServiceName/ServiceName.csproj`
```xml
<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <AssemblyName>ServiceName</AssemblyName>
    <RootNamespace>ServiceName</RootNamespace>
  </PropertyGroup>
</Project>
```

### 8.3 Barebone `src/ServiceName/Program.cs`
```csharp
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using ServiceName.Features.Sample;
using ServiceName.Shared;

var builder = WebApplication.CreateBuilder(args);

// Register generated JSON metadata for the declared contracts.
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.TypeInfoResolverChain.Insert(0, AppJsonContext.Default);
});
builder.Services.AddProblemDetails();
builder.Services.AddHealthChecks()
    .AddCheck("self", () => HealthCheckResult.Healthy(), tags: new[] { "live", "ready" });

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();

// Add dependency checks tagged "ready" before relying on readiness for traffic routing.
app.MapHealthChecks("/health/live", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("live")
});
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready")
});

// Vertical slice endpoints
app.MapSampleEndpoints();

app.Run();

// Required for WebApplicationFactory integration tests
public partial class Program { }
```

### 8.4 Barebone `src/ServiceName/Shared/AppJsonContext.cs`
```csharp
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc;
using ServiceName.Features.Sample;

namespace ServiceName.Shared;

[JsonSourceGenerationOptions(
    PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase,
    DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull)]
[JsonSerializable(typeof(SampleResponse))]
[JsonSerializable(typeof(ProblemDetails))]
internal sealed partial class AppJsonContext : JsonSerializerContext { }
```

### 8.5 Barebone Vertical Slice (`src/ServiceName/Features/Sample/SampleEndpoint.cs`)
```csharp
namespace ServiceName.Features.Sample;

public sealed record SampleResponse(string Status, DateTimeOffset TimestampUtc);

public static partial class SampleEndpoint
{
    public static IEndpointRouteBuilder MapSampleEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/sample");

        group.MapGet("/ping", (ILoggerFactory loggerFactory) =>
        {
            var logger = loggerFactory.CreateLogger("SampleEndpoint");
            LogPingHandled(logger);

            return TypedResults.Ok(new SampleResponse("ok", DateTimeOffset.UtcNow));
        });

        return app;
    }

    [LoggerMessage(Level = LogLevel.Information, Message = "Handled sample ping request")]
    private static partial void LogPingHandled(ILogger logger);
}
```

### 8.6 Barebone `infra/Dockerfile` (Compact Multi-Stage Chiseled Image)
This example is for the ASP.NET Core Web SDK and .NET 10. Replace the image tags together when selecting a different supported TFM or host; Worker and Functions images have different runtime requirements.
```dockerfile
# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0-noble AS build
WORKDIR /src

COPY global.json Directory.Build.props Directory.Packages.props ./
COPY src/ServiceName/ServiceName.csproj src/ServiceName/
COPY src/ServiceName/packages.lock.json src/ServiceName/
RUN dotnet restore src/ServiceName/ServiceName.csproj --locked-mode

COPY src/ServiceName/ src/ServiceName/
RUN dotnet publish src/ServiceName/ServiceName.csproj -c Release --no-restore -o /app/publish

# Runtime stage (rootless, compact chiseled image)
FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "ServiceName.dll"]
```