using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Business.TenantsDTO;

public class TenantRequest
{
    [Required, StringLength(200)]
    public string Name { get; set; } = string.Empty;
    [StringLength(200)]
    public string TradeName { get; set; } = string.Empty;
    [Required, StringLength(20)]
    public string Document { get; set; } = string.Empty;
    [StringLength(500)]
    public string? LogoUrl { get; set; }
    [StringLength(20)]
    public string? PrimaryColor { get; set; }
    [StringLength(20)]
    public string? SecondaryColor { get; set; }
    public bool IsActive { get; set; }
}
