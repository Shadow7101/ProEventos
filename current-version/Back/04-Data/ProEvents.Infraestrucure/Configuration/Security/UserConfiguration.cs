using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Security;
using ProEvents.Domain.Model.Seed;
using ProEvents.Infraestrucure.Configuration.Generic;


namespace ProEvents.Infraestrucure.Configuration.Security;

public sealed class UserConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        EntityGuidConfiguration.Configure(builder, "Users");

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

        builder.HasData(
            new User
            {
                Id = Admin.AdminUserId,
                TenantId = Admin.TenantId,
                FirstName = "Administrador",
                LastName = "do Sistema",
                Email = "admin@br.zurich.com",
                Position = "Administrador do Sistema",
                PasswordHash = "P",
            });
    }
}