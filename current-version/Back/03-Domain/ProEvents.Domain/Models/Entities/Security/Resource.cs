using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.Entities.Common;


namespace ProEvents.Domain.Models.Entities.Security;

/// <summary>Página ou funcionalidade. A Url é a chave estável usada pela autorização e pelo frontend.</summary>
public class Resource : BaseEntity, IAuditableEntity, IVersioned
{
    public Guid ModuleId { get; set; }
    public Module? Module { get; set; } = null;
    public Guid? ParentId { get; set; } = null;
    public Resource? Parent { get; set; } = null;
    public string Name { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
    public string? Icon { get; set; } = null;
    public int DisplayOrder { get; set; }
    public bool IsMenu { get; set; } = true;
    public bool IsFeatureEnabled { get; set; } = true;
}
