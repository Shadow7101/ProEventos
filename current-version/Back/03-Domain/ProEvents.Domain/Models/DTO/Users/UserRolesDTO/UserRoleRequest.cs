using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Users.UserRolesDTO;

public class UserRoleRequest
{
    [Required]
    public Guid UserId { get; set; }
    [Required]
    public Guid RoleId { get; set; }
}
