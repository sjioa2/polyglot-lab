# Sjioa2.TaskFlow — User Stories Backlog

- **Organization:** `sjioa2`
- **Repository:** `sjioa2/taskflow-api`
- **Stack:** .NET 10 (LTS), EF Core 10, SQL Server 2025 / Azure SQL, Clean Architecture

## Backlog Summary

| ID         | Title                                                                          | Dependencies | Priority | Status |
| :--------- | :----------------------------------------------------------------------------- | :----------- | :------- | :----- |
| **US-001** | Scaffold `Sjioa2.TaskFlow` .NET 10 Clean Architecture Solution                 | None         | High     | Ready  |
| **US-002** | Implement `User` Entity, EF Core 10 Mapping, and SQL Server `task_flow.users` Schema | US-001       | High     | Ready  |

---

## US-001: Scaffold Sjioa2.TaskFlow .NET 10 Clean Architecture Solution

- **ID:** US-001
- **Priority:** High
- **Status:** Ready for Development

### User Story

> **As a** .NET backend developer,  
> **I want to** scaffold the `Sjioa2.TaskFlow` Clean Architecture multi-project solution (`Api`, `Application`, `Domain`, `Infrastructure`, and `tests`),  
> **So that** the codebase enforces clear separation of concerns, strict dependency boundaries, and a predictable foundation for AI-DLC feature development.

### Solution Structure

```text
Sjioa2.TaskFlow.sln
├── Directory.Build.props
├── Directory.Packages.props
├── .editorconfig
├── src/
│   ├── Sjioa2.TaskFlow.Api/
│   ├── Sjioa2.TaskFlow.Application/
│   ├── Sjioa2.TaskFlow.Domain/
│   └── Sjioa2.TaskFlow.Infrastructure/
└── tests/
    ├── Sjioa2.TaskFlow.UnitTests/
    └── Sjioa2.TaskFlow.IntegrationTests/
```

### Technical Specification

- **Target Framework:** `.NET 10` (`net10.0`) with `<Nullable>enable</Nullable>` and `<ImplicitUsings>enable</ImplicitUsings>` configured in `Directory.Build.props`.
- **Package Management:** Central Package Management (`Directory.Packages.props`) enabled at the repository root.
- **Dependency Rules:**
  - `Sjioa2.TaskFlow.Domain` -> Zero project references, zero external NuGet packages.
  - `Sjioa2.TaskFlow.Application` -> References `Domain`.
  - `Sjioa2.TaskFlow.Infrastructure` -> References `Application`.
  - `Sjioa2.TaskFlow.Api` -> References `Application` and `Infrastructure`.
- **API Baseline:** Configure OpenAPI + Scalar UI, global exception handling (`IExceptionHandler`), and a `/health` endpoint in `Sjioa2.TaskFlow.Api`.
- **DI Wiring:** Expose `AddApplication()` and `AddInfrastructure(IConfiguration)` extension methods and register them in `Program.cs`.

### Acceptance Criteria

- [ ] `Sjioa2.TaskFlow.sln` is created at the repository root with `src/` and `tests/` solution folders.
- [ ] All 4 source projects and 2 xUnit test projects are scaffolded with valid project references.
- [ ] `Sjioa2.TaskFlow.Domain` has zero external package or project dependencies.
- [ ] `Directory.Build.props`, `Directory.Packages.props`, and `.editorconfig` are present and active across all projects.
- [ ] Global exception handler (`IExceptionHandler`) and `/health` endpoint are registered and return expected responses.
- [ ] `dotnet build` and `dotnet test` pass cleanly from the root with zero warnings or errors.

---

## US-002: Implement User Entity, EF Core 10 Mapping, and SQL Server `task_flow.users` Schema

- **ID:** US-002
- **Dependencies:** US-001
- **Priority:** High
- **Status:** Ready for Development

### User Story

> **As a** .NET backend developer,  
> **I want to** implement the `User` domain entity, EF Core 10 configuration, and SQL Server `task_flow.users` table with native JSON columns,
> **So that** the application can securely store user identities, profiles, and extensible JSON preferences/metadata with type-safe LINQ querying and soft-delete support.

### Technical Specification

- **ORM & Provider:** Entity Framework Core 10 with SQL Server provider configured at `UseCompatibilityLevel(170)` for SQL Server 2025 / Azure SQL native `JSON` support.
- **Primary Key:** Map `id` to `Guid` and generate time-ordered UUIDv7 values in application code via `Guid.CreateVersion7()`.
- **Domain Models (`Sjioa2.TaskFlow.Domain`):**
  - `User` entity with snake_case DB column mapping.
  - Strongly typed JSON value objects: `UserPreferences` (`Theme`, `NotificationSettings`) and `UserMetadata` (`SignupSource`, `ReferralCode`).
  - Enum/constrained values for `status`: `active`, `pending`, `suspended`, `banned`.
