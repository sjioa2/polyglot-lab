# NIFTY option-chain Functions

This .NET 11 isolated Azure Function fetches the configured NSE NIFTY option chain and sends each item in `records.data` to the local `nse-nifty-events` Event Hub emulator. The sibling [NiftyDataConsumer](../NiftyDataConsumer/README.md) Function reads batches from that hub and stores snapshots in SQL Server.

## Run locally

1. From the solution folder (the parent folder containing `NiftyDataProducer.slnx`), start the Podman machine and emulator:

   ```powershell
   podman machine start
   $env:ACCEPT_EULA = 'Y'
   podman compose -f infra/compose.yaml up -d
   ```

2. From this Function project folder, start the Function:

   ```powershell
   dotnet run
   ```

   The Functions SDK starts the host through `dotnet run`. It fetches once on startup, then follows the configured timer. Check the Function logs for the number of published records.
3. To stop the emulator, return to the solution folder and run `podman compose -f infra/compose.yaml down`.

The local Function settings are in `local.settings.json`. Do not commit that file; it is ignored by `.gitignore`.

## Settings

| Setting | Default | Purpose |
|---|---|---|
| `NSE_EXPIRY` | `22-Dec-2026` | NSE expiry query parameter |
| `NSE_SYMBOL` | `NIFTY` | Underlying symbol |
| `NSE_OPTION_CHAIN_TYPE` | `Indices` | NSE API `type` parameter |
| `NSE_SCHEDULE` | `0 */30 * * * *` | Six-field NCRONTAB schedule, every 30 minutes |
| `EVENT_HUB_NAME` | `nse-nifty-events` | Event Hub entity name |
| `EVENT_HUB_CONNECTION` | Local emulator connection | Set to an Azure namespace connection string when using Azure |

Each event contains `symbol`, `fetchedAtUtc`, and one `data` item, preserving the NSE CE/PE values and strike price.

## Folder map

- `src/producer/NseOptionChainProducer.cs` — timer, NSE request, and event publishing
- `Program.cs` — dependency injection and Event Hubs producer client
- `NiftyDataProducer.csproj` — .NET 11 and Function package references
- `local.settings.json` — local timer, NSE, storage, and Event Hubs settings
- `docs/` — requirements, design, and runbook
- `infra/` — Event Hubs emulator and Azurite configuration
- `../NiftyDataConsumer/` — batched Event Hubs consumer, SQL schema, and local run instructions

The emulator is for local development. Its events are not retained after a container restart.
