using ProEvents.Infraestrucure.Configuration.Common;
using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.More;
using ProEvents.Infraestrucure.Configuration.Users;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Business;

public class BusinessTeamConfiguration : IEntityTypeConfiguration<BusinessTeam>
{
    public void Configure(EntityTypeBuilder<BusinessTeam> builder)
    {
        EntityConfiguration.ConfigureCatalog(builder, "BusinessTeams");
        builder.HasIndex(x => new { x.UnitId, x.Name }).IsUnique().HasFilter("[IsDeleted] = 0");

        builder.Property(x => x.UnitId).IsRequired();

        builder.HasOne(x => x.Unit).WithMany().HasForeignKey(x => x.UnitId).OnDelete(DeleteBehavior.Restrict);

        builder.HasData(new
        {
            Id = ProtectedAccounts.DefaultTeamId,
            UnitId = ProtectedAccounts.DefaultUnitId,
            Name = ProtectedAccounts.DefaultTeamName,
            Description = "Equipe inicial do sistema.",
            IsActive = true,
            IsDeleted = false,
            TenantId = (byte)ProtectedAccounts.DefaultTenantId,
            CreatedAt = UserConfiguration.CreatedAt,
            CreatedById = ProtectedAccounts.AdminUserId,
        });
    }
}
