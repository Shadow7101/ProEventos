using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Acesso;
using ProEvents.Domain.Model.Seed;


namespace ProEvents.Infraestrucure.Configuration.Acesso;

public sealed class SecurityActionConfiguration : IEntityTypeConfiguration<SecurityAction>
{
    public void Configure(EntityTypeBuilder<SecurityAction> builder)
    {
        builder.ToTable("Actions");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Id).HasColumnName($"ActionId").ValueGeneratedNever();
        builder.Property(x => x.Name).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Description).IsRequired(false).HasMaxLength(256);

        builder.HasData(SecurityActions.SeedSecurityActions);
    }
}
