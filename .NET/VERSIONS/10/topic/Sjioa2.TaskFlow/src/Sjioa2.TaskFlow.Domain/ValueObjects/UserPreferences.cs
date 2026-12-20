namespace Sjioa2.TaskFlow.Domain.ValueObjects;

public sealed class UserPreferences
{
    public string TimeZone { get; init; } = "UTC";
    public string Language { get; init; } = "en-US";
}
