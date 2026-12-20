using Microsoft.EntityFrameworkCore;
using Microsoft.Data.SqlClient;
using Sjioa2.TaskFlow.Application.Common.Interfaces;
using Sjioa2.TaskFlow.Application.Features.Users;
using Sjioa2.TaskFlow.Domain.Entities;

namespace Sjioa2.TaskFlow.Infrastructure.Persistence;

public sealed class AppDbContext : DbContext, IAppDbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();

    public Task<User?> GetUserByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return Users.AsNoTracking().SingleOrDefaultAsync(user => user.Id == id, cancellationToken);
    }

    public Task<User?> GetUserForUpdateAsync(Guid id, CancellationToken cancellationToken)
    {
        return Users.SingleOrDefaultAsync(user => user.Id == id, cancellationToken);
    }

    public async Task<IReadOnlyList<User>> GetUsersAsync(
        int skip,
        int take,
        CancellationToken cancellationToken)
    {
        return await Users.AsNoTracking()
            .OrderBy(user => user.CreatedAt)
            .ThenBy(user => user.Id)
            .Skip(skip)
            .Take(take)
            .ToListAsync(cancellationToken);
    }

    public Task<int> CountUsersAsync(CancellationToken cancellationToken)
    {
        return Users.CountAsync(cancellationToken);
    }

    public Task<bool> ActiveUserExistsAsync(
        string normalizedEmail,
        string normalizedUsername,
        Guid? excludedUserId,
        CancellationToken cancellationToken)
    {
        return Users.AnyAsync(
            user => user.Status == Domain.Enums.UserStatus.Active
                && (excludedUserId == null || user.Id != excludedUserId.Value)
                && (user.Email == normalizedEmail || user.Username == normalizedUsername),
            cancellationToken);
    }

    public void AddUser(User user)
    {
        Users.Add(user);
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        try
        {
            return await base.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateException exception) when (IsUniqueConstraintViolation(exception))
        {
            throw new UserConflictException();
        }
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.HasDefaultSchema("task_flow");
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }

    private static bool IsUniqueConstraintViolation(DbUpdateException exception)
    {
        return exception.InnerException is SqlException { Number: 2601 or 2627 };
    }
}
