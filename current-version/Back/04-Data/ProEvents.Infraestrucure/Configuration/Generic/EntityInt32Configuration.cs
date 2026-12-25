using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Infraestrucure.Configuration.Generic;

public static class EntityInt32Configuration
{
    public static void Configure<T>(EntityTypeBuilder<T> builder, string table) where T : BaseEntity, IInt32Entity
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

        builder.Property(x => x.CreatedAt).HasColumnType("datetime").IsRequired();
        builder.Property(x => x.UpdatedAt).HasColumnType("datetime");
        builder.Property(x => x.DeletedAt).HasColumnType("datetime");

        builder.Property(x => x.IsDeleted).HasColumnType("BIT").IsRequired();
        builder.Property(x => x.IsActive).HasColumnType("BIT").IsRequired();
        builder.Property(x => x.RowVersion).IsRowVersion();

        builder.Property(x => x.TenantId).IsRequired();
        builder.HasOne(x => x.Tenant).WithMany().HasForeignKey(x => x.TenantId).OnDelete(DeleteBehavior.Restrict);
    }

    public static void ConfigureCatalog<T>(EntityTypeBuilder<T> builder, string table) where T : BaseEntity, IInt32Entity
    {
        Configure(builder, table);
        builder.Property<string>("Name").HasMaxLength(80).IsRequired();
        builder.Property<string>("Description").HasMaxLength(255).IsRequired();
    }
}