# Design: Local Function startup

## Findings

- Both projects target .NET 11 and use the isolated Azure Functions worker.
- The producer already had a local settings file with `FUNCTIONS_WORKER_RUNTIME=dotnet-isolated`.
- The consumer had only a settings sample, so its local host did not receive the worker runtime and local connection settings.
- The solution launch profile selected both projects but had a generic profile name.
- The Function code built and ran after host configuration was corrected; no application-code refactor was required.

## Implementation

- Add consumer launch settings on port `7288`, complementing the producer's `7287` profile.
- Add consumer local settings for the isolated worker, Event Hubs, Azurite, and SQL. Keep this file ignored and machine-specific.
- Name the solution launch profile `Nifty Data Functions`.

## Runtime prerequisites

- Start the Event Hubs emulator and Azurite with `NiftyDataProducer/infra/compose.yaml`.
- Start SQL Server, create the local database/login, and apply `NiftyDataConsumer/sql/001_create_option_chain_snapshots.sql`.
- Use credentials appropriate to the local machine; do not copy credentials into tracked files.
