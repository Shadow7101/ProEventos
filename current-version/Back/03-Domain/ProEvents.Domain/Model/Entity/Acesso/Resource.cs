using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Acesso;


/// <summary>
/// Recurso
/// </summary>
public class Resource : BaseEntity, IInt32Entity
{
    public int Id { get; set; }

    public int ModuleId { get; set; }
    public Module? Module { get; set; } = null;


    public int? ParentId { get; set; } = null;
    public Resource? Parent { get; set; } = null;


    public string Name { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
    public string? Icon { get; set; } = null;
    public int DisplayOrder { get; set; }
    public bool IsMenu { get; set; } = true;
    public bool IsFeatureEnabled { get; set; } = true;

}
