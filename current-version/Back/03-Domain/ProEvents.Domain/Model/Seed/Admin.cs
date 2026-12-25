namespace ProEvents.Domain.Model.Seed;

public static class Admin
{
    public static byte TenantId = 1;
    public static readonly Guid AdminTeamId = Guid.Parse("7A1F0C52-3B9D-4E6A-8C41-4D4F44550001");
    public static readonly Guid UnitId = Guid.Parse("7A1F0C52-3B9D-4E6A-8C41-4D4F44550002");
    public static readonly Guid AdministrationModuleId = Guid.Parse("7A1F0C52-3B9D-4E6A-8C41-4D4F44550001");
    /// <summary>Identificado pelo Id, nunca pelo e-mail.</summary>
    public static readonly Guid AdminUserId = Guid.Parse("DA304DC7-E3FD-49E2-81C6-697A414EDE45");
    public const string AdminEmail = "admin@br.zurich.com";

    public const int DefaultTenantId = 1;
    public static readonly Guid DefaultUnitId = Guid.Parse("7A1F0C52-3B9D-4E6A-8C41-2D5E9B7F1B01");
    public static readonly Guid DefaultTeamId = Guid.Parse("7A1F0C52-3B9D-4E6A-8C41-2D5E9B7F1C01");

    public const string AdministratorRoleName = "Administrador";
    public static readonly int AdministratorRoleId = 2;
    /// <summary>Perfil padrão de quem se cadastra sozinho.</summary>
    public static readonly int UserRoleId = 1;

    public static bool IsProtectedUser(Guid userId) => userId == AdminUserId;
    public static readonly DateTime CreatedAt = new(2026, 11, 22, 0, 0, 0, DateTimeKind.Utc);
}
