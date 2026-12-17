# Local runbook

## Prerequisites

- Podman Desktop or Podman with a Linux machine
- .NET 11 SDK
- Azure Functions Core Tools v4
- Network access to NSE's API

## Start the emulator

From the solution folder (the parent folder containing `NiftyDataProducer.slnx`), in PowerShell:

```powershell
podman machine start
$env:ACCEPT_EULA = 'Y'
podman compose -f infra/compose.yaml up -d
podman ps
```

## Run the Function

From the `NiftyDataProducer` project folder, run:

```powershell
dotnet run
```

The Functions SDK starts the host through `dotnet run`. The Function fetches on startup and then follows `NSE_SCHEDULE`. Update the expiry, symbol, API type, schedule, and local broker settings in `local.settings.json`.

## Stop the emulator

From the solution folder:

```powershell
podman compose -f infra/compose.yaml down
```

## Troubleshooting

- **Podman cannot connect:** make sure the Podman Linux machine starts, then retry.
- **Compose complains about the license:** set `$env:ACCEPT_EULA = 'Y'` in the same PowerShell session before starting Compose.
- **Function cannot connect to Event Hubs:** confirm the emulator is running and `EVENT_HUB_CONNECTION` points to `localhost` for a function running directly on Windows.
- **NSE returns an error or non-JSON:** check internet access and Function logs. NSE can change API behavior or deny requests.
- **No events remain after restart:** the emulator does not persist event data across container restarts.
