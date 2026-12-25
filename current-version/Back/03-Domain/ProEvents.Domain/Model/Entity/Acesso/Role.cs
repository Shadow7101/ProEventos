using ProEvents.Domain.Model.Entity.Generic;
using ProEvents.Domain.Model.Entity.Security;

namespace ProEvents.Domain.Model.Entity.Acesso;

/// <summary>
/// Papel (Segurança)
/// </summary>

public class Role : BaseEntity, IInt32Entity
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string? Description { get; set; }

    public bool IsSystem { get; set; }

    public ICollection<User> Users { get; set; } = [];

    public ICollection<Privilege> Privileges { get; set; } = [];
    public bool IsAdministrator => IsSystem && Name == ProtectedAccounts.AdministratorRoleName;

}
