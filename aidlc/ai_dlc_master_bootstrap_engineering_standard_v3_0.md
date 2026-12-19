# AI-DLC Master Bootstrap & Engineering Standard (v3.0 — High-Performance Backend | Stack-Agnostic & Multi-Dev)

> **Purpose:** Single source of truth for bootstrapping and operating high-speed, compact, production-grade backend systems (**Java, .NET, Python, Go, Node.js/TypeScript, Rust**) under the **AI-Driven Development Life Cycle (AI-DLC)**. Every AI coding agent working in this repository MUST follow these rules, compatibility checks, performance budgets, and Human-in-the-Loop (HITL) gates without exception.

---

## 0. AI Agent Execution Protocol & Bootstrap Instructions

### 0.1 Deterministic State Machine (AI MUST Follow)
```text
[BOOTSTRAP] -> [INCEPTION] -> (HITL Gate 1) -> [BOLT DESIGN] -> (HITL Gate 2) -> [BUILD + TEST + BENCHMARK] -> (HITL Gate 3: PR) -> [DONE]
```
- **Rule:** NEVER skip a `HITL Gate`. NEVER edit `src/`, `tests/`, or `infra/` while in `INCEPTION` or `BOLT DESIGN`.

### 0.2 Token-Efficient Context-Loading Map
Before acting, read **ONLY** the files required for your current task:
- **Always Read:** `AGENTS.md` + `aidlc-docs/inception/tech-stack.md`
- **Inception:** + `aidlc-docs/inception/intent.md`
- **Bolt Design / Build:** + `aidlc-docs/work-items/impediments.md` + assigned `US-XXX` / `bolt-XX/design.md` / `bolt-XX/plan.md` + actual repo manifest/lockfile
- **Bug Fix:** + `aidlc-docs/work-items/impediments.md` + `aidlc-docs/work-items/bugs/BUG-XXX.md`
- **Upgrade / Perf Audit:** + actual manifest/lockfiles + `benchmarks/`

### 0.3 New Project Bootstrap Sequence
When asked to initialize a new backend project using this file:
1. Ask the human for the **Stack Profile** (if not provided): Language/Runtime version, Framework, Database/Cache, Hosting/Cloud, and Target Performance Tier (e.g., Standard API vs. High-Throughput/Low-Latency).
2. Create the exact directory structure in **Section 1**.
3. Generate `AGENTS.md` at repo root using **Section 2** (populate the Stack Profile & Command Matrix).
4. Create `aidlc-docs/inception/tech-stack.md` using **Section 3** and create the toolchain pinning file (`global.json`, `.java-version`, `.python-version`, `.nvmrc`, `go.mod`, or `mise.toml`).
5. Initialize `aidlc-docs/aidlc-state.md`, `aidlc-docs/audit.md`, and `aidlc-docs/work-items/impediments.md` using **Section 4**.
6. Create `aidlc-docs/inception/intent.md` using **Section 5**.
7. Save all seven prompt files under `aidlc-docs/construction/prompts/` using **Section 7**.
8. **STOP** and ask the human for the project's **Intent** to begin **Phase 1 (Inception)**.

---

## 1. Mandatory Compact Repository Folder Structure

