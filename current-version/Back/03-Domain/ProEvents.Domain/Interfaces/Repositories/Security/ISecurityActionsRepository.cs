using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Security.SecurityActionsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Security;

public interface ISecurityActionsRepository : IGenericRepository<SecurityActionRequest, SecurityActionResponse, SecurityActionShort, int>
{

}
