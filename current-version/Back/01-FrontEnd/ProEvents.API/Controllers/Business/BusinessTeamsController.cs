using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Business;

[Route("api/teams")]
public class BusinessTeamsController(IGenericService<BusinessTeamRequest, BusinessTeamResponse, BusinessTeamShort, Guid> service)
    : KeyedController<BusinessTeamRequest, BusinessTeamResponse, BusinessTeamShort, Guid>(service);
