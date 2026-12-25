using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Security;
using ProEvents.Infraestrucure.Configuration.Generic;

namespace ProEvents.Infraestrucure.Configuration.Security;

public sealed class TeamConfiguration : IEntityTypeConfiguration<Team>
{
    public void Configure(EntityTypeBuilder<Team> builder)
    {
        EntityGuidConfiguration.ConfigureCatalog(builder, "Teams");

        builder.HasIndex(x => new { x.UnitId, x.Name }).IsUnique().HasFilter("[IsDeleted] = 0");
    }
}
