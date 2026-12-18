# Design

## Data flow

```text
NseOptionChainProducer timer
    -> NSE homepage request (cookie/session bootstrap)
    -> NSE option-chain API
    -> records.data array
    -> one Event Hubs message per array item
    -> nse-nifty-events local emulator
    -> NseOptionChainConsumer batch trigger
    -> SQL staging table via SqlBulkCopy
    -> dbo.OptionChainSnapshots
```

Azurite runs beside the Event Hubs emulator as its storage/checkpoint dependency. `Program.cs` registers `IHttpClientFactory` and `EventHubProducerClient`; `src/producer/NseOptionChainProducer.cs` fetches the API response and sends the events. The sibling `NiftyDataConsumer` project uses the Event Hubs trigger and a SQL transaction for batch persistence.

## Configuration

`local.settings.json` provides `NSE_EXPIRY`, `NSE_SYMBOL`, `NSE_OPTION_CHAIN_TYPE`, `NSE_SCHEDULE`, `EVENT_HUB_NAME`, and `EVENT_HUB_CONNECTION`. The timer defaults to every 30 minutes and runs once at Function startup for local learning.

## Event shape

```json
{
  "symbol": "NIFTY",
  "fetchedAtUtc": "UTC timestamp",
  "data": {
    "expiryDates": "22-Dec-2026",
    "CE": {},
    "PE": {},
    "strikePrice": 22850
  }
}
```

One NSE record per message keeps events small. The consumer stores the indexed symbol, expiry, strike, and timestamp beside the entire `data` object as JSON. Its unique natural-key index makes writes idempotent across Event Hubs retries. The emulator is a development tool; its behavior and persistence differ from the Azure service.
