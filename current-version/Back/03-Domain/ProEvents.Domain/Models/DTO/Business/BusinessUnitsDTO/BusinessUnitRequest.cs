using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;

public class BusinessUnitRequest
{
    [Required, StringLength(80, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;
    [StringLength(255)]
    public string? Description { get; set; }

    /// <summary>Obrigatória na alteração.</summary>
    public byte[]? Version { get; set; }
}
