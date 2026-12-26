using ProEvents.Application.Business;
using ProEvents.Application.Common;
using ProEvents.Application.Events;
using ProEvents.Domain.Interfaces.Repositories.Events;
using ProEvents.Domain.Models.DTO.Events.EventsDTO;
using ProEvents.Infraestrucure.Repositories.Events;
using ProEvents.Application.Security;
using ProEvents.Application.Security.Authorization;
using ProEvents.Application.Security.Decorators.Auth;
using ProEvents.Application.Users;
using ProEvents.Infraestrucure;
using ProEvents.Infraestrucure.Repositories.Business;
using ProEvents.Infraestrucure.Repositories.Security;
using ProEvents.Infraestrucure.Repositories.Users;
using ProEvents.Domain.Interfaces.Repositories.Business;
using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Interfaces.Repositories.Security;
using ProEvents.Domain.Interfaces.Repositories.Users;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Interfaces.Services.Security;
using ProEvents.Domain.Interfaces.Services.Users;
using ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;
using ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;
using ProEvents.Domain.Models.DTO.Business.TenantsDTO;
using ProEvents.Domain.Models.DTO.Security.Access;
using ProEvents.Domain.Models.DTO.Security.Auth;
using ProEvents.Domain.Models.DTO.Security.ModulesDTO;
using ProEvents.Domain.Models.DTO.Security.PrivilegesDTO;
using ProEvents.Domain.Models.DTO.Security.ResourcesDTO;
using ProEvents.Domain.Models.DTO.Security.ScopesDTO;
using ProEvents.Domain.Models.DTO.Security.SecurityActionsDTO;
using ProEvents.Domain.Models.DTO.Users.RolesDTO;
using ProEvents.Domain.Models.DTO.Users.UserRolesDTO;
using ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;
using ProEvents.Domain.Models.DTO.Users.UserTokensDTO;
using ProEvents.Domain.Models.DTO.Users.UserUnitsDTO;
using ProEvents.Domain.Models.DTO.Users.UsersDTO;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace ProEvents.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection");
        if (string.IsNullOrWhiteSpace(connectionString))
            throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");

        services.AddDbContext<AppDbContext>(options => options.UseSqlServer(connectionString));
        services.AddMemoryCache();
        services.AddSingleton<DataCache>();
        services.AddScoped<IAuthRepository, AuthRepository>();
        services.AddScoped<AuthService>();
        services.AddScoped<IAuthService>(sp => new AuthServiceCache(sp.GetRequiredService<AuthService>(), sp.GetRequiredService<DataCache>()));
        services.AddScoped<IAccessRepository, AccessRepository>();
        services.AddScoped<Authorizer>();
        services.AddScoped<IUserMenuService, UserMenuService>();

        #region [Business]
        services.AddScoped<IBusinessUnitsRepository, BusinessUnitRepository>();
        services.AddCrud<BusinessUnitRequest, BusinessUnitResponse, BusinessUnitShort, Guid, BusinessUnitsServiceAuthorization>(
            sp => sp.GetRequiredService<IBusinessUnitsRepository>());

        services.AddScoped<IBusinessTeamsRepository, BusinessTeamRepository>();
        services.AddCrud<BusinessTeamRequest, BusinessTeamResponse, BusinessTeamShort, Guid, BusinessTeamsServiceAuthorization>(
            sp => sp.GetRequiredService<IBusinessTeamsRepository>());

        services.AddScoped<ITenantsRepository, TenantRepository>();
        services.AddCrud<TenantRequest, TenantResponse, TenantShort, byte, TenantsServiceAuthorization>(
            sp => sp.GetRequiredService<ITenantsRepository>());
        #endregion

        #region [Events]
        services.AddScoped<IEventsRepository, EventRepository>();
        services.AddCrud<EventRequest, EventResponse, EventShort, Guid, EventsServiceAuthorization>(
            sp => sp.GetRequiredService<IEventsRepository>());
        #endregion

        #region [Security]
        services.AddScoped<IModulesRepository, ModuleRepository>();
        services.AddCrud<ModuleRequest, ModuleResponse, ModuleShort, Guid, ModulesServiceAuthorization>(
            sp => sp.GetRequiredService<IModulesRepository>());

        services.AddScoped<IResourcesRepository, ResourceRepository>();
        services.AddCrud<ResourceRequest, ResourceResponse, ResourceShort, Guid, ResourcesServiceAuthorization>(
            sp => sp.GetRequiredService<IResourcesRepository>());

        services.AddScoped<IPrivilegesRepository, PrivilegeRepository>();
        services.AddCrud<PrivilegeRequest, PrivilegeResponse, PrivilegeShort, Guid, PrivilegesServiceAuthorization>(
            sp => sp.GetRequiredService<IPrivilegesRepository>());

        services.AddScoped<IScopesRepository, ScopeRepository>();
        services.AddCrud<ScopeRequest, ScopeResponse, ScopeShort, int, ScopesServiceAuthorization>(
            sp => sp.GetRequiredService<IScopesRepository>());

        services.AddScoped<ISecurityActionsRepository, SecurityActionRepository>();
        services.AddCrud<SecurityActionRequest, SecurityActionResponse, SecurityActionShort, int, SecurityActionsServiceAuthorization>(
            sp => sp.GetRequiredService<ISecurityActionsRepository>());
        #endregion

        #region [Users]
        services.AddScoped<IRolesRepository, RoleRepository>();
        services.AddCrud<RoleRequest, RoleResponse, RoleShort, Guid, RolesServiceAuthorization>(
            sp => sp.GetRequiredService<IRolesRepository>());

        services.AddScoped<IUsersRepository, UserRepository>();
        services.AddCrud<UserRequest, UserResponse, UserShort, Guid, UsersServiceAuthorization>(
            sp => sp.GetRequiredService<IUsersRepository>(), sessionData: true);

        services.AddScoped<IUserBlockService, UserBlockService>();
        services.AddScoped<IUserRolesRepository, UserRoleRepository>();
        services.AddCrud<UserRoleRequest, UserRoleResponse, UserRoleShort, UserRoleKey, UserRolesServiceAuthorization>(
            sp => sp.GetRequiredService<IUserRolesRepository>());

        services.AddScoped<IUserTeamsRepository, UserTeamRepository>();
        services.AddCrud<UserTeamRequest, UserTeamResponse, UserTeamShort, UserTeamKey, UserTeamsServiceAuthorization>(
            sp => sp.GetRequiredService<IUserTeamsRepository>());

        services.AddScoped<IUserUnitsRepository, UserUnitRepository>();
        services.AddCrud<UserUnitRequest, UserUnitResponse, UserUnitShort, UserUnitKey, UserUnitsServiceAuthorization>(
            sp => sp.GetRequiredService<IUserUnitsRepository>());

        services.AddScoped<IUserTokensRepository, UserTokenRepository>();
        services.AddCrud<UserTokenRequest, UserTokenResponse, UserTokenShort, Guid, UserTokensServiceAuthorization>(
            sp => sp.GetRequiredService<IUserTokensRepository>(), sessionData: true);
        #endregion

        return services;
    }

    /// <summary>
    /// Monta a cadeia de um cadastro. A chamada passa primeiro pela autorização, depois pelo cache
    /// e por último chega ao banco.
    /// </summary>
    private static void AddCrud<TRequest, TResponse, TShort, TKey, TAuthorization>(this IServiceCollection services,
        Func<IServiceProvider, IGenericRepository<TRequest, TResponse, TShort, TKey>> repository, bool sessionData = false)
        where TRequest : class
        where TResponse : class
        where TAuthorization : AuthorizationDecorator<TRequest, TResponse, TShort, TKey>
    {
        services.AddScoped<IGenericService<TRequest, TResponse, TShort, TKey>>(sp =>
        {
            var database = new GenericService<TRequest, TResponse, TShort, TKey>(repository(sp));
            var cache = new CacheDecorator<TRequest, TResponse, TShort, TKey>(database, sp.GetRequiredService<DataCache>(), sessionData);
            return ActivatorUtilities.CreateInstance<TAuthorization>(sp, cache);
        });
    }
}
