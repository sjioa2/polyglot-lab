using Microsoft.EntityFrameworkCore;
using Sjioa2.TaskFlow.Domain.Entities;
using Sjioa2.TaskFlow.Infrastructure.Persistence;

namespace Sjioa2.TaskFlow.IntegrationTests;

public class AppDbContextTests
{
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
