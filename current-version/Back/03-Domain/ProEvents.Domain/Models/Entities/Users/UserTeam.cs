using ProEvents.Domain.Models.Entities.Business;

namespace ProEvents.Domain.Models.Entities.Users;

public class UserTeam
{
    public Guid UserId { get; set; }
    public User? User { get; set; } = null;
    public Guid BusinessTeamId { get; set; }
    public BusinessTeam? BusinessTeam { get; set; } = null;



    public DateTime CreatedAt { get; set; }
    public Guid CreatedById { get; set; }
    public User? CreatedBy { get; set; }
}
