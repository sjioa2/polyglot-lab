# Task: TASK-201 — Align MCP Server Project with AI-DLC v2.0

**External Link:** None — no external tracker is configured
**Assignee:** Project Owner
**Branch:** `13-build-and-verify-an-aspnet-core-net-11-http-mcp-server-with-custom-tools`
**Status:** In Progress

## Objective

Add the project-scoped AI-DLC v2.0 stack, work-item, state, and prompt artifacts while preserving existing application layout and approval history.

## Scope

- Add project `AGENTS.md`, `global.json`, NuGet lockfiles, and stack/inception/work-item documents.
- Align the dashboard, audit schema, and current Bolt documents with observed implementation status.
- Add the six v2.0 phase prompts and retain the existing local MCP runbook.
- Do not move application source, change package versions, or claim pending approvals.

## Repository boundaries

- The application is nested in the `polyglot-lab` repository. A nested `.github/workflows` directory would not be discovered by GitHub; adding a repository-root workflow needs a separate coordinated task.
- Source remains at project root and there is no infrastructure project. A `src/` or `infra/` migration is not part of this alignment.
- The existing branch predates the v2.0 naming convention and is not renamed as part of this documentation task.

## Checklist

- [x] Inventory current project files, versions, branch, and existing AI-DLC documents.
- [x] Add and verify stack/toolchain contract and project-scoped agent instructions.
- [x] Create local work items and update the live dashboard.
- [x] Reconcile Bolt and audit records without inventing approvals.
- [ ] Run applicable build, format, test, and dependency checks and summarize gaps.

## Validation so far

- Restore completed successfully.
- Lockfiles were generated for both projects; locked-mode restores passed for the server and test project.
- Release solution build succeeded with zero warnings and errors.
- Format checks passed for the server and test project.
- Vulnerability audits reported no vulnerable packages for the server and test projects.
- The stdio integration test passed (1/1).
- The full HTTP integration test could not be rerun because a project server is already listening on port `6274`; a Debug build also failed because that process holds the Debug apphost. Stop the confirmed project server before completing those checks.
