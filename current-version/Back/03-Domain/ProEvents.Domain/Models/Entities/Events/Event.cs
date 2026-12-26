using ProEvents.Domain.Models.Entities.Common;

namespace ProEvents.Domain.Models.Entities.Events;

/// <summary>Evento. A data é a hora local do lugar onde ele acontece.</summary>
public class Event : BaseEntity, IAuditableEntity, IVersioned
{
    /// <summary>Tema do evento.</summary>
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Location { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int Capacity { get; set; }
    public string? ImageUrl { get; set; }
    public string? ContactEmail { get; set; }
    public string? ContactPhone { get; set; }
}
