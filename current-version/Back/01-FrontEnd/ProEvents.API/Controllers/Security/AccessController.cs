using ProEvents.API.Security;
using ProEvents.Domain.Interfaces.Services.Security;
using ProEvents.Domain.Models.DTO.Security.Access;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Security;

[ApiController]
[Authorize(Policies.PasswordChanged)]
[Route("api/security/access")]
[Produces("application/json")]
public class AccessController(IUserMenuService service) : ControllerBase
{
    /// <summary>Menu e permissões do usuário logado.</summary>
    [HttpGet]
    public Task<UserMenuResponse> Get(CancellationToken cancellationToken)
        => service.Get(User.GetUserId(), cancellationToken);
}
