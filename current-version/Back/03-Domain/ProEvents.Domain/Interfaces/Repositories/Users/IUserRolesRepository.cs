using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Users.UserRolesDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Users;

public interface IUserRolesRepository : IGenericRepository<UserRoleRequest, UserRoleResponse, UserRoleShort, UserRoleKey>
{

}
