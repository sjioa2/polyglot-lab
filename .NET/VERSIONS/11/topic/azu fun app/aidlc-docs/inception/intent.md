# Intent: run-application-fix

## Business problem

The local Functions host could not determine the worker runtime and reported `Worker runtime cannot be 'None'`, blocking the producer/consumer solution from running together.

## Scope

Make the local .NET isolated Azure Functions producer and consumer runnable with the existing Event Hubs emulator, Azurite, and SQL Server setup.

## Success measures

- Both Function projects build and their hosts discover their triggers.
- The producer publishes option-chain events.
- The consumer persists received snapshots to the configured local SQL database.
- Developer-specific credentials remain outside version control.

This feature was completed before the AIDLC process was established and is documented retrospectively.
