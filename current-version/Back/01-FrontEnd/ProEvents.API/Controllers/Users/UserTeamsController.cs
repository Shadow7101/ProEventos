using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;
using ProEvents.Domain.Models.DTO.Common;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Users;

[Route("api/user-teams")]
public class UserTeamsController(IGenericService<UserTeamRequest, UserTeamResponse, UserTeamShort, UserTeamKey> service)
    : CrudController<UserTeamRequest, UserTeamResponse, UserTeamShort, UserTeamKey>(service)
{
    // A listagem daqui aceita filtro; a da base deixa de ser uma ação para a rota não ficar ambígua.
    [NonAction]
    public override Task<PagedResult<UserTeamShort>> GetAll(PageRequest paging, CancellationToken cancellationToken)
        => base.GetAll(paging, cancellationToken);

    [HttpGet]
    public Task<PagedResult<UserTeamShort>> GetFiltered([FromQuery] PageRequest paging, [FromQuery] Guid? businessTeamId,
        CancellationToken cancellationToken)
        => List(paging, businessTeamId, cancellationToken);

    [HttpGet("{userId:guid}/{teamId:guid}")]
    public Task<ActionResult<UserTeamResponse>> GetById(Guid userId, Guid teamId, CancellationToken cancellationToken)
        => Read(new(userId, teamId), cancellationToken);

    [HttpPut("{userId:guid}/{teamId:guid}")]
    public Task<IActionResult> Update(Guid userId, Guid teamId, UserTeamRequest request, CancellationToken cancellationToken)
        => Change(new(userId, teamId), request, cancellationToken);

    [HttpDelete("{userId:guid}/{teamId:guid}")]
    public Task<IActionResult> Delete(Guid userId, Guid teamId, CancellationToken cancellationToken)
        => Remove(new(userId, teamId), cancellationToken);
}