```text
project-root/
├── AGENTS.md                           # Master AI contract: Stack Matrix, Performance Rules & Gates
├── .tool-versions / global.json / .nvmrc  # Strict runtime/SDK pinning
├── .github/
│   ├── copilot-instructions.md         # Optional IDE pointer: "Follow AGENTS.md strictly"
│   └── workflows/                      # CI: build, lint, SAST, dependency-audit, tests, perf smoke
├── aidlc-docs/
│   ├── aidlc-state.md                  # Lightweight multi-dev dashboard (1 row per active branch)
│   ├── audit.md                        # Append-only HITL approval & sign-off log
│   ├── inception/
│   │   ├── intent.md                   # Business problem, scope, and SLA/performance targets
│   │   ├── tech-stack.md               # Pinned runtimes, SDKs, perf budgets & forbidden packages
│   │   ├── requirements.md             # Clarified functional & non-functional requirements
│   │   ├── units/                      # Independent domain modules (e.g., unit-01-orders.md)
│   │   └── adrs/                       # Architecture Decision Records (e.g., 001-db-and-cache.md)
│   ├── work-items/                     # Isolated files = zero Git merge conflicts across devs
│   │   ├── impediments.md              # SDK/dependency/env snags & verified permanent fixes
│   │   ├── stories/                    # User Stories (US-101-create-order.md)
│   │   ├── tasks/                      # Tech tasks & upgrades (TASK-201-java-21-upgrade.md)
│   │   └── bugs/                       # Bug reports & TDD fix logs (BUG-301-pool-exhaustion.md)
│   ├── construction/
│   │   ├── bolts/                      # One subfolder per Bolt (vertical slice)
│   │   │   └── bolt-01-order-api/
│   │   │       ├── design.md           # Contracts, SQL/index plan, cache, resilience, perf check
│   │   │       └── plan.md             # Ordered file checklist (approved before coding)
│   │   └── prompts/                    # 7 reusable AI prompts (01 through 07)
│   └── operations/
│       ├── runbooks/                   # Incident response, scaling, rollback & env setup
│       └── postmortems/                # Root-cause analyses & preventative tests
├── src/                                # Compact Vertical-Slice backend code
│   ├── features/                       # Feature slices (handler, validator, query/repo, DTOs together)
│   └── shared/                         # Minimal cross-cutting kernel (DB pool, auth, telemetry, errors)
├── tests/                              # Unit, integration (Testcontainers/in-mem), contract tests
├── benchmarks/                         # Micro-benchmarks & load-test scripts (k6, JMH, BenchmarkDotNet)
└── infra/                              # Minimal IaC (Dockerfile multi-stage, Terraform/Bicep, compose)
```

---

## 2. Master Operating Rules (`AGENTS.md` Template)

````markdown
# AGENTS.md — AI-DLC v3.0 High-Performance Backend Operating Instructions

## 1. Stack Profile & Command Matrix (Fill Once Per Project)
- **Primary Stack:** [e.g., Java 21 / Spring Boot 3.4 | .NET 10 / ASP.NET Core Minimal API | Python 3.12 / FastAPI | Go 1.24]
- **Runtime Pinning File:** [e.g., `global.json` | `.java-version` | `.python-version` | `go.mod`]
- **Package Manager & Lockfile:** [e.g., `Maven/pom.xml` | `NuGet/packages.lock.json` | `uv/uv.lock` | `go.sum`]
- **Install Command:** `[e.g., mvn dependency:resolve | dotnet restore --locked-mode | uv sync --frozen]`
- **Build / Compile Command:** `[e.g., mvn compile | dotnet build --no-restore | go build ./...]`
- **Lint / Format / Static Check:** `[e.g., ruff check && mypy src | dotnet format --verify-no-changes | golangci-lint run]`
- **Test Command:** `[e.g., mvn test | dotnet test | pytest -q | go test -race ./...]`
- **Dependency / Security Audit:** `[e.g., dotnet list package --vulnerable | pip-audit | mvn dependency-check:check | govulncheck ./...]`
- **Benchmark / Load Smoke:** `[e.g., k6 run benchmarks/smoke.js | dotnet run -c Release --project benchmarks]`

## 2. Mandatory Workflow & HITL Gates
- **Read Context First:** Follow the Context-Loading Map. Read `tech-stack.md`, `impediments.md`, and your assigned Work Item/Bolt before writing anything.
- **Design Before Code:** NEVER modify `src/`, `tests/`, or `infra/` until `design.md` and `plan.md` (or `BUG-XXX` fix plan) are explicitly approved by a human.
- **Update State & Audit:** Update your Work Item / Bolt file, update your single row in `aidlc-docs/aidlc-state.md`, and log human approvals in `aidlc-docs/audit.md`.
- **Ask, Don't Assume:** If business rules, SLAs, data contracts, or SDK compatibility are ambiguous, STOP and ask.

