# AGENTS.md - Sjioa2.TaskFlow

- Target .NET 10 and SQL Server.
- Keep Domain independent: no NuGet or project dependencies.
- Application depends only on Domain.
- Infrastructure depends on Application.
- API depends on Application and Infrastructure.
- Never expose password hashes in API DTOs.
- Propagate cancellation tokens and use UTC timestamps.
- Run restore, build, format verification, tests, and a package vulnerability audit before completion.
