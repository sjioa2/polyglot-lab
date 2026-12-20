using Sjioa2.TaskFlow.Domain.ValueObjects;

namespace Sjioa2.TaskFlow.Application.Features.Users;

public sealed record CreateUserCommand(
    string Email,
    string Username,
    string Password,
    UserPreferences? Preferences,
    NotificationSettings? NotificationSettings,
    UserMetadata? Metadata);

public sealed record UpdateUserCommand(
    string Email,
    string Username,
    UserPreferences Preferences,
    NotificationSettings NotificationSettings,
    UserMetadata Metadata);
