using System.ComponentModel.DataAnnotations;

namespace Sjioa2.TaskFlow.Api.Contracts.Users;

/// <summary>Input for creating a user account.</summary>
public sealed record CreateUserRequest
{
    /// <summary>Unique email address for the account.</summary>
    [Required, EmailAddress, StringLength(320)]
    public required string Email { get; init; }

    /// <summary>Unique username for the account.</summary>
    [Required, StringLength(100)]
    public required string Username { get; init; }

    /// <summary>Plaintext password, which is hashed before persistence.</summary>
    [Required, MinLength(12), MaxLength(256)]
    public required string Password { get; init; }

    /// <summary>Optional display and locale preferences.</summary>
    public UserPreferencesRequest? Preferences { get; init; }

    /// <summary>Optional notification preferences.</summary>
    public NotificationSettingsRequest? NotificationSettings { get; init; }

    /// <summary>Optional non-sensitive metadata.</summary>
    public UserMetadataRequest? Metadata { get; init; }
}

/// <summary>Input for replacing a user's editable profile fields.</summary>
public sealed record UpdateUserRequest
{
    /// <summary>Unique email address for the account.</summary>
    [Required, EmailAddress, StringLength(320)]
    public required string Email { get; init; }

    /// <summary>Unique username for the account.</summary>
    [Required, StringLength(100)]
    public required string Username { get; init; }

    /// <summary>Display and locale preferences.</summary>
    [Required]
    public required UserPreferencesRequest Preferences { get; init; }

    /// <summary>Notification preferences.</summary>
    [Required]
    public required NotificationSettingsRequest NotificationSettings { get; init; }

    /// <summary>Non-sensitive metadata.</summary>
    [Required]
    public required UserMetadataRequest Metadata { get; init; }
}

/// <summary>Editable language and time-zone preferences.</summary>
public sealed record UserPreferencesRequest
{
    /// <summary>Preferred IANA time-zone identifier.</summary>
    [Required, StringLength(100)]
    public required string TimeZone { get; init; }

    /// <summary>Preferred language tag.</summary>
    [Required, StringLength(20)]
    public required string Language { get; init; }
}

/// <summary>Editable notification channel settings.</summary>
public sealed record NotificationSettingsRequest
{
    /// <summary>Whether email notifications are enabled.</summary>
    public required bool EmailEnabled { get; init; }

    /// <summary>Whether push notifications are enabled.</summary>
    public required bool PushEnabled { get; init; }
}

/// <summary>Editable non-sensitive user metadata.</summary>
public sealed record UserMetadataRequest
{
    /// <summary>Optional external identity reference.</summary>
    [StringLength(200)]
    public string? ExternalId { get; init; }

    /// <summary>Optional account source label.</summary>
    [StringLength(100)]
    public string? Source { get; init; }
}
