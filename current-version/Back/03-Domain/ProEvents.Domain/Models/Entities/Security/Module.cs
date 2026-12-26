using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.Entities.Common;

namespace ProEvents.Domain.Models.Entities.Security;

/// <summary>Agrupador do menu.</summary>
public class Module : BaseEntity, IAuditableEntity, IVersioned
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; } = null;
    public string? Icon { get; set; } = null;
    public int DisplayOrder { get; set; }

    public ICollection<Resource> Resources { get; set; } = [];
}
