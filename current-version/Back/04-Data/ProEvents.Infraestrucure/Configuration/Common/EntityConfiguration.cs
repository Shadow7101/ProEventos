using ProEvents.Domain.Models.Entities.Common;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Common;

public static class EntityConfiguration
{
    public static void Configure<T>(EntityTypeBuilder<T> builder, string table) where T : BaseEntity, IAuditableEntity
    {
        builder.ToTable(table);

        builder.HasKey(x => x.Id);

        // A propriedade continua "Id" nas entidades; a coluna segue o padrão <Entidade>Id (ex.: Module -> ModuleId).
        builder.Property(x => x.Id).HasColumnName($"{typeof(T).Name}Id");

        builder.Property(x => x.CreatedById).IsRequired();
        builder.Property(x => x.UpdatedById);
        builder.Property(x => x.DeletedById);

        builder.HasOne(x => x.CreatedBy).WithMany().HasForeignKey(x => x.CreatedById).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.UpdatedBy).WithMany().HasForeignKey(x => x.UpdatedById).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.DeletedBy).WithMany().HasForeignKey(x => x.DeletedById).OnDelete(DeleteBehavior.Restrict);

        builder.Property(x => x.CreatedAt).HasColumnType("datetime2").IsRequired();
        builder.Property(x => x.UpdatedAt).HasColumnType("datetime2");
        builder.Property(x => x.DeletedAt).HasColumnType("datetime2");

        builder.Property(x => x.IsDeleted).HasColumnType("BIT").IsRequired();
        builder.Property(x => x.IsActive).HasColumnType("BIT").IsRequired();
        builder.Property(x => x.RowVersion).IsRowVersion();

        builder.Property(x => x.TenantId).IsRequired();
        builder.HasOne(x => x.Tenant).WithMany().HasForeignKey(x => x.TenantId).OnDelete(DeleteBehavior.Restrict);
    }

    public static void ConfigureCatalog<T>(EntityTypeBuilder<T> builder, string table) where T : BaseEntity
    {
        Configure(builder, table);
        builder.Property<string>("Name").HasMaxLength(80).IsRequired();
        builder.Property<string>("Description").HasMaxLength(255).IsRequired();
    }
}