## 3. Dependency, SDK & Version Compatibility Rules (CRITICAL)
- **Preflight Manifest Check:** ALWAYS inspect actual manifest/lockfiles (`pom.xml`, `*.csproj`, `pyproject.toml`, `go.mod`, `package.json`) before proposing packages or APIs. NEVER guess versions from memory.
- **Strict Runtime Alignment:** Only use APIs and hosting models valid for the exact pinned versions in `tech-stack.md` (e.g., no mixing Azure Functions In-Process and Isolated Worker, no `javax.*` on Java 21/Spring 3, no sync blocking libraries inside Python `asyncio`).
- **No Silent Upgrades or Bloat Dependencies:** Never add a third-party library when the standard library suffices, and never bump major runtime/framework versions without a dedicated `TASK-XXX` approval.
- **Log Fixes Once:** Any resolved SDK, build, or dependency snag MUST be logged in `aidlc-docs/work-items/impediments.md`.

## 4. High-Performance & Compact Backend Engineering Rules (MANDATORY)
### 4.1 Compact, Zero-Bloat Architecture
- **Vertical Slice First:** Organize code by feature (`src/features/<domain>/`). Keep files compact (target `< 250-300 LOC`).
- **No Unnecessary Abstractions:** Do NOT create pass-through interfaces, generic repository wrappers over already-abstract ORMs, or 4-layer DTO-to-DTO-to-DTO copies unless there is a concrete polymorphism or boundary need.
- **Zero-Reflection / Low-Allocation Mapping:** Prefer explicit static/compile-time mapping (C# Records/Source Generators, Java Records/MapStruct, Pydantic v2, Go structs) over runtime reflection mappers.

### 4.2 Database & Data-Access Performance
- **Zero N+1 Queries:** Never execute queries inside loops. Use explicit `JOIN`s, `IN` batching, or DataLoaders.
- **Select Only Needed Columns:** Never use `SELECT *` in production queries. Project directly into lean read DTOs; disable ORM change-tracking for read-only queries (e.g., `AsNoTracking()`, `@Transactional(readOnly = true)`).
- **Mandatory Pagination:** Every list/search endpoint MUST be paginated with a hard max page size (e.g., `limit <= 100`). Prefer **cursor/keyset pagination** over deep `OFFSET`.
- **Index-Backed Queries:** Every new `WHERE`, `JOIN`, or `ORDER BY` predicate on large tables MUST have a corresponding index documented in `design.md`.
- **Connection Pooling & Short Transactions:** Keep DB transactions strictly bounded to DB writes—NEVER hold an open DB transaction while making external HTTP/queue calls.

### 4.3 Concurrency, Async & Memory Efficiency
- **Non-Blocking I/O:** Use true async I/O or virtual threads (Java 21 Virtual Threads, .NET `async/await` with `CancellationToken`, Python `async def` with `httpx`/`asyncpg`, Go goroutines with `context.Context`). NEVER block event loops or thread pools with `.Result`, `.Wait()`, or sync sleep/HTTP calls.
- **Stream Large Payloads:** Stream large files, CSVs, and bulk exports instead of buffering entire payloads into memory.
- **Propagate Cancellation:** Pass `CancellationToken` / `context.Context` / request deadlines end-to-end down to DB and HTTP clients.

### 4.4 Caching, Resilience & Idempotency
- **Explicit Timeouts & Bounded Retries:** Every outbound HTTP/DB/Queue call MUST set connect + read timeouts, bounded exponential backoff with jitter, and circuit breaking for flaky upstreams.
- **Idempotency Required:** All state-mutating endpoints (`POST`/`PUT`/`PATCH`) and async message consumers MUST be idempotent (via idempotency key or unique DB constraint).
- **Cache Discipline:** Cache hot read paths with explicit TTLs, bounded memory size, and stampede protection (single-flight / lock). Always define the invalidation rule in `design.md`.
- **Graceful Shutdown & Probes:** Implement `/health/live`, `/health/ready`, and `SIGTERM` request draining.

### 4.5 Low-Overhead Observability & Security
- **Structured Logging:** Emit JSON logs with OpenTelemetry `traceId`/`spanId`/`correlationId`. Guard hot-path debug logs so no string allocation occurs when disabled. Never log PII, secrets, or raw auth tokens.
- **Standard Errors & UTC:** Store/transmit all timestamps in **UTC (ISO-8601)**. Return RFC 7807 `ProblemDetails` (or standard JSON error envelope) for all API errors. Never swallow exceptions.
- **Input Validation at Boundary:** Validate payload size, schema, types, and authz at the API boundary before touching domain logic or DB.

## 5. Multi-Developer & Git Conventions
- **Branch Naming:** `<type>/<WORK-ITEM-ID>-<short-slug>` (e.g., `feat/US-101-order-ingest`, `fix/BUG-304-n-plus-1`, `perf/TASK-205-index-orders`).
- **Commits:** Conventional Commits `<type>(<WORK-ITEM-ID>): <summary>`.
- **Zero-Conflict Tracking:** Keep detailed work inside your own Bolt/Story/Bug file; edit only your single row in `aidlc-docs/aidlc-state.md`. Coordinate any edits to shared lockfiles or `src/shared/`.

## 6. Verification Gates
- Every feature requires unit + integration tests in `tests/`.
- Every bug fix (`BUG-XXX`) MUST begin with a failing regression test.
- Run **Build + Lint/Static Check + Test + Dependency Audit** (and Benchmark Smoke if touching hot paths) before marking any step complete.

## 7. Forbidden Actions
- No destructive DB commands (`DROP`, `TRUNCATE`, unverified migrations) without explicit human approval.
- No committing `.env`, secrets, keys, or build artifacts.
- No deleting lockfiles to "fix" dependency conflicts without human review.
- No autonomous PR merges or production deployments.
````

---

## 3. Stack & Performance Contract (`aidlc-docs/inception/tech-stack.md`)

````markdown
# Tech Stack, Compatibility & Performance Contract

**Last Verified (UTC):** YYYY-MM-DD  
**Verified By:** [Tech Lead / Architect]

## 1. Pinned Runtimes & Tooling
| Component | Exact Version / Range | Pinning File | Hosting / Execution Model |
| :--- | :--- | :--- | :--- |
| Language / Runtime | e.g., `Java 21 LTS` / `.NET 10.0.x` / `Python 3.12` / `Go 1.24` | `.java-version` / `global.json` | |
| Web / API Framework | e.g., `Spring Boot 3.4` / `ASP.NET Core Minimal API` / `FastAPI` | `pom.xml` / `*.csproj` | |
| Data Access / Driver | e.g., `jOOQ / HikariCP` / `Dapper + EF Core` / `asyncpg + SQLAlchemy 2` | Lockfile committed: **Yes** | |
| Cache / Broker | e.g., `Redis 7.x` / `Kafka` / `Azure Service Bus` | `docker-compose.yml` | |
| Container Base Image | e.g., `distroless` / `chiseled` / `alpine` (multi-stage build) | `infra/Dockerfile` | Compact image `< 150MB` |

## 2. Performance Budgets & SLAs (Mandatory Targets)
| Metric | Target | Hard Fail Threshold | Measurement Tool |
| :--- | :--- | :--- | :--- |
| API Latency (p50 / p95 / p99) | `< 20ms` / `< 80ms` / `< 200ms` | `p95 > 150ms` | `k6` / OpenTelemetry |
| Throughput (Sustained RPS) | `[e.g., 1,000 RPS per instance]` | `< 700 RPS` | `k6` |
| DB Queries per Request | `<= 3` (Zero N+1) | `> 5` | Query counter / ORM log |
| Memory Ceiling (RSS per Pod) | `[e.g., <= 256MB / 512MB]` | `> 80% limit` | Runtime profiler / metrics |
| Cold Start / Startup Time | `[e.g., < 2s]` | `> 5s` | Container startup log |

## 3. Stack-Specific High-Speed Idioms (Check Active Stack)
- **Java 21+:** Enable Virtual Threads (`spring.threads.virtual.enabled=true`), use `record` DTOs, HikariCP tuned pool, avoid runtime reflection, prefer `StringBuilder`/structured logging.
- **.NET 9/10+:** Prefer Minimal APIs, `System.Text.Json` Source Generators, `AsNoTracking()` or Dapper for hot reads, `IHttpClientFactory`, `CancellationToken` everywhere, `ValueTask` on hot cache paths.
- **Python 3.12+:** Use `uv`, `FastAPI`/`Litestar` + `uvicorn --workers`, `Pydantic v2` (`model_validate_json`), `asyncpg`/`httpx` (never sync `requests` inside `async def`), `orjson` for serialization.
- **Go 1.24+:** Prefer stdlib `net/http` (1.22+ routing), `pgxpool`, pre-allocated slices, `context.Context` everywhere, `sync.Pool` only when benchmark-proven.

## 4. Forbidden Packages & Compatibility Constraints
- **Do NOT use:** [e.g., `javax.*`, `Microsoft.Azure.WebJobs` (in-process), `AutoMapper` (reflection), `requests` in async Python, `Newtonsoft.Json` on new .NET services]
- **Known Constraints:** [e.g., Pin `Library X` to `v2.x` until Runtime `vY` migration]
````

---

## 4. Multi-Developer Tracking Templates

### 4.1 `aidlc-docs/aidlc-state.md` (Zero-Conflict Team Dashboard)
````markdown
# AI-DLC Team Live Dashboard

**Last Updated (UTC):** YYYY-MM-DDTHH:MM:SSZ  
**Active Phase:** Inception | Construction | Operations

## Active Work Streams (1 Row Per Active Branch)
| Work Item | Type | Bolt / Title | Assignee | Branch | Status | Artifact Link |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `US-101` | Story | `bolt-01-order-api` | @dev1 | `feat/US-101-order` | `In Progress` | `aidlc-docs/construction/bolts/bolt-01-order-api/plan.md` |
| `BUG-301` | Bug | Fix N+1 on list | @dev2 | `fix/BUG-301-n1` | `In Review` | `aidlc-docs/work-items/bugs/BUG-301-n1.md` |
| `TASK-201` | Perf | Add composite index | @dev3 | `perf/TASK-201-idx` | `Awaiting Approval` | `aidlc-docs/work-items/tasks/TASK-201-idx.md` |

## Open Impediments
- See `aidlc-docs/work-items/impediments.md` (Open Count: `0`)
````

### 4.2 `aidlc-docs/work-items/impediments.md`
````markdown
# Impediments, Compatibility & Performance Snag Log

| ID | Date (UTC) | Category | Symptom / Error | Root Cause | Verified Resolution | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMP-001` | YYYY-MM-DD | `SDK / Perf / Env` | [Exact error or bottleneck] | [Root cause] | [Permanent fix] | @dev | `Resolved` |
````

### 4.3 `aidlc-docs/work-items/stories/US-XXX-template.md`
````markdown
# User Story: US-XXX — [Short Title]

**External Link:** [Jira / ADO / GitHub Issue] | **Parent Unit:** `unit-XX` | **Assignee:** @[dev] | **Status:** Backlog | In Design | In Progress | In Review | Done

## Story
As a **[persona/caller]**, I want **[capability]** so that **[business outcome]**.

## Acceptance Criteria & Performance Target
- [ ] **Given** [context], **When** [action], **Then** [observable outcome].
- [ ] **Given** [invalid/duplicate input], **When** [action], **Then** [RFC 7807 error / idempotent replay].
- [ ] **Performance:** Meets p95 latency (`< Xms`) and query budget (`<= N` queries) under load.

## Linked Artifacts
- [ ] `aidlc-docs/construction/bolts/bolt-XX-[name]/design.md`
````

### 4.4 `aidlc-docs/work-items/bugs/BUG-XXX-template.md`
````markdown
# Bug Report & TDD Fix Log: BUG-XXX — [Short Title]

**External Link:** [URL] | **Severity:** Critical / High / Medium / Low | **Assignee:** @[dev] | **Branch:** `fix/BUG-XXX-[slug]` | **Status:** Triage | Fix Approved | In Progress | In Review | Done

## 1. Reproduction & Environment
- **Runtime / Stack Version:** [Exact version]
- **Steps / Request to Reproduce:** [Minimal repro]
- **Expected vs. Actual:** [Exact stack trace / latency spike / wrong output]

## 2. Root Cause Analysis
- **File(s) & Line(s):** `src/[path]:[line]`
- **Category:** `Logic` | `Concurrency/Race` | `N+1 / Perf` | `SDK/Dependency Mismatch`
- **Root Cause:** [Concise technical explanation]

## 3. Minimal Fix Plan (STOP — Requires Approval Before Editing `src/`)
- [ ] Add failing regression test in `tests/[path]`.
- [ ] Apply minimal fix in `src/[path]`.
- [ ] Run Build + Lint + Test + Dependency Audit.
````

### 4.5 `aidlc-docs/audit.md`
````markdown
# AI-DLC Human Approval & Audit Log

| Timestamp (UTC) | Work Item | Phase | Gate / Decision | Artifact Link | Approved By | Notes / Conditions |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| YYYY-MM-DDTHH:MMZ | `INIT` | Inception | Stack & Perf Budgets Approved | `aidlc-docs/inception/tech-stack.md` | [Name] | Pinned |
````

---

## 5. Phase 1 — Inception Template (`aidlc-docs/inception/intent.md`)

````markdown
# Intent: [System or Service Name]

**Owner:** [Lead Name] | **Date (UTC):** YYYY-MM-DD | **Status:** Draft | Approved

## 1. Business Problem & Target Outcome
- **Problem:** [Core problem]
- **Success Metrics:** [Throughput, latency, cost, accuracy]

## 2. Scope Boundaries
- **In Scope:** [Capabilities]
- **Out of Scope:** [Explicit non-goals to keep architecture compact]

## 3. Scale, Performance & Security Profile
- **Expected Traffic:** [Peak RPS, read/write ratio, payload sizes, data growth/year]
- **Latency & Availability:** [p95/p99 targets, SLA]
- **Security & Compliance:** [AuthN/AuthZ, encryption, PII rules]
- **External Integrations:** [Upstream/downstream APIs, DBs, queues]

## 4. Proposed Units (Independent Vertical Domains)
1. **Unit 01:** [Name & responsibility]
2. **Unit 02:** [Name & responsibility]
````

---

## 6. Phase 2 — Construction Templates (Performance-First)

### 6.1 `aidlc-docs/construction/bolts/bolt-XX-[name]/design.md`

````markdown
# Bolt Design: [Bolt ID & Short Name]

**Work Item:** `US-XXX` | **Parent Unit:** `unit-XX` | **Assignee:** @[dev] | **ADRs:** [Links]

## 1. Pre-Flight Compatibility & Blast-Radius Check
- **Verified Runtime / Manifest:** [Exact versions verified from lockfile]
- **New Dependencies:** `None` *(if any: package, exact version, transitive check, why stdlib cannot do it)*
- **Shared Files Touched:** `None` *(list any shared files for multi-dev awareness)*

## 2. Compact Component Flow (Vertical Slice)
1. `Endpoint / Consumer` validates payload size, authz, and schema.
2. `Handler` executes domain logic (propagating `CancellationToken` / `context`).
3. `Query / Repository` runs indexed DB operation (outside long transactions) or cache lookup.
4. Returns strongly typed DTO or RFC 7807 error.

## 3. API / Event Contract
```json
{
  "id": "uuid",
  "idempotencyKey": "uuid",
  "createdAtUtc": "2026-01-01T00:00:00Z"
}
```

## 4. Data Access, Indexing & Caching Plan (Mandatory for High Speed)
| Table / Collection | Query Pattern (`WHERE` / `ORDER BY`) | Required Index | Pagination Type | Est. Queries/Req |
| :--- | :--- | :--- | :--- | :--- |
| `[table]` | `WHERE tenant_id = ? AND created_at_utc < ? ORDER BY created_at_utc DESC` | `idx_tenant_created (tenant_id, created_at_utc DESC)` | Keyset / Cursor | `1` |

- **Caching Strategy:** [None | Redis Cache-Aside: key pattern, TTL, invalidation trigger, stampede guard]
- **Payload & Allocation Notes:** [Projection only, streaming if >1MB, zero N+1]

## 5. Resilience, Edge Cases & Error Handling
| Scenario | Handling | Status / Action |
| :--- | :--- | :--- |
| Invalid input / oversized payload | Reject at boundary with `ProblemDetails` | `400` / `413` |
| Duplicate `idempotencyKey` | Return original response safely | `200` / `409` |
| Upstream / DB timeout (`> Xms`) | Cancel via context, bounded retry with jitter (if safe), log with `traceId` | `503` / `504` |

## 6. Test & Benchmark Plan
- **Unit Tests:** [Domain rules, validation, edge cases]
- **Integration Tests:** [Real DB/Testcontainers query correctness, idempotency, pagination]
- **Performance Check:** [Verify `EXPLAIN` uses index; query count <= budget; `k6` / micro-benchmark if hot path]
````

### 6.2 `aidlc-docs/construction/bolts/bolt-XX-[name]/plan.md`

````markdown
# Bolt Plan: [Bolt ID & Short Name]

**Work Item:** `US-XXX` | **Assignee:** @[dev] | **Branch:** `feat/US-XXX-[slug]`  
**Status:** Draft | Approved | In Progress | In Review | Done | **Approved By:** [Name & Date]

## 1. Objective
- [1-sentence vertical slice deliverable.]

## 2. Exact File Scope (Keep Compact)
- **Create / Modify:**
  - `src/features/[slice]/[file]`
  - `tests/[slice]/[test-file]`
  - `infra/migrations/[migration-file]` *(if applicable)*
- **Out of Scope:** [Deferred items]

## 3. Execution Steps
- [ ] **Step 0 — Preflight:** Verify runtime version & manifest/lockfile alignment.
- [ ] **Step 1 — Contracts & Migrations:** Define lean DTOs and indexed schema migration.
- [ ] **Step 2 — Vertical Slice Implementation:** Implement handler, validation, async DB/cache access, and resilience.
- [ ] **Step 3 — Tests:** Add unit + integration tests (happy path, edge cases, idempotency, query-count assertion).
- [ ] **Step 4 — Verification Gate:** Run Build, Lint/Static Check, Test, Dependency Audit (and Benchmark Smoke if hot path).
- [ ] **Step 5 — State Update:** Update `aidlc-state.md`, check off `US-XXX`, and output concise PR summary.
````

---

## 7. Phase Execution Prompts (`aidlc-docs/construction/prompts/`)

### 7.1 `01-inception-mob-elaboration.md`
````markdown
Read `AGENTS.md`, `aidlc-docs/inception/intent.md`, and `aidlc-docs/inception/tech-stack.md`.

Facilitate Phase 1 (Inception):
1. Identify ambiguities, missing edge cases, data/index scaling risks, SDK/version risks, and security gaps.
2. Output a concise numbered list of clarifying questions grouped by:
   - Business Rules & Scope
   - Data Contracts, Volume & Performance Budgets
   - Tech Stack, SDK Versions & Compatibility
   - Security & Resilience
3. STOP and wait for human answers. Do not write code, Units, or stories yet.

Once answered:
- Finalize `requirements.md` and `tech-stack.md` (including Performance Budgets).
- Break work into vertical-slice Units (`inception/units/`) and User Stories (`work-items/stories/`).
- Draft needed ADRs (`inception/adrs/`) and update `aidlc-state.md` to `Awaiting Approval`.
````

### 7.2 `02-construction-bolt-design.md`
````markdown
Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md`, `aidlc-docs/work-items/impediments.md`, and `aidlc-docs/work-items/stories/[US-XXX.md]`.

Start Bolt `[bolt-XX-name]` (Assignee: `@[dev]`, Branch: `[branch-name]`) for: `[1-sentence vertical slice goal]`.

1. Inspect actual repo manifest/lockfile to verify installed versions (Preflight Check).
2. Create `aidlc-docs/construction/bolts/[bolt-XX-name]/design.md` (compact vertical slice, typed contracts, index/query plan, caching, timeouts/idempotency, and test/benchmark plan).
3. Create `aidlc-docs/construction/bolts/[bolt-XX-name]/plan.md` (exact file list and ordered steps).
4. Update your row in `aidlc-docs/aidlc-state.md` to `Awaiting Approval`.

Constraint: STOP before modifying any file under `src/`, `tests/`, or `infra/`.
````

### 7.3 `03-construction-bolt-build.md`
````markdown
Human approval has been granted for `aidlc-docs/construction/bolts/[bolt-XX-name]/plan.md` and `design.md`.

Read `AGENTS.md`, `tech-stack.md`, `plan.md`, and `design.md`, then execute:
1. Log human approval in `aidlc-docs/audit.md` (Work Item: `[US-XXX]`, Approved By: `[Name]`).
2. Implement steps in `plan.md` strictly in order, enforcing all Section 4 High-Performance & Compact rules (zero N+1, async/cancellation, lean DTOs, timeouts, structured OTel logs).
3. Write unit and integration tests in `tests/` covering happy paths, edge cases, and idempotency.
4. Run Build, Lint/Static Check, Test, and Dependency Audit commands from `AGENTS.md`. Fix all issues.
5. Log any resolved SDK/env snag in `impediments.md`, update `aidlc-state.md` to `In Review`, and output a concise PR summary.

Constraint: Stay strictly within `plan.md` files. STOP and ask before adding dependencies or editing out-of-scope files.
````

### 7.4 `04-operations-incident-triage.md`
````markdown
Read `AGENTS.md`, `tech-stack.md`, `impediments.md`, and relevant `operations/runbooks/`.

Failure context (logs / trace / alert):
```text
[Paste logs, stack trace, or latency/error alert here]
```

1. Identify root cause (code bug, N+1/pool exhaustion, config drift, or SDK mismatch) down to exact files/lines.
2. Propose minimal safe remediation + immediate rollback step.
3. Draft postmortem in `aidlc-docs/operations/postmortems/YYYY-MM-DD-[short-title].md` and update `impediments.md` if env/SDK related.
4. STOP and wait for human approval before changing code or infra.
````

### 7.5 `05-dependency-and-upgrade.md`
````markdown
Read `AGENTS.md`, `tech-stack.md`, and inspect actual manifest, lockfile, Dockerfile, and CI files.

Target Upgrade (`TASK-XXX`): Upgrade `[runtime/framework/SDK]` from `[old]` to `[new]`.

Phase A — Compatibility Audit (DO NOT EDIT CODE):
1. List all affected manifests, lockfiles, pinning files, Dockerfiles, and CI workflows.
2. Identify breaking APIs, removed packages, and incompatible transitive dependencies.
3. Write compatibility matrix & migration steps in `aidlc-docs/work-items/tasks/[TASK-XXX.md]`.
4. STOP for human approval.

Phase B — Execute After Approval:
1. Log approval in `audit.md`.
2. Apply upgrades, fix breaking changes, run Build + Lint + Test + Dependency Audit.
3. Update `tech-stack.md` and log any gotchas in `impediments.md`.
````

### 7.6 `06-bugfix-and-hotfix.md`
````markdown
Read `AGENTS.md`, `tech-stack.md`, and `impediments.md`.

Bug (`BUG-XXX`): [Paste error, trace, or reproduction steps]

Phase A — Diagnosis (DO NOT EDIT `src/`):
1. Create `aidlc-docs/work-items/bugs/BUG-XXX-[slug].md`.
2. Trace root cause to exact files/lines (check logic, concurrency, DB/N+1, and SDK version).
3. Propose minimal fix + exact failing regression test.
4. STOP for human approval.

Phase B — Execute After Approval:
1. Log approval in `audit.md`.
2. Write failing regression test first; verify it fails.
3. Apply minimal fix; verify full Build + Lint + Test + Dependency Audit pass.
4. Update `BUG-XXX` and `aidlc-state.md` to `In Review`.
````

### 7.7 `07-performance-and-load-audit.md`
````markdown
Read `AGENTS.md`, `aidlc-docs/inception/tech-stack.md` (Section 2 Performance Budgets), and inspect `[target feature/slice in src/]`.

Perform a Backend Performance & Compactness Audit (`TASK-XXX`):
1. **Data Access Audit:** Check for N+1 queries, `SELECT *`, missing indexes, deep `OFFSET` pagination, unnecessary ORM change-tracking, or external calls inside DB transactions.
2. **Concurrency & Memory Audit:** Check for blocking calls on async/event loops, missing `CancellationToken`/`context` propagation, unbounded in-memory buffering, or reflection-heavy hot-path allocations.
3. **Resilience & Bloat Audit:** Check for missing timeouts, uncached hot reads, over-abstracted pass-through layers, or heavy unnecessary dependencies.
4. Output a prioritized findings table (Impact: High/Med/Low, Exact File/Line, Concrete Optimization) + a benchmark/load script under `benchmarks/` (`k6` / `JMH` / `BenchmarkDotNet` / `pytest-benchmark`).
5. STOP and wait for human approval before refactoring `src/`.
````