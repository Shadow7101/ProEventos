using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Security;

/// <summary>
/// Unidade
/// </summary>
public class Unit : BaseEntity, IGuidEntity
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

}
