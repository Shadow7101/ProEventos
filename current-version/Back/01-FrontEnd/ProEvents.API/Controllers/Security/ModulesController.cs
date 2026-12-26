using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Security.ModulesDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Security;

[Route("api/modules")]
public class ModulesController(IGenericService<ModuleRequest, ModuleResponse, ModuleShort, Guid> service)
    : KeyedController<ModuleRequest, ModuleResponse, ModuleShort, Guid>(service);
