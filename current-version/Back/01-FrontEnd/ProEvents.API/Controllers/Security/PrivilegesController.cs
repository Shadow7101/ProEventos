using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Security.PrivilegesDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Security;

[Route("api/privileges")]
public class PrivilegesController(IGenericService<PrivilegeRequest, PrivilegeResponse, PrivilegeShort, Guid> service)
    : KeyedController<PrivilegeRequest, PrivilegeResponse, PrivilegeShort, Guid>(service);
