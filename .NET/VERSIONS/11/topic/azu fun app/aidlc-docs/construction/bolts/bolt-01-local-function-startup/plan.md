# Bolt 01: Local Function startup

## Approval

- Status: Completed retrospectively
- Plan approval before implementation: Not obtained; AIDLC tracking did not yet exist.
- This historical work is not evidence that future Bolts may skip approval.

## Checklist

- [x] Reproduce the worker-runtime startup error and inspect both Function projects.
- [x] Add local consumer launch settings and isolated-worker configuration.
- [x] Name the combined solution launch profile.
- [x] Configure local SQL prerequisites and apply the consumer schema.
- [x] Build both projects.
- [x] Start the producer, publish events, start the consumer, and verify persisted snapshots.
- [x] Confirm the local consumer settings file is Git-ignored.

## Validation evidence

- `dotnet build NiftyDataProducer.slnx` — succeeded with 0 warnings and 0 errors.
- Producer host discovered `NseOptionChainProducer` and published 118 events.
- Consumer host discovered `NseOptionChainConsumer` and persisted 59 events.
- SQL query confirmed 59 rows in `dbo.OptionChainSnapshots`.
- `git check-ignore -v NiftyDataConsumer/local.settings.json` confirmed local settings are ignored.

Local emulator and SQL checks do not validate an Azure deployment.
