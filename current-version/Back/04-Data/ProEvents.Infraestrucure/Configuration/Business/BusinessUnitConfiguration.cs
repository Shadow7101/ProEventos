using ProEvents.Infraestrucure.Configuration.Common;
using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.More;
using ProEvents.Infraestrucure.Configuration.Users;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Business;

public class BusinessUnitConfiguration : IEntityTypeConfiguration<BusinessUnit>
{
    public void Configure(EntityTypeBuilder<BusinessUnit> builder)
    {
        EntityConfiguration.ConfigureCatalog(builder, "BusinessUnits");
        builder.HasIndex(x => new { x.TenantId, x.Name }).IsUnique().HasFilter("[IsDeleted] = 0");

        builder.HasData(new
        {
            Id = ProtectedAccounts.DefaultUnitId,
            Name = ProtectedAccounts.DefaultUnitName,
            Description = "Unidade inicial do sistema.",
            IsActive = true,
            IsDeleted = false,
            TenantId = (byte)ProtectedAccounts.DefaultTenantId,
            CreatedAt = UserConfiguration.CreatedAt,
            CreatedById = ProtectedAccounts.AdminUserId,
        });
    }
}
