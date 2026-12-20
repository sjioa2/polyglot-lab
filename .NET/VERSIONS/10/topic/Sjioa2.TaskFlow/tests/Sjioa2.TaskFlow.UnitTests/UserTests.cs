using Sjioa2.TaskFlow.Domain.Entities;
using Sjioa2.TaskFlow.Domain.Enums;

namespace Sjioa2.TaskFlow.UnitTests;

public class UserTests
{
    [Fact]
    public void ConstructorCreatesGuidV7UserWithUtcTimestamps()
    {
        var before = DateTimeOffset.UtcNow;

        var user = new User(" person@example.com ", " person-one ", "hashed-password");

        Assert.Equal('7', user.Id.ToString("N")[12]);
        Assert.Equal("PERSON@EXAMPLE.COM", user.Email);
        Assert.Equal("person-one", user.Username);
        Assert.Equal(UserStatus.Active, user.Status);
        Assert.InRange(user.CreatedAt, before, DateTimeOffset.UtcNow);
        Assert.Equal(user.CreatedAt, user.UpdatedAt);
        Assert.Equal(TimeSpan.Zero, user.CreatedAt.Offset);
    }

    [Fact]
    public void ChangeStatusToDeletedMarksSoftDeletedUser()
    {
        var user = new User("person@example.com", "person-one", "hashed-password");

        user.ChangeStatus(UserStatus.Deleted);

        Assert.Equal(UserStatus.Deleted, user.Status);
        Assert.NotNull(user.DeletedAt);
        Assert.Equal(user.UpdatedAt, user.DeletedAt);
    }

    [Fact]
    public void ConstructorRejectsEmailWithoutAtSign()
    {
        Assert.Throws<Domain.Exceptions.DomainException>(
            () => new User("invalid-email", "person-one", "hashed-password"));
    }

    [Fact]
    public void ReactivatingUserClearsDeletedAt()
    {
        var user = new User("person@example.com", "person-one", "hashed-password");
        user.ChangeStatus(UserStatus.Deleted);

        user.ChangeStatus(UserStatus.Active);

        Assert.Null(user.DeletedAt);
        Assert.Equal(UserStatus.Active, user.Status);
    }

    [Fact]
    public void ConstructorRejectsMissingPasswordHash()
    {
        Assert.Throws<ArgumentException>(
            () => new User("person@example.com", "person-one", " "));
    }

    [Fact]
    public void ChangeStatusRejectsUndefinedStatus()
    {
        var user = new User("person@example.com", "person-one", "hashed-password");

        Assert.Throws<Domain.Exceptions.DomainException>(
            () => user.ChangeStatus((UserStatus)99));
        Assert.Equal(UserStatus.Active, user.Status);
    }
}
