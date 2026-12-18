using System.Data;
using Microsoft.Data.SqlClient;
using NiftyDataConsumer.Models;

namespace NiftyDataConsumer.Persistence;

public sealed class OptionChainBatchWriter(string connectionString)
{
    private const string CreateBatchTableSql = """
        CREATE TABLE #OptionChainBatch
        (
            Symbol nvarchar(32) NOT NULL,
            ExpiryDate date NOT NULL,
            StrikePrice decimal(18, 4) NOT NULL,
            FetchedAtUtc datetimeoffset(7) NOT NULL,
            RecordJson nvarchar(max) NOT NULL
        );
        """;

    private const string InsertNewRowsSql = """
        INSERT INTO dbo.OptionChainSnapshots
            (Symbol, ExpiryDate, StrikePrice, FetchedAtUtc, RecordJson)
        SELECT source.Symbol, source.ExpiryDate, source.StrikePrice, source.FetchedAtUtc, source.RecordJson
        FROM #OptionChainBatch AS source
        WHERE NOT EXISTS
        (
            SELECT 1
            FROM dbo.OptionChainSnapshots AS target WITH (UPDLOCK, HOLDLOCK)
            WHERE target.Symbol = source.Symbol
              AND target.ExpiryDate = source.ExpiryDate
              AND target.StrikePrice = source.StrikePrice
              AND target.FetchedAtUtc = source.FetchedAtUtc
        );
        SELECT @@ROWCOUNT;
        """;

    public async Task<int> SaveAsync(
        IReadOnlyCollection<OptionChainSnapshot> snapshots,
        CancellationToken cancellationToken)
    {
        if (snapshots.Count == 0)
        {
            return 0;
        }

        var uniqueSnapshots = RemoveIdenticalDuplicates(snapshots);
        var table = CreateDataTable(uniqueSnapshots);

        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync(cancellationToken);
        using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);

        await using (var command = new SqlCommand(CreateBatchTableSql, connection, transaction))
        {
            await command.ExecuteNonQueryAsync(cancellationToken);
        }

        using (var bulkCopy = new SqlBulkCopy(
                   connection,
                   SqlBulkCopyOptions.TableLock,
                   transaction)
               {
                   DestinationTableName = "#OptionChainBatch",
                   BatchSize = uniqueSnapshots.Count,
                   EnableStreaming = true
               })
        {
            foreach (DataColumn column in table.Columns)
            {
                bulkCopy.ColumnMappings.Add(column.ColumnName, column.ColumnName);
            }

            await bulkCopy.WriteToServerAsync(table, cancellationToken);
        }

        int inserted;
        await using (var command = new SqlCommand(InsertNewRowsSql, connection, transaction))
        {
            inserted = Convert.ToInt32(await command.ExecuteScalarAsync(cancellationToken));
        }

        await transaction.CommitAsync(cancellationToken);
        return inserted;
    }

    private static IReadOnlyCollection<OptionChainSnapshot> RemoveIdenticalDuplicates(
        IReadOnlyCollection<OptionChainSnapshot> snapshots)
    {
        var unique = new Dictionary<SnapshotKey, OptionChainSnapshot>();
        foreach (var snapshot in snapshots)
        {
            var key = new SnapshotKey(
                snapshot.Symbol,
                snapshot.ExpiryDate,
                snapshot.StrikePrice,
                snapshot.FetchedAtUtc);

            if (unique.TryGetValue(key, out var existing))
            {
                if (!string.Equals(existing.RecordJson, snapshot.RecordJson, StringComparison.Ordinal))
                {
                    throw new InvalidDataException(
                        "Events with the same symbol, expiry, strike, and timestamp contain different records.");
                }

                continue;
            }

            unique.Add(key, snapshot);
        }

        return unique.Values.ToArray();
    }

    private static DataTable CreateDataTable(IEnumerable<OptionChainSnapshot> snapshots)
    {
        var table = new DataTable();
        table.Columns.Add("Symbol", typeof(string));
        table.Columns.Add("ExpiryDate", typeof(DateTime));
        table.Columns.Add("StrikePrice", typeof(decimal));
        table.Columns.Add("FetchedAtUtc", typeof(DateTimeOffset));
        table.Columns.Add("RecordJson", typeof(string));

        foreach (var snapshot in snapshots)
        {
            table.Rows.Add(
                snapshot.Symbol,
                snapshot.ExpiryDate.ToDateTime(TimeOnly.MinValue),
                snapshot.StrikePrice,
                snapshot.FetchedAtUtc,
                snapshot.RecordJson);
        }

        return table;
    }

    private readonly record struct SnapshotKey(
        string Symbol,
        DateOnly ExpiryDate,
        decimal StrikePrice,
        DateTimeOffset FetchedAtUtc);
}
