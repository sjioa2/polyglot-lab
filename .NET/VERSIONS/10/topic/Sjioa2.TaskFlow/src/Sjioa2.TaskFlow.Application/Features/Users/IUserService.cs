using Sjioa2.TaskFlow.Application.Features.Users.DTOs;

namespace Sjioa2.TaskFlow.Application.Features.Users;

public interface IUserService
{
    Task<UserPageResponse> GetAllAsync(int page, int pageSize, CancellationToken cancellationToken);
    Task<UserResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<UserResponse> CreateAsync(CreateUserCommand command, CancellationToken cancellationToken);
    Task<UserResponse?> UpdateAsync(Guid id, UpdateUserCommand command, CancellationToken cancellationToken);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken);
}
