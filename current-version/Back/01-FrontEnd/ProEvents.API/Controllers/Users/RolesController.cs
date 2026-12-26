using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Users.RolesDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Users;

[Route("api/roles")]
public class RolesController(IGenericService<RoleRequest, RoleResponse, RoleShort, Guid> service)
    : KeyedController<RoleRequest, RoleResponse, RoleShort, Guid>(service);
