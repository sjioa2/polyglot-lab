# AI-DLC Human Approval & Audit Log

> **Rule:** Append a row for every mandatory HITL gate. Never delete past entries. The separate Fix and Version Log is a project-maintenance record, not an approval record.

| Timestamp (UTC) | Work Item | Phase | Gate / Decision | Artifact Link | Approved By | Notes / Conditions |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-19T08:30:00Z | `INIT` | Construction | Bolt plan/design approved | `aidlc-docs/construction/bolts/bolt-01-http-and-stdio-transports/` | Project Owner | Approved local Streamable HTTP and retained package stdio scope. |
| 2026-12-19T09:17:42Z | `US-101` | Construction | Scope amendment selected | `aidlc-docs/construction/bolts/bolt-01-http-and-stdio-transports/` | Project Owner | Requested registration of both CalculatorTools operations; revised plan/design approval is pending. |

## Fix and Version Log

| Timestamp (UTC) | Version context | Fix | Validation |
| :--- | :--- | :--- | :--- |
| 2026-12-19T09:37:29Z | SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Registered CalculatorTools for HTTP and stdio, documented MCP tool names, and added structured `utcTime` output while retaining its text fallback. No version bump. | Transport integration tests passed (2/2); build logged retries because the apphost executable was locked. |
| 2026-12-19T09:45:58Z | SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Added project `.gitignore` rules for .NET build outputs, test results, and Visual Studio workspace files. No version bump. | `git check-ignore` verified the generated paths are ignored. |
| 2026-12-19T09:47:15Z | SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Added a local MCP server runbook covering HTTP/stdio startup, client configuration, tool verification, testing, troubleshooting, and version/audit handling. No version bump. | Reviewed against the current project configuration, README, and integration tests. |
| 2026-12-19T09:51:45Z | SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Added `.gitattributes` to normalize text files in Git while respecting the checkout's `core.autocrlf` setting. No version bump. | Verified the project uses CRLF working-tree line endings with `core.autocrlf=true`; no forced LF checkout rule was added. |
| 2026-12-19T09:52:00Z | SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Refined `.gitattributes` using the provided GitHub guidance and explicitly marked .NET binaries/packages as binary. No version bump. | Checked against the GitHub line-ending guidance. |
| 2026-12-19T10:19:55Z | `TASK-201`; SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Aligned project AI-DLC artifacts with v2.0: added stack/toolchain contract, scoped agent guide, inception/work-item records, six prompts, dashboard, audit schema, and updated Bolt/runbook documentation. No version bump. | Restore, Release build, both format checks, both dependency audits, and stdio integration test passed; full HTTP suite remains blocked by the active listener on port `6274`. |
| 2026-12-19T10:28:59Z | `TASK-201`; SampleMcpServer 0.1.0-beta; net11.0; ModelContextProtocol 2.5.0 | Enabled NuGet lockfiles for the server and test projects. Existing dependency versions were retained; no package version bump. | Locked-mode restores passed for both projects; vulnerability audits found no vulnerable packages. |
