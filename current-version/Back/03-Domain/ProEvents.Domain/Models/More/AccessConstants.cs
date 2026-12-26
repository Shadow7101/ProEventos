namespace ProEvents.Domain.Models.More;

/// <summary>Ids de Scope (seed), do menor para o maior alcance. Cada nível inclui os anteriores.</summary>
public static class ScopeIds
{
    /// <summary>Sem acesso: não é gravado, é a ausência de privilégio.</summary>
    public const int None = 0;
    public const int Own = 1, Team = 2, Unit = 3, Tenant = 4;
}

/// <summary>Ids de SecurityAction (seed) usados pelos decorators de autorização.</summary>
public static class SecurityActionIds
{
    public const int List = 1, Read = 2, Create = 3, Update = 4, Delete = 5;
}

/// <summary>Chaves (Resource.Url) dos recursos protegidos.</summary>
public static class ResourceKeys
{
    public const string Users = "/users", Roles = "/roles", Units = "/units", Teams = "/teams", Modules = "/modules",
        Resources = "/resources", Privileges = "/privileges", Tenants = "/tenants", Scopes = "/scopes",
        SecurityActions = "/security-actions", UserRoles = "/user-roles", UserTeams = "/user-teams",
        UserUnits = "/user-units", UserTokens = "/user-tokens", Events = "/events";
}

/// <summary>Módulo gravado pelo seed.</summary>
public sealed record SystemModule(Guid Id, string Name, string Description, string Icon, int DisplayOrder);

/// <summary>
/// Recurso gravado pelo seed. Os ícones são nomes do Material Symbols. <c>ParentUrl</c> forma a árvore do menu
/// e aponta para um recurso do mesmo módulo.
/// </summary>
public sealed record SystemResource(Guid Id, string Name, string Url, Guid ModuleId, string Icon, int DisplayOrder, string? ParentUrl = null);

/// <summary>Catálogo de sistema (seed): base da autorização.</summary>
public static class SystemCatalog
{
    public static readonly Guid AdministrationModuleId = ModuleId(1);
    public static readonly Guid SecurityModuleId = ModuleId(2);
    public static readonly Guid EventsModuleId = ModuleId(3);

    public static readonly SystemModule[] Modules =
    [
        new(EventsModuleId, "Eventos", "Cadastro de eventos.", "event", 1),
        new(AdministrationModuleId, "Administração", "Usuários e estrutura da empresa.", "settings", 2),
        new(SecurityModuleId, "Segurança", "Perfis, permissões e menu.", "security", 3),
    ];

    public static bool IsSystemModule(Guid id) => Modules.Any(m => m.Id == id);

    // O número de ResourceId compõe o id gravado no banco: nunca muda. A posição no menu é DisplayOrder.
    public static readonly SystemResource[] Resources =
    [
        new(ResourceId(15), "Eventos", ResourceKeys.Events, EventsModuleId, "calendar_month", 1),

        new(ResourceId(1), "Usuários", ResourceKeys.Users, AdministrationModuleId, "group", 1),
        new(ResourceId(11), "Perfis do usuário", ResourceKeys.UserRoles, AdministrationModuleId, "how_to_reg", 1, ResourceKeys.Users),
        new(ResourceId(13), "Unidades do usuário", ResourceKeys.UserUnits, AdministrationModuleId, "location_on", 2, ResourceKeys.Users),
        new(ResourceId(12), "Equipes do usuário", ResourceKeys.UserTeams, AdministrationModuleId, "group_add", 3, ResourceKeys.Users),
        new(ResourceId(14), "Tokens do usuário", ResourceKeys.UserTokens, AdministrationModuleId, "key", 4, ResourceKeys.Users),
        new(ResourceId(3), "Unidades", ResourceKeys.Units, AdministrationModuleId, "domain", 2),
        new(ResourceId(4), "Equipes", ResourceKeys.Teams, AdministrationModuleId, "groups", 3),
        new(ResourceId(8), "Empresas", ResourceKeys.Tenants, AdministrationModuleId, "apartment", 4),

        new(ResourceId(2), "Perfis", ResourceKeys.Roles, SecurityModuleId, "admin_panel_settings", 1),
        new(ResourceId(7), "Permissões", ResourceKeys.Privileges, SecurityModuleId, "lock", 2),
        new(ResourceId(9), "Escopos", ResourceKeys.Scopes, SecurityModuleId, "target", 1, ResourceKeys.Privileges),
        new(ResourceId(10), "Ações", ResourceKeys.SecurityActions, SecurityModuleId, "bolt", 2, ResourceKeys.Privileges),
        new(ResourceId(5), "Módulos", ResourceKeys.Modules, SecurityModuleId, "widgets", 3),
        new(ResourceId(6), "Recursos", ResourceKeys.Resources, SecurityModuleId, "account_tree", 4),
    ];

    /// <summary>
    /// Ponto de partida do perfil Usuario: apenas consulta, do que está ao redor dele. O Administrador pode mudar.
    /// </summary>
    public static readonly (Guid Id, string Url, int SecurityActionId, int ScopeId)[] UserRolePrivileges =
    [
        (PrivilegeId(1), ResourceKeys.Users, SecurityActionIds.List, ScopeIds.Team),
        (PrivilegeId(2), ResourceKeys.Users, SecurityActionIds.Read, ScopeIds.Team),
        (PrivilegeId(3), ResourceKeys.Units, SecurityActionIds.List, ScopeIds.Unit),
        (PrivilegeId(4), ResourceKeys.Units, SecurityActionIds.Read, ScopeIds.Unit),
        (PrivilegeId(5), ResourceKeys.Teams, SecurityActionIds.List, ScopeIds.Team),
        (PrivilegeId(6), ResourceKeys.Teams, SecurityActionIds.Read, ScopeIds.Team),
        (PrivilegeId(7), ResourceKeys.Events, SecurityActionIds.List, ScopeIds.Unit),
        (PrivilegeId(8), ResourceKeys.Events, SecurityActionIds.Read, ScopeIds.Unit),
    ];

    private static Guid PrivilegeId(int n) => Guid.Parse($"7A1F0C52-3B9D-4E6A-8C41-5052{n:D8}");

    /// <summary>Recursos que só controlam uma permissão: sem tela, sem endpoint próprio e fora do menu.</summary>
    public static readonly string[] PermissionOnly = [];

    private static Guid ModuleId(int n) => Guid.Parse($"7A1F0C52-3B9D-4E6A-8C41-4D4F4455{n:D4}");

    public static bool IsSystemResource(Guid id) => Resources.Any(r => r.Id == id);

    private static Guid ResourceId(int n) => Guid.Parse($"7A1F0C52-3B9D-4E6A-8C41-5245{n:D8}");
}
