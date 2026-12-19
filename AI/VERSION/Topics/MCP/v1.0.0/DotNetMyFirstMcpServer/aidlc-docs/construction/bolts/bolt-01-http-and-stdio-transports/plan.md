# Bolt Plan: Local MCP HTTP and Package stdio

**Parent Unit:** `unit-01-mcp-http-transport`
**Owner:** Project Owner / Copilot
**Created (UTC):** 2026-12-19
**Status:** Draft — calculator scope amendment awaiting approval
**Approved By:** Original transport scope approved 2026-12-19; amendment pending

## 1. Objective
- Keep the local MCP server reachable over Streamable HTTP at `http://localhost:6274`, preserve its NuGet stdio workflow, and expose both operations in `CalculatorTools`.

## 2. Scope Boundaries
- **Files to Create/Modify:**
  - `Program.cs`
  - `DotNetMyFirstMcpServer.csproj`
  - `.mcp/server.json`
  - `README.md`
  - A focused test project under `tests/` if required to exercise both transports.
  - `aidlc-docs/aidlc-state.md`
  - `aidlc-docs/audit.md`
  - This Bolt's plan and design.
- **Explicitly Out of Scope for This Bolt:**
  - Public internet or non-loopback hosting.
  - Authentication, CORS, deployment infrastructure, and production operations.
  - Adding MCP tools other than the existing `CalculatorTools` operations `Add` and `GetServerTime`.

## 3. Execution Steps
- [x] **Step 1 — Transport contract:** Existing HTTP and stdio launch behavior matches the approved transport design.
- [ ] **Step 2 — Tool registration:** Register `CalculatorTools` in both HTTP and stdio server configurations.
- [ ] **Step 3 — Package metadata and docs:** Describe the calculator tools and retain the local HTTP and package stdio instructions.
- [ ] **Step 4 — Tests:** Verify tool discovery in both transports and exercise `add` and `get_server_time` over HTTP.
- [ ] **Step 5 — Verification:** Run the project build and all focused transport/tool tests; validate package metadata.
- [ ] **Step 6 — State Update:** After approval and implementation, record progress and move the state to `In Review`.

## 4. Definition of Done
- Local MCP clients can initialize and discover tools through `http://localhost:6274`.
- The package's declared stdio mode still works for NuGet MCP clients.
- `add` returns the sum for numeric arguments `a` and `b`; `get_server_time` returns the current UTC time in ISO-8601 format.
- Both calculator operations are discoverable over HTTP and stdio.
- Documentation and metadata describe the actual behavior.
- Focused tests and required build checks pass with no new warnings.
- Human review is complete.

## 5. Existing Work Before AI-DLC Approval
- `Program.cs` currently hosts Streamable HTTP at `http://localhost:6274`.
- `DotNetMyFirstMcpServer.csproj` currently references the ASP.NET Core MCP package.
- `README.md` currently documents the local HTTP endpoint.
- These edits were made before the AI-DLC guide was provided. They are not approval of this Bolt; review and any further code changes are gated on human approval.
- The original transport scope was approved and implemented; registering calculator tools is a later scope amendment and remains unimplemented pending its plan/design approval.
