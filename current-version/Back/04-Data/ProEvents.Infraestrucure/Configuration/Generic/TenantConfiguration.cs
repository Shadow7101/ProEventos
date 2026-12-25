using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Infraestrucure.Configuration.Generic;

public sealed class TenantConfiguration : IEntityTypeConfiguration<Tenant>
{
    public void Configure(EntityTypeBuilder<Tenant> builder)
    {
        builder.ToTable("Tenants");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.Id).HasColumnName("TenantId")
                .ValueGeneratedOnAdd()
                .IsRequired();

        builder.Property(x => x.Name).HasMaxLength(80).IsRequired();

        builder.HasData(new Tenant
        {
            Id = 1,
            Name = "Empresa Teste",
        });
    }
}
