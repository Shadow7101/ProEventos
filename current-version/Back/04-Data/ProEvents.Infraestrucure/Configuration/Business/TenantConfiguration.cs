using ProEvents.Domain.Models.Entities.Business;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Business;

public class TenantConfiguration : IEntityTypeConfiguration<Tenant>
{
    public void Configure(EntityTypeBuilder<Tenant> builder)
    {
        builder.ToTable("Tenants");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Id).HasColumnName("TenantId")
                .ValueGeneratedOnAdd()
                .IsRequired();
        builder.Property(x => x.Name).HasMaxLength(200).IsRequired();
        builder.Property(x => x.TradeName).HasMaxLength(200);
        builder.Property(x => x.Document).HasMaxLength(20).IsRequired();
        builder.Property(x => x.LogoUrl).HasMaxLength(500);
        builder.Property(x => x.PrimaryColor).HasMaxLength(20);
        builder.Property(x => x.SecondaryColor).HasMaxLength(20);
        builder.HasIndex(x => x.Document).IsUnique();


        builder.HasData(new Tenant
        {
            Id = 1,
            Name = "Empresa Teste",
            TradeName = "Empresa Teste",
            Document = "00000000000100",
            IsActive = true,
        });
    }
}
