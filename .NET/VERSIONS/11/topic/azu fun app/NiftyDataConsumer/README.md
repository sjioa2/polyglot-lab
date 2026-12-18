# NIFTY option-chain consumer Function

This .NET 11 isolated Azure Function consumes batches from the `nse-nifty-events` Event Hub and stores them in SQL Server. It reads the producer envelope (`symbol`, `fetchedAtUtc`, and one NSE `data` record), indexes the fields used for lookups, and retains the complete NSE record as JSON so nested CE/PE fields are not lost when NSE changes its payload.

## Database design

Run `sql/001_create_option_chain_snapshots.sql` against `nse_options_db` before starting the Function. The table stores one strike record per producer observation:

- `Symbol`, `ExpiryDate`, `StrikePrice`, and `FetchedAtUtc` are typed columns for filtering and indexing.
- `RecordJson` preserves all of the NSE `data` object, including its nested `CE` and `PE` objects.
- `IngestedAtUtc` records when SQL first accepted the row.
- A unique index on `(Symbol, ExpiryDate, StrikePrice, FetchedAtUtc)` prevents duplicate snapshots when an Event Hubs batch is retried and supports strike-history queries.

The Function writes each trigger batch using `SqlBulkCopy` into a transaction-local staging table, then inserts only rows not already present. The transaction commits before the trigger returns, so a failed SQL write is retried by the Event Hubs trigger without advancing its checkpoint. Do not remove the natural-key index: it is part of the idempotency guarantee.

## Run locally

1. Start the Event Hubs emulator and Azurite using the producer's instructions in the parent folder.
2. Ensure SQL Server is listening on `localhost:1433`, and create the `nse_options_db` database and `nseoptionsuser` login (or update the connection setting for your SQL account).
3. Execute `sql/001_create_option_chain_snapshots.sql` in that database with a user allowed to create tables and indexes.
4. Copy `local.settings.sample.json` to `local.settings.json`. Replace `SAS_KEY_VALUE` with the Event Hubs emulator key from the producer's local settings and replace `REPLACE_ME` with your SQL password. The actual `local.settings.json` is ignored by Git.
5. From this project folder, run:

   ```powershell
   dotnet run
   ```

The consumer group defaults to `nse-nifty-reader`, which is present in `infra/eventhubs-config.json`. The `AzureWebJobsStorage` setting is used by the Event Hubs trigger for checkpoints; start Azurite before the Function.

## Configuration

| Setting | Purpose |
|---|---|
| `EVENT_HUB_NAME` | Event Hub entity name |
| `EVENT_HUB_CONNECTION` | Event Hubs namespace connection string |
| `EVENT_HUB_CONSUMER_GROUP` | Dedicated consumer group for this Function |
| `NSE_SYMBOL` | Fallback symbol for events from the original producer format |
| `ConnectionStrings__DefaultConnection` | SQL Server connection string |

For Azure, store the SQL connection string in Function App settings or Key Vault references; do not deploy local credentials. Prefer managed identity for Azure SQL where available, and use an encrypted SQL connection (`Encrypt=True`) for remote databases. Ensure the Function App identity has database write permissions and its storage account is configured for checkpoints.

## Delivery and failure behavior

Event Hubs provides at-least-once delivery. SQL writes are idempotent for a snapshot's natural key; malformed or conflicting events fail the invocation instead of being silently dropped. Event Hubs has no built-in dead-letter queue, so monitor repeated failures and plan a poison-event handling and retention policy before production use.
