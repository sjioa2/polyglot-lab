# US-003: Reconnect Application to `task_flow_db` and Migrate Tables from `dbo` to `task_flow` Schema

- **ID:** US-003
- **Project:** Sjioa2.TaskFlow (`sjioa2/taskflow-api`)
- **Priority:** High
- **Status:** Ready for Development

## User Story
> **As a** .NET backend developer,
> **I want to** update the existing application's database connection, EF Core configuration, and migrations to target `task_flow_db` under the `task_flow` schema instead of `dbo`,
> **So that** all application tables and migration history are cleanly isolated inside the `task_flow` schema under `taskflowuser`.

## Technical Specification
- **Connection String (`appsettings.Development.json` / User Secrets):**
  - Configure `ConnectionStrings:DefaultConnection` for `Database=task_flow_db;User Id=taskflowuser;`.
  - Keep the password in User Secrets; do not commit credentials.
- **EF Core Default Schema (`AppDbContext.cs`):**
  - Set `modelBuilder.HasDefaultSchema("task_flow");` inside `OnModelCreating`.
- **Migrations History Table (`DependencyInjection.cs`):**
  - Configure SQL Server options to store `__EFMigrationsHistory` inside the `task_flow` schema:
    ```csharp
    options.UseSqlServer(connectionString, sql =>
        sql.MigrationsHistoryTable("__EFMigrationsHistory", "task_flow"));
    ```
- **Entity Configurations (`Infrastructure/Persistence/Configurations/`):**
  - Remove hardcoded `"dbo"` schema references; entity tables inherit the default `task_flow` schema.
- **Migrations Reset / Update:**
  - The target `task_flow_db` is fresh. Regenerate the initial migration for `task_flow` and apply it with `dotnet ef database update`.

## Acceptance Criteria
- [ ] `ConnectionStrings:DefaultConnection` connects to `task_flow_db` using `taskflowuser`.
- [ ] `AppDbContext` sets `task_flow` as the default schema via `HasDefaultSchema("task_flow")`.
- [ ] No hardcoded `dbo` schema references remain in entity configurations, raw SQL queries, or index definitions.
- [ ] `__EFMigrationsHistory` is created inside `task_flow.__EFMigrationsHistory` (not `dbo`).
- [ ] `dotnet ef database update` runs cleanly and creates `task_flow.users` with expected indexes and constraints.
- [ ] Existing API endpoints and integration tests pass against `task_flow_db` with zero `dbo` fallback queries.
