using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Security;
using ProEvents.Domain.Model.Seed;
using ProEvents.Infraestrucure.Configuration.Generic;

namespace ProEvents.Infraestrucure.Configuration.Security;

public sealed class TeamConfiguration : IEntityTypeConfiguration<Team>
{
    public void Configure(EntityTypeBuilder<Team> builder)
    {
        EntityGuidConfiguration.ConfigureCatalog(builder, "Teams");

        builder.HasIndex(x => new { x.UnitId, x.Name }).IsUnique().HasFilter("[IsDeleted] = 0");

        builder.Property(x => x.UnitId).IsRequired();

        builder.HasData(
            new Team
            {
                Id = Admin.AdminTeamId,
                UnitId = Admin.UnitId,
                Name = "Equipe Administrativa",
                Description = "Equipe administrativa do sistema.",
                IsActive = true,
                CreatedAt = Admin.CreatedAt,
                CreatedById = Admin.AdminUserId
            }
        );
    }
}
