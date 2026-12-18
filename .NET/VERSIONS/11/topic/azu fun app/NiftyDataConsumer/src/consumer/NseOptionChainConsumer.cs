using Azure.Messaging.EventHubs;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using NiftyDataConsumer.Models;
using NiftyDataConsumer.Persistence;

namespace NiftyDataConsumer.Functions;

public sealed class NseOptionChainConsumer(
    OptionChainBatchWriter batchWriter,
    IConfiguration configuration,
    ILogger<NseOptionChainConsumer> logger)
{
    [Function(nameof(NseOptionChainConsumer))]
    public async Task Run(
        [EventHubTrigger(
            "%EVENT_HUB_NAME%",
            Connection = "EVENT_HUB_CONNECTION",
            ConsumerGroup = "%EVENT_HUB_CONSUMER_GROUP%")] EventData[] events,
        CancellationToken cancellationToken)
    {
        if (events.Length == 0)
        {
            return;
        }

        var fallbackSymbol = configuration["NSE_SYMBOL"] ?? "NIFTY";
        var snapshots = events
            .Select(eventData => OptionChainSnapshot.Parse(eventData.EventBody.ToMemory(), fallbackSymbol))
            .ToArray();

        var inserted = await batchWriter.SaveAsync(snapshots, cancellationToken);
        logger.LogInformation(
            "Persisted {InsertedCount} new option-chain snapshots from {EventCount} Event Hubs events.",
            inserted,
            events.Length);
    }
}
