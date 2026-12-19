# Tech Stack & Compatibility Contract

**Last Verified (UTC):** 2026-12-19
**Verified By:** Copilot from project manifests and installed SDK

## 1. Pinned runtimes and tooling

| Component | Exact Version / Range | Pinning File | Notes |
| :--- | :--- | :--- | :--- |
| .NET SDK | `11.0.101` | `global.json` | `latestPatch` roll-forward within the selected feature band |
| Target framework | `net11.0` | `DotNetMyFirstMcpServer.csproj` and test project | Do not change without an approved upgrade task |
| ASP.NET Core | Framework supplied for `net11.0` | `DotNetMyFirstMcpServer.csproj` | HTTP hosting; no separate ASP.NET Core package pin |
| MCP SDK | `2.5.0` | Both project files | `ModelContextProtocol` and `ModelContextProtocol.AspNetCore` |
| Package manager | NuGet | Both project files and their `packages.lock.json` files | Direct package versions are explicit; restores use locked mode |
| External tracker | None configured | N/A | Use local work-item IDs and files |

## 2. Approved core libraries

| Concern | Approved Package | Pinned Version | Notes |
| :--- | :--- | :--- | :--- |
| MCP server | `ModelContextProtocol` | `2.5.0` | Tool registration and protocol types |
| HTTP transport | `ModelContextProtocol.AspNetCore` | `2.5.0` | ASP.NET Core MCP endpoint |
| Test platform | `Microsoft.NET.Test.Sdk` | `17.14.1` | Integration test project |
| Test framework | `xunit` | `2.9.3` | Integration tests |
| Test runner | `xunit.runner.visualstudio` | `3.1.5` | Test discovery and execution |

## 3. Hosting and compatibility constraints

- The local HTTP MCP endpoint listens at `http://localhost:6274`.
- Package/client process use is over stdio; HTTP is for local development.
- No database, cloud resource, or external runtime service is configured.
- Keep the MCP SDK packages on the same version.
- Do not add a package, change the target framework, or alter public tool names/contracts without an approved work item and compatibility review.
- Current package identity is `SampleMcpServer` version `0.1.0-beta`.

## 4. Upgrade and lockfile policy

- Patch package updates may be considered in an approved Bolt after build, format, test, and vulnerability checks.
- Runtime, target framework, and major/minor SDK upgrades require a dedicated `TASK-XXX`.
- Both server and test projects enable committed `packages.lock.json` lockfiles. Use `dotnet restore --locked-mode`; dependency changes require an approved task.
