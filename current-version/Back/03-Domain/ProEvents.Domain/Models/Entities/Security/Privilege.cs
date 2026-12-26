using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.Entities.Common;
using ProEvents.Domain.Models.Entities.Users;

namespace ProEvents.Domain.Models.Entities.Security;

/// <summary>Ação que uma Role pode executar em um Resource, com a abrangência (Scope). Exclusão física (índice único).</summary>
public class Privilege : BaseEntity, IAuditableEntity, IVersioned
{
    public Guid RoleId { get; set; }
    public Role? Role { get; set; } = null;


    public Guid ResourceId { get; set; }
    public Resource? Resource { get; set; } = null;


    public int SecurityActionId { get; set; }
    public SecurityAction? SecurityAction { get; set; }


    public int ScopeId { get; set; }
    public Scope? Scope { get; set; } = null;
}
