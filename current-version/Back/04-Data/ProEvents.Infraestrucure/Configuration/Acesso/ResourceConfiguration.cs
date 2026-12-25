using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Acesso;
using ProEvents.Domain.Model.Seed;
using ProEvents.Infraestrucure.Configuration.Generic;

namespace ProEvents.Infraestrucure.Configuration.Acesso;

public sealed class ResourceConfiguration : IEntityTypeConfiguration<Resource>
{
    public void Configure(EntityTypeBuilder<Resource> builder)
    {
        EntityInt32Configuration.ConfigureCatalog(builder, "Resources");

        builder.Property(x => x.ModuleId).IsRequired();

        builder.HasOne(x => x.Module).WithMany().HasForeignKey(x => x.ModuleId).OnDelete(DeleteBehavior.Restrict);

        builder.Property(x => x.ParentId);

        builder.HasOne(x => x.Parent).WithMany().HasForeignKey(x => x.ParentId).OnDelete(DeleteBehavior.Restrict);

        builder.Property(x => x.Name).HasMaxLength(80).IsRequired();

        builder.Property(x => x.Url).HasMaxLength(255).IsRequired();

        builder.Property(x => x.Icon).HasMaxLength(50);

        builder.Property(x => x.DisplayOrder).IsRequired();

        builder.Property(x => x.IsMenu).IsRequired();

        builder.Property(x => x.IsFeatureEnabled).IsRequired();

        builder.HasData(Resources.GetAllResources());
    }
}
