using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Users.UserUnitsDTO;

public class UserUnitRequest
{
    [Required]
    public Guid UserId { get; set; }
    [Required]
    public Guid UnitId { get; set; }
}
