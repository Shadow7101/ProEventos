using ProEvents.Domain.Models.DTO.Security.Access;
using ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;
using ProEvents.Domain.Models.DTO.Users.UserUnitsDTO;
using ProEvents.Domain.Models.More;
using ProEvents.Tests.Support;

namespace ProEvents.Tests.Integration;

/// <summary>O que o banco recém-criado entrega.</summary>
public class SeedTests(ApiFactory factory) : ApiTest(factory)
{
    [Fact]
    public async Task Admin_recebe_o_menu_completo()
    {
        var access = await Admin.Get<UserMenuResponse>("api/security/access");

        // Outros testes incluem recursos no mesmo banco: só os de sistema interessam.
        var system = access.Menu.Where(x => SystemCatalog.IsSystemResource(x.Id)).ToList();
        Assert.Equal(SystemCatalog.Resources.Length, system.Count);
        Assert.Equal(SystemCatalog.Modules.Select(x => x.Name), system.Select(x => x.Module).Distinct());
        var users = system.Single(x => x.Url == ResourceKeys.Users);
        Assert.Equal(users.Id, system.Single(x => x.Url == ResourceKeys.UserRoles).ParentId);
    }

    [Fact]
    public async Task Admin_nasce_na_unidade_e_no_time_iniciais()
    {
        var units = await Admin.All<UserUnitShort>("api/user-units");
        var teams = await Admin.All<UserTeamShort>("api/user-teams");

        Assert.Contains(units, x => x.UserId == ProtectedAccounts.AdminUserId && x.UnitId == ProtectedAccounts.DefaultUnitId);
        Assert.Contains(teams, x => x.UserId == ProtectedAccounts.AdminUserId && x.BusinessTeamId == ProtectedAccounts.DefaultTeamId);
    }
}
