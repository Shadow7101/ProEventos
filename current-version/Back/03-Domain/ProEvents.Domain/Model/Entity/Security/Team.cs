using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Security;

/// <summary>
/// Equipe
/// </summary>
public class Team : BaseEntity, IGuidEntity
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;


    public  Guid UnitId { get; set; }

    public Unit? Unit { get; set; } = null;
}
