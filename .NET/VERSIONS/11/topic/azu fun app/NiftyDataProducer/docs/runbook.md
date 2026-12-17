# Local runbook

## Prerequisites

- .NET 11 SDK
- Azure Functions Core Tools v4
- Podman with a Linux machine
- Network access to NSE's API

## Start the emulator

From the solution folder:

```powershell
podman machine start
$env:ACCEPT_EULA = 'Y'
podman compose -f infra/compose.yaml up -d
podman ps
```

## Start the Function

From the `NiftyDataProducer` project subfolder:

```powershell
dotnet run
```

## Troubleshooting

- If Podman cannot connect, start its Linux machine first.
- If the Function cannot connect to Event Hubs, confirm the emulator is running and the connection endpoint is `localhost`.
- If NSE denies or changes the API response, check Function logs and confirm network access to NSE.
- Event Hubs emulator data is in-memory and disappears when its container restarts.
