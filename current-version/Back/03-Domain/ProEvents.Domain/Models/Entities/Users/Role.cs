using ProEvents.Domain.Models.Entities.Common;
using ProEvents.Domain.Models.Entities.Security;
using ProEvents.Domain.Models.More;

namespace ProEvents.Domain.Models.Entities.Users;

public class Role : BaseEntity, IAuditableEntity, IVersioned
{
    public string Name { get; set; } = string.Empty;

    public string? Description { get; set; }

    public bool IsSystem { get; set; }

    public ICollection<User> Users { get; set; } = [];

    public ICollection<Privilege> Privileges { get; set; } = [];

    public bool IsAdministrator => IsSystem && Name == ProtectedAccounts.AdministratorRoleName;
}
