# Requirements

## Goal

Learn Azure Event Hubs with .NET Azure Functions that fetch the NSE NIFTY option chain on a schedule, publish it locally, and store consumed snapshots in SQL Server.

## Functional requirements

- Call `https://www.nseindia.in/api/option-chain-v3` with configurable `type`, `symbol`, and `expiry` query parameters.
- Default to `Indices`, `NIFTY`, and `22-Dec-2026`.
- Run on a configurable Azure Functions timer schedule, defaulting to every 30 minutes.
- Publish each item from `records.data` to an Event Hub named `nse-nifty-events`, including its symbol and fetch timestamp.
- Consume Event Hubs messages in batches and persist snapshots in SQL Server with replay-safe inserts.
- Preserve the full NSE record and index symbol, expiry, strike, and fetch timestamp.
- Run locally with Podman Compose, the Event Hubs emulator, and Azurite; no Azure subscription is required.

## Boundaries

- Learning sample only; cloud deployment, dashboard, and production poison-event handling are out of scope.
- Publish one event per option-chain data item rather than sending the whole response as one potentially large event.
- NSE availability, request policy, response format, and network access are external dependencies.
