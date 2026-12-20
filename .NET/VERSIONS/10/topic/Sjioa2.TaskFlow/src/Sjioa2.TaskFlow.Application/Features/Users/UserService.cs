using Sjioa2.TaskFlow.Application.Common.Interfaces;
using Sjioa2.TaskFlow.Application.Features.Users.DTOs;
using Sjioa2.TaskFlow.Domain.Entities;
using Sjioa2.TaskFlow.Domain.Enums;

namespace Sjioa2.TaskFlow.Application.Features.Users;

public sealed class UserService : IUserService
{
    private const int MaximumPageSize = 100;
    private readonly IAppDbContext _dbContext;
    private readonly IPasswordHasher _passwordHasher;

    public UserService(IAppDbContext dbContext, IPasswordHasher passwordHasher)
    {
        _dbContext = dbContext;
        _passwordHasher = passwordHasher;
    }

    public async Task<UserPageResponse> GetAllAsync(
        int page,
        int pageSize,
        CancellationToken cancellationToken)
    {
        if (page < 1)
        {
            throw new ArgumentOutOfRangeException(nameof(page));
        }

        if (pageSize is < 1 or > MaximumPageSize)
        {
            throw new ArgumentOutOfRangeException(nameof(pageSize));
        }

        var skipValue = (long)(page - 1) * pageSize;
        if (skipValue > int.MaxValue)
        {
            throw new ArgumentOutOfRangeException(nameof(page));
        }

        var skip = (int)skipValue;
        var totalCount = await _dbContext.CountUsersAsync(cancellationToken);
        var users = await _dbContext.GetUsersAsync(skip, pageSize, cancellationToken);

        return new UserPageResponse(users.Select(Map).ToArray(), page, pageSize, totalCount);
    }

    public async Task<UserResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        var user = await _dbContext.GetUserByIdAsync(id, cancellationToken);
        return user is null ? null : Map(user);
    }

    public async Task<UserResponse> CreateAsync(
        CreateUserCommand command,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(command);
        ArgumentException.ThrowIfNullOrWhiteSpace(command.Password);

        var email = User.NormalizeEmail(command.Email);
        var username = User.NormalizeUsername(command.Username);
        if (await _dbContext.ActiveUserExistsAsync(email, username, null, cancellationToken))
        {
            throw new UserConflictException();
        }

        var user = new User(
            email,
            username,
            _passwordHasher.Hash(command.Password),
            command.Preferences,
            command.NotificationSettings,
            command.Metadata);

        _dbContext.AddUser(user);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return Map(user);
    }

    public async Task<UserResponse?> UpdateAsync(
        Guid id,
        UpdateUserCommand command,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(command);
        var user = await _dbContext.GetUserForUpdateAsync(id, cancellationToken);
        if (user is null)
        {
            return null;
        }

        var email = User.NormalizeEmail(command.Email);
        var username = User.NormalizeUsername(command.Username);
        if (await _dbContext.ActiveUserExistsAsync(email, username, id, cancellationToken))
        {
            throw new UserConflictException();
        }

        user.UpdateProfile(
            email,
            username,
            command.Preferences,
            command.NotificationSettings,
            command.Metadata);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return Map(user);
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var user = await _dbContext.GetUserForUpdateAsync(id, cancellationToken);
        if (user is null)
        {
            return false;
        }

        user.ChangeStatus(UserStatus.Deleted);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static UserResponse Map(User user)
    {
        return new UserResponse(
            user.Id,
            user.Email,
            user.Username,
            user.Role,
            user.Status,
            new UserPreferencesResponse(user.Preferences.TimeZone, user.Preferences.Language),
            new NotificationSettingsResponse(
                user.NotificationSettings.EmailEnabled,
                user.NotificationSettings.PushEnabled),
            new UserMetadataResponse(user.Metadata.ExternalId, user.Metadata.Source),
            user.CreatedAt,
            user.UpdatedAt);
    }
}
