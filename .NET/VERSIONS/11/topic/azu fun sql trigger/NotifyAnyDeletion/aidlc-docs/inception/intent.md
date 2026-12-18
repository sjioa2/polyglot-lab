# Intent: Notify When Any NSE Option Chain Snapshot Row Is Deleted

**Owner:** Sgr
**Date (UTC):** 2026-12-18
**Status:** Draft

## 1. Business Problem
- Detect when any row is deleted from `nse_options_db.dbo.OptionChainSnapshots`.
- Provide an observable console/audit record for each deletion so operators can identify that the table data changed.

## 2. Target Outcome & Success Metrics
- **Primary Metric:** 100% of detected deleted rows produce a log entry.
- **Quality Metric:** No duplicate or silent deletion notifications for a trigger invocation.
- **Deletion Logging:** Log one entry per deleted row plus one batch summary entry.
- **Console Destination:** Azure Functions host logs and `ILogger` application logs.

## 3. Scope
### In Scope
- Monitor DELETE operations against `nse_options_db.dbo.OptionChainSnapshots`.
- Log deleted-row details to the Azure Function console/logging output.
- Include the deleted values for `SnapshotId`, `Symbol`, `ExpiryDate`, `StrikePrice`, `FetchedAtUtc`, `RecordJson`, and `IngestedAtUtc`.

### Out of Scope (Explicitly Excluded)
- Reinstating or restoring deleted data.
- Notification delivery through email, queue, webhook, or another external channel.

## 4. Constraints & Non-Functional Requirements
- **Performance / Volume:** Handle deletion batches without losing row-level log records.
- **Security & Compliance:** Never log secrets or connection strings. Apply existing data-handling and masking rules.
- **RecordJson Handling:** Pending decision; exclude it until logging and redaction rules are approved.
- **Integrations:** SQL Server and Azure Functions SQL trigger infrastructure.

## 5. Proposed Units (High-Level Breakdown)
1. **Unit 01:** Define the deletion notification contract and SQL trigger behavior.
2. **Unit 02:** Implement Azure Function processing for deleted rows.
3. **Unit 03:** Add tests and verification for single-row and batch deletion scenarios.
