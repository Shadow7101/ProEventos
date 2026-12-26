using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Security.ResourcesDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Security;

[Route("api/resources")]
public class ResourcesController(IGenericService<ResourceRequest, ResourceResponse, ResourceShort, Guid> service)
    : KeyedController<ResourceRequest, ResourceResponse, ResourceShort, Guid>(service);
