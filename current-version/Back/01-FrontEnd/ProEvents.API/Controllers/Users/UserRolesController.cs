using ProEvents.API.Controllers.Generic;
using ProEvents.Domain.Interfaces.Services.Generic;
using ProEvents.Domain.Models.DTO.Users.UserRolesDTO;
using ProEvents.Domain.Models.DTO.Common;
using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers.Users;

[Route("api/user-roles")]
public class UserRolesController(IGenericService<UserRoleRequest, UserRoleResponse, UserRoleShort, UserRoleKey> service)
    : CrudController<UserRoleRequest, UserRoleResponse, UserRoleShort, UserRoleKey>(service)
{
    // A listagem daqui aceita filtro; a da base deixa de ser uma ação para a rota não ficar ambígua.
    [NonAction]
    public override Task<PagedResult<UserRoleShort>> GetAll(PageRequest paging, CancellationToken cancellationToken)
        => base.GetAll(paging, cancellationToken);

    [HttpGet]
    public Task<PagedResult<UserRoleShort>> GetFiltered([FromQuery] PageRequest paging, [FromQuery] Guid? roleId,
        CancellationToken cancellationToken)
        => List(paging, roleId, cancellationToken);

    [HttpGet("{userId:guid}/{roleId:guid}")]
    public Task<ActionResult<UserRoleResponse>> GetById(Guid userId, Guid roleId, CancellationToken cancellationToken)
        => Read(new(userId, roleId), cancellationToken);

    [HttpPut("{userId:guid}/{roleId:guid}")]
    public Task<IActionResult> Update(Guid userId, Guid roleId, UserRoleRequest request, CancellationToken cancellationToken)
        => Change(new(userId, roleId), request, cancellationToken);

    [HttpDelete("{userId:guid}/{roleId:guid}")]
    public Task<IActionResult> Delete(Guid userId, Guid roleId, CancellationToken cancellationToken)
        => Remove(new(userId, roleId), cancellationToken);
}
