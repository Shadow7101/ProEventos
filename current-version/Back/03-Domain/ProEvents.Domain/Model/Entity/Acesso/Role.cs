using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Acesso;

/// <summary>
/// Papel (Segurança)
/// </summary>

public class Role : BaseEntity, IInt32Entity
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

}
