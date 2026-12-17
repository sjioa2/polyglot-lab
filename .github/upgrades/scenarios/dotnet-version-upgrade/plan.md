# .NET 11 Upgrade Plan

### Selected Strategy
**All-At-Once** — All projects upgraded simultaneously in a single operation.
**Rationale**: 1 project, currently on .NET 10, with a clear single-project dependency structure.

## Upgrade Options

| Option | Selected | Why |
|--------|----------|-----|
| Upgrade Strategy | All-at-Once | The solution has one SDK-style net10.0 project and no incompatible packages, so a single atomic pass avoids unnecessary phasing. |
| Test Coverage | Skip | Coverage is recommended because the project is medium difficulty and has 11 behavioral API notices; Skip avoids the added test-generation scope unless the user opts in. |

## Projects

- **Azure Functions**: `NiftyDataProducer.csproj`

### 01-upgrade-producer: Upgrade NiftyDataProducer to .NET 11

Upgrade the single SDK-style Azure Functions project, `NiftyDataProducer.csproj`, from `net10.0` to `net11.0`. The assessment found 11 behavioral API notices and recommended updating `Microsoft.Azure.Functions.Worker.Sdk`, but build validation showed that this SDK does not support .NET 11. Migrate the project to the `Azure.Functions.Sdk` MSBuild SDK, remove the old SDK package and properties it now supplies, and review the assessment details for affected APIs and remaining package compatibility.

Use `Azure.Functions.Sdk` 1.1.0, which supports .NET 11, and retain the explicit `Microsoft.Azure.Functions.Worker` reference. Restore the Function project directly so the SDK's post-restore hook generates its extension project before build. Update the local run instructions to use `dotnet run` and align the VS Code output paths with `net11.0`.

**Done when**: The solution targets .NET 11, the Functions host starts using `dotnet run`, the project restores and builds with no errors or warnings, and all existing applicable tests pass.
