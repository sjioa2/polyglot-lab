# Design

```text
NseOptionChainProducer timer
    -> NSE homepage request (cookie/session bootstrap)
    -> NSE option-chain API -> records.data items
    -> Event Hubs producer -> nse-nifty-events emulator
                                  |
                                  +-> Azurite dependency
```

`NiftyDataProducer/src/producer/NseOptionChainProducer.cs` uses the isolated worker model and `EventHubProducerClient`. It emits one JSON event per NSE data item to keep event sizes small. `Program.cs` registers the HTTP client and Event Hubs producer. The event shape is:

```json
{
  "fetchedAtUtc": "UTC timestamp",
  "data": {
    "expiryDates": "22-Dec-2026",
    "CE": {},
    "PE": {},
    "strikePrice": 22850
  }
}
```

Timer schedule, expiry, symbol, API type, hub name, and connection string come from Function app settings.
