using ProEvents.Infraestrucure.Configuration.Common;
using ProEvents.Infraestrucure.Configuration.Users;
using ProEvents.Domain.Models.More;
using ProEvents.Domain.Models.Entities.Security;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Security;

public class ResourceConfiguration : IEntityTypeConfiguration<Resource>
{
    public void Configure(EntityTypeBuilder<Resource> builder)
    {
        EntityConfiguration.Configure(builder, "Resources");
        builder.HasIndex(x => x.Url).IsUnique().HasFilter("[IsDeleted] = 0");

        builder.Property(x => x.ModuleId).IsRequired();
        builder.HasOne(x => x.Module).WithMany(x => x.Resources).HasForeignKey(x => x.ModuleId).OnDelete(DeleteBehavior.Restrict);

        builder.Property(x => x.ParentId).IsRequired(false);
        builder.HasOne(x => x.Parent).WithMany().HasForeignKey(x => x.ParentId).OnDelete(DeleteBehavior.Restrict);

        builder.Property(x => x.Name).IsRequired().HasMaxLength(256);
        builder.Property(x => x.Url).IsRequired().HasMaxLength(256);
        builder.Property(x => x.Icon).IsRequired(false).HasMaxLength(256);
        builder.Property(x => x.DisplayOrder).IsRequired();
        builder.Property(x => x.IsMenu).IsRequired();
        builder.Property(x => x.IsFeatureEnabled).IsRequired();

        builder.HasData(SystemCatalog.Resources.Select(r => new
        {
            r.Id,
            r.ModuleId,
            r.Name,
            r.Url,
            r.Icon,
            r.DisplayOrder,
            ParentId = SystemCatalog.Resources.SingleOrDefault(p => p.Url == r.ParentUrl)?.Id,
            IsMenu = !SystemCatalog.PermissionOnly.Contains(r.Url),
            IsFeatureEnabled = true,
            IsActive = true,
            IsDeleted = false,
            TenantId = (byte)ProtectedAccounts.DefaultTenantId,
            CreatedAt = UserConfiguration.CreatedAt,
            CreatedById = ProtectedAccounts.AdminUserId,
        }));
    }
}
