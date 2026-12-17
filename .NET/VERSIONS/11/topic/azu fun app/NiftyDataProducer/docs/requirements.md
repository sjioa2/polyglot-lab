# Requirements

## Goal

Explore Event Hubs by publishing NSE NIFTY option-chain data from a .NET 11 Azure Function to a local Event Hubs emulator.

## Requirements

- Fetch the NSE option-chain API with configurable type, symbol, and expiry.
- Default to `Indices`, `NIFTY`, and expiry `22-Dec-2026`.
- Run on a configurable timer, defaulting to every 30 minutes.
- Publish each item in `records.data` to `nse-nifty-events`.
- Run locally with Podman Compose and Azurite without an Azure subscription.

## Scope limits

This is a local learning sample. It does not include an Azure deployment, database, dashboard, or consumer function. NSE availability and response format are external dependencies.
