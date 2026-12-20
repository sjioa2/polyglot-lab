using Sjioa2.TaskFlow.Domain.Enums;
using Sjioa2.TaskFlow.Domain.Exceptions;
using Sjioa2.TaskFlow.Domain.ValueObjects;

namespace Sjioa2.TaskFlow.Domain.Entities;

public sealed class User
{
    private User()
    {
        Email = string.Empty;
        Username = string.Empty;
        PasswordHash = string.Empty;
    }

    public User(
        string email,
        string username,
        string passwordHash,
        UserPreferences? preferences = null,
        NotificationSettings? notificationSettings = null,
        UserMetadata? metadata = null)
    {
        Id = Guid.CreateVersion7();
        Email = NormalizeEmail(email);
        Username = NormalizeUsername(username);
        ArgumentException.ThrowIfNullOrWhiteSpace(passwordHash);
        PasswordHash = passwordHash;
        Role = UserRole.User;
        Status = UserStatus.Active;
        Preferences = preferences ?? new UserPreferences();
        NotificationSettings = notificationSettings ?? new NotificationSettings();
        Metadata = metadata ?? new UserMetadata();
        CreatedAt = DateTimeOffset.UtcNow;
        UpdatedAt = CreatedAt;
    }

    public Guid Id { get; private init; }
    public string Email { get; private set; }
    public string Username { get; private set; }
    public string PasswordHash { get; private set; }
    public UserRole Role { get; private set; }
    public UserStatus Status { get; private set; }
    public UserPreferences Preferences { get; private set; } = new();
    public NotificationSettings NotificationSettings { get; private set; } = new();
    public UserMetadata Metadata { get; private set; } = new();
    public DateTimeOffset CreatedAt { get; private init; }
    public DateTimeOffset UpdatedAt { get; private set; }
    public DateTimeOffset? DeletedAt { get; private set; }

    public static string NormalizeEmail(string email)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(email);
        var normalized = email.Trim().ToUpperInvariant();
        if (!normalized.Contains('@', StringComparison.Ordinal))
        {
            throw new DomainException("Email must contain an '@' character.");
        }

        return normalized;
    }

    public static string NormalizeUsername(string username)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(username);
        return username.Trim().ToLowerInvariant();
    }

    public void UpdateProfile(
        string email,
        string username,
        UserPreferences preferences,
        NotificationSettings notificationSettings,
        UserMetadata metadata)
    {
        Email = NormalizeEmail(email);
        Username = NormalizeUsername(username);
        Preferences = preferences ?? throw new ArgumentNullException(nameof(preferences));
        NotificationSettings = notificationSettings ?? throw new ArgumentNullException(nameof(notificationSettings));
        Metadata = metadata ?? throw new ArgumentNullException(nameof(metadata));
        UpdatedAt = DateTimeOffset.UtcNow;
    }

    public void ChangeStatus(UserStatus status)
    {
        if (!Enum.IsDefined(status))
        {
            throw new DomainException("User status is invalid.");
        }

        if (Status == status)
        {
            return;
        }

        Status = status;
        UpdatedAt = DateTimeOffset.UtcNow;
        DeletedAt = status == UserStatus.Deleted ? UpdatedAt : null;
    }

    public void UpdatePreferences(UserPreferences preferences)
    {
        Preferences = preferences ?? throw new ArgumentNullException(nameof(preferences));
        UpdatedAt = DateTimeOffset.UtcNow;
    }
}
