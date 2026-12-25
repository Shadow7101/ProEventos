using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Acesso;

/// <summary>
/// Privilégio de acesso a um módulo do sistema.
/// </summary>

public class Privilege : BaseEntity, IInt32Entity
{
    public int Id { get; set; }


    public int RoleId { get; set; }
    public Role? Role { get; set; } = null;


    public int ResourceId { get; set; }
    public Resource? Resource { get; set; } = null;


    public int SecurityActionId { get; set; }
    public SecurityAction? SecurityAction { get; set; }


    public int ScopeId { get; set; }
    public Scope? Scope { get; set; } = null;
}
