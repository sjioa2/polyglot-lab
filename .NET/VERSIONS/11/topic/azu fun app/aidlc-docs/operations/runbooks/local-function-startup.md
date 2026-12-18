# Runbook: Start local NIFTY Functions

This runbook covers local development only. It does not deploy Azure resources.

## Prerequisites

- .NET 11 SDK and Azure Functions Core Tools.
- Podman with the producer's Event Hubs emulator and Azurite configuration.
- SQL Server with the `nse_options_db` database, application login, and consumer schema.
- Developer-specific `local.settings.json` files in both Function projects. These are ignored by Git; do not commit credentials.

## Start services

From `NiftyDataProducer`:

```powershell
podman machine start
$env:ACCEPT_EULA = 'Y'
podman compose -f infra/compose.yaml up -d
```

Start both Function projects from the solution launch profile named `Nifty Data Functions`, or run `dotnet run` from each project directory.

## Verify

- Producer logs should show the timer function and published record count.
- Consumer logs should show the Event Hubs trigger and persisted snapshot count.
- Query `dbo.OptionChainSnapshots` in `nse_options_db` to verify rows.

## Stop services

Stop the Function hosts, then run `podman compose -f infra/compose.yaml down` from `NiftyDataProducer`.

If startup fails, check the worker runtime and connection settings in each ignored `local.settings.json`, then verify the emulator, Azurite, and SQL Server are available.
