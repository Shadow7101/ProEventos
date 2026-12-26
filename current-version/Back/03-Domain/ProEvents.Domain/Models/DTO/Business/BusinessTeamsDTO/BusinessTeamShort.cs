namespace ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;

public class BusinessTeamShort
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string UnitName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public string CreatedByName { get; set; } = string.Empty;
}
