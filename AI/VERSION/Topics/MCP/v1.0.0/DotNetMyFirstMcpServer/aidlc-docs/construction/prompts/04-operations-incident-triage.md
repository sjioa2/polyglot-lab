# 04 — Operations Incident Triage

Read `AGENTS.md`, `tech-stack.md`, `impediments.md`, and the relevant runbook in `aidlc-docs/operations/runbooks/`.

Incident context:

```text
[Paste error, logs, or observed behavior]
```

1. Identify the likely cause from evidence and trace it to the relevant project files.
2. Propose a minimal, safe remediation and state whether it affects only local development or a deployed service.
3. Record environment or SDK issues in `impediments.md`; draft a postmortem only when an incident warrants one.
4. Stop for approval before changing application code, dependencies, or infrastructure.
