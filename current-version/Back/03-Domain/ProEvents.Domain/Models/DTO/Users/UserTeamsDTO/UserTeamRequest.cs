using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;

public class UserTeamRequest
{
    [Required]
    public Guid UserId { get; set; }
    [Required]
    public Guid BusinessTeamId { get; set; }
}
