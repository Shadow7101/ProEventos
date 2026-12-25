using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Acesso;
using ProEvents.Infraestrucure.Configuration.Generic;

namespace ProEvents.Infraestrucure.Configuration.Acesso;


public sealed class ModuleConfiguration : IEntityTypeConfiguration<Module>
{
    public void Configure(EntityTypeBuilder<Module> builder)
    {
        EntityInt32Configuration.ConfigureCatalog(builder, "Modules");
        builder.Property(x => x.Icon).HasMaxLength(50).IsRequired();
        builder.Property(x => x.DisplayOrder).IsRequired();

        builder.HasData(
            new
            {
                Id = new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"),
                CreatedAt = new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc),
                CreatedById = new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"),
                Description = "Segurança e cadastros organizacionais.",
                DisplayOrder = 1,
                Icon = "shield",
                IsActive = true,
                IsDeleted = false,
                Name = "Administração",
                TenantId = (byte)1
            });

        builder.HasData(Admin.Modules.Select(m => new
        {
            m.Id,
            m.Name,
            m.Description,
            m.Icon,
            m.DisplayOrder,
            IsActive = true,
            IsDeleted = false,
            TenantId = (byte)ProtectedAccounts.DefaultTenantId,
            CreatedAt = UserConfiguration.CreatedAt,
            CreatedById = ProtectedAccounts.AdminUserId,
        }));
    }
}
