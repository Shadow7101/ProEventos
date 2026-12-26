using ProEvents.Domain.Models.DTO.Security.Access;

namespace ProEvents.Domain.Interfaces.Services.Security;

public interface IUserMenuService
{
    Task<UserMenuResponse> Get(Guid currentUserId, CancellationToken cancellationToken);
}
