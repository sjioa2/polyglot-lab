# .NET Version Upgrade

## Preferences
- **Flow Mode**: Automatic
- **Target Framework**: .NET 11 (net11.0)

## Source Control
- **Source Branch**: main
- **Working Branch**: upgrade/nifty-data-producer-net11
- **Commit Strategy**: Single Commit at End
- **Branch Sync**: Disabled

## Decisions
- Preserve the existing untracked `.NET/` project files; do not stage or commit them automatically.
- Cleanup scope: remove generated IDE/build data and stale temporary project backup only; preserve source, project structure, runtime settings, and AIDLC artifacts.

## Upgrade Options

### Strategy
- Upgrade Strategy: All-at-Once

### Reliability
- Test Coverage: Skip

## Strategy
**Selected**: All-at-Once
**Rationale**: The assessment found one SDK-style net10.0 project, no incompatible packages, and no dependency tiers to phase.

### Execution Constraints
- Upgrade all projects together as one atomic task.
- Update project target frameworks and package references, then restore dependencies.
- Build the solution and resolve upgrade-related compilation issues in one bounded pass.
- Run existing applicable tests after the build succeeds; finish with a warning-free solution build.
