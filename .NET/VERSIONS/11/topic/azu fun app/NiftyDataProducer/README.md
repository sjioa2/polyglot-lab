# NIFTY data producer

A .NET 11 Azure Function fetches the NSE NIFTY option chain on a configurable timer and publishes each `records.data` item to the local `nse-nifty-events` Event Hub emulator.

## Run locally

1. Start Podman's Linux machine: `podman machine start`.
2. From this folder, accept the emulator license for the current PowerShell session and start Event Hubs with Azurite:

   ```powershell
   $env:ACCEPT_EULA = 'Y'
   podman compose -f infra/compose.yaml up -d
   ```

3. Install the .NET 11 SDK and Azure Functions Core Tools v4. The current `local.settings.json` is preconfigured for the local emulator.
4. Run from the `NiftyDataProducer` project subfolder:

   ```powershell
   cd NiftyDataProducer
   dotnet run
   ```

   A fetch runs on startup, then on the configured schedule. Function logs include the number of published events.
5. Stop the containers from the solution folder: `podman compose -f infra/compose.yaml down`.

## Configuration

Edit `NiftyDataProducer/local.settings.json`:

| Setting | Default | Purpose |
|---|---|---|
| `NSE_EXPIRY` | `22-Dec-2026` | NSE option expiry query value |
| `NSE_SYMBOL` | `NIFTY` | Underlying symbol |
| `NSE_OPTION_CHAIN_TYPE` | `Indices` | NSE API `type` parameter |
| `NSE_SCHEDULE` | `0 */30 * * * *` | Six-field NCRONTAB timer schedule |
| `EVENT_HUB_NAME` | `nse-nifty-events` | Hub configured in the emulator |
| `EVENT_HUB_CONNECTION` | Local emulator connection | Change to an Azure namespace connection string when moving to Azure |

One event is published per item in `records.data`. Each event has `fetchedAtUtc` and `data` fields; `data` preserves the NSE item including its CE/PE option values.

## Project map

- `docs/requirements.md` — sample scope
- `docs/design.md` — data flow and event shape
- `docs/runbook.md` — local setup and troubleshooting
- `infra/` — Event Hubs emulator and Azurite setup
- `NiftyDataProducer/src/producer/NseOptionChainProducer.cs` — timer, NSE request, and event publishing
- `NiftyDataProducer/Program.cs` — dependency injection and Event Hubs producer client
- `NiftyDataProducer/local.settings.json` — local timer, NSE, storage, and Event Hubs settings

The emulator is for local development only. Its events are not retained after its container restarts.
