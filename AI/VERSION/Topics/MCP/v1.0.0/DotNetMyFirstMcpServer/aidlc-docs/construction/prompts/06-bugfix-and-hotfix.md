# 06 — Bug Fix and Hotfix

Read `AGENTS.md`, `tech-stack.md`, `impediments.md`, and the relevant work item.

Bug report:

```text
[Paste exact error or reproduction steps]
```

## Phase A — Diagnosis and approval

1. Create a `BUG-XXX` file with exact versions, reproduction steps, expected behavior, actual behavior, and root-cause evidence.
2. Propose the smallest fix and a regression test that fails for the reported defect.
3. Stop for human approval before modifying application code.

## Phase B — Execute after approval

1. Record approval in `aidlc-docs/audit.md`.
2. Add and run the failing regression test before applying the fix.
3. Apply the minimal fix and run restore, build, format check, tests, and vulnerability audit.
4. Update the bug, impediments, and dashboard; summarize any remaining gaps.
