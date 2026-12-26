using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Users.RolesDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Users;

public interface IRolesRepository : IGenericRepository<RoleRequest, RoleResponse, RoleShort>
{

}
