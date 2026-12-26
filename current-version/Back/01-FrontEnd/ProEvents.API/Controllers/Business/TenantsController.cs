using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Business.TenantsDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Business;

[Route("api/tenants")]
public class TenantsController(IGenericService<TenantRequest, TenantResponse, TenantShort, byte> service)
    : KeyedController<TenantRequest, TenantResponse, TenantShort, byte>(service);
