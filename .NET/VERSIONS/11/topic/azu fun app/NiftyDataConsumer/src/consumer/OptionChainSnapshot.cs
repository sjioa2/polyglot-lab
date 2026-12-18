using System.Globalization;
using System.Text.Json;

namespace NiftyDataConsumer.Models;

public sealed record OptionChainSnapshot(
    string Symbol,
    DateOnly ExpiryDate,
    decimal StrikePrice,
    DateTimeOffset FetchedAtUtc,
    string RecordJson)
{
    public static OptionChainSnapshot Parse(ReadOnlyMemory<byte> eventBody, string fallbackSymbol)
    {
        using var document = JsonDocument.Parse(eventBody);
        var root = document.RootElement;
        if (root.ValueKind != JsonValueKind.Object)
        {
            throw new InvalidDataException("Event payload must be a JSON object.");
        }

        var fetchedAtUtc = ReadDateTimeOffset(root, "fetchedAtUtc").ToUniversalTime();
        var symbol = root.TryGetProperty("symbol", out var symbolElement)
            ? ReadStringValue(symbolElement, "symbol")
            : fallbackSymbol;
        if (string.IsNullOrWhiteSpace(symbol) || symbol.Length > 32)
        {
            throw new InvalidDataException("The event symbol must contain 1 to 32 characters.");
        }

        if (!root.TryGetProperty("data", out var data) || data.ValueKind != JsonValueKind.Object)
        {
            throw new InvalidDataException("Event payload must contain an object-valued 'data' field.");
        }

        var expiryText = ReadString(data, "expiryDates");
        if (!DateOnly.TryParseExact(
                expiryText,
                "dd-MMM-yyyy",
                CultureInfo.InvariantCulture,
                DateTimeStyles.None,
                out var expiryDate))
        {
            throw new InvalidDataException($"Invalid NSE expiry date '{expiryText}'. Expected dd-MMM-yyyy.");
        }

        if (!data.TryGetProperty("strikePrice", out var strikeElement) ||
            !strikeElement.TryGetDecimal(out var strikePrice))
        {
            throw new InvalidDataException("The event data must contain a numeric 'strikePrice'.");
        }

        return new OptionChainSnapshot(
            symbol,
            expiryDate,
            strikePrice,
            fetchedAtUtc,
            data.GetRawText());
    }

    private static DateTimeOffset ReadDateTimeOffset(JsonElement element, string propertyName)
    {
        if (!element.TryGetProperty(propertyName, out var value) ||
            !value.TryGetDateTimeOffset(out var result))
        {
            throw new InvalidDataException($"The event must contain a valid '{propertyName}' timestamp.");
        }

        return result;
    }

    private static string ReadString(JsonElement element, string propertyName)
    {
        if (!element.TryGetProperty(propertyName, out var value))
        {
            throw new InvalidDataException($"The event is missing '{propertyName}'.");
        }

        return ReadStringValue(value, propertyName);
    }

    private static string ReadStringValue(JsonElement value, string propertyName)
    {
        if (value.ValueKind != JsonValueKind.String)
        {
            throw new InvalidDataException($"The event field '{propertyName}' must be a string.");
        }

        return value.GetString()!;
    }
}
