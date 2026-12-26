using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Events.EventsDTO;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Events;

[Route("api/events")]
public class EventsController(IGenericService<EventRequest, EventResponse, EventShort, Guid> service)
    : KeyedController<EventRequest, EventResponse, EventShort, Guid>(service);
