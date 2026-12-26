using ProEvents.Domain.Models.Entities.Users;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Users;

public class UserTeamConfiguration : IEntityTypeConfiguration<UserTeam>
{
    public void Configure(EntityTypeBuilder<UserTeam> builder)
    {
        builder.ToTable("UserTeams");   
        builder.HasKey(ut => new { ut.UserId, ut.BusinessTeamId });

        builder.Property(x => x.UserId).IsRequired();
        builder.Property(x => x.BusinessTeamId).IsRequired();

        builder.HasOne(x => x.BusinessTeam).WithMany().HasForeignKey(x => x.BusinessTeamId).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.User).WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Restrict);

        builder.HasData(new UserTeam
        {
            UserId = ProtectedAccounts.AdminUserId,
            BusinessTeamId = ProtectedAccounts.DefaultTeamId,
            CreatedAt = UserConfiguration.CreatedAt,
            CreatedById = ProtectedAccounts.AdminUserId,
        });

        builder.Property(x => x.CreatedById).IsRequired();
        builder.Property(x => x.CreatedAt).HasColumnType("datetime2").IsRequired();
        builder.HasOne(x => x.CreatedBy).WithMany().HasForeignKey(x => x.CreatedById).OnDelete(DeleteBehavior.Restrict);
    }
}
