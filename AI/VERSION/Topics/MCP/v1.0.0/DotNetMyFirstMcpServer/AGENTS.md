# AI-DLC Operating Instructions — DotNetMyFirstMcpServer

These instructions apply only to this MCP server project directory.
The governing project standard is `ai_dlc_master_bootstrap_engineering_standard_v2_0.md`.

## Stack profile and command matrix

- **Primary stack:** C# / .NET 11, ASP.NET Core, Model Context Protocol C# SDK 2.5.0.
- **SDK pin:** `global.json` (`11.0.101`).
- **Package manager:** NuGet. Direct package versions are pinned in the project files; both projects commit `packages.lock.json` and use locked-mode restore.
- **Database / cloud host:** None. The development HTTP endpoint is loopback-only; the package also supports stdio.
- **External tracker:** None configured. Track work locally under `aidlc-docs/work-items/`.
- **Restore:** `dotnet restore .\tests\DotNetMyFirstMcpServer.Tests\DotNetMyFirstMcpServer.Tests.csproj --locked-mode`
- **Build:** `dotnet build .\DotNetMyFirstMcpServer.slnx --configuration Release --no-restore`
- **Format checks:**
  - `dotnet format .\DotNetMyFirstMcpServer.slnx --verify-no-changes --no-restore`
  - `dotnet format .\tests\DotNetMyFirstMcpServer.Tests\DotNetMyFirstMcpServer.Tests.csproj --verify-no-changes --no-restore`
- **Test:** `dotnet test .\tests\DotNetMyFirstMcpServer.Tests\DotNetMyFirstMcpServer.Tests.csproj --configuration Release`
- **Dependency audits:**
  - `dotnet list .\DotNetMyFirstMcpServer.slnx package --vulnerable --include-transitive`
  - `dotnet list .\tests\DotNetMyFirstMcpServer.Tests\DotNetMyFirstMcpServer.Tests.csproj package --vulnerable --include-transitive`

## Workflow rules

- Before work, read `aidlc-docs/inception/tech-stack.md`, `aidlc-docs/work-items/impediments.md`, and the assigned work item or Bolt.
- Do not modify application code until the relevant plan/design or bug-fix plan is approved. Record approvals in `aidlc-docs/audit.md`.
- Stop the project server before running the full HTTP integration suite; tests bind to the same port, `6274`. Never terminate an unverified process.
- After a milestone, update the work item, the AI-DLC dashboard, and audit records as appropriate.
- Use `<type>/<WORK-ITEM-ID>-<short-slug>` for new branches and `<type>(<WORK-ITEM-ID>): <summary>` for commits.
- Keep detailed progress in the assigned work item; modify only files listed in its approved plan.
- Ask before changing scope, runtime/framework versions, package versions, lockfile policy, or public MCP contracts.
- For bug fixes, add and verify a failing regression test before applying the fix.
- Record verified SDK, dependency, environment, and compatibility impediments in `aidlc-docs/work-items/impediments.md`.
- Use UTC ISO-8601 timestamps in machine-readable outputs.
- Keep HTTP bound to loopback and stdio protocol output free of diagnostic logs.
- Do not move source files into a new layout or add hosting, authentication, or deployment infrastructure without an approved work item.

## Repository boundaries

- This is a project nested inside the `polyglot-lab` Git repository. Keep `AGENTS.md` and this AI-DLC state scoped to this project.
- Do not add a nested `.github/workflows` directory; GitHub discovers workflows from the parent repository root, and a parent workflow requires repository-level coordination.
- The project currently keeps application source at its root and has no infrastructure project. Do not move source into `src/` or create `infra/` without an approved migration task.

## Version and dependency policy

- Confirm exact versions from `DotNetMyFirstMcpServer.csproj`, the test project, `global.json`, and `aidlc-docs/inception/tech-stack.md` before using APIs or changing dependencies.
- Do not introduce packages or silently bump the .NET target, SDK, or package versions. Use locked-mode restores to prevent unreviewed transitive dependency changes.
- Record fixes and their current package/framework/SDK versions in the `Fix and Version Log` in `aidlc-docs/audit.md`; do not bump package versions unless requested.
