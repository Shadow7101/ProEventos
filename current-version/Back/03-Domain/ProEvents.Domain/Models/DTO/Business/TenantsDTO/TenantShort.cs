namespace ProEvents.Domain.Models.DTO.Business.TenantsDTO;

public class TenantShort
{
    public byte Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string TradeName { get; set; } = string.Empty;
    public bool IsActive { get; set; }
}
