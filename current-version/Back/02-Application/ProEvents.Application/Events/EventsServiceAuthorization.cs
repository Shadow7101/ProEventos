using ProEvents.Application.Security.Authorization;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Models.DTO.Events.EventsDTO;
using ProEvents.Domain.Models.More;

namespace ProEvents.Application.Events;

public class EventsServiceAuthorization(
    IGenericService<EventRequest, EventResponse, EventShort, Guid> inner, Authorizer authorizer)
    : AuthorizationDecorator<EventRequest, EventResponse, EventShort, Guid>(inner, authorizer)
{
    protected override string Resource => ResourceKeys.Events;

    protected override Task<bool> IsInScope(ScopeFilter filter, Guid Id, CancellationToken cancellationToken)
        => Authorizer.Repository.EventInScope(filter, Id, cancellationToken);
}
