using ProEvents.Domain.Models.Entities.Common;

namespace ProEvents.Domain.Models.Entities.Business;

public class BusinessUnit : BaseEntity, IAuditableEntity, IVersioned
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; } = null;
}
