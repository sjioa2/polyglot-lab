# Impediments, Environment & Compatibility Log

> Record verified SDK, dependency, environment, and workflow blockers with their resolution or next action.

| ID | Date (UTC) | Category | Symptom / Error | Root Cause | Verified Resolution / Workaround | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMP-001` | 2026-12-19 | `Environment / Build` | Debug build fails after retrying the apphost copy; the HTTP test port is also occupied. | A running project server holds `bin/Debug/net11.0/win-x64/DotNetMyFirstMcpServer.exe` and listens on port `6274`. | Release build succeeds without warnings. For Debug build/full HTTP tests, stop the confirmed project server first; do not terminate an unverified process. See `aidlc-docs/operations/runbooks/local-mcp-server.md`. | Project Owner | `Open` |
| `IMP-002` | 2026-12-19 | `Workflow / Approval` | The current implementation includes a calculator-tools scope amendment while its plan/design approval remains pending. | Implementation preceded adoption of the v2.0 approval workflow. | Keep the item in `Awaiting Approval`; review and approve the story and Bolt artifacts before further application-code changes. | Project Owner | `Open` |
