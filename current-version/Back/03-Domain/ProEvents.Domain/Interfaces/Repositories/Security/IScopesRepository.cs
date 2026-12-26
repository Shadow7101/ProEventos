using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Security.ScopesDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Security;

public interface IScopesRepository : IGenericRepository<ScopeRequest, ScopeResponse, ScopeShort, int>
{

}
