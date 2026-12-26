using ProEvents.Domain.Models.More;

namespace ProEvents.Tests.Unit;

/// <summary>Coerência do catálogo gravado pelo seed.</summary>
public class SystemCatalogTests
{
    [Fact]
    public void Ids_urls_e_nomes_nao_se_repetem()
    {
        Assert.Distinct(SystemCatalog.Modules.Select(x => x.Id));
        Assert.Distinct(SystemCatalog.Modules.Select(x => x.Name));
        Assert.Distinct(SystemCatalog.Resources.Select(x => x.Id));
        Assert.Distinct(SystemCatalog.Resources.Select(x => x.Url));
        Assert.Distinct(SystemCatalog.Resources.Select(x => x.Name));
        Assert.Distinct(SystemCatalog.UserRolePrivileges.Select(x => x.Id));
    }

    [Fact]
    public void Recursos_apontam_para_modulo_e_pai_validos()
        => Assert.All(SystemCatalog.Resources, resource =>
        {
            Assert.True(SystemCatalog.IsSystemModule(resource.ModuleId));
            Assert.NotEmpty(resource.Icon);
            if (resource.ParentUrl != null)
            {
                var parent = Assert.Single(SystemCatalog.Resources, x => x.Url == resource.ParentUrl);
                Assert.Equal(resource.ModuleId, parent.ModuleId);
                Assert.Null(parent.ParentUrl);
            }
        });

    [Fact]
    public void Posicoes_no_menu_nao_se_repetem_no_mesmo_nivel()
        => Assert.Distinct(SystemCatalog.Resources.Select(x => (x.ModuleId, x.ParentUrl, x.DisplayOrder)));

    [Fact]
    public void Perfil_padrao_so_consulta()
        => Assert.All(SystemCatalog.UserRolePrivileges, privilege =>
        {
            Assert.Contains(SystemCatalog.Resources, x => x.Url == privilege.Url);
            Assert.Contains(privilege.SecurityActionId, new[] { SecurityActionIds.List, SecurityActionIds.Read });
            Assert.InRange(privilege.ScopeId, ScopeIds.Own, ScopeIds.Unit);
        });
}
