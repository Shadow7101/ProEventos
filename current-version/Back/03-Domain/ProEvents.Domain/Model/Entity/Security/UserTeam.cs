namespace ProEvents.Domain.Model.Entity.Security;

/// <summary>
/// Relacionamento entre usuário e equipe
/// </summary>
public class UserTeam
{
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public Guid TeamId { get; set; }
    public Team Team { get; set; } = null!;
}
