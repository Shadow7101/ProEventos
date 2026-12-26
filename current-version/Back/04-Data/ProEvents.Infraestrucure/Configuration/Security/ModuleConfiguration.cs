using ProEvents.Infraestrucure.Configuration.Common;
using ProEvents.Infraestrucure.Configuration.Users;
using ProEvents.Domain.Models.More;
using ProEvents.Domain.Models.Entities.Security;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Security;

public class ModuleConfiguration : IEntityTypeConfiguration<Module>
{
    public void Configure(EntityTypeBuilder<Module> builder)
    {
        EntityConfiguration.ConfigureCatalog(builder, "Modules");
        builder.Property(x => x.Icon).HasMaxLength(50).IsRequired();
        builder.Property(x => x.DisplayOrder).IsRequired();

        builder.HasData(SystemCatalog.Modules.Select(m => new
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
