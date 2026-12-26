using System.ComponentModel.DataAnnotations;
using ProEvents.Domain.Models.Entities.Users;

namespace ProEvents.Domain.Models.DTO.Users.UserTokensDTO;

public class UserTokenRequest
{
    [Required]
    public Guid UserId { get; set; }
    [Required]
    public UserTokenType Type { get; set; }
    [StringLength(512, MinimumLength = 6)]
    public string? Token { get; set; }
    [Required]
    public DateTime ExpiresAt { get; set; }
    [StringLength(45)]
    public string? CreatedByIp { get; set; }
}
