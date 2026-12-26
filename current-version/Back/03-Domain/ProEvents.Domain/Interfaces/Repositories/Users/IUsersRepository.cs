using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Users.UsersDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Users;

public interface IUsersRepository : IGenericRepository<UserRequest, UserResponse, UserShort>
{
    Task SetActive(Guid Id, bool active, Guid updatedById, CancellationToken cancellationToken);
}
