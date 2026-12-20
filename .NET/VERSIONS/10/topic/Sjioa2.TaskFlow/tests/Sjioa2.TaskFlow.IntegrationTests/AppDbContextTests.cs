using Microsoft.EntityFrameworkCore;
using Sjioa2.TaskFlow.Domain.Entities;
using Sjioa2.TaskFlow.Infrastructure.Persistence;

namespace Sjioa2.TaskFlow.IntegrationTests;

public class AppDbContextTests
{
    [Fact]
    public void UserTableUsesTaskFlowSchema()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.CreateVersion7().ToString())
            .Options;

        using var context = new AppDbContext(options);
        var userEntity = context.Model.FindEntityType(typeof(User));

        Assert.NotNull(userEntity);
        Assert.Equal("task_flow", context.Model.GetDefaultSchema());
        Assert.Equal("task_flow", userEntity.GetSchema());

        var indexes = userEntity.GetIndexes()
            .ToDictionary(index => index.Properties.Single().Name);

        Assert.True(indexes[nameof(User.Email)].IsUnique);
        Assert.Equal("[Status] = 0", indexes[nameof(User.Email)].GetFilter());
        Assert.True(indexes[nameof(User.Username)].IsUnique);
        Assert.Equal("[Status] = 0", indexes[nameof(User.Username)].GetFilter());
    }

    [Fact]
    public async Task SoftDeletedUserIsExcludedFromDefaultQueries()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.CreateVersion7().ToString())
            .Options;

        await using var context = new AppDbContext(options);
        var user = new User("person@example.com", "person-one", "hashed-password");
        user.ChangeStatus(Domain.Enums.UserStatus.Deleted);
        context.Users.Add(user);
        await context.SaveChangesAsync(CancellationToken.None);

        var visibleCount = await context.Users.CountAsync(CancellationToken.None);
        var allCount = await context.Users
            .IgnoreQueryFilters()
            .CountAsync(CancellationToken.None);

        Assert.Equal(0, visibleCount);
        Assert.Equal(1, allCount);
    }
}
