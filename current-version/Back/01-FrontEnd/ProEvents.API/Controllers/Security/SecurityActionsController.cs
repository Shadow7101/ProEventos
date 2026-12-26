using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Security.SecurityActionsDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Security;

[Route("api/security-actions")]
public class SecurityActionsController(IGenericService<SecurityActionRequest, SecurityActionResponse, SecurityActionShort, int> service)
    : KeyedController<SecurityActionRequest, SecurityActionResponse, SecurityActionShort, int>(service);
