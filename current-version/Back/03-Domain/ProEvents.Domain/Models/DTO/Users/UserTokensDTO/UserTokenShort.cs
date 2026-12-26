using ProEvents.Domain.Models.Entities.Users;

namespace ProEvents.Domain.Models.DTO.Users.UserTokensDTO;

public class UserTokenShort
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public UserTokenType Type { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime ExpiresAt { get; set; }
    public DateTime? RevokedAt { get; set; }
}
