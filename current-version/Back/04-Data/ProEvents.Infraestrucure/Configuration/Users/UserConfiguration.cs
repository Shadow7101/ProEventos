using ProEvents.Infraestrucure.Configuration.Common;
using ProEvents.Domain.Models.Entities.Users;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Users;

public sealed class UserConfiguration : IEntityTypeConfiguration<User>
{
    public static readonly DateTime CreatedAt = new(2026, 11, 22, 0, 0, 0, DateTimeKind.Utc);
    public static readonly Guid AdminUserId = ProtectedAccounts.AdminUserId;

    public void Configure(EntityTypeBuilder<User> builder)
    {
        EntityConfiguration.Configure(builder, "Users");
        builder.Property(x => x.FirstName).HasMaxLength(80).IsRequired();
        builder.Property(x => x.LastName).HasMaxLength(80).IsRequired();
        builder.Property(x => x.Email).HasMaxLength(120).IsRequired();
        builder.Property(x => x.Position).HasMaxLength(80).IsRequired();
        builder.Property(x => x.PasswordHash).HasMaxLength(512).IsRequired();
        builder.Property(x => x.MustChangePassword).HasDefaultValue(false).IsRequired();
        builder.Property(x => x.FailedLoginAttempts).HasDefaultValue(0).IsRequired();
        builder.Property(x => x.LockoutEnd).HasColumnType("datetime2");
        builder.Property(x => x.LastLoginAt).HasColumnType("datetime2");
        builder.Property(x => x.SecurityStamp).IsRequired().HasDefaultValueSql("NEWID()");
        builder.Ignore(x => x.FullName);
        builder.HasIndex(x => x.Email).IsUnique().HasFilter("[IsDeleted] = 0");

        builder.HasOne(x => x.Tenant).WithMany().HasForeignKey(x => x.TenantId).OnDelete(DeleteBehavior.Restrict);

        builder.HasData(new User
        {
            Id = AdminUserId,
            FirstName = "Administrador",
            LastName = "do Sistema",
            Email = ProtectedAccounts.AdminEmail,
            PasswordHash = "!", // hash inválido: o Admin só entra depois de definir a senha via "esqueci minha senha"
            SecurityStamp = Guid.Parse("5B0C2E0B-3E86-4B0B-9F51-6C8D1A2F7E10"),
            Position = "Administrador do Sistema",
            IsActive = true,
            TenantId = ProtectedAccounts.DefaultTenantId,
            CreatedAt = CreatedAt,
            CreatedById = AdminUserId,
        });
    }
}