using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Events.EventsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Events;

public interface IEventsRepository : IGenericRepository<EventRequest, EventResponse, EventShort>
{
}
