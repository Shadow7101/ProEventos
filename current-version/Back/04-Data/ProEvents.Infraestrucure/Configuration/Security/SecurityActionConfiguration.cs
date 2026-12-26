using ProEvents.Domain.Models.Entities.Security;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Security;

public class SecurityActionConfiguration : IEntityTypeConfiguration<SecurityAction>
{
    public void Configure(EntityTypeBuilder<SecurityAction> builder)
    {
        builder.ToTable("SecurityActions");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Id).HasColumnName($"SecurityActionId").ValueGeneratedNever();
        builder.Property(x => x.Name).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Description).IsRequired(false).HasMaxLength(256);

        builder.HasData(
            new SecurityAction { Id = SecurityActionIds.List, Name = "List", Description = "Listar registros" },
            new SecurityAction { Id = SecurityActionIds.Read, Name = "Read", Description = "Consultar um registro" },
            new SecurityAction { Id = SecurityActionIds.Create, Name = "Create", Description = "Criar registros" },
            new SecurityAction { Id = SecurityActionIds.Update, Name = "Update", Description = "Alterar registros" },
            new SecurityAction { Id = SecurityActionIds.Delete, Name = "Delete", Description = "Excluir registros" });
    }
}
