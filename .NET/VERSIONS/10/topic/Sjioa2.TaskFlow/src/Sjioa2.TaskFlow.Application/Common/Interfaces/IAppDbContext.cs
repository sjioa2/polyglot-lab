using Sjioa2.TaskFlow.Domain.Entities;

namespace Sjioa2.TaskFlow.Application.Common.Interfaces;

public interface IAppDbContext
{
    Task<User?> GetUserByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<User?> GetUserForUpdateAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<User>> GetUsersAsync(int skip, int take, CancellationToken cancellationToken);
    Task<int> CountUsersAsync(CancellationToken cancellationToken);
    Task<bool> ActiveUserExistsAsync(
        string normalizedEmail,
        string normalizedUsername,
        Guid? excludedUserId,
        CancellationToken cancellationToken);
    void AddUser(User user);
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
