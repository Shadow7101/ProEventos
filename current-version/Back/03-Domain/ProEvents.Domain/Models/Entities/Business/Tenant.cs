namespace ProEvents.Domain.Models.Entities.Business;


/// <summary>Empresa proprietária dos dados.</summary>
public class Tenant
{
    public byte Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string TradeName { get; set; } = string.Empty;
    public string Document { get; set; } = string.Empty;
    public string? LogoUrl { get; set; } = null;
    public string? PrimaryColor { get; set; } = null;
    public string? SecondaryColor { get; set; } = null;
    public bool IsActive { get; set; } = true;
}
