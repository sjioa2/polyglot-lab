# Sjioa2.TaskFlow User Story Backlog

| ID | User Story | Status | GitHub Issue |
|---|---|---|---|
| US-001 | Establish the Clean Architecture solution foundation | Implemented | [#18](https://github.com/sjioa2/polyglot-lab/issues/18) |
| US-002 | Implement and persist the User domain model | Implemented | [#19](https://github.com/sjioa2/polyglot-lab/issues/19) |
| US-003 | Provision and configure the SQL Server database | In Review | [#20](https://github.com/sjioa2/polyglot-lab/issues/20) |
| US-004 | Create a user through the API | In Review | [#21](https://github.com/sjioa2/polyglot-lab/issues/21) |
| US-005 | Retrieve a user through the API | In Review | [#22](https://github.com/sjioa2/polyglot-lab/issues/22) |
| US-006 | Securely hash and verify user passwords | In Review | [#23](https://github.com/sjioa2/polyglot-lab/issues/23) |
| US-007 | Provide API health and consistent error responses | In Review | [#24](https://github.com/sjioa2/polyglot-lab/issues/24) |
| US-008 | Prepare TaskFlow for source-controlled collaboration | In Review | [#25](https://github.com/sjioa2/polyglot-lab/issues/25) |
| US-009 | Reject incomplete user notification settings | In Review | [#27](https://github.com/sjioa2/polyglot-lab/issues/27) |

## US-001 - Establish the Clean Architecture solution foundation

**As a** developer,
**I want** the solution organized into Domain, Application, Infrastructure, and API projects,
**so that** business rules remain independent and infrastructure concerns are replaceable.

### Acceptance Criteria
- The solution targets .NET 10 and uses nullable reference types.
- Domain has no NuGet or project dependencies.
- Application references only Domain.
- Infrastructure references only Application.
- API references Application and Infrastructure.
- Shared build properties and Central Package Management are configured.
- Unit and integration test projects are included.
- Restore, build, format verification, tests, and a package vulnerability audit pass.

## US-002 - Implement and persist the User domain model

**As a** developer,
**I want** a well-defined User aggregate and EF Core mapping,
**so that** user records enforce domain invariants and are stored consistently.

### Acceptance Criteria
- User uses a GUIDv7 identifier.
- Email and username are normalized and validated.
- Preferences, notification settings, and metadata are persisted as JSON.
- UTC timestamps are used for created, updated, and deleted values.
- Soft-deleted users are excluded by the default EF Core query filter.
- Active email and username uniqueness is enforced.
- Password hashes are never exposed in API DTOs.

## US-003 - Provision and configure the SQL Server database

**As a** platform engineer,
**I want** a repeatable SQL Server database bootstrap,
**so that** local and development environments use the same database and identity.

### Acceptance Criteria
- A database bootstrap script creates `task_flow_db` with the `task_flow` schema.
- A dedicated application login and database user are created or documented safely.
- Connection settings support local SQL Server development.
- Sensitive credentials are not committed to source control.
- EF Core migrations create the user schema without destructive data loss.

## US-004 - Create a user through the API

**As a** client application,
**I want** an authenticated application to create a user,
**so that** new accounts can be added to TaskFlow.

### Acceptance Criteria
- `POST` creates a user from a validated command.
- Required fields and value constraints are validated before persistence.
- Duplicate active email or username returns a conflict response.
- Domain and infrastructure failures use the global error response contract.
- Cancellation is propagated through the application and database layers.
- The response DTO never contains a password hash.

## US-005 - Retrieve a user through the API

**As a** client application,
**I want** to retrieve a user by identifier,
**so that** account details can be shown or updated.

### Acceptance Criteria
- `GET` returns an existing, non-deleted user.
- Unknown or deleted identifiers return `404 Not Found`.
- The response contains public user fields only.
- The response shape is consistent and documented in OpenAPI.
- Cancellation is propagated through the application and database layers.

## US-006 - Securely hash and verify user passwords

**As a** security-conscious application owner,
**I want** passwords stored using a strong password hash,
**so that** plaintext credentials are never persisted.

### Acceptance Criteria
- ASP.NET Core Identity's PBKDF2 `PasswordHasher<TUser>` implementation satisfies `IPasswordHasher`.
- Each hash uses a unique salt and the framework's versioned password-hashing format.
- Password verification uses the framework's secure verification implementation.
- No password hash is logged or returned through an API DTO.
- Unit tests cover hashing, successful verification, and failed verification.

## US-007 - Provide API health and consistent error responses

**As an** operator,
**I want** health and error endpoints with predictable behavior,
**so that** I can monitor the service and diagnose failures safely.

### Acceptance Criteria
- A `/health` endpoint reports service availability.
- OpenAPI and Scalar documentation are available in development.
- A global exception handler returns consistent problem responses.
- Known validation, conflict, not-found, and server failures use appropriate status codes.
- Unexpected error details and secrets are not exposed to callers.

## US-008 - Prepare TaskFlow for source-controlled collaboration

**As a** TaskFlow developer,
**I want** project source and supporting artifacts versioned while local build output and secrets are excluded,
**so that** the implementation is reviewable and can be maintained consistently across environments.

### Acceptance Criteria
- The solution, source projects, tests, migrations, SQL bootstrap, documentation, package manifests, and lock files are included.
- Git ignores generated .NET output, local SDK and IDE state, coverage files, local environment overrides, secrets, and backup files.
- Git attributes normalize text line endings and mark binary assets; Windows solution and command files retain CRLF.
- No real credentials or local-only artifacts are included.
- Restore, build, format verification, tests, and NuGet vulnerability audit pass.

## US-009 - Reject incomplete user notification settings

**As an** API client,
**I want** notification settings to require explicit values,
**so that** omitted Boolean fields are not silently interpreted as disabled.

### Acceptance Criteria
- Omitted `emailEnabled` or `pushEnabled` makes the request invalid.
- Explicit `false` remains a valid value.
- Regression tests cover omitted and explicitly supplied fields.
