using ProEvents.Domain.Models.Entities.Security;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Security;

public class ScopeConfiguration : IEntityTypeConfiguration<Scope>
{
    public void Configure(EntityTypeBuilder<Scope> builder)
    {
        builder.ToTable("Scopes");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Id).HasColumnName($"ScopeId").ValueGeneratedNever();
        builder.Property(x => x.Name).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Description).IsRequired(false).HasMaxLength(256);

        builder.HasData(
            new Scope { Id = ScopeIds.Own, Name = "Own", Description = "Apenas registros criados pelo usuário" },
            new Scope { Id = ScopeIds.Team, Name = "Team", Description = "Registros da mesma equipe" },
            new Scope { Id = ScopeIds.Unit, Name = "Unit", Description = "Registros da mesma unidade" },
            new Scope { Id = ScopeIds.Tenant, Name = "Tenant", Description = "Todos os registros da empresa" });
    }
}
