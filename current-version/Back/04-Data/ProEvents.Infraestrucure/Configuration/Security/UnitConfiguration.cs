using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Security;
using ProEvents.Domain.Model.Seed;
using ProEvents.Infraestrucure.Configuration.Generic;

namespace ProEvents.Infraestrucure.Configuration.Security;

public sealed class UnitConfiguration : IEntityTypeConfiguration<Unit>
{
    public void Configure(EntityTypeBuilder<Unit> builder)
    {
        EntityGuidConfiguration.ConfigureCatalog(builder, "Units");
        builder.HasIndex(x => new { x.TenantId, x.Name }).IsUnique().HasFilter("[IsDeleted] = 0");

        builder.HasData(new Unit()
        {
            Id = Admin.UnitId,
            TenantId = Admin.TenantId,
            Name = "Unidade Administrativa",
            Description = "Unidade administrativa do sistema.",
            IsActive = true,
            CreatedAt = Admin.CreatedAt,
            CreatedById = Admin.AdminUserId
        });
    }
}
