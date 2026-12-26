using ProEvents.Domain.Models.DTO.Common;

namespace ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;

public class BusinessUnitResponse
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public List<ItemDTO> Teams { get; set; } = [];
    public DateTime CreatedAt { get; set; }
    public string CreatedByName { get; set; } = string.Empty;
    public DateTime? UpdatedAt { get; set; }
    public string? UpdatedByName { get; set; }
    public byte[] Version { get; set; } = [];
}
