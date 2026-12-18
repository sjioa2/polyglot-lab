# GitHub story and Bolt approval prompt

Use this checklist when a user provides a GitHub issue or pull request as an implementation request.

1. Read the linked story and relevant discussion with `gh`; verify the repository and capture acceptance criteria.
2. In inception, define intent, requirements, units, assumptions, non-goals, and any necessary ADR.
3. Inspect the repository and map each acceptance criterion to relevant code and validation.
4. Draft a Bolt `design.md` and ordered `plan.md` under `aidlc-docs/construction/bolts/`.
5. Present the feature name, requirements, design, plan, and risks to the user. Ask for explicit approval.
6. Do not modify application code until approval is recorded in `aidlc-docs/audit.md`.
7. After approval, implement the scoped change, run focused validation, and update the Bolt plan, state, and operations artifacts.

If requirements are already clear, do not invent blockers. If a choice materially affects behavior or architecture, resolve it with the user before presenting the final plan.
