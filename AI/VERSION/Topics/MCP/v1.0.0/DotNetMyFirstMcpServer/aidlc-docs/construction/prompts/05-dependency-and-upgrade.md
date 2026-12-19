# 05 — Dependency and Upgrade

Read `AGENTS.md`, `tech-stack.md`, `impediments.md`, `global.json`, and the project/test manifests.

Target: `TASK-XXX` — upgrade `[runtime / framework / MCP SDK / package]` from `[current]` to `[target]`.

## Phase A — Compatibility audit

1. List affected manifests, toolchain pins, tests, and package metadata.
2. Verify breaking changes, transitive compatibility, and security/licensing evidence from current sources.
3. Record a compatibility matrix and migration plan in the task file.
4. Stop for human approval before edits.

## Phase B — Execute after approval

1. Record approval in `aidlc-docs/audit.md`.
2. Update only approved versions and dependent code.
3. Run restore, build, format check, tests, and vulnerability audit.
4. Update `tech-stack.md`, `impediments.md`, the task, and dashboard.
