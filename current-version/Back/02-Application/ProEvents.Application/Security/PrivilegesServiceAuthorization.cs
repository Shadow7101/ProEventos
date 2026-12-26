using ProEvents.Application.Security.Authorization;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Models.DTO.Security.PrivilegesDTO;
using ProEvents.Domain.Models.More;

namespace ProEvents.Application.Security;

public class PrivilegesServiceAuthorization(
    IGenericService<PrivilegeRequest, PrivilegeResponse, PrivilegeShort, Guid> inner, Authorizer authorizer)
    : AuthorizationDecorator<PrivilegeRequest, PrivilegeResponse, PrivilegeShort, Guid>(inner, authorizer)
{
    protected override string Resource => ResourceKeys.Privileges;

    protected override Task<bool> IsInScope(ScopeFilter filter, Guid Id, CancellationToken cancellationToken)
        => Authorizer.Repository.PrivilegeInScope(filter, Id, cancellationToken);

    protected override Task CheckCreate(Permission permission, PrivilegeRequest request, CancellationToken cancellationToken)
        => EnsureCanGrant(permission, request, cancellationToken);

    protected override Task CheckUpdate(Permission permission, Guid Id, PrivilegeRequest request, CancellationToken cancellationToken)
        => EnsureCanGrant(permission, request, cancellationToken);

    /// <summary>Ninguém concede mais do que tem.</summary>
    private async Task EnsureCanGrant(Permission permission, PrivilegeRequest request, CancellationToken cancellationToken)
    {
        if (permission.IsAdministrator)
            return;
        await Authorizer.EnsureCanManageRole(permission, request.RoleId, cancellationToken);
        var url = await Authorizer.Repository.GetResourceUrl(request.ResourceId, cancellationToken);
        Authorizer.Ensure(url != null
            && request.ScopeId >= ScopeIds.Own
            && request.ScopeId <= permission.Access.ScopeFor(url, request.SecurityActionId));
    }
}
