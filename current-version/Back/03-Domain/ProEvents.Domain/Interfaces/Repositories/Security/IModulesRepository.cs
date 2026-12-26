using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Security.ModulesDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Security;

public interface IModulesRepository : IGenericRepository<ModuleRequest, ModuleResponse, ModuleShort>
{

}
