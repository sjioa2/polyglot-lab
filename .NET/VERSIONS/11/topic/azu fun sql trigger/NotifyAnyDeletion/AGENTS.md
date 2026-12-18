# AGENTS.md - AI-DLC Operating Instructions

## 1. Workflow Rules (Mandatory)
- **Read State First:** Before starting any task, read `aidlc-docs/aidlc-state.md` to confirm the active Phase, Unit, and Bolt.
- **Design Before Code:** Never modify files under `src/` or `infra/` until `plan.md` and `design.md` for the active Bolt are explicitly approved by a human.
- **Update State After Every Step:** After completing a task or milestone, update `aidlc-docs/aidlc-state.md` and log any human approvals in `aidlc-docs/audit.md`.
- **Ask, Don't Assume:** If business rules, data contracts, or edge cases are ambiguous, stop and ask clarifying questions before generating code.

## 2. Architecture & Coding Standards
- **Tech Stack:** .NET 11 / C#, Azure Functions, SQL trigger integration.
- **Timestamps:** Store all dates/times in UTC in the database; convert to local time zones only at the presentation layer.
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
