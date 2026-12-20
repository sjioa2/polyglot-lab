using System.Text.Json;
using Sjioa2.TaskFlow.Application.Common.Interfaces;
using Sjioa2.TaskFlow.Application.Features.Users;
using Sjioa2.TaskFlow.Domain.Entities;
using Sjioa2.TaskFlow.Domain.Enums;
using Sjioa2.TaskFlow.Domain.ValueObjects;
using Sjioa2.TaskFlow.Infrastructure.Services;

namespace Sjioa2.TaskFlow.UnitTests;

public sealed class UserServiceTests
{
    [Fact]
    public void PasswordHasherRejectsIncorrectPassword()
    {
        var passwordHasher = new IdentityPasswordHasher();
        var passwordHash = passwordHasher.Hash("ChangeThis-Sample-Password-123!");

        Assert.False(passwordHasher.Verify("NotThePassword-123!", passwordHash));
    }

    [Fact]
    public async Task CreateAsyncHashesPasswordAndDoesNotExposeItInResponse()
    {
        var dbContext = new InMemoryAppDbContext();
        var passwordHasher = new IdentityPasswordHasher();
        var service = new UserService(dbContext, passwordHasher);
        const string password = "ChangeThis-Sample-Password-123!";

        var response = await service.CreateAsync(
            new CreateUserCommand(" Alex.Rivera@example.com ", " Alex_Rivera ", password, null, null, null),
            CancellationToken.None);

        Assert.Equal("ALEX.RIVERA@EXAMPLE.COM", response.Email);
        Assert.Equal("alex_rivera", response.Username);
        Assert.True(passwordHasher.Verify(password, dbContext.Users.Single().PasswordHash));
        Assert.DoesNotContain("password", JsonSerializer.Serialize(response), StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task CreateAsyncRejectsDuplicateEmail()
    {
        var service = new UserService(new InMemoryAppDbContext(), new IdentityPasswordHasher());
        var command = new CreateUserCommand("alex@example.com", "alex", "A-Long-Password-123!", null, null, null);
        await service.CreateAsync(command, CancellationToken.None);

        var exception = await Assert.ThrowsAsync<UserConflictException>(
            () => service.CreateAsync(
                command with { Username = "another-user" },
                CancellationToken.None));

        Assert.Equal("A user with that email or username already exists.", exception.Message);
    }

    [Fact]
    public async Task DeleteAsyncSoftDeletesUserAndHidesItFromReads()
    {
        var dbContext = new InMemoryAppDbContext();
        var service = new UserService(dbContext, new IdentityPasswordHasher());
        var user = await service.CreateAsync(
            new CreateUserCommand("alex@example.com", "alex", "A-Long-Password-123!", null, null, null),
            CancellationToken.None);

        Assert.True(await service.DeleteAsync(user.Id, CancellationToken.None));

        Assert.Null(await service.GetByIdAsync(user.Id, CancellationToken.None));
        Assert.Equal(UserStatus.Deleted, dbContext.Users.Single().Status);
        Assert.NotNull(dbContext.Users.Single().DeletedAt);
    }

    [Fact]
    public async Task GetAllAsyncRejectsPageOffsetsThatOverflow()
    {
        var service = new UserService(new InMemoryAppDbContext(), new IdentityPasswordHasher());

        await Assert.ThrowsAsync<ArgumentOutOfRangeException>(
            () => service.GetAllAsync(int.MaxValue, 100, CancellationToken.None));
    }

    private sealed class InMemoryAppDbContext : IAppDbContext
    {
        public List<User> Users { get; } = [];

        public Task<User?> GetUserByIdAsync(Guid id, CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(Users.SingleOrDefault(user =>
                user.Id == id && user.Status != UserStatus.Deleted));
        }

        public Task<User?> GetUserForUpdateAsync(Guid id, CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(Users.SingleOrDefault(user =>
                user.Id == id && user.Status != UserStatus.Deleted));
        }

        public Task<IReadOnlyList<User>> GetUsersAsync(
            int skip,
            int take,
            CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            IReadOnlyList<User> users = Users
                .Where(user => user.Status != UserStatus.Deleted)
                .OrderBy(user => user.CreatedAt)
                .ThenBy(user => user.Id)
                .Skip(skip)
                .Take(take)
                .ToArray();
            return Task.FromResult(users);
        }

        public Task<int> CountUsersAsync(CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(Users.Count(user => user.Status != UserStatus.Deleted));
        }

        public Task<bool> ActiveUserExistsAsync(
            string normalizedEmail,
            string normalizedUsername,
            Guid? excludedUserId,
            CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(Users.Any(user =>
                user.Status == UserStatus.Active
                && user.Id != excludedUserId
                && (user.Email == normalizedEmail || user.Username == normalizedUsername)));
        }

        public void AddUser(User user)
        {
            Users.Add(user);
        }

        public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(1);
        }
    }
}
