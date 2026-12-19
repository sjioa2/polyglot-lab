# Bolt Plan: Local MCP HTTP and Package stdio

**Work Item(s):** `US-101`
**Parent Unit:** `unit-01-mcp-http-transport`
**Assignee:** Project Owner
**Branch:** `13-build-and-verify-an-aspnet-core-net-11-http-mcp-server-with-custom-tools`
**Created (UTC):** 2026-12-19
**Status:** Awaiting Approval
**Approved By:** Original transport scope approved 2026-12-19; calculator-tools amendment is not approved.

## 1. Pre-Flight Stack & Dependency Compatibility Check

- **Verified runtime / SDK:** `.NET 11.0.101` SDK, `net11.0` target, verified against `global.json` and both project files.
- **MCP SDK packages:** `ModelContextProtocol` and `ModelContextProtocol.AspNetCore` `2.5.0`.
- **New / updated dependencies required:** None.
- **Lockfile:** Both projects now enable committed `packages.lock.json` files and locked-mode restore; direct package versions remain unchanged.
- **Shared files impacted:** `Program.cs`, `Tools/CalculatorTools.cs`, the test project, `README.md`, and project-scoped AI-DLC artifacts.

## 2. Objective

- Keep the server local over Streamable HTTP at `http://localhost:6274`, preserve the NuGet stdio workflow, and make the existing calculator and server-time operations usable as MCP tools.

## 3. Scope Boundaries

- **Files to Create/Modify:**
  - `Program.cs`
  - `Tools/CalculatorTools.cs`
  - `.mcp/server.json` only if package transport metadata proves inconsistent
  - `README.md`
  - `tests/DotNetMyFirstMcpServer.Tests/`
  - `aidlc-docs/aidlc-state.md`
  - `aidlc-docs/audit.md`
  - This Bolt's plan and design.
- **Explicitly Out of Scope:**
  - Public internet hosting, authentication, CORS, deployment infrastructure, and production operations.
  - Adding tools beyond existing random-number and calculator/server-time operations.
  - Runtime, target framework, package, or lockfile-policy upgrades.

## 4. Execution Steps

- [x] **Step 0 — Preflight:** Verify SDK, target framework, and package versions; record them in the tech-stack contract.
- [x] **Step 1 — Contracts:** Register `add` and `get_server_time`; return server time through `structuredContent.utcTime` with a text fallback.
- [x] **Step 2 — Tool registration:** Register `CalculatorTools` for both HTTP and stdio.
- [x] **Step 3 — Documentation:** Document MCP tool names and local transport usage.
- [ ] **Step 4 — Tests:** HTTP initialization, discovery, `add`, and structured server-time behavior are covered. Add stdio `tools/list` coverage after approval; current stdio test verifies initialization only.
- [ ] **Step 5 — Verification:** Restore, Release build, format checks, both dependency audits, and the stdio integration test passed. The full HTTP integration test could not be rerun because the project server already listens on port `6274`; the Debug apphost is locked. Stop the confirmed server and rerun the full suite.
- [x] **Step 6 — State Update:** Add the story, update the dashboard, and record unresolved approvals and impediments.

## 5. Definition of Done

- Local MCP clients initialize and discover tools through `http://localhost:6274`.
- NuGet stdio launch behavior remains compatible with its metadata.
- `add` returns the sum of `a` and `b`; `get_server_time` returns a parseable UTC timestamp in structured content and text fallback.
- Tests cover tool discovery and invocation over HTTP and stdio.
- Restore, build, format, tests, and dependency audit results are recorded.
- The calculator-tools scope amendment and Bolt plan/design receive human approval.

## 6. Existing Work and Approval State

- The original local HTTP and package stdio transport scope is recorded as approved.
- Calculator-tool registration and structured server-time output already exist in the working tree, and the HTTP-focused integration tests passed.
- Those implementation changes predate adoption of the v2.0 workflow and do not constitute approval of the scope amendment.
- Do not make further application-code changes until the Project Owner reviews and approves the story and this plan/design.