- **EF Core Mapping (`Sjioa2.TaskFlow.Infrastructure`):**
  - Map `preferences` and `metadata` via `ComplexProperty(...).ToJson()`.
  - Configure filtered unique indexes on `email` and `username` where `deleted_at IS NULL`.
  - Configure named global query filter `"SoftDelete"` (`u => u.DeletedAt == null`).
- **Timestamps:** Store all `_at` columns as `DATETIMEOFFSET(7)` in UTC (`SYSUTCDATETIME()`).
- **Security:** Normalize `email` to lowercase before persistence; never expose `password_hash` in API DTOs.

### SQL Server Reference Schema (`task_flow.users`)

```sql
CREATE TABLE task_flow_db.task_flow.users (
    id                 UNIQUEIDENTIFIER  NOT NULL CONSTRAINT DF_users_id DEFAULT NEWSEQUENTIALID(),
    email              NVARCHAR(255)     NOT NULL,
    email_verified_at  DATETIMEOFFSET(7) NULL,
    username           NVARCHAR(100)     NOT NULL,
    phone_number       NVARCHAR(20)      NULL,
    phone_verified_at  DATETIMEOFFSET(7) NULL,
    password_hash      NVARCHAR(512)     NOT NULL,
    first_name         NVARCHAR(100)     NOT NULL,
    last_name          NVARCHAR(100)     NOT NULL,
    avatar_url         NVARCHAR(2048)    NULL,
    [role]             NVARCHAR(50)      NOT NULL CONSTRAINT DF_users_role DEFAULT N'user',
    [status]           NVARCHAR(50)      NOT NULL CONSTRAINT DF_users_status DEFAULT N'active',
    locale             NVARCHAR(20)      NOT NULL CONSTRAINT DF_users_locale DEFAULT N'en-IN',
    timezone           NVARCHAR(100)     NOT NULL CONSTRAINT DF_users_timezone DEFAULT N'UTC',
    preferences        JSON              NOT NULL CONSTRAINT DF_users_preferences DEFAULT '{}',
    metadata           JSON              NOT NULL CONSTRAINT DF_users_metadata DEFAULT '{}',
    last_login_at      DATETIMEOFFSET(7) NULL,
    created_at         DATETIMEOFFSET(7) NOT NULL CONSTRAINT DF_users_created_at DEFAULT SYSUTCDATETIME(),
    updated_at         DATETIMEOFFSET(7) NOT NULL CONSTRAINT DF_users_updated_at DEFAULT SYSUTCDATETIME(),
    deleted_at         DATETIMEOFFSET(7) NULL,

    CONSTRAINT PK_users PRIMARY KEY CLUSTERED (id),
    CONSTRAINT CK_users_status CHECK ([status] IN (N'active', N'pending', N'suspended', N'banned'))
);
GO

CREATE UNIQUE NONCLUSTERED INDEX UX_users_email_active
    ON task_flow.users (email) WHERE deleted_at IS NULL;
GO

CREATE UNIQUE NONCLUSTERED INDEX UX_users_username_active
    ON task_flow.users (username) WHERE deleted_at IS NULL;
GO

CREATE NONCLUSTERED INDEX IX_users_status_created_at
    ON task_flow.users ([status], created_at DESC) WHERE deleted_at IS NULL;
GO

CREATE JSON INDEX IX_users_preferences ON task_flow.users (preferences);
CREATE JSON INDEX IX_users_metadata ON task_flow.users (metadata);
GO
```

### Acceptance Criteria

- [ ] `User`, `UserPreferences`, `NotificationSettings`, and `UserMetadata` are created in `Sjioa2.TaskFlow.Domain`.
- [ ] `UserConfiguration : IEntityTypeConfiguration<User>` configures `task_flow.users`, column names/lengths, check constraints, filtered unique indexes, and `ComplexProperty().ToJson()` mappings.
- [ ] Named global query filter `"SoftDelete"` excludes soft-deleted rows by default and can be bypassed with `IgnoreQueryFilters(["SoftDelete"])`.
- [ ] Initial EF Core migration generates cleanly and applies without errors against SQL Server.
- [ ] Unit/integration tests verify user creation, soft-delete filtering, duplicate active email rejection, and LINQ querying on nested `preferences.notifications.email`.
