using ProEvents.Domain.Model.Entity.Acesso;

namespace ProEvents.Domain.Model.Seed;

public static class Modules
{
    public static Module Administracao => new Module
    {
        Id = 1,
        Name = "Administração",
        Description = "Cadastros de usuarios e roles.",
        Icon = "shield",
        DisplayOrder = 1,
        IsActive = true,
        IsDeleted = false,
        CreatedAt = Admin.CreatedAt,
        CreatedById = Admin.AdminUserId,
        TenantId = (byte)1
    };

    public static Module Seguranca => new Module
    {
        Id = 2,
        Name = "Seguranca",
        Description = "Cadastro de diretos de acesso e menu.",
        Icon = "shield",
        DisplayOrder = 1,
        IsActive = true,
        IsDeleted = false,
        CreatedAt = Admin.CreatedAt,
        CreatedById = Admin.AdminUserId,
        TenantId = (byte)1
    };
     
}
