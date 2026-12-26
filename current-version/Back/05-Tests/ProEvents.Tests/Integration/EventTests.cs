using System.Net;
using ProEvents.Domain.Models.DTO.Events.EventsDTO;
using ProEvents.Domain.Models.DTO.Security.Access;
using ProEvents.Domain.Models.More;
using ProEvents.Tests.Support;

namespace ProEvents.Tests.Integration;

public class EventTests(ApiFactory factory) : ApiTest(factory)
{
    private static EventRequest Data(string? name = null) => new()
    {
        Name = name ?? Unique("evento"),
        Location = "São Paulo",
        StartDate = new DateTime(2027, 3, 10, 19, 0, 0),
        Capacity = 200,
        ContactEmail = "contato@exemplo.com"
    };

    [Fact]
    public async Task Inclui_consulta_altera_e_exclui()
    {
        var data = Data();
        var id = await Admin.Create("api/events", data);
        var created = await Admin.Get<EventResponse>($"api/events/{id}");
        Assert.Equal(data.Name, created.Name);
        Assert.Equal(data.StartDate, created.StartDate);

        data.Location = "Curitiba";
        data.Version = created.Version;
        await Admin.Put($"api/events/{id}", data);
        Assert.Equal("Curitiba", (await Admin.Get<EventResponse>($"api/events/{id}")).Location);
        await Admin.Put($"api/events/{id}", data, HttpStatusCode.Conflict); // versão antiga

        Assert.Contains(await Admin.All<EventShort>("api/events"), x => x.Id == id);
        await Admin.Delete($"api/events/{id}");
        await Admin.Get($"api/events/{id}", HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task Recusa_dados_invalidos()
    {
        var withoutDate = Data();
        withoutDate.StartDate = null;
        var endsBeforeStart = Data();
        endsBeforeStart.EndDate = endsBeforeStart.StartDate!.Value.AddDays(-1);
        var noCapacity = Data();
        noCapacity.Capacity = 0;

        foreach (var invalid in new[] { withoutDate, endsBeforeStart, noCapacity })
            await Admin.Post("api/events", invalid, HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task Sem_privilegio_nao_ve_o_menu_nem_os_eventos()
    {
        var user = await CreateUser();

        await user.Api.Get("api/events", HttpStatusCode.Forbidden);
        await user.Api.Post("api/events", Data(), HttpStatusCode.Forbidden);
        var access = await user.Api.Get<UserMenuResponse>("api/security/access");
        Assert.DoesNotContain(access.Menu, x => x.Url == ResourceKeys.Events);
    }

    [Fact]
    public async Task Escopo_proprio_limita_aos_eventos_do_usuario()
    {
        var role = await CreateRole();
        await Grant(role, ResourceKeys.Events, ScopeIds.Own,
            SecurityActionIds.List, SecurityActionIds.Read, SecurityActionIds.Create, SecurityActionIds.Delete);
        var user = await CreateUser(roleId: role);

        var other = await Admin.Create("api/events", Data());
        var own = await user.Api.Create("api/events", Data());

        Assert.Equal([own], (await user.Api.All<EventShort>("api/events")).Select(x => x.Id));
        await user.Api.Get($"api/events/{other}", HttpStatusCode.NotFound);
        await user.Api.Delete($"api/events/{other}", HttpStatusCode.Forbidden);
    }
}
