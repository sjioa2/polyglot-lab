# Requirements

## Goal

Learn the producer side of Azure Event Hubs with a small .NET Azure Function that fetches the NSE NIFTY option chain on a schedule and publishes it locally.

## Functional requirements

- Call `https://www.nseindia.in/api/option-chain-v3` with configurable `type`, `symbol`, and `expiry` query parameters.
- Default to `Indices`, `NIFTY`, and `22-Dec-2026`.
- Run on a configurable Azure Functions timer schedule, defaulting to every 30 minutes.
- Publish the contents of `records.data` to an Event Hub named `nse-nifty-events`.
- Run locally with Podman Compose, the Event Hubs emulator, and Azurite; no Azure subscription is required.

## Boundaries

- Learning sample only; no cloud deployment, database, dashboard, consumer function, or production reliability features.
- Publish one event per option-chain data item rather than sending the whole response as one potentially large event.
- NSE availability, request policy, response format, and network access are external dependencies.
