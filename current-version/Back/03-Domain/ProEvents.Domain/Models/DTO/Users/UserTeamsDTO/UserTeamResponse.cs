namespace ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;

public class UserTeamResponse
{
    public Guid UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public Guid BusinessTeamId { get; set; }
    public string BusinessTeamName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public string CreatedByName { get; set; } = string.Empty;
}
