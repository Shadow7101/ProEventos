using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Business;

[Route("api/units")]
public class BusinessUnitsController(IGenericService<BusinessUnitRequest, BusinessUnitResponse, BusinessUnitShort, Guid> service)
    : KeyedController<BusinessUnitRequest, BusinessUnitResponse, BusinessUnitShort, Guid>(service);
