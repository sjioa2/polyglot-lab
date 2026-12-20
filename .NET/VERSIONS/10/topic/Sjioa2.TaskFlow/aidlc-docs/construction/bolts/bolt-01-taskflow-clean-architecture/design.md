# Bolt Design: Bolt 01 TaskFlow Clean Architecture and User Model
**Work Item:** `US-001, US-002` | **Risk Tier:** `Tier 2` | **Assignee:** `Sjioa2 TaskFlow development`

## 1. Preflight SDK and CPM Check
- **Verified SDK / TFM:** Use the installed .NET 10 SDK line when pinning `global.json`; source projects target `net10.0`.
- **Package management:** Add `Directory.Build.props` and root `Directory.Packages.props`; do not place versions directly in project files.
- **New NuGet packages:** EF Core 10 SQL Server provider and EF Core 10 Design tools, xUnit packages, and the ASP.NET Scalar package if required. Exact versions will be resolved from the installed SDK/feed immediately before the implementation phase.

## 2. Vertical Slice and Contracts
- The API remains an ASP.NET Core web API, but the implementation will move to Clean Architecture projects:
  - `Sjioa2.TaskFlow.Domain`
  - `Sjioa2.TaskFlow.Application`
  - `Sjioa2.TaskFlow.Infrastructure`
  - `Sjioa2.TaskFlow.Api`
- Configure OpenAPI, Scalar UI, a global `IExceptionHandler`, and `/health`.
- Expose `AddApplication()` and `AddInfrastructure(IConfiguration)` DI extension methods.
- JSON contracts use UTF-8 `System.Text.Json`; no API DTO will expose `password_hash`.

## 3. Data Access, Indexing, and Caching
- Map `User` to `task_flow.users` with EF Core 10.
- `Guid.CreateVersion7()` supplies application-generated UUIDv7 identifiers.
- Map preferences, notification settings, and metadata as JSON complex properties stored in SQL Server `nvarchar(max)` columns.
- Use filtered unique indexes for active email and username, a soft-delete query filter, and a status index including creation time.
- Caching is not needed for this bolt.

## 4. Resilience and Security
- Normalize email before persistence and validate required domain values.
- Persist UTC `DateTimeOffset` values.
- Propagate cancellation tokens through EF Core operations.
- Never log password hashes or expose them in DTOs.
- Apply migrations automatically only in Development; other environments must deploy migrations separately.
- The local bootstrap grants reader, writer, and DDL roles. Use a separate least-privilege migration identity in deployed environments.
- Database writes rely on EF Core migration constraints; no destructive database operation is planned.

## 5. Verification Plan
- Unit tests cover UUIDv7 creation, email normalization, required password hashes, and soft-delete lifecycle behavior.
- EF Core InMemory integration tests verify the soft-delete query filter; local SQL Server startup verified migration application and `task_flow.users` creation.
- SQL Server Testcontainers, relational JSON-query behavior, and duplicate active-email enforcement are not yet covered by automated integration tests.
- Run restore, build, format verification, tests, and a NuGet vulnerability audit.
