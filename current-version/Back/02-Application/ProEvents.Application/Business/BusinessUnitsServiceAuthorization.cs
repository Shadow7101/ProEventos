using ProEvents.Application.Security.Authorization;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;
using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Models.More;

namespace ProEvents.Application.Business;

public class BusinessUnitsServiceAuthorization(
    IGenericService<BusinessUnitRequest, BusinessUnitResponse, BusinessUnitShort, Guid> inner, Authorizer authorizer)
    : AuthorizationDecorator<BusinessUnitRequest, BusinessUnitResponse, BusinessUnitShort, Guid>(inner, authorizer)
{
    protected override string Resource => ResourceKeys.Units;

    protected override Task<bool> IsInScope(ScopeFilter filter, Guid Id, CancellationToken cancellationToken)
        => Authorizer.Repository.UnitInScope(filter, Id, cancellationToken);

    protected override int MinimumScope(int securityActionId)
        => securityActionId == SecurityActionIds.Create ? ScopeIds.Tenant : ScopeIds.Own;
}
