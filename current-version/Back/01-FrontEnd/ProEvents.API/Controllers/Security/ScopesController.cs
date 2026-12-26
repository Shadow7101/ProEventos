using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Security.ScopesDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Security;

[Route("api/scopes")]
public class ScopesController(IGenericService<ScopeRequest, ScopeResponse, ScopeShort, int> service)
    : KeyedController<ScopeRequest, ScopeResponse, ScopeShort, int>(service);
