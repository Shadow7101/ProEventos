using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Acesso;
using ProEvents.Domain.Model.Seed;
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
            Modules.Administracao,
            Modules.Seguranca
        );
    }
}
