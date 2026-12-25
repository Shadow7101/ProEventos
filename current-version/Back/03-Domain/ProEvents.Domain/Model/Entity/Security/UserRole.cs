using ProEvents.Domain.Model.Entity.Acesso;

namespace ProEvents.Domain.Model.Entity.Security;

/// <summary>
/// Atribuição de Papel a Usuário
/// </summary>
public class UserRole
{
    public Guid UserId { get; set; }
    public User? User { get; set; } 
    public Guid RoleId { get; set; }
    public Role? Role { get; set; }
}
