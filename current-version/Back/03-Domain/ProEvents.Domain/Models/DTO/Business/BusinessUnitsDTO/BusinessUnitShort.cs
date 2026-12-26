namespace ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;

public class BusinessUnitShort
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public string CreatedByName { get; set; } = string.Empty;
}
