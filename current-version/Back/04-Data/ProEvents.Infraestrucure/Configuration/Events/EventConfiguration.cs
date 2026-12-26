using ProEvents.Domain.Models.Entities.Events;
using ProEvents.Infraestrucure.Configuration.Common;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ProEvents.Infraestrucure.Configuration.Events;

public class EventConfiguration : IEntityTypeConfiguration<Event>
{
    public void Configure(EntityTypeBuilder<Event> builder)
    {
        EntityConfiguration.Configure(builder, "Events");

        builder.Property(x => x.Name).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Description).HasMaxLength(1000);
        builder.Property(x => x.Location).HasMaxLength(150).IsRequired();
        builder.Property(x => x.StartDate).HasColumnType("datetime2").IsRequired();
        builder.Property(x => x.EndDate).HasColumnType("datetime2");
        builder.Property(x => x.Capacity).IsRequired();
        builder.Property(x => x.ImageUrl).HasMaxLength(500);
        builder.Property(x => x.ContactEmail).HasMaxLength(120);
        builder.Property(x => x.ContactPhone).HasMaxLength(20);

        builder.HasIndex(x => new { x.TenantId, x.StartDate });
    }
}
