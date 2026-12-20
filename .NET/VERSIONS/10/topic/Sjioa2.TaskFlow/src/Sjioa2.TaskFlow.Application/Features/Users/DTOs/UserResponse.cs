using Sjioa2.TaskFlow.Domain.Enums;

namespace Sjioa2.TaskFlow.Application.Features.Users.DTOs;

/// <summary>Public user data returned by the API.</summary>
public sealed record UserResponse(
    Guid Id,
    string Email,
    string Username,
    UserRole Role,
    UserStatus Status,
    UserPreferencesResponse Preferences,
    NotificationSettingsResponse NotificationSettings,
    UserMetadataResponse Metadata,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt);

/// <summary>User preference values returned by the API.</summary>
public sealed record UserPreferencesResponse(string TimeZone, string Language);

/// <summary>User notification options returned by the API.</summary>
public sealed record NotificationSettingsResponse(bool EmailEnabled, bool PushEnabled);

/// <summary>Non-sensitive user metadata returned by the API.</summary>
public sealed record UserMetadataResponse(string? ExternalId, string? Source);

/// <summary>A bounded page of users.</summary>
public sealed record UserPageResponse(
    IReadOnlyList<UserResponse> Items,
    int Page,
    int PageSize,
    int TotalCount);
