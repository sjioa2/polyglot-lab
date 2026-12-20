# Bolt Plan: Bolt 01 TaskFlow Clean Architecture and User Model
**Work Item:** `US-001, US-002` | **Branch:** `feat/taskflow-clean-architecture-user-model` | **Status:** `Completed`

## 1. Objective and Exact File Scope
- **Goal:** Replace the starter web project with a valid four-layer Clean Architecture solution and implement the User EF Core 10 model.
- **Files:** root build/solution configuration; `src/Sjioa2.TaskFlow.*`; `tests/Sjioa2.TaskFlow.*`; API composition root; and AI-DLC documents.
- **Out of Scope:** Authentication endpoints, password hashing implementation, UI, background workers, and production Azure infrastructure.

## 2. Execution Steps
- [x] Preflight SDK and CPM configuration.
- [x] Move the existing API starter into `src/Sjioa2.TaskFlow.Api` or remove and replace it.
- [x] Add the Domain, Application, Infrastructure, UnitTests, and IntegrationTests projects.
- [x] Add project references matching the Clean Architecture dependency rules.
- [x] Configure shared build properties and centralized package versions.
- [x] Implement API health, OpenAPI/Scalar, and global exception handling.
- [x] Implement the User aggregate, JSON value objects, status enum, and domain behavior.
- [x] Implement `UserConfiguration`, DbContext, SQL Server configuration, migrations, and DI registration.
- [x] Add focused unit and integration tests.
- [x] Add local SQL Server bootstrap and development-only automatic migration.
- [x] Run restore, build, format verification, tests, and dependency vulnerability audit.

## 3. Completion Audit
- Migrations are applied automatically only in the Development environment; deploy migrations separately in other environments.
- The local SQL bootstrap grants reader, writer, and DDL roles, not `db_owner`.
- Integration tests use EF Core InMemory for query-filter behavior; SQL Server migration execution was separately smoke-tested against the local database.
- API endpoints for user creation/retrieval, authentication/password hashing, and user JSON fields beyond the domain model remain out of scope.
- `docs/examples/user.example.json` is a reference payload, not the current persistence/API contract; several fields and its nested preferences shape are not implemented.

## 4. Approval Log
| Timestamp (UTC) | Gate | Scope Approved | Approved By | Source |
| :--- | :--- | :--- | :--- | :--- |
| `2026-12-20T04:28:18Z` | Design and plan | US-001, US-002, and tests | Chat user | Copilot chat |
