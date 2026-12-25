using ProEvents.Domain.Model.Entity.Acesso;
using System;
using System.Collections.Generic;
using System.Text;

namespace ProEvents.Domain.Model.Seed;

public static class Privileges
{
    public static readonly Privilege[] AllPrivileges = new Privilege[]
    {
        new Privilege {Id = 1, RoleId = Admin.AdministratorRoleId, ResourceId = },
        new Privilege {Id = 2, RoleId = Admin.AdministratorRoleId, ResourceId = },
        new Privilege {Id = 3, RoleId = Admin.AdministratorRoleId, ResourceId = },
        new Privilege {Id = 4, RoleId = Admin.AdministratorRoleId, ResourceId = },
        new Privilege {Id = 5, RoleId = Admin.AdministratorRoleId, ResourceId = },
        new Privilege {Id = 6, RoleId = Admin.AdministratorRoleId, ResourceId = }
    };
}
