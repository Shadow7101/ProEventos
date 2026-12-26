using ProEvents.Domain.Models.Entities.Users;

namespace ProEvents.Domain.Interfaces.Services.Security;

public interface ITokenService
{
    TimeSpan RefreshTokenLifetime { get; }
    (string Token, DateTime ExpiresAt) CreateAccessToken(User user);
}
