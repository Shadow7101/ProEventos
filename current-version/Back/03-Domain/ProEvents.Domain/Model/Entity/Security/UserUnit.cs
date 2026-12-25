namespace ProEvents.Domain.Model.Entity.Security;

/// <summary>
/// Atribuição de unidade do usuario
/// </summary>
public class UserUnit
{
    public Guid UserId { get; set; }
    public Guid UnitId { get; set; }
    public User User { get; set; } = null!;
    public Unit Unit { get; set; } = null!;
}
