using ProEvents.Application.Security.Authorization;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;
using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Models.More;

namespace ProEvents.Application.Business;

public class BusinessTeamsServiceAuthorization(
    IGenericService<BusinessTeamRequest, BusinessTeamResponse, BusinessTeamShort, Guid> inner, Authorizer authorizer)
    : AuthorizationDecorator<BusinessTeamRequest, BusinessTeamResponse, BusinessTeamShort, Guid>(inner, authorizer)
{
    protected override string Resource => ResourceKeys.Teams;

    protected override Task<bool> IsInScope(ScopeFilter filter, Guid Id, CancellationToken cancellationToken)
        => Authorizer.Repository.TeamInScope(filter, Id, cancellationToken);

    protected override int MinimumScope(int securityActionId)
        => securityActionId == SecurityActionIds.Create ? ScopeIds.Unit : ScopeIds.Own;

    protected override Task CheckCreate(Permission permission, BusinessTeamRequest request, CancellationToken cancellationToken)
        => EnsureUnit(permission, request.UnitId, cancellationToken);

    protected override Task CheckUpdate(Permission permission, Guid Id, BusinessTeamRequest request, CancellationToken cancellationToken)
        => EnsureUnit(permission, request.UnitId, cancellationToken);

    /// <summary>Uma equipe só pode ser colocada numa unidade do usuário.</summary>
    private async Task EnsureUnit(Permission permission, Guid unitId, CancellationToken cancellationToken)
    {
        if (permission.IsAdministrator)
            return;
        Authorizer.Ensure(await Authorizer.Repository.UnitIsReachable(permission.ToFilter(), unitId, cancellationToken));
    }
}
