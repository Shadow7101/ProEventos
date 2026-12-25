using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Acesso;
using ProEvents.Domain.Model.Entity.Security;
using ProEvents.Domain.Model.Seed;
using ProEvents.Infraestrucure.Configuration.Generic;
using ProEvents.Infraestrucure.Configuration.Security;
using System;
using System;
using System.Collections.Generic;
using System.Collections.Generic;
using System.Text;

namespace ProEvents.Infraestrucure.Configuration.Acesso;

public sealed class RoleConfiguration : IEntityTypeConfiguration<Role>
{
    public static readonly int AdministratorRoleId = Admin.AdministratorRoleId;
    public static readonly int UserRoleId = Admin.UserRoleId;
    public void Configure(EntityTypeBuilder<Role> builder)
    {
        EntityInt32Configuration.ConfigureCatalog(builder, "Roles");
        builder.HasIndex(x => new { x.TenantId, x.Name }).IsUnique().HasFilter("[IsDeleted] = 0");
        builder.Property(x => x.IsSystem).IsRequired();
        // Role.Users é um muitos-para-muitos que passa por UserRoles.
        builder.HasMany(x => x.Users).WithMany().UsingEntity<UserRole>(
            r => r.HasOne(x => x.User).WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Restrict),
            l => l.HasOne(x => x.Role).WithMany().HasForeignKey(x => x.RoleId).OnDelete(DeleteBehavior.Restrict));

        builder.HasData(
            new Role
            {
                Id = AdministratorRoleId,
                TenantId = Admin.DefaultTenantId,
                Name = Admin.AdministratorRoleName,
                Description = "Acesso total ao sistema.",
                IsSystem = true,
                IsActive = true,
                CreatedAt = Admin.CreatedAt,
                CreatedById = Admin.AdminUserId,
            },
            new Role
            {
                Id = UserRoleId,
                TenantId = Admin.DefaultTenantId,
                Name = "Usuario",
                Description = "Acesso padrão ao sistema.",
                IsSystem = false,
                IsActive = true,
                CreatedAt = Admin.CreatedAt,
                CreatedById = Admin.AdminUserId,
            });
    }
}
