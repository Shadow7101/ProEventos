using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Security.PrivilegesDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Security;

public interface IPrivilegesRepository : IGenericRepository<PrivilegeRequest, PrivilegeResponse, PrivilegeShort>
{

}
