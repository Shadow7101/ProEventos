using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Acesso;

public class Module : BaseEntity, IInt32Entity
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; } = null;
    public string? Icon { get; set; } = null;
    public int DisplayOrder { get; set; }
}
