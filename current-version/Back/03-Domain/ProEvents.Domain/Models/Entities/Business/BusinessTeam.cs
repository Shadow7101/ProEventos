using ProEvents.Domain.Models.Entities.Common;

namespace ProEvents.Domain.Models.Entities.Business;


/// <summary>
/// Equipe de negócios
/// </summary>
public class BusinessTeam : BaseEntity, IAuditableEntity, IVersioned
{
    public string Name { get; set; } = string.Empty; 
    public string? Description { get; set; } = null;

    public Guid UnitId { get; set; }

    public BusinessUnit? Unit { get; set; } = null;
}
