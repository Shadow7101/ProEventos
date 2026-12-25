using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Acesso;

/// <summary>
/// Privilégio de acesso a um módulo do sistema.
/// </summary>

public class Privilege : BaseEntity, IInt32Entity
{
    public int Id { get; set; }
}
