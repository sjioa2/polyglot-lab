# ADR 001: Local Function configuration

- Status: Retrospective
- Date: 2026-12-18
- Feature: `run-application-fix`

## Context

The producer already had local Functions settings, while the consumer had only a sample settings file. The consumer host therefore lacked the local `dotnet-isolated` runtime and connection configuration.

## Decision

Keep developer-specific values in each Function project's ignored `local.settings.json`, and use project launch settings plus the solution launch profile to start the producer and consumer.

## Consequences

- Each developer supplies local service credentials without committing them.
- Local startup depends on the emulator, Azurite, and SQL Server.
- No production Azure configuration or deployment is implied.
- The previous runtime/code was not refactored because configuration resolved the startup failure.
