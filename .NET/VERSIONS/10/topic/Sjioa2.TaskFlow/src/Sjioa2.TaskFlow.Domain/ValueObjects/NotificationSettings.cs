namespace Sjioa2.TaskFlow.Domain.ValueObjects;

public sealed class NotificationSettings
{
    public bool EmailEnabled { get; init; } = true;
    public bool PushEnabled { get; init; } = true;
}
