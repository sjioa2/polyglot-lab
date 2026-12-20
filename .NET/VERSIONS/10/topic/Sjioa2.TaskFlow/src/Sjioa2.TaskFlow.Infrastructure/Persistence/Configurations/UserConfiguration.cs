using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Sjioa2.TaskFlow.Domain.Entities;

namespace Sjioa2.TaskFlow.Infrastructure.Persistence.Configurations;

public sealed class UserConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.ToTable("users", "dbo");
        builder.HasKey(user => user.Id);

        builder.Property(user => user.Id).ValueGeneratedNever();
        builder.Property(user => user.Email).HasMaxLength(320).IsRequired();
        builder.Property(user => user.Username).HasMaxLength(100).IsRequired();
        builder.Property(user => user.PasswordHash).HasMaxLength(512).IsRequired();
        builder.Property(user => user.Role).HasConversion<int>().IsRequired();
        builder.Property(user => user.Status).HasConversion<int>().IsRequired();
        builder.Property(user => user.CreatedAt).HasColumnType("datetimeoffset(7)").IsRequired();
        builder.Property(user => user.UpdatedAt).HasColumnType("datetimeoffset(7)").IsRequired();
        builder.Property(user => user.DeletedAt).HasColumnType("datetimeoffset(7)");

        builder.ComplexProperty(user => user.Preferences).ToJson("preferences");
        builder.ComplexProperty(user => user.NotificationSettings).ToJson("notification_settings");
        builder.ComplexProperty(user => user.Metadata).ToJson("metadata");

        builder.HasIndex(user => user.Status)
            .IncludeProperties(user => new { user.CreatedAt });
        builder.HasIndex(user => user.Email)
            .HasFilter("[Status] = 0")
            .IsUnique();
        builder.HasIndex(user => user.Username)
            .HasFilter("[Status] = 0")
            .IsUnique();

        builder.HasQueryFilter(user => user.Status != Domain.Enums.UserStatus.Deleted);
    }
}
