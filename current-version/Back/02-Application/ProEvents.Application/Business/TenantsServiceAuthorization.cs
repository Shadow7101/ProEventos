using ProEvents.Application.Security.Authorization;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Business.TenantsDTO;
using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Models.More;

namespace ProEvents.Application.Business;

public class TenantsServiceAuthorization(
    IGenericService<TenantRequest, TenantResponse, TenantShort, byte> inner, Authorizer authorizer)
    : AuthorizationDecorator<TenantRequest, TenantResponse, TenantShort, byte>(inner, authorizer)
{
    protected override string Resource => ResourceKeys.Tenants;

    protected override Task<bool> IsInScope(ScopeFilter filter, byte Id, CancellationToken cancellationToken)
        => Authorizer.Repository.TenantInScope(filter, Id, cancellationToken);

    protected override Task CheckCreate(Permission permission, TenantRequest request, CancellationToken cancellationToken)
        => OnlyAdministrator(permission);

    protected override Task CheckDelete(Permission permission, byte Id, CancellationToken cancellationToken)
        => OnlyAdministrator(permission);

    private static Task OnlyAdministrator(Permission permission)
    {
        Authorizer.Ensure(permission.IsAdministrator);
        return Task.CompletedTask;
    }
}
