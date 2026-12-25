using ProEvents.Domain.Model.Entity.Acesso;

namespace ProEvents.Domain.Model.Seed;

public static class Resources
{
    public static Resource[] GetAllResources()
    {
        var list = new List<Resource>();
        var names1 = new List<string> { "Users", "Roles", "Permissions", "Modules" };
        foreach (var name in names1)
        {
            var resource = new Resource
            {
                Name = name,
                Url = $"/{name.ToLower()}",
                DisplayOrder = list.Count + 1,
                ModuleId = Modules.Administracao.Id,
                IsMenu = true,
                IsFeatureEnabled = true
            };
            list.Add(resource);
        }

        var names2 = new List<string> { "AccessRights", "Menus" };
        foreach (var name in names2)
        {
            var resource = new Resource
            {
                Name = name,
                Url = $"/{name.ToLower()}",
                DisplayOrder = list.Count + 1,
                ModuleId = Modules.Seguranca.Id,
                IsMenu = true,
                IsFeatureEnabled = true
            };
            list.Add(resource);
        }

        return list.ToArray();
    }
}
  
