using System.Net.Http.Headers;
using System.Text.Json;
using Azure.Messaging.EventHubs;
using Azure.Messaging.EventHubs.Producer;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace NiftyDataProducer.src.producer;

public sealed class NseOptionChainProducer(
    IHttpClientFactory httpClientFactory,
    EventHubProducerClient producer,
    IConfiguration configuration,
    ILogger<NseOptionChainProducer> logger)
{
    [Function(nameof(NseOptionChainProducer))]
    public async Task Run(
        [TimerTrigger("%NSE_SCHEDULE%", RunOnStartup = true)] TimerInfo timer,
        CancellationToken cancellationToken)
    {
        var expiry = configuration["NSE_EXPIRY"] ?? "22-Dec-2026";
        var symbol = configuration["NSE_SYMBOL"] ?? "NIFTY";
        var type = configuration["NSE_OPTION_CHAIN_TYPE"] ?? "Indices";
        var url = $"https://www.nseindia.in/api/option-chain-v3?type={Uri.EscapeDataString(type)}&symbol={Uri.EscapeDataString(symbol)}&expiry={Uri.EscapeDataString(expiry)}";

        var client = httpClientFactory.CreateClient();
        client.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36");
        using var homePage = await client.GetAsync("https://www.nseindia.in/", cancellationToken);
        homePage.EnsureSuccessStatusCode();

        using var request = new HttpRequestMessage(HttpMethod.Get, url);
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        request.Headers.Referrer = new Uri("https://www.nseindia.in/");
        using var response = await client.SendAsync(request, cancellationToken);
        response.EnsureSuccessStatusCode();

        await using var responseStream = await response.Content.ReadAsStreamAsync(cancellationToken);
        using var document = await JsonDocument.ParseAsync(responseStream, cancellationToken: cancellationToken);
        var items = document.RootElement.GetProperty("records").GetProperty("data");
        var fetchedAtUtc = DateTimeOffset.UtcNow;
        var published = 0;

        foreach (var item in items.EnumerateArray())
        {
            using var batch = await producer.CreateBatchAsync(cancellationToken);
            var payload = JsonSerializer.SerializeToUtf8Bytes(new { symbol, fetchedAtUtc, data = item });
            if (!batch.TryAdd(new EventData(payload)))
            {
                throw new InvalidOperationException("An option-chain item exceeds the Event Hubs event size limit.");
            }

            await producer.SendAsync(batch, cancellationToken);
            published++;
        }

        logger.LogInformation("Published {Count} option-chain items for {Symbol} expiry {Expiry} at {FetchedAtUtc}.",
            published, symbol, expiry, fetchedAtUtc);
    }
}
