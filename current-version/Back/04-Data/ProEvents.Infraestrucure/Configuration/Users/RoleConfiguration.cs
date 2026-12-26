using ProEvents.Infraestrucure.Configuration.Common;
using ProEvents.Domain.Models.Entities.Users;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;


namespace ProEvents.Infraestrucure.Configuration.Users;

public sealed class RoleConfiguration : IEntityTypeConfiguration<Role>
{
    public static readonly Guid AdministratorRoleId = ProtectedAccounts.AdministratorRoleId;
    public static readonly Guid UserRoleId = ProtectedAccounts.UserRoleId;
    public void Configure(Microsoft.EntityFrameworkCore.Metadata.Builders.EntityTypeBuilder<Role> builder)
    {
        EntityConfiguration.ConfigureCatalog(builder, "Roles");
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
                TenantId = ProtectedAccounts.DefaultTenantId,
                Name = ProtectedAccounts.AdministratorRoleName,
                Description = "Acesso total ao sistema.",
                IsSystem = true,
                IsActive = true,
                CreatedAt = UserConfiguration.CreatedAt,
                CreatedById = UserConfiguration.AdminUserId,
            },
            new Role
            {
                Id = UserRoleId,
                TenantId = ProtectedAccounts.DefaultTenantId,
                Name = "Usuário",
                Description = "Acesso padrão ao sistema.",
                IsSystem = false,
                IsActive = true,
                CreatedAt = UserConfiguration.CreatedAt,
                CreatedById = UserConfiguration.AdminUserId,
            });
    }   
}